(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function __(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var jf={exports:{}},Mo={};var Ng;function _y(){if(Ng)return Mo;Ng=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:c}}return Mo.Fragment=t,Mo.jsx=i,Mo.jsxs=i,Mo}var Dg;function vy(){return Dg||(Dg=1,jf.exports=_y()),jf.exports}var g=vy(),Xf={exports:{}},nt={};var Lg;function xy(){if(Lg)return nt;Lg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),S=Symbol.iterator;function b(D){return D===null||typeof D!="object"?null:(D=S&&D[S]||D["@@iterator"],typeof D=="function"?D:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function x(D,F,H){this.props=D,this.context=F,this.refs=M,this.updater=H||A}x.prototype.isReactComponent={},x.prototype.setState=function(D,F){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,F,"setState")},x.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function B(){}B.prototype=x.prototype;function R(D,F,H){this.props=D,this.context=F,this.refs=M,this.updater=H||A}var z=R.prototype=new B;z.constructor=R,T(z,x.prototype),z.isPureReactComponent=!0;var W=Array.isArray;function G(){}var P={H:null,A:null,T:null,S:null},ge=Object.prototype.hasOwnProperty;function N(D,F,H){var Y=H.ref;return{$$typeof:o,type:D,key:F,ref:Y!==void 0?Y:null,props:H}}function O(D,F){return N(D.type,F,D.props)}function oe(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function fe(D){var F={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(H){return F[H]})}var _e=/\/+/g;function j(D,F){return typeof D=="object"&&D!==null&&D.key!=null?fe(""+D.key):F.toString(36)}function ne(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(G,G):(D.status="pending",D.then(function(F){D.status==="pending"&&(D.status="fulfilled",D.value=F)},function(F){D.status==="pending"&&(D.status="rejected",D.reason=F)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function U(D,F,H,Y,de){var Me=typeof D;(Me==="undefined"||Me==="boolean")&&(D=null);var be=!1;if(D===null)be=!0;else switch(Me){case"bigint":case"string":case"number":be=!0;break;case"object":switch(D.$$typeof){case o:case t:be=!0;break;case _:return be=D._init,U(be(D._payload),F,H,Y,de)}}if(be)return de=de(D),be=Y===""?"."+j(D,0):Y,W(de)?(H="",be!=null&&(H=be.replace(_e,"$&/")+"/"),U(de,F,H,"",function(qe){return qe})):de!=null&&(oe(de)&&(de=O(de,H+(de.key==null||D&&D.key===de.key?"":(""+de.key).replace(_e,"$&/")+"/")+be)),F.push(de)),1;be=0;var Fe=Y===""?".":Y+":";if(W(D))for(var Oe=0;Oe<D.length;Oe++)Y=D[Oe],Me=Fe+j(Y,Oe),be+=U(Y,F,H,Me,de);else if(Oe=b(D),typeof Oe=="function")for(D=Oe.call(D),Oe=0;!(Y=D.next()).done;)Y=Y.value,Me=Fe+j(Y,Oe++),be+=U(Y,F,H,Me,de);else if(Me==="object"){if(typeof D.then=="function")return U(ne(D),F,H,Y,de);throw F=String(D),Error("Objects are not valid as a React child (found: "+(F==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":F)+"). If you meant to render a collection of children, use an array instead.")}return be}function X(D,F,H){if(D==null)return D;var Y=[],de=0;return U(D,Y,"","",function(Me){return F.call(H,Me,de++)}),Y}function K(D){if(D._status===-1){var F=D._result;F=F(),F.then(function(H){(D._status===0||D._status===-1)&&(D._status=1,D._result=H)},function(H){(D._status===0||D._status===-1)&&(D._status=2,D._result=H)}),D._status===-1&&(D._status=0,D._result=F)}if(D._status===1)return D._result.default;throw D._result}var J=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var F=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(F))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)},ue={map:X,forEach:function(D,F,H){X(D,function(){F.apply(this,arguments)},H)},count:function(D){var F=0;return X(D,function(){F++}),F},toArray:function(D){return X(D,function(F){return F})||[]},only:function(D){if(!oe(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return nt.Activity=y,nt.Children=ue,nt.Component=x,nt.Fragment=i,nt.Profiler=l,nt.PureComponent=R,nt.StrictMode=r,nt.Suspense=m,nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,nt.__COMPILER_RUNTIME={__proto__:null,c:function(D){return P.H.useMemoCache(D)}},nt.cache=function(D){return function(){return D.apply(null,arguments)}},nt.cacheSignal=function(){return null},nt.cloneElement=function(D,F,H){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var Y=T({},D.props),de=D.key;if(F!=null)for(Me in F.key!==void 0&&(de=""+F.key),F)!ge.call(F,Me)||Me==="key"||Me==="__self"||Me==="__source"||Me==="ref"&&F.ref===void 0||(Y[Me]=F[Me]);var Me=arguments.length-2;if(Me===1)Y.children=H;else if(1<Me){for(var be=Array(Me),Fe=0;Fe<Me;Fe++)be[Fe]=arguments[Fe+2];Y.children=be}return N(D.type,de,Y)},nt.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:c,_context:D},D},nt.createElement=function(D,F,H){var Y,de={},Me=null;if(F!=null)for(Y in F.key!==void 0&&(Me=""+F.key),F)ge.call(F,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(de[Y]=F[Y]);var be=arguments.length-2;if(be===1)de.children=H;else if(1<be){for(var Fe=Array(be),Oe=0;Oe<be;Oe++)Fe[Oe]=arguments[Oe+2];de.children=Fe}if(D&&D.defaultProps)for(Y in be=D.defaultProps,be)de[Y]===void 0&&(de[Y]=be[Y]);return N(D,Me,de)},nt.createRef=function(){return{current:null}},nt.forwardRef=function(D){return{$$typeof:d,render:D}},nt.isValidElement=oe,nt.lazy=function(D){return{$$typeof:_,_payload:{_status:-1,_result:D},_init:K}},nt.memo=function(D,F){return{$$typeof:p,type:D,compare:F===void 0?null:F}},nt.startTransition=function(D){var F=P.T,H={};P.T=H;try{var Y=D(),de=P.S;de!==null&&de(H,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(G,J)}catch(Me){J(Me)}finally{F!==null&&H.types!==null&&(F.types=H.types),P.T=F}},nt.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},nt.use=function(D){return P.H.use(D)},nt.useActionState=function(D,F,H){return P.H.useActionState(D,F,H)},nt.useCallback=function(D,F){return P.H.useCallback(D,F)},nt.useContext=function(D){return P.H.useContext(D)},nt.useDebugValue=function(){},nt.useDeferredValue=function(D,F){return P.H.useDeferredValue(D,F)},nt.useEffect=function(D,F){return P.H.useEffect(D,F)},nt.useEffectEvent=function(D){return P.H.useEffectEvent(D)},nt.useId=function(){return P.H.useId()},nt.useImperativeHandle=function(D,F,H){return P.H.useImperativeHandle(D,F,H)},nt.useInsertionEffect=function(D,F){return P.H.useInsertionEffect(D,F)},nt.useLayoutEffect=function(D,F){return P.H.useLayoutEffect(D,F)},nt.useMemo=function(D,F){return P.H.useMemo(D,F)},nt.useOptimistic=function(D,F){return P.H.useOptimistic(D,F)},nt.useReducer=function(D,F,H){return P.H.useReducer(D,F,H)},nt.useRef=function(D){return P.H.useRef(D)},nt.useState=function(D){return P.H.useState(D)},nt.useSyncExternalStore=function(D,F,H){return P.H.useSyncExternalStore(D,F,H)},nt.useTransition=function(){return P.H.useTransition()},nt.version="19.2.4",nt}var Ug;function Hd(){return Ug||(Ug=1,Xf.exports=xy()),Xf.exports}var ke=Hd();const v_=__(ke);var Wf={exports:{}},bo={},qf={exports:{}},Yf={};var Og;function yy(){return Og||(Og=1,(function(o){function t(U,X){var K=U.length;U.push(X);e:for(;0<K;){var J=K-1>>>1,ue=U[J];if(0<l(ue,X))U[J]=X,U[K]=ue,K=J;else break e}}function i(U){return U.length===0?null:U[0]}function r(U){if(U.length===0)return null;var X=U[0],K=U.pop();if(K!==X){U[0]=K;e:for(var J=0,ue=U.length,D=ue>>>1;J<D;){var F=2*(J+1)-1,H=U[F],Y=F+1,de=U[Y];if(0>l(H,K))Y<ue&&0>l(de,H)?(U[J]=de,U[Y]=K,J=Y):(U[J]=H,U[F]=K,J=F);else if(Y<ue&&0>l(de,K))U[J]=de,U[Y]=K,J=Y;else break e}}return X}function l(U,X){var K=U.sortIndex-X.sortIndex;return K!==0?K:U.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],_=1,y=null,S=3,b=!1,A=!1,T=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function z(U){for(var X=i(p);X!==null;){if(X.callback===null)r(p);else if(X.startTime<=U)r(p),X.sortIndex=X.expirationTime,t(m,X);else break;X=i(p)}}function W(U){if(T=!1,z(U),!A)if(i(m)!==null)A=!0,G||(G=!0,fe());else{var X=i(p);X!==null&&ne(W,X.startTime-U)}}var G=!1,P=-1,ge=5,N=-1;function O(){return M?!0:!(o.unstable_now()-N<ge)}function oe(){if(M=!1,G){var U=o.unstable_now();N=U;var X=!0;try{e:{A=!1,T&&(T=!1,B(P),P=-1),b=!0;var K=S;try{t:{for(z(U),y=i(m);y!==null&&!(y.expirationTime>U&&O());){var J=y.callback;if(typeof J=="function"){y.callback=null,S=y.priorityLevel;var ue=J(y.expirationTime<=U);if(U=o.unstable_now(),typeof ue=="function"){y.callback=ue,z(U),X=!0;break t}y===i(m)&&r(m),z(U)}else r(m);y=i(m)}if(y!==null)X=!0;else{var D=i(p);D!==null&&ne(W,D.startTime-U),X=!1}}break e}finally{y=null,S=K,b=!1}X=void 0}}finally{X?fe():G=!1}}}var fe;if(typeof R=="function")fe=function(){R(oe)};else if(typeof MessageChannel<"u"){var _e=new MessageChannel,j=_e.port2;_e.port1.onmessage=oe,fe=function(){j.postMessage(null)}}else fe=function(){x(oe,0)};function ne(U,X){P=x(function(){U(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(U){U.callback=null},o.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ge=0<U?Math.floor(1e3/U):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(U){switch(S){case 1:case 2:case 3:var X=3;break;default:X=S}var K=S;S=X;try{return U()}finally{S=K}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(U,X){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var K=S;S=U;try{return X()}finally{S=K}},o.unstable_scheduleCallback=function(U,X,K){var J=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?J+K:J):K=J,U){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=K+ue,U={id:_++,callback:X,priorityLevel:U,startTime:K,expirationTime:ue,sortIndex:-1},K>J?(U.sortIndex=K,t(p,U),i(m)===null&&U===i(p)&&(T?(B(P),P=-1):T=!0,ne(W,K-J))):(U.sortIndex=ue,t(m,U),A||b||(A=!0,G||(G=!0,fe()))),U},o.unstable_shouldYield=O,o.unstable_wrapCallback=function(U){var X=S;return function(){var K=S;S=X;try{return U.apply(this,arguments)}finally{S=K}}}})(Yf)),Yf}var zg;function Sy(){return zg||(zg=1,qf.exports=yy()),qf.exports}var Zf={exports:{}},En={};var Pg;function My(){if(Pg)return En;Pg=1;var o=Hd();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:""+y,children:m,containerInfo:p,implementation:_}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return En.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,En.createPortal=function(m,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,_)},En.flushSync=function(m){var p=h.T,_=r.p;try{if(h.T=null,r.p=2,m)return m()}finally{h.T=p,r.p=_,r.d.f()}},En.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(m,p))},En.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},En.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var _=p.as,y=d(_,p.crossOrigin),S=typeof p.integrity=="string"?p.integrity:void 0,b=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?r.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:S,fetchPriority:b}):_==="script"&&r.d.X(m,{crossOrigin:y,integrity:S,fetchPriority:b,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},En.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=d(p.as,p.crossOrigin);r.d.M(m,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(m)},En.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,y=d(_,p.crossOrigin);r.d.L(m,_,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},En.preloadModule=function(m,p){if(typeof m=="string")if(p){var _=d(p.as,p.crossOrigin);r.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(m)},En.requestFormReset=function(m){r.d.r(m)},En.unstable_batchedUpdates=function(m,p){return m(p)},En.useFormState=function(m,p,_){return h.H.useFormState(m,p,_)},En.useFormStatus=function(){return h.H.useHostTransitionStatus()},En.version="19.2.4",En}var Bg;function by(){if(Bg)return Zf.exports;Bg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Zf.exports=My(),Zf.exports}var Ig;function Ey(){if(Ig)return bo;Ig=1;var o=Sy(),t=Hd(),i=by();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(r(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),e;if(f===s)return m(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var v=!1,E=u.child;E;){if(E===a){v=!0,a=u,s=f;break}if(E===s){v=!0,s=u,a=f;break}E=E.sibling}if(!v){for(E=f.child;E;){if(E===a){v=!0,a=f,s=u;break}if(E===s){v=!0,s=f,a=u;break}E=E.sibling}if(!v)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}var y=Object.assign,S=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),B=Symbol.for("react.consumer"),R=Symbol.for("react.context"),z=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),O=Symbol.for("react.memo_cache_sentinel"),oe=Symbol.iterator;function fe(e){return e===null||typeof e!="object"?null:(e=oe&&e[oe]||e["@@iterator"],typeof e=="function"?e:null)}var _e=Symbol.for("react.client.reference");function j(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case x:return"Profiler";case M:return"StrictMode";case W:return"Suspense";case G:return"SuspenseList";case N:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case A:return"Portal";case R:return e.displayName||"Context";case B:return(e._context.displayName||"Context")+".Consumer";case z:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case P:return n=e.displayName||null,n!==null?n:j(e.type)||"Memo";case ge:n=e._payload,e=e._init;try{return j(e(n))}catch{}}return null}var ne=Array.isArray,U=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},J=[],ue=-1;function D(e){return{current:e}}function F(e){0>ue||(e.current=J[ue],J[ue]=null,ue--)}function H(e,n){ue++,J[ue]=e.current,e.current=n}var Y=D(null),de=D(null),Me=D(null),be=D(null);function Fe(e,n){switch(H(Me,n),H(de,e),H(Y,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?$m(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=$m(n),e=eg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}F(Y),H(Y,e)}function Oe(){F(Y),F(de),F(Me)}function qe(e){e.memoizedState!==null&&H(be,e);var n=Y.current,a=eg(n,e.type);n!==a&&(H(de,e),H(Y,a))}function ft(e){de.current===e&&(F(Y),F(de)),be.current===e&&(F(be),vo._currentValue=K)}var ie,dn;function He(e){if(ie===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ie=n&&n[1]||"",dn=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ie+e+dn}var $e=!1;function Be(e,n){if(!e||$e)return"";$e=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var me=function(){throw Error()};if(Object.defineProperty(me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(me,[])}catch(ce){var te=ce}Reflect.construct(e,[],me)}else{try{me.call()}catch(ce){te=ce}e.call(me.prototype)}}else{try{throw Error()}catch(ce){te=ce}(me=e())&&typeof me.catch=="function"&&me.catch(function(){})}}catch(ce){if(ce&&te&&typeof ce.stack=="string")return[ce.stack,te.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),v=f[0],E=f[1];if(v&&E){var I=v.split(`
`),$=E.split(`
`);for(u=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(s===I.length||u===$.length)for(s=I.length-1,u=$.length-1;1<=s&&0<=u&&I[s]!==$[u];)u--;for(;1<=s&&0<=u;s--,u--)if(I[s]!==$[u]){if(s!==1||u!==1)do if(s--,u--,0>u||I[s]!==$[u]){var he=`
`+I[s].replace(" at new "," at ");return e.displayName&&he.includes("<anonymous>")&&(he=he.replace("<anonymous>",e.displayName)),he}while(1<=s&&0<=u);break}}}finally{$e=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?He(a):""}function Ft(e,n){switch(e.tag){case 26:case 27:case 5:return He(e.type);case 16:return He("Lazy");case 13:return e.child!==n&&n!==null?He("Suspense Fallback"):He("Suspense");case 19:return He("SuspenseList");case 0:case 15:return Be(e.type,!1);case 11:return Be(e.type.render,!1);case 1:return Be(e.type,!0);case 31:return He("Activity");default:return""}}function it(e){try{var n="",a=null;do n+=Ft(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var L=Object.prototype.hasOwnProperty,w=o.unstable_scheduleCallback,re=o.unstable_cancelCallback,Se=o.unstable_shouldYield,ye=o.unstable_requestPaint,ve=o.unstable_now,Ge=o.unstable_getCurrentPriorityLevel,Re=o.unstable_ImmediatePriority,Ue=o.unstable_UserBlockingPriority,Ye=o.unstable_NormalPriority,rt=o.unstable_LowPriority,xe=o.unstable_IdlePriority,Tt=o.log,ut=o.unstable_setDisableYieldValue,Je=null,De=null;function Ne(e){if(typeof Tt=="function"&&ut(e),De&&typeof De.setStrictMode=="function")try{De.setStrictMode(Je,e)}catch{}}var Xe=Math.clz32?Math.clz32:ot,St=Math.log,Vt=Math.LN2;function ot(e){return e>>>=0,e===0?32:31-(St(e)/Vt|0)|0}var Ee=256,k=262144,we=4194304;function Te(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ke(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var u=0,f=e.suspendedLanes,v=e.pingedLanes;e=e.warmLanes;var E=s&134217727;return E!==0?(s=E&~f,s!==0?u=Te(s):(v&=E,v!==0?u=Te(v):a||(a=E&~e,a!==0&&(u=Te(a))))):(E=s&~f,E!==0?u=Te(E):v!==0?u=Te(v):a||(a=s&~e,a!==0&&(u=Te(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ve(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Nt(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function At(){var e=we;return we<<=1,(we&62914560)===0&&(we=4194304),e}function Wt(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Zt(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Dt(e,n,a,s,u,f){var v=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var E=e.entanglements,I=e.expirationTimes,$=e.hiddenUpdates;for(a=v&~a;0<a;){var he=31-Xe(a),me=1<<he;E[he]=0,I[he]=-1;var te=$[he];if(te!==null)for($[he]=null,he=0;he<te.length;he++){var ce=te[he];ce!==null&&(ce.lane&=-536870913)}a&=~me}s!==0&&hn(e,s,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(v&~n))}function hn(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-Xe(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function kn(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-Xe(a),u=1<<s;u&n|e[s]&n&&(e[s]|=n),a&=~u}}function ws(e,n){var a=n&-n;return a=(a&42)!==0?1:Rs(a),(a&(e.suspendedLanes|n))!==0?0:a}function Rs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function aa(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Cs(){var e=X.p;return e!==0?e:(e=window.event,e===void 0?32:bg(e.type))}function ja(e,n){var a=X.p;try{return X.p=e,n()}finally{X.p=a}}var hi=Math.random().toString(36).slice(2),$t="__reactFiber$"+hi,Mn="__reactProps$"+hi,ra="__reactContainer$"+hi,Ns="__reactEvents$"+hi,C="__reactListeners$"+hi,Z="__reactHandles$"+hi,se="__reactResources$"+hi,le="__reactMarker$"+hi;function ae(e){delete e[$t],delete e[Mn],delete e[Ns],delete e[C],delete e[Z]}function Ce(e){var n=e[$t];if(n)return n;for(var a=e.parentNode;a;){if(n=a[ra]||a[$t]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=og(e);e!==null;){if(a=e[$t])return a;e=og(e)}return n}e=a,a=e.parentNode}return null}function ze(e){if(e=e[$t]||e[ra]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function We(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function Ze(e){var n=e[se];return n||(n=e[se]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ie(e){e[le]=!0}var et=new Set,tt={};function wt(e,n){en(e,n),en(e+"Capture",n)}function en(e,n){for(tt[e]=n,e=0;e<n.length;e++)et.add(n[e])}var tn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ei={},It={};function lt(e){return L.call(It,e)?!0:L.call(ei,e)?!1:tn.test(e)?It[e]=!0:(ei[e]=!0,!1)}function sa(e,n,a){if(lt(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Pt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function gn(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+s)}}function wn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function oa(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ds(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function nn(e){if(!e._valueTracker){var n=oa(e)?"checked":"value";e._valueTracker=Ds(e,n,""+e[n])}}function bi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=oa(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}function la(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Ln=/[\n"\\]/g;function bn(e){return e.replace(Ln,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ls(e,n,a,s,u,f,v,E){e.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.type=v:e.removeAttribute("type"),n!=null?v==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+wn(n)):e.value!==""+wn(n)&&(e.value=""+wn(n)):v!=="submit"&&v!=="reset"||e.removeAttribute("value"),n!=null?Ic(e,v,wn(n)):a!=null?Ic(e,v,wn(a)):s!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.name=""+wn(E):e.removeAttribute("name")}function Us(e,n,a,s,u,f,v,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){nn(e);return}a=a!=null?""+wn(a):"",n=n!=null?""+wn(n):a,E||n===e.value||(e.value=n),e.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=E?e.checked:!!s,e.defaultChecked=!!s,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(e.name=v),nn(e)}function Ic(e,n,a){n==="number"&&la(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Mr(e,n,a,s){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&s&&(e[a].defaultSelected=!0)}else{for(a=""+wn(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,s&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Yd(e,n,a){if(n!=null&&(n=""+wn(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+wn(a):""}function Zd(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(ne(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=wn(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),nn(e)}function br(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var dv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Kd(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||dv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Qd(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&Kd(e,u,s)}else for(var f in n)n.hasOwnProperty(f)&&Kd(e,f,n[f])}function Fc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),pv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Vo(e){return pv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ci(){}var Hc=null;function Gc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Er=null,Tr=null;function Jd(e){var n=ze(e);if(n&&(e=n.stateNode)){var a=e[Mn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Ls(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var u=s[Mn]||null;if(!u)throw Error(r(90));Ls(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&bi(s)}break e;case"textarea":Yd(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Mr(e,!!a.multiple,n,!1)}}}var kc=!1;function $d(e,n,a){if(kc)return e(n,a);kc=!0;try{var s=e(n);return s}finally{if(kc=!1,(Er!==null||Tr!==null)&&(Nl(),Er&&(n=Er,e=Tr,Tr=Er=null,Jd(n),e)))for(n=0;n<e.length;n++)Jd(e[n])}}function Os(e,n){var a=e.stateNode;if(a===null)return null;var s=a[Mn]||null;if(s===null)return null;a=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Ni=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vc=!1;if(Ni)try{var zs={};Object.defineProperty(zs,"passive",{get:function(){Vc=!0}}),window.addEventListener("test",zs,zs),window.removeEventListener("test",zs,zs)}catch{Vc=!1}var ca=null,jc=null,jo=null;function eh(){if(jo)return jo;var e,n=jc,a=n.length,s,u="value"in ca?ca.value:ca.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var v=a-e;for(s=1;s<=v&&n[a-s]===u[f-s];s++);return jo=u.slice(e,1<s?1-s:void 0)}function Xo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Wo(){return!0}function th(){return!1}function Un(e){function n(a,s,u,f,v){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var E in e)e.hasOwnProperty(E)&&(a=e[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Wo:th,this.isPropagationStopped=th,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Wo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Wo)},persist:function(){},isPersistent:Wo}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qo=Un(Xa),Ps=y({},Xa,{view:0,detail:0}),mv=Un(Ps),Xc,Wc,Bs,Yo=y({},Ps,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Bs&&(Bs&&e.type==="mousemove"?(Xc=e.screenX-Bs.screenX,Wc=e.screenY-Bs.screenY):Wc=Xc=0,Bs=e),Xc)},movementY:function(e){return"movementY"in e?e.movementY:Wc}}),nh=Un(Yo),gv=y({},Yo,{dataTransfer:0}),_v=Un(gv),vv=y({},Ps,{relatedTarget:0}),qc=Un(vv),xv=y({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),yv=Un(xv),Sv=y({},Xa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Mv=Un(Sv),bv=y({},Xa,{data:0}),ih=Un(bv),Ev={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Tv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Av={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wv(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Av[e])?!!n[e]:!1}function Yc(){return wv}var Rv=y({},Ps,{key:function(e){if(e.key){var n=Ev[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Xo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Tv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yc,charCode:function(e){return e.type==="keypress"?Xo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Cv=Un(Rv),Nv=y({},Yo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ah=Un(Nv),Dv=y({},Ps,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yc}),Lv=Un(Dv),Uv=y({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ov=Un(Uv),zv=y({},Yo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Pv=Un(zv),Bv=y({},Xa,{newState:0,oldState:0}),Iv=Un(Bv),Fv=[9,13,27,32],Zc=Ni&&"CompositionEvent"in window,Is=null;Ni&&"documentMode"in document&&(Is=document.documentMode);var Hv=Ni&&"TextEvent"in window&&!Is,rh=Ni&&(!Zc||Is&&8<Is&&11>=Is),sh=" ",oh=!1;function lh(e,n){switch(e){case"keyup":return Fv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ch(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ar=!1;function Gv(e,n){switch(e){case"compositionend":return ch(n);case"keypress":return n.which!==32?null:(oh=!0,sh);case"textInput":return e=n.data,e===sh&&oh?null:e;default:return null}}function kv(e,n){if(Ar)return e==="compositionend"||!Zc&&lh(e,n)?(e=eh(),jo=jc=ca=null,Ar=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return rh&&n.locale!=="ko"?null:n.data;default:return null}}var Vv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function uh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Vv[e.type]:n==="textarea"}function fh(e,n,a,s){Er?Tr?Tr.push(s):Tr=[s]:Er=s,n=Bl(n,"onChange"),0<n.length&&(a=new qo("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var Fs=null,Hs=null;function jv(e){qm(e,0)}function Zo(e){var n=We(e);if(bi(n))return e}function dh(e,n){if(e==="change")return n}var hh=!1;if(Ni){var Kc;if(Ni){var Qc="oninput"in document;if(!Qc){var ph=document.createElement("div");ph.setAttribute("oninput","return;"),Qc=typeof ph.oninput=="function"}Kc=Qc}else Kc=!1;hh=Kc&&(!document.documentMode||9<document.documentMode)}function mh(){Fs&&(Fs.detachEvent("onpropertychange",gh),Hs=Fs=null)}function gh(e){if(e.propertyName==="value"&&Zo(Hs)){var n=[];fh(n,Hs,e,Gc(e)),$d(jv,n)}}function Xv(e,n,a){e==="focusin"?(mh(),Fs=n,Hs=a,Fs.attachEvent("onpropertychange",gh)):e==="focusout"&&mh()}function Wv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zo(Hs)}function qv(e,n){if(e==="click")return Zo(n)}function Yv(e,n){if(e==="input"||e==="change")return Zo(n)}function Zv(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Vn=typeof Object.is=="function"?Object.is:Zv;function Gs(e,n){if(Vn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!L.call(n,u)||!Vn(e[u],n[u]))return!1}return!0}function _h(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vh(e,n){var a=_h(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=_h(a)}}function xh(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?xh(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function yh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=la(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=la(e.document)}return n}function Jc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Kv=Ni&&"documentMode"in document&&11>=document.documentMode,wr=null,$c=null,ks=null,eu=!1;function Sh(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;eu||wr==null||wr!==la(s)||(s=wr,"selectionStart"in s&&Jc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),ks&&Gs(ks,s)||(ks=s,s=Bl($c,"onSelect"),0<s.length&&(n=new qo("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=wr)))}function Wa(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Rr={animationend:Wa("Animation","AnimationEnd"),animationiteration:Wa("Animation","AnimationIteration"),animationstart:Wa("Animation","AnimationStart"),transitionrun:Wa("Transition","TransitionRun"),transitionstart:Wa("Transition","TransitionStart"),transitioncancel:Wa("Transition","TransitionCancel"),transitionend:Wa("Transition","TransitionEnd")},tu={},Mh={};Ni&&(Mh=document.createElement("div").style,"AnimationEvent"in window||(delete Rr.animationend.animation,delete Rr.animationiteration.animation,delete Rr.animationstart.animation),"TransitionEvent"in window||delete Rr.transitionend.transition);function qa(e){if(tu[e])return tu[e];if(!Rr[e])return e;var n=Rr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Mh)return tu[e]=n[a];return e}var bh=qa("animationend"),Eh=qa("animationiteration"),Th=qa("animationstart"),Qv=qa("transitionrun"),Jv=qa("transitionstart"),$v=qa("transitioncancel"),Ah=qa("transitionend"),wh=new Map,nu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nu.push("scrollEnd");function pi(e,n){wh.set(e,n),wt(n,[e])}var Ko=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ti=[],Cr=0,iu=0;function Qo(){for(var e=Cr,n=iu=Cr=0;n<e;){var a=ti[n];ti[n++]=null;var s=ti[n];ti[n++]=null;var u=ti[n];ti[n++]=null;var f=ti[n];if(ti[n++]=null,s!==null&&u!==null){var v=s.pending;v===null?u.next=u:(u.next=v.next,v.next=u),s.pending=u}f!==0&&Rh(a,u,f)}}function Jo(e,n,a,s){ti[Cr++]=e,ti[Cr++]=n,ti[Cr++]=a,ti[Cr++]=s,iu|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function au(e,n,a,s){return Jo(e,n,a,s),$o(e)}function Ya(e,n){return Jo(e,null,null,n),$o(e)}function Rh(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Xe(a),e=f.hiddenUpdates,s=e[u],s===null?e[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function $o(e){if(50<uo)throw uo=0,pf=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Nr={};function ex(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(e,n,a,s){return new ex(e,n,a,s)}function ru(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Di(e,n){var a=e.alternate;return a===null?(a=jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Ch(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function el(e,n,a,s,u,f){var v=0;if(s=e,typeof e=="function")ru(e)&&(v=1);else if(typeof e=="string")v=ry(e,a,Y.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case N:return e=jn(31,a,n,u),e.elementType=N,e.lanes=f,e;case T:return Za(a.children,u,f,n);case M:v=8,u|=24;break;case x:return e=jn(12,a,n,u|2),e.elementType=x,e.lanes=f,e;case W:return e=jn(13,a,n,u),e.elementType=W,e.lanes=f,e;case G:return e=jn(19,a,n,u),e.elementType=G,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case R:v=10;break e;case B:v=9;break e;case z:v=11;break e;case P:v=14;break e;case ge:v=16,s=null;break e}v=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=jn(v,a,n,u),n.elementType=e,n.type=s,n.lanes=f,n}function Za(e,n,a,s){return e=jn(7,e,s,n),e.lanes=a,e}function su(e,n,a){return e=jn(6,e,null,n),e.lanes=a,e}function Nh(e){var n=jn(18,null,null,0);return n.stateNode=e,n}function ou(e,n,a){return n=jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Dh=new WeakMap;function ni(e,n){if(typeof e=="object"&&e!==null){var a=Dh.get(e);return a!==void 0?a:(n={value:e,source:n,stack:it(n)},Dh.set(e,n),n)}return{value:e,source:n,stack:it(n)}}var Dr=[],Lr=0,tl=null,Vs=0,ii=[],ai=0,ua=null,Ei=1,Ti="";function Li(e,n){Dr[Lr++]=Vs,Dr[Lr++]=tl,tl=e,Vs=n}function Lh(e,n,a){ii[ai++]=Ei,ii[ai++]=Ti,ii[ai++]=ua,ua=e;var s=Ei;e=Ti;var u=32-Xe(s)-1;s&=~(1<<u),a+=1;var f=32-Xe(n)+u;if(30<f){var v=u-u%5;f=(s&(1<<v)-1).toString(32),s>>=v,u-=v,Ei=1<<32-Xe(n)+u|a<<u|s,Ti=f+e}else Ei=1<<f|a<<u|s,Ti=e}function lu(e){e.return!==null&&(Li(e,1),Lh(e,1,0))}function cu(e){for(;e===tl;)tl=Dr[--Lr],Dr[Lr]=null,Vs=Dr[--Lr],Dr[Lr]=null;for(;e===ua;)ua=ii[--ai],ii[ai]=null,Ti=ii[--ai],ii[ai]=null,Ei=ii[--ai],ii[ai]=null}function Uh(e,n){ii[ai++]=Ei,ii[ai++]=Ti,ii[ai++]=ua,Ei=n.id,Ti=n.overflow,ua=e}var _n=null,Ht=null,vt=!1,fa=null,ri=!1,uu=Error(r(519));function da(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw js(ni(n,e)),uu}function Oh(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[$t]=e,n[Mn]=s,a){case"dialog":pt("cancel",n),pt("close",n);break;case"iframe":case"object":case"embed":pt("load",n);break;case"video":case"audio":for(a=0;a<ho.length;a++)pt(ho[a],n);break;case"source":pt("error",n);break;case"img":case"image":case"link":pt("error",n),pt("load",n);break;case"details":pt("toggle",n);break;case"input":pt("invalid",n),Us(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":pt("invalid",n);break;case"textarea":pt("invalid",n),Zd(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Qm(n.textContent,a)?(s.popover!=null&&(pt("beforetoggle",n),pt("toggle",n)),s.onScroll!=null&&pt("scroll",n),s.onScrollEnd!=null&&pt("scrollend",n),s.onClick!=null&&(n.onclick=Ci),n=!0):n=!1,n||da(e,!0)}function zh(e){for(_n=e.return;_n;)switch(_n.tag){case 5:case 31:case 13:ri=!1;return;case 27:case 3:ri=!0;return;default:_n=_n.return}}function Ur(e){if(e!==_n)return!1;if(!vt)return zh(e),vt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Cf(e.type,e.memoizedProps)),a=!a),a&&Ht&&da(e),zh(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ht=sg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ht=sg(e)}else n===27?(n=Ht,Aa(e.type)?(e=Of,Of=null,Ht=e):Ht=n):Ht=_n?oi(e.stateNode.nextSibling):null;return!0}function Ka(){Ht=_n=null,vt=!1}function fu(){var e=fa;return e!==null&&(Bn===null?Bn=e:Bn.push.apply(Bn,e),fa=null),e}function js(e){fa===null?fa=[e]:fa.push(e)}var du=D(null),Qa=null,Ui=null;function ha(e,n,a){H(du,n._currentValue),n._currentValue=a}function Oi(e){e._currentValue=du.current,F(du)}function hu(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function pu(e,n,a,s){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;e:for(;f!==null;){var E=f;f=u;for(var I=0;I<n.length;I++)if(E.context===n[I]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),hu(f.return,a,e),s||(v=null);break e}f=E.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(r(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),hu(v,a,e),v=null}else v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===e){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function Or(e,n,a,s){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(r(387));if(v=v.memoizedProps,v!==null){var E=u.type;Vn(u.pendingProps.value,v.value)||(e!==null?e.push(E):e=[E])}}else if(u===be.current){if(v=u.alternate,v===null)throw Error(r(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(vo):e=[vo])}u=u.return}e!==null&&pu(n,e,a,s),n.flags|=262144}function nl(e){for(e=e.firstContext;e!==null;){if(!Vn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ja(e){Qa=e,Ui=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vn(e){return Ph(Qa,e)}function il(e,n){return Qa===null&&Ja(e),Ph(e,n)}function Ph(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ui===null){if(e===null)throw Error(r(308));Ui=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ui=Ui.next=n;return a}var tx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},nx=o.unstable_scheduleCallback,ix=o.unstable_NormalPriority,an={$$typeof:R,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function mu(){return{controller:new tx,data:new Map,refCount:0}}function Xs(e){e.refCount--,e.refCount===0&&nx(ix,function(){e.controller.abort()})}var Ws=null,gu=0,zr=0,Pr=null;function ax(e,n){if(Ws===null){var a=Ws=[];gu=0,zr=yf(),Pr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return gu++,n.then(Bh,Bh),n}function Bh(){if(--gu===0&&Ws!==null){Pr!==null&&(Pr.status="fulfilled");var e=Ws;Ws=null,zr=0,Pr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function rx(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Ih=U.S;U.S=function(e,n){Sm=ve(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ax(e,n),Ih!==null&&Ih(e,n)};var $a=D(null);function _u(){var e=$a.current;return e!==null?e:Bt.pooledCache}function al(e,n){n===null?H($a,$a.current):H($a,n.pool)}function Fh(){var e=_u();return e===null?null:{parent:an._currentValue,pool:e}}var Br=Error(r(460)),vu=Error(r(474)),rl=Error(r(542)),sl={then:function(){}};function Hh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Gh(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Ci,Ci),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e;default:if(typeof n.status=="string")n.then(Ci,Ci);else{if(e=Bt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e}throw tr=n,Br}}function er(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(tr=a,Br):a}}var tr=null;function kh(){if(tr===null)throw Error(r(459));var e=tr;return tr=null,e}function Vh(e){if(e===Br||e===rl)throw Error(r(483))}var Ir=null,qs=0;function ol(e){var n=qs;return qs+=1,Ir===null&&(Ir=[]),Gh(Ir,e,n)}function Ys(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function ll(e,n){throw n.$$typeof===S?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function jh(e){function n(q,V){if(e){var Q=q.deletions;Q===null?(q.deletions=[V],q.flags|=16):Q.push(V)}}function a(q,V){if(!e)return null;for(;V!==null;)n(q,V),V=V.sibling;return null}function s(q){for(var V=new Map;q!==null;)q.key!==null?V.set(q.key,q):V.set(q.index,q),q=q.sibling;return V}function u(q,V){return q=Di(q,V),q.index=0,q.sibling=null,q}function f(q,V,Q){return q.index=Q,e?(Q=q.alternate,Q!==null?(Q=Q.index,Q<V?(q.flags|=67108866,V):Q):(q.flags|=67108866,V)):(q.flags|=1048576,V)}function v(q){return e&&q.alternate===null&&(q.flags|=67108866),q}function E(q,V,Q,pe){return V===null||V.tag!==6?(V=su(Q,q.mode,pe),V.return=q,V):(V=u(V,Q),V.return=q,V)}function I(q,V,Q,pe){var je=Q.type;return je===T?he(q,V,Q.props.children,pe,Q.key):V!==null&&(V.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===ge&&er(je)===V.type)?(V=u(V,Q.props),Ys(V,Q),V.return=q,V):(V=el(Q.type,Q.key,Q.props,null,q.mode,pe),Ys(V,Q),V.return=q,V)}function $(q,V,Q,pe){return V===null||V.tag!==4||V.stateNode.containerInfo!==Q.containerInfo||V.stateNode.implementation!==Q.implementation?(V=ou(Q,q.mode,pe),V.return=q,V):(V=u(V,Q.children||[]),V.return=q,V)}function he(q,V,Q,pe,je){return V===null||V.tag!==7?(V=Za(Q,q.mode,pe,je),V.return=q,V):(V=u(V,Q),V.return=q,V)}function me(q,V,Q){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=su(""+V,q.mode,Q),V.return=q,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case b:return Q=el(V.type,V.key,V.props,null,q.mode,Q),Ys(Q,V),Q.return=q,Q;case A:return V=ou(V,q.mode,Q),V.return=q,V;case ge:return V=er(V),me(q,V,Q)}if(ne(V)||fe(V))return V=Za(V,q.mode,Q,null),V.return=q,V;if(typeof V.then=="function")return me(q,ol(V),Q);if(V.$$typeof===R)return me(q,il(q,V),Q);ll(q,V)}return null}function te(q,V,Q,pe){var je=V!==null?V.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return je!==null?null:E(q,V,""+Q,pe);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case b:return Q.key===je?I(q,V,Q,pe):null;case A:return Q.key===je?$(q,V,Q,pe):null;case ge:return Q=er(Q),te(q,V,Q,pe)}if(ne(Q)||fe(Q))return je!==null?null:he(q,V,Q,pe,null);if(typeof Q.then=="function")return te(q,V,ol(Q),pe);if(Q.$$typeof===R)return te(q,V,il(q,Q),pe);ll(q,Q)}return null}function ce(q,V,Q,pe,je){if(typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint")return q=q.get(Q)||null,E(V,q,""+pe,je);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case b:return q=q.get(pe.key===null?Q:pe.key)||null,I(V,q,pe,je);case A:return q=q.get(pe.key===null?Q:pe.key)||null,$(V,q,pe,je);case ge:return pe=er(pe),ce(q,V,Q,pe,je)}if(ne(pe)||fe(pe))return q=q.get(Q)||null,he(V,q,pe,je,null);if(typeof pe.then=="function")return ce(q,V,Q,ol(pe),je);if(pe.$$typeof===R)return ce(q,V,Q,il(V,pe),je);ll(V,pe)}return null}function Le(q,V,Q,pe){for(var je=null,xt=null,Pe=V,st=V=0,gt=null;Pe!==null&&st<Q.length;st++){Pe.index>st?(gt=Pe,Pe=null):gt=Pe.sibling;var yt=te(q,Pe,Q[st],pe);if(yt===null){Pe===null&&(Pe=gt);break}e&&Pe&&yt.alternate===null&&n(q,Pe),V=f(yt,V,st),xt===null?je=yt:xt.sibling=yt,xt=yt,Pe=gt}if(st===Q.length)return a(q,Pe),vt&&Li(q,st),je;if(Pe===null){for(;st<Q.length;st++)Pe=me(q,Q[st],pe),Pe!==null&&(V=f(Pe,V,st),xt===null?je=Pe:xt.sibling=Pe,xt=Pe);return vt&&Li(q,st),je}for(Pe=s(Pe);st<Q.length;st++)gt=ce(Pe,q,st,Q[st],pe),gt!==null&&(e&&gt.alternate!==null&&Pe.delete(gt.key===null?st:gt.key),V=f(gt,V,st),xt===null?je=gt:xt.sibling=gt,xt=gt);return e&&Pe.forEach(function(Da){return n(q,Da)}),vt&&Li(q,st),je}function Qe(q,V,Q,pe){if(Q==null)throw Error(r(151));for(var je=null,xt=null,Pe=V,st=V=0,gt=null,yt=Q.next();Pe!==null&&!yt.done;st++,yt=Q.next()){Pe.index>st?(gt=Pe,Pe=null):gt=Pe.sibling;var Da=te(q,Pe,yt.value,pe);if(Da===null){Pe===null&&(Pe=gt);break}e&&Pe&&Da.alternate===null&&n(q,Pe),V=f(Da,V,st),xt===null?je=Da:xt.sibling=Da,xt=Da,Pe=gt}if(yt.done)return a(q,Pe),vt&&Li(q,st),je;if(Pe===null){for(;!yt.done;st++,yt=Q.next())yt=me(q,yt.value,pe),yt!==null&&(V=f(yt,V,st),xt===null?je=yt:xt.sibling=yt,xt=yt);return vt&&Li(q,st),je}for(Pe=s(Pe);!yt.done;st++,yt=Q.next())yt=ce(Pe,q,st,yt.value,pe),yt!==null&&(e&&yt.alternate!==null&&Pe.delete(yt.key===null?st:yt.key),V=f(yt,V,st),xt===null?je=yt:xt.sibling=yt,xt=yt);return e&&Pe.forEach(function(gy){return n(q,gy)}),vt&&Li(q,st),je}function Ot(q,V,Q,pe){if(typeof Q=="object"&&Q!==null&&Q.type===T&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case b:e:{for(var je=Q.key;V!==null;){if(V.key===je){if(je=Q.type,je===T){if(V.tag===7){a(q,V.sibling),pe=u(V,Q.props.children),pe.return=q,q=pe;break e}}else if(V.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===ge&&er(je)===V.type){a(q,V.sibling),pe=u(V,Q.props),Ys(pe,Q),pe.return=q,q=pe;break e}a(q,V);break}else n(q,V);V=V.sibling}Q.type===T?(pe=Za(Q.props.children,q.mode,pe,Q.key),pe.return=q,q=pe):(pe=el(Q.type,Q.key,Q.props,null,q.mode,pe),Ys(pe,Q),pe.return=q,q=pe)}return v(q);case A:e:{for(je=Q.key;V!==null;){if(V.key===je)if(V.tag===4&&V.stateNode.containerInfo===Q.containerInfo&&V.stateNode.implementation===Q.implementation){a(q,V.sibling),pe=u(V,Q.children||[]),pe.return=q,q=pe;break e}else{a(q,V);break}else n(q,V);V=V.sibling}pe=ou(Q,q.mode,pe),pe.return=q,q=pe}return v(q);case ge:return Q=er(Q),Ot(q,V,Q,pe)}if(ne(Q))return Le(q,V,Q,pe);if(fe(Q)){if(je=fe(Q),typeof je!="function")throw Error(r(150));return Q=je.call(Q),Qe(q,V,Q,pe)}if(typeof Q.then=="function")return Ot(q,V,ol(Q),pe);if(Q.$$typeof===R)return Ot(q,V,il(q,Q),pe);ll(q,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint"?(Q=""+Q,V!==null&&V.tag===6?(a(q,V.sibling),pe=u(V,Q),pe.return=q,q=pe):(a(q,V),pe=su(Q,q.mode,pe),pe.return=q,q=pe),v(q)):a(q,V)}return function(q,V,Q,pe){try{qs=0;var je=Ot(q,V,Q,pe);return Ir=null,je}catch(Pe){if(Pe===Br||Pe===rl)throw Pe;var xt=jn(29,Pe,null,q.mode);return xt.lanes=pe,xt.return=q,xt}}}var nr=jh(!0),Xh=jh(!1),pa=!1;function xu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ma(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ga(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Mt&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=$o(e),Rh(e,null,a),n}return Jo(e,s,n,a),$o(e)}function Zs(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,kn(e,a)}}function Su(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Mu=!1;function Ks(){if(Mu){var e=Pr;if(e!==null)throw e}}function Qs(e,n,a,s){Mu=!1;var u=e.updateQueue;pa=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var I=E,$=I.next;I.next=null,v===null?f=$:v.next=$,v=I;var he=e.alternate;he!==null&&(he=he.updateQueue,E=he.lastBaseUpdate,E!==v&&(E===null?he.firstBaseUpdate=$:E.next=$,he.lastBaseUpdate=I))}if(f!==null){var me=u.baseState;v=0,he=$=I=null,E=f;do{var te=E.lane&-536870913,ce=te!==E.lane;if(ce?(mt&te)===te:(s&te)===te){te!==0&&te===zr&&(Mu=!0),he!==null&&(he=he.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});e:{var Le=e,Qe=E;te=n;var Ot=a;switch(Qe.tag){case 1:if(Le=Qe.payload,typeof Le=="function"){me=Le.call(Ot,me,te);break e}me=Le;break e;case 3:Le.flags=Le.flags&-65537|128;case 0:if(Le=Qe.payload,te=typeof Le=="function"?Le.call(Ot,me,te):Le,te==null)break e;me=y({},me,te);break e;case 2:pa=!0}}te=E.callback,te!==null&&(e.flags|=64,ce&&(e.flags|=8192),ce=u.callbacks,ce===null?u.callbacks=[te]:ce.push(te))}else ce={lane:te,tag:E.tag,payload:E.payload,callback:E.callback,next:null},he===null?($=he=ce,I=me):he=he.next=ce,v|=te;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;ce=E,E=ce.next,ce.next=null,u.lastBaseUpdate=ce,u.shared.pending=null}}while(!0);he===null&&(I=me),u.baseState=I,u.firstBaseUpdate=$,u.lastBaseUpdate=he,f===null&&(u.shared.lanes=0),Sa|=v,e.lanes=v,e.memoizedState=me}}function Wh(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function qh(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Wh(a[e],n)}var Fr=D(null),cl=D(0);function Yh(e,n){e=Vi,H(cl,e),H(Fr,n),Vi=e|n.baseLanes}function bu(){H(cl,Vi),H(Fr,Fr.current)}function Eu(){Vi=cl.current,F(Fr),F(cl)}var Xn=D(null),si=null;function _a(e){var n=e.alternate;H(Kt,Kt.current&1),H(Xn,e),si===null&&(n===null||Fr.current!==null||n.memoizedState!==null)&&(si=e)}function Tu(e){H(Kt,Kt.current),H(Xn,e),si===null&&(si=e)}function Zh(e){e.tag===22?(H(Kt,Kt.current),H(Xn,e),si===null&&(si=e)):va()}function va(){H(Kt,Kt.current),H(Xn,Xn.current)}function Wn(e){F(Xn),si===e&&(si=null),F(Kt)}var Kt=D(0);function ul(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Lf(a)||Uf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var zi=0,at=null,Lt=null,rn=null,fl=!1,Hr=!1,ir=!1,dl=0,Js=0,Gr=null,sx=0;function qt(){throw Error(r(321))}function Au(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Vn(e[a],n[a]))return!1;return!0}function wu(e,n,a,s,u,f){return zi=f,at=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,U.H=e===null||e.memoizedState===null?Lp:ku,ir=!1,f=a(s,u),ir=!1,Hr&&(f=Qh(n,a,s,u)),Kh(e),f}function Kh(e){U.H=to;var n=Lt!==null&&Lt.next!==null;if(zi=0,rn=Lt=at=null,fl=!1,Js=0,Gr=null,n)throw Error(r(300));e===null||sn||(e=e.dependencies,e!==null&&nl(e)&&(sn=!0))}function Qh(e,n,a,s){at=e;var u=0;do{if(Hr&&(Gr=null),Js=0,Hr=!1,25<=u)throw Error(r(301));if(u+=1,rn=Lt=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}U.H=Up,f=n(a,s)}while(Hr);return f}function ox(){var e=U.H,n=e.useState()[0];return n=typeof n.then=="function"?$s(n):n,e=e.useState()[0],(Lt!==null?Lt.memoizedState:null)!==e&&(at.flags|=1024),n}function Ru(){var e=dl!==0;return dl=0,e}function Cu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Nu(e){if(fl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}fl=!1}zi=0,rn=Lt=at=null,Hr=!1,Js=dl=0,Gr=null}function Rn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?at.memoizedState=rn=e:rn=rn.next=e,rn}function Qt(){if(Lt===null){var e=at.alternate;e=e!==null?e.memoizedState:null}else e=Lt.next;var n=rn===null?at.memoizedState:rn.next;if(n!==null)rn=n,Lt=e;else{if(e===null)throw at.alternate===null?Error(r(467)):Error(r(310));Lt=e,e={memoizedState:Lt.memoizedState,baseState:Lt.baseState,baseQueue:Lt.baseQueue,queue:Lt.queue,next:null},rn===null?at.memoizedState=rn=e:rn=rn.next=e}return rn}function hl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $s(e){var n=Js;return Js+=1,Gr===null&&(Gr=[]),e=Gh(Gr,e,n),n=at,(rn===null?n.memoizedState:rn.next)===null&&(n=n.alternate,U.H=n===null||n.memoizedState===null?Lp:ku),e}function pl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return $s(e);if(e.$$typeof===R)return vn(e)}throw Error(r(438,String(e)))}function Du(e){var n=null,a=at.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=at.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=hl(),at.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=O;return n.index++,a}function Pi(e,n){return typeof n=="function"?n(e):n}function ml(e){var n=Qt();return Lu(n,Lt,e)}function Lu(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=e.baseQueue,f=s.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,s.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var E=v=null,I=null,$=n,he=!1;do{var me=$.lane&-536870913;if(me!==$.lane?(mt&me)===me:(zi&me)===me){var te=$.revertLane;if(te===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),me===zr&&(he=!0);else if((zi&te)===te){$=$.next,te===zr&&(he=!0);continue}else me={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(E=I=me,v=f):I=I.next=me,at.lanes|=te,Sa|=te;me=$.action,ir&&a(f,me),f=$.hasEagerState?$.eagerState:a(f,me)}else te={lane:me,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(E=I=te,v=f):I=I.next=te,at.lanes|=me,Sa|=me;$=$.next}while($!==null&&$!==n);if(I===null?v=f:I.next=E,!Vn(f,e.memoizedState)&&(sn=!0,he&&(a=Pr,a!==null)))throw a;e.memoizedState=f,e.baseState=v,e.baseQueue=I,s.lastRenderedState=f}return u===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function Uu(e){var n=Qt(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=e(f,v.action),v=v.next;while(v!==u);Vn(f,n.memoizedState)||(sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Jh(e,n,a){var s=at,u=Qt(),f=vt;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var v=!Vn((Lt||u).memoizedState,a);if(v&&(u.memoizedState=a,sn=!0),u=u.queue,Pu(tp.bind(null,s,u,e),[e]),u.getSnapshot!==n||v||rn!==null&&rn.memoizedState.tag&1){if(s.flags|=2048,kr(9,{destroy:void 0},ep.bind(null,s,u,a,n),null),Bt===null)throw Error(r(349));f||(zi&127)!==0||$h(s,n,a)}return a}function $h(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=at.updateQueue,n===null?(n=hl(),at.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function ep(e,n,a,s){n.value=a,n.getSnapshot=s,np(n)&&ip(e)}function tp(e,n,a){return a(function(){np(n)&&ip(e)})}function np(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Vn(e,a)}catch{return!0}}function ip(e){var n=Ya(e,2);n!==null&&In(n,e,2)}function Ou(e){var n=Rn();if(typeof e=="function"){var a=e;if(e=a(),ir){Ne(!0);try{a()}finally{Ne(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:e},n}function ap(e,n,a,s){return e.baseState=a,Lu(e,Lt,typeof s=="function"?s:Pi)}function lx(e,n,a,s,u){if(vl(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};U.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,rp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function rp(e,n){var a=n.action,s=n.payload,u=e.state;if(n.isTransition){var f=U.T,v={};U.T=v;try{var E=a(u,s),I=U.S;I!==null&&I(v,E),sp(e,n,E)}catch($){zu(e,n,$)}finally{f!==null&&v.types!==null&&(f.types=v.types),U.T=f}}else try{f=a(u,s),sp(e,n,f)}catch($){zu(e,n,$)}}function sp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){op(e,n,s)},function(s){return zu(e,n,s)}):op(e,n,a)}function op(e,n,a){n.status="fulfilled",n.value=a,lp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,rp(e,a)))}function zu(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,lp(n),n=n.next;while(n!==s)}e.action=null}function lp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function cp(e,n){return n}function up(e,n){if(vt){var a=Bt.formState;if(a!==null){e:{var s=at;if(vt){if(Ht){t:{for(var u=Ht,f=ri;u.nodeType!==8;){if(!f){u=null;break t}if(u=oi(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ht=oi(u.nextSibling),s=u.data==="F!";break e}}da(s)}s=!1}s&&(n=a[0])}}return a=Rn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cp,lastRenderedState:n},a.queue=s,a=Cp.bind(null,at,s),s.dispatch=a,s=Ou(!1),f=Gu.bind(null,at,!1,s.queue),s=Rn(),u={state:n,dispatch:null,action:e,pending:null},s.queue=u,a=lx.bind(null,at,u,f,a),u.dispatch=a,s.memoizedState=e,[n,a,!1]}function fp(e){var n=Qt();return dp(n,Lt,e)}function dp(e,n,a){if(n=Lu(e,n,cp)[0],e=ml(Pi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=$s(n)}catch(v){throw v===Br?rl:v}else s=n;n=Qt();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(at.flags|=2048,kr(9,{destroy:void 0},cx.bind(null,u,a),null)),[s,f,e]}function cx(e,n){e.action=n}function hp(e){var n=Qt(),a=Lt;if(a!==null)return dp(n,a,e);Qt(),n=n.memoizedState,a=Qt();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function kr(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=at.updateQueue,n===null&&(n=hl(),at.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function pp(){return Qt().memoizedState}function gl(e,n,a,s){var u=Rn();at.flags|=e,u.memoizedState=kr(1|n,{destroy:void 0},a,s===void 0?null:s)}function _l(e,n,a,s){var u=Qt();s=s===void 0?null:s;var f=u.memoizedState.inst;Lt!==null&&s!==null&&Au(s,Lt.memoizedState.deps)?u.memoizedState=kr(n,f,a,s):(at.flags|=e,u.memoizedState=kr(1|n,f,a,s))}function mp(e,n){gl(8390656,8,e,n)}function Pu(e,n){_l(2048,8,e,n)}function ux(e){at.flags|=4;var n=at.updateQueue;if(n===null)n=hl(),at.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function gp(e){var n=Qt().memoizedState;return ux({ref:n,nextImpl:e}),function(){if((Mt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function _p(e,n){return _l(4,2,e,n)}function vp(e,n){return _l(4,4,e,n)}function xp(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function yp(e,n,a){a=a!=null?a.concat([e]):null,_l(4,4,xp.bind(null,n,e),a)}function Bu(){}function Sp(e,n){var a=Qt();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Au(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function Mp(e,n){var a=Qt();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Au(n,s[1]))return s[0];if(s=e(),ir){Ne(!0);try{e()}finally{Ne(!1)}}return a.memoizedState=[s,n],s}function Iu(e,n,a){return a===void 0||(zi&1073741824)!==0&&(mt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=bm(),at.lanes|=e,Sa|=e,a)}function bp(e,n,a,s){return Vn(a,n)?a:Fr.current!==null?(e=Iu(e,a,s),Vn(e,n)||(sn=!0),e):(zi&42)===0||(zi&1073741824)!==0&&(mt&261930)===0?(sn=!0,e.memoizedState=a):(e=bm(),at.lanes|=e,Sa|=e,n)}function Ep(e,n,a,s,u){var f=X.p;X.p=f!==0&&8>f?f:8;var v=U.T,E={};U.T=E,Gu(e,!1,n,a);try{var I=u(),$=U.S;if($!==null&&$(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var he=rx(I,s);eo(e,n,he,Zn(e))}else eo(e,n,s,Zn(e))}catch(me){eo(e,n,{then:function(){},status:"rejected",reason:me},Zn())}finally{X.p=f,v!==null&&E.types!==null&&(v.types=E.types),U.T=v}}function fx(){}function Fu(e,n,a,s){if(e.tag!==5)throw Error(r(476));var u=Tp(e).queue;Ep(e,u,n,K,a===null?fx:function(){return Ap(e),a(s)})}function Tp(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:K},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Ap(e){var n=Tp(e);n.next===null&&(n=e.alternate.memoizedState),eo(e,n.next.queue,{},Zn())}function Hu(){return vn(vo)}function wp(){return Qt().memoizedState}function Rp(){return Qt().memoizedState}function dx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Zn();e=ma(a);var s=ga(n,e,a);s!==null&&(In(s,n,a),Zs(s,n,a)),n={cache:mu()},e.payload=n;return}n=n.return}}function hx(e,n,a){var s=Zn();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},vl(e)?Np(n,a):(a=au(e,n,a,s),a!==null&&(In(a,e,s),Dp(a,n,s)))}function Cp(e,n,a){var s=Zn();eo(e,n,a,s)}function eo(e,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(vl(e))Np(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,E=f(v,a);if(u.hasEagerState=!0,u.eagerState=E,Vn(E,v))return Jo(e,n,u,0),Bt===null&&Qo(),!1}catch{}if(a=au(e,n,u,s),a!==null)return In(a,e,s),Dp(a,n,s),!0}return!1}function Gu(e,n,a,s){if(s={lane:2,revertLane:yf(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},vl(e)){if(n)throw Error(r(479))}else n=au(e,a,s,2),n!==null&&In(n,e,2)}function vl(e){var n=e.alternate;return e===at||n!==null&&n===at}function Np(e,n){Hr=fl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Dp(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,kn(e,a)}}var to={readContext:vn,use:pl,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useLayoutEffect:qt,useInsertionEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useSyncExternalStore:qt,useId:qt,useHostTransitionStatus:qt,useFormState:qt,useActionState:qt,useOptimistic:qt,useMemoCache:qt,useCacheRefresh:qt};to.useEffectEvent=qt;var Lp={readContext:vn,use:pl,useCallback:function(e,n){return Rn().memoizedState=[e,n===void 0?null:n],e},useContext:vn,useEffect:mp,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,gl(4194308,4,xp.bind(null,n,e),a)},useLayoutEffect:function(e,n){return gl(4194308,4,e,n)},useInsertionEffect:function(e,n){gl(4,2,e,n)},useMemo:function(e,n){var a=Rn();n=n===void 0?null:n;var s=e();if(ir){Ne(!0);try{e()}finally{Ne(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=Rn();if(a!==void 0){var u=a(n);if(ir){Ne(!0);try{a(n)}finally{Ne(!1)}}}else u=n;return s.memoizedState=s.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},s.queue=e,e=e.dispatch=hx.bind(null,at,e),[s.memoizedState,e]},useRef:function(e){var n=Rn();return e={current:e},n.memoizedState=e},useState:function(e){e=Ou(e);var n=e.queue,a=Cp.bind(null,at,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Bu,useDeferredValue:function(e,n){var a=Rn();return Iu(a,e,n)},useTransition:function(){var e=Ou(!1);return e=Ep.bind(null,at,e.queue,!0,!1),Rn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=at,u=Rn();if(vt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Bt===null)throw Error(r(349));(mt&127)!==0||$h(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,mp(tp.bind(null,s,f,e),[e]),s.flags|=2048,kr(9,{destroy:void 0},ep.bind(null,s,f,a,n),null),a},useId:function(){var e=Rn(),n=Bt.identifierPrefix;if(vt){var a=Ti,s=Ei;a=(s&~(1<<32-Xe(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=dl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=sx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Hu,useFormState:up,useActionState:up,useOptimistic:function(e){var n=Rn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Gu.bind(null,at,!0,a),a.dispatch=n,[e,n]},useMemoCache:Du,useCacheRefresh:function(){return Rn().memoizedState=dx.bind(null,at)},useEffectEvent:function(e){var n=Rn(),a={impl:e};return n.memoizedState=a,function(){if((Mt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},ku={readContext:vn,use:pl,useCallback:Sp,useContext:vn,useEffect:Pu,useImperativeHandle:yp,useInsertionEffect:_p,useLayoutEffect:vp,useMemo:Mp,useReducer:ml,useRef:pp,useState:function(){return ml(Pi)},useDebugValue:Bu,useDeferredValue:function(e,n){var a=Qt();return bp(a,Lt.memoizedState,e,n)},useTransition:function(){var e=ml(Pi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:$s(e),n]},useSyncExternalStore:Jh,useId:wp,useHostTransitionStatus:Hu,useFormState:fp,useActionState:fp,useOptimistic:function(e,n){var a=Qt();return ap(a,Lt,e,n)},useMemoCache:Du,useCacheRefresh:Rp};ku.useEffectEvent=gp;var Up={readContext:vn,use:pl,useCallback:Sp,useContext:vn,useEffect:Pu,useImperativeHandle:yp,useInsertionEffect:_p,useLayoutEffect:vp,useMemo:Mp,useReducer:Uu,useRef:pp,useState:function(){return Uu(Pi)},useDebugValue:Bu,useDeferredValue:function(e,n){var a=Qt();return Lt===null?Iu(a,e,n):bp(a,Lt.memoizedState,e,n)},useTransition:function(){var e=Uu(Pi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:$s(e),n]},useSyncExternalStore:Jh,useId:wp,useHostTransitionStatus:Hu,useFormState:hp,useActionState:hp,useOptimistic:function(e,n){var a=Qt();return Lt!==null?ap(a,Lt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Du,useCacheRefresh:Rp};Up.useEffectEvent=gp;function Vu(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:y({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ju={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=Zn(),u=ma(s);u.payload=n,a!=null&&(u.callback=a),n=ga(e,u,s),n!==null&&(In(n,e,s),Zs(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=Zn(),u=ma(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ga(e,u,s),n!==null&&(In(n,e,s),Zs(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Zn(),s=ma(a);s.tag=2,n!=null&&(s.callback=n),n=ga(e,s,a),n!==null&&(In(n,e,a),Zs(n,e,a))}};function Op(e,n,a,s,u,f,v){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,f,v):n.prototype&&n.prototype.isPureReactComponent?!Gs(a,s)||!Gs(u,f):!0}function zp(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&ju.enqueueReplaceState(n,n.state,null)}function ar(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=y({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Pp(e){Ko(e)}function Bp(e){console.error(e)}function Ip(e){Ko(e)}function xl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Fp(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Xu(e,n,a){return a=ma(a),a.tag=3,a.payload={element:null},a.callback=function(){xl(e,n)},a}function Hp(e){return e=ma(e),e.tag=3,e}function Gp(e,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;e.payload=function(){return u(f)},e.callback=function(){Fp(n,a,s)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(e.callback=function(){Fp(n,a,s),typeof u!="function"&&(Ma===null?Ma=new Set([this]):Ma.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function px(e,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Or(n,a,u,!0),a=Xn.current,a!==null){switch(a.tag){case 31:case 13:return si===null?Dl():a.alternate===null&&Yt===0&&(Yt=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===sl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),_f(e,s,u)),!1;case 22:return a.flags|=65536,s===sl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),_f(e,s,u)),!1}throw Error(r(435,a.tag))}return _f(e,s,u),Dl(),!1}if(vt)return n=Xn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==uu&&(e=Error(r(422),{cause:s}),js(ni(e,a)))):(s!==uu&&(n=Error(r(423),{cause:s}),js(ni(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,s=ni(s,a),u=Xu(e.stateNode,s,u),Su(e,u),Yt!==4&&(Yt=2)),!1;var f=Error(r(520),{cause:s});if(f=ni(f,a),co===null?co=[f]:co.push(f),Yt!==4&&(Yt=2),n===null)return!0;s=ni(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Xu(a.stateNode,s,e),Su(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ma===null||!Ma.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Hp(u),Gp(u,e,a,s),Su(a,u),!1}a=a.return}while(a!==null);return!1}var Wu=Error(r(461)),sn=!1;function xn(e,n,a,s){n.child=e===null?Xh(n,null,a,s):nr(n,e.child,a,s)}function kp(e,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var v={};for(var E in s)E!=="ref"&&(v[E]=s[E])}else v=s;return Ja(n),s=wu(e,n,a,v,f,u),E=Ru(),e!==null&&!sn?(Cu(e,n,u),Bi(e,n,u)):(vt&&E&&lu(n),n.flags|=1,xn(e,n,s,u),n.child)}function Vp(e,n,a,s,u){if(e===null){var f=a.type;return typeof f=="function"&&!ru(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,jp(e,n,f,s,u)):(e=el(a.type,null,s,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!ef(e,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:Gs,a(v,s)&&e.ref===n.ref)return Bi(e,n,u)}return n.flags|=1,e=Di(f,s),e.ref=n.ref,e.return=n,n.child=e}function jp(e,n,a,s,u){if(e!==null){var f=e.memoizedProps;if(Gs(f,s)&&e.ref===n.ref)if(sn=!1,n.pendingProps=s=f,ef(e,u))(e.flags&131072)!==0&&(sn=!0);else return n.lanes=e.lanes,Bi(e,n,u)}return qu(e,n,a,s,u)}function Xp(e,n,a,s){var u=s.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(s=n.child=e.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return Wp(e,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&al(n,f!==null?f.cachePool:null),f!==null?Yh(n,f):bu(),Zh(n);else return s=n.lanes=536870912,Wp(e,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(al(n,f.cachePool),Yh(n,f),va(),n.memoizedState=null):(e!==null&&al(n,null),bu(),va());return xn(e,n,u,a),n.child}function no(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Wp(e,n,a,s,u){var f=_u();return f=f===null?null:{parent:an._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&al(n,null),bu(),Zh(n),e!==null&&Or(e,n,s,!0),n.childLanes=u,null}function yl(e,n){return n=Ml({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function qp(e,n,a){return nr(n,e.child,null,a),e=yl(n,n.pendingProps),e.flags|=2,Wn(n),n.memoizedState=null,e}function mx(e,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(vt){if(s.mode==="hidden")return e=yl(n,s),n.lanes=536870912,no(null,e);if(Tu(n),(e=Ht)?(e=rg(e,ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ua!==null?{id:Ei,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=Nh(e),a.return=n,n.child=a,_n=n,Ht=null)):e=null,e===null)throw da(n);return n.lanes=536870912,null}return yl(n,s)}var f=e.memoizedState;if(f!==null){var v=f.dehydrated;if(Tu(n),u)if(n.flags&256)n.flags&=-257,n=qp(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(sn||Or(e,n,a,!1),u=(a&e.childLanes)!==0,sn||u){if(s=Bt,s!==null&&(v=ws(s,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Ya(e,v),In(s,e,v),Wu;Dl(),n=qp(e,n,a)}else e=f.treeContext,Ht=oi(v.nextSibling),_n=n,vt=!0,fa=null,ri=!1,e!==null&&Uh(n,e),n=yl(n,s),n.flags|=4096;return n}return e=Di(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Sl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function qu(e,n,a,s,u){return Ja(n),a=wu(e,n,a,s,void 0,u),s=Ru(),e!==null&&!sn?(Cu(e,n,u),Bi(e,n,u)):(vt&&s&&lu(n),n.flags|=1,xn(e,n,a,u),n.child)}function Yp(e,n,a,s,u,f){return Ja(n),n.updateQueue=null,a=Qh(n,s,a,u),Kh(e),s=Ru(),e!==null&&!sn?(Cu(e,n,f),Bi(e,n,f)):(vt&&s&&lu(n),n.flags|=1,xn(e,n,a,f),n.child)}function Zp(e,n,a,s,u){if(Ja(n),n.stateNode===null){var f=Nr,v=a.contextType;typeof v=="object"&&v!==null&&(f=vn(v)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ju,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},xu(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?vn(v):Nr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Vu(n,a,v,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&ju.enqueueReplaceState(f,f.state,null),Qs(n,s,f,u),Ks(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){f=n.stateNode;var E=n.memoizedProps,I=ar(a,E);f.props=I;var $=f.context,he=a.contextType;v=Nr,typeof he=="object"&&he!==null&&(v=vn(he));var me=a.getDerivedStateFromProps;he=typeof me=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,he||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||$!==v)&&zp(n,f,s,v),pa=!1;var te=n.memoizedState;f.state=te,Qs(n,s,f,u),Ks(),$=n.memoizedState,E||te!==$||pa?(typeof me=="function"&&(Vu(n,a,me,s),$=n.memoizedState),(I=pa||Op(n,a,I,s,te,$,v))?(he||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=$),f.props=s,f.state=$,f.context=v,s=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,yu(e,n),v=n.memoizedProps,he=ar(a,v),f.props=he,me=n.pendingProps,te=f.context,$=a.contextType,I=Nr,typeof $=="object"&&$!==null&&(I=vn($)),E=a.getDerivedStateFromProps,($=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==me||te!==I)&&zp(n,f,s,I),pa=!1,te=n.memoizedState,f.state=te,Qs(n,s,f,u),Ks();var ce=n.memoizedState;v!==me||te!==ce||pa||e!==null&&e.dependencies!==null&&nl(e.dependencies)?(typeof E=="function"&&(Vu(n,a,E,s),ce=n.memoizedState),(he=pa||Op(n,a,he,s,te,ce,I)||e!==null&&e.dependencies!==null&&nl(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,ce,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,ce,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=ce),f.props=s,f.state=ce,f.context=I,s=he):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),s=!1)}return f=s,Sl(e,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&s?(n.child=nr(n,e.child,null,u),n.child=nr(n,null,a,u)):xn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Bi(e,n,u),e}function Kp(e,n,a,s){return Ka(),n.flags|=256,xn(e,n,a,s),n.child}var Yu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zu(e){return{baseLanes:e,cachePool:Fh()}}function Ku(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Yn),e}function Qp(e,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=e!==null&&e.memoizedState===null?!1:(Kt.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,e===null){if(vt){if(u?_a(n):va(),(e=Ht)?(e=rg(e,ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ua!==null?{id:Ei,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=Nh(e),a.return=n,n.child=a,_n=n,Ht=null)):e=null,e===null)throw da(n);return Uf(e)?n.lanes=32:n.lanes=536870912,null}var E=s.children;return s=s.fallback,u?(va(),u=n.mode,E=Ml({mode:"hidden",children:E},u),s=Za(s,u,a,null),E.return=n,s.return=n,E.sibling=s,n.child=E,s=n.child,s.memoizedState=Zu(a),s.childLanes=Ku(e,v,a),n.memoizedState=Yu,no(null,s)):(_a(n),Qu(n,E))}var I=e.memoizedState;if(I!==null&&(E=I.dehydrated,E!==null)){if(f)n.flags&256?(_a(n),n.flags&=-257,n=Ju(e,n,a)):n.memoizedState!==null?(va(),n.child=e.child,n.flags|=128,n=null):(va(),E=s.fallback,u=n.mode,s=Ml({mode:"visible",children:s.children},u),E=Za(E,u,a,null),E.flags|=2,s.return=n,E.return=n,s.sibling=E,n.child=s,nr(n,e.child,null,a),s=n.child,s.memoizedState=Zu(a),s.childLanes=Ku(e,v,a),n.memoizedState=Yu,n=no(null,s));else if(_a(n),Uf(E)){if(v=E.nextSibling&&E.nextSibling.dataset,v)var $=v.dgst;v=$,s=Error(r(419)),s.stack="",s.digest=v,js({value:s,source:null,stack:null}),n=Ju(e,n,a)}else if(sn||Or(e,n,a,!1),v=(a&e.childLanes)!==0,sn||v){if(v=Bt,v!==null&&(s=ws(v,a),s!==0&&s!==I.retryLane))throw I.retryLane=s,Ya(e,s),In(v,e,s),Wu;Lf(E)||Dl(),n=Ju(e,n,a)}else Lf(E)?(n.flags|=192,n.child=e.child,n=null):(e=I.treeContext,Ht=oi(E.nextSibling),_n=n,vt=!0,fa=null,ri=!1,e!==null&&Uh(n,e),n=Qu(n,s.children),n.flags|=4096);return n}return u?(va(),E=s.fallback,u=n.mode,I=e.child,$=I.sibling,s=Di(I,{mode:"hidden",children:s.children}),s.subtreeFlags=I.subtreeFlags&65011712,$!==null?E=Di($,E):(E=Za(E,u,a,null),E.flags|=2),E.return=n,s.return=n,s.sibling=E,n.child=s,no(null,s),s=n.child,E=e.child.memoizedState,E===null?E=Zu(a):(u=E.cachePool,u!==null?(I=an._currentValue,u=u.parent!==I?{parent:I,pool:I}:u):u=Fh(),E={baseLanes:E.baseLanes|a,cachePool:u}),s.memoizedState=E,s.childLanes=Ku(e,v,a),n.memoizedState=Yu,no(e.child,s)):(_a(n),a=e.child,e=a.sibling,a=Di(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(v=n.deletions,v===null?(n.deletions=[e],n.flags|=16):v.push(e)),n.child=a,n.memoizedState=null,a)}function Qu(e,n){return n=Ml({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Ml(e,n){return e=jn(22,e,null,n),e.lanes=0,e}function Ju(e,n,a){return nr(n,e.child,null,a),e=Qu(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Jp(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),hu(e.return,n,a)}function $u(e,n,a,s,u,f){var v=e.memoizedState;v===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function $p(e,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var v=Kt.current,E=(v&2)!==0;if(E?(v=v&1|2,n.flags|=128):v&=1,H(Kt,v),xn(e,n,s,a),s=vt?Vs:0,!E&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Jp(e,a,n);else if(e.tag===19)Jp(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&ul(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),$u(n,!1,u,a,f,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&ul(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}$u(n,!0,a,null,f,s);break;case"together":$u(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function Bi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Sa|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Or(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=Di(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Di(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function ef(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&nl(e)))}function gx(e,n,a){switch(n.tag){case 3:Fe(n,n.stateNode.containerInfo),ha(n,an,e.memoizedState.cache),Ka();break;case 27:case 5:qe(n);break;case 4:Fe(n,n.stateNode.containerInfo);break;case 10:ha(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Tu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(_a(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Qp(e,n,a):(_a(n),e=Bi(e,n,a),e!==null?e.sibling:null);_a(n);break;case 19:var u=(e.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(Or(e,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return $p(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),H(Kt,Kt.current),s)break;return null;case 22:return n.lanes=0,Xp(e,n,a,n.pendingProps);case 24:ha(n,an,e.memoizedState.cache)}return Bi(e,n,a)}function em(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)sn=!0;else{if(!ef(e,a)&&(n.flags&128)===0)return sn=!1,gx(e,n,a);sn=(e.flags&131072)!==0}else sn=!1,vt&&(n.flags&1048576)!==0&&Lh(n,Vs,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=er(n.elementType),n.type=e,typeof e=="function")ru(e)?(s=ar(e,s),n.tag=1,n=Zp(null,n,e,s,a)):(n.tag=0,n=qu(null,n,e,s,a));else{if(e!=null){var u=e.$$typeof;if(u===z){n.tag=11,n=kp(null,n,e,s,a);break e}else if(u===P){n.tag=14,n=Vp(null,n,e,s,a);break e}}throw n=j(e)||e,Error(r(306,n,""))}}return n;case 0:return qu(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=ar(s,n.pendingProps),Zp(e,n,s,u,a);case 3:e:{if(Fe(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,yu(e,n),Qs(n,s,null,a);var v=n.memoizedState;if(s=v.cache,ha(n,an,s),s!==f.cache&&pu(n,[an],a,!0),Ks(),s=v.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Kp(e,n,s,a);break e}else if(s!==u){u=ni(Error(r(424)),n),js(u),n=Kp(e,n,s,a);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ht=oi(e.firstChild),_n=n,vt=!0,fa=null,ri=!0,a=Xh(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ka(),s===u){n=Bi(e,n,a);break e}xn(e,n,s,a)}n=n.child}return n;case 26:return Sl(e,n),e===null?(a=fg(n.type,null,n.pendingProps,null))?n.memoizedState=a:vt||(a=n.type,e=n.pendingProps,s=Il(Me.current).createElement(a),s[$t]=n,s[Mn]=e,yn(s,a,e),Ie(s),n.stateNode=s):n.memoizedState=fg(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return qe(n),e===null&&vt&&(s=n.stateNode=lg(n.type,n.pendingProps,Me.current),_n=n,ri=!0,u=Ht,Aa(n.type)?(Of=u,Ht=oi(s.firstChild)):Ht=u),xn(e,n,n.pendingProps.children,a),Sl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&vt&&((u=s=Ht)&&(s=Wx(s,n.type,n.pendingProps,ri),s!==null?(n.stateNode=s,_n=n,Ht=oi(s.firstChild),ri=!1,u=!0):u=!1),u||da(n)),qe(n),u=n.type,f=n.pendingProps,v=e!==null?e.memoizedProps:null,s=f.children,Cf(u,f)?s=null:v!==null&&Cf(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=wu(e,n,ox,null,null,a),vo._currentValue=u),Sl(e,n),xn(e,n,s,a),n.child;case 6:return e===null&&vt&&((e=a=Ht)&&(a=qx(a,n.pendingProps,ri),a!==null?(n.stateNode=a,_n=n,Ht=null,e=!0):e=!1),e||da(n)),null;case 13:return Qp(e,n,a);case 4:return Fe(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=nr(n,null,s,a):xn(e,n,s,a),n.child;case 11:return kp(e,n,n.type,n.pendingProps,a);case 7:return xn(e,n,n.pendingProps,a),n.child;case 8:return xn(e,n,n.pendingProps.children,a),n.child;case 12:return xn(e,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,ha(n,n.type,s.value),xn(e,n,s.children,a),n.child;case 9:return u=n.type._context,s=n.pendingProps.children,Ja(n),u=vn(u),s=s(u),n.flags|=1,xn(e,n,s,a),n.child;case 14:return Vp(e,n,n.type,n.pendingProps,a);case 15:return jp(e,n,n.type,n.pendingProps,a);case 19:return $p(e,n,a);case 31:return mx(e,n,a);case 22:return Xp(e,n,a,n.pendingProps);case 24:return Ja(n),s=vn(an),e===null?(u=_u(),u===null&&(u=Bt,f=mu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},xu(n),ha(n,an,u)):((e.lanes&a)!==0&&(yu(e,n),Qs(n,null,null,a),Ks()),u=e.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ha(n,an,s)):(s=f.cache,ha(n,an,s),s!==u.cache&&pu(n,[an],a,!0))),xn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ii(e){e.flags|=4}function tf(e,n,a,s,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(wm())e.flags|=8192;else throw tr=sl,vu}else e.flags&=-16777217}function tm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!gg(n))if(wm())e.flags|=8192;else throw tr=sl,vu}function bl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?At():536870912,e.lanes|=n,Wr|=n)}function io(e,n){if(!vt)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Gt(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&65011712,s|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function _x(e,n,a){var s=n.pendingProps;switch(cu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gt(n),null;case 1:return Gt(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Oi(an),Oe(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ur(n)?Ii(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,fu())),Gt(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ii(n),f!==null?(Gt(n),tm(n,f)):(Gt(n),tf(n,u,null,s,a))):f?f!==e.memoizedState?(Ii(n),Gt(n),tm(n,f)):(Gt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&Ii(n),Gt(n),tf(n,u,e,s,a)),null;case 27:if(ft(n),a=Me.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ii(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Gt(n),null}e=Y.current,Ur(n)?Oh(n):(e=lg(u,s,a),n.stateNode=e,Ii(n))}return Gt(n),null;case 5:if(ft(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ii(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Gt(n),null}if(f=Y.current,Ur(n))Oh(n);else{var v=Il(Me.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?v.createElement("select",{is:s.is}):v.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?v.createElement(u,{is:s.is}):v.createElement(u)}}f[$t]=n,f[Mn]=s;e:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break e;for(;v.sibling===null;){if(v.return===null||v.return===n)break e;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;e:switch(yn(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Ii(n)}}return Gt(n),tf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&Ii(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=Me.current,Ur(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,u=_n,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}e[$t]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Qm(e.nodeValue,a)),e||da(n,!0)}else e=Il(e).createTextNode(s),e[$t]=n,n.stateNode=e}return Gt(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=Ur(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[$t]=n}else Ka(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Gt(n),e=!1}else a=fu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Wn(n),n):(Wn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Gt(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Ur(n),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[$t]=n}else Ka(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Gt(n),u=!1}else u=fu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Wn(n),n):(Wn(n),null)}return Wn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),bl(n,n.updateQueue),Gt(n),null);case 4:return Oe(),e===null&&Ef(n.stateNode.containerInfo),Gt(n),null;case 10:return Oi(n.type),Gt(n),null;case 19:if(F(Kt),s=n.memoizedState,s===null)return Gt(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)io(s,!1);else{if(Yt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=ul(e),f!==null){for(n.flags|=128,io(s,!1),e=f.updateQueue,n.updateQueue=e,bl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Ch(a,e),a=a.sibling;return H(Kt,Kt.current&1|2),vt&&Li(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&ve()>Rl&&(n.flags|=128,u=!0,io(s,!1),n.lanes=4194304)}else{if(!u)if(e=ul(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,bl(n,e),io(s,!0),s.tail===null&&s.tailMode==="hidden"&&!f.alternate&&!vt)return Gt(n),null}else 2*ve()-s.renderingStartTime>Rl&&a!==536870912&&(n.flags|=128,u=!0,io(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(e=s.last,e!==null?e.sibling=f:n.child=f,s.last=f)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=ve(),e.sibling=null,a=Kt.current,H(Kt,u?a&1|2:a&1),vt&&Li(n,s.treeForkCount),e):(Gt(n),null);case 22:case 23:return Wn(n),Eu(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Gt(n),n.subtreeFlags&6&&(n.flags|=8192)):Gt(n),a=n.updateQueue,a!==null&&bl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&F($a),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Oi(an),Gt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function vx(e,n){switch(cu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Oi(an),Oe(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return ft(n),null;case 31:if(n.memoizedState!==null){if(Wn(n),n.alternate===null)throw Error(r(340));Ka()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Wn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ka()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return F(Kt),null;case 4:return Oe(),null;case 10:return Oi(n.type),null;case 22:case 23:return Wn(n),Eu(),e!==null&&F($a),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Oi(an),null;case 25:return null;default:return null}}function nm(e,n){switch(cu(n),n.tag){case 3:Oi(an),Oe();break;case 26:case 27:case 5:ft(n);break;case 4:Oe();break;case 31:n.memoizedState!==null&&Wn(n);break;case 13:Wn(n);break;case 19:F(Kt);break;case 10:Oi(n.type);break;case 22:case 23:Wn(n),Eu(),e!==null&&F($a);break;case 24:Oi(an)}}function ao(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&e)===e){s=void 0;var f=a.create,v=a.inst;s=f(),v.destroy=s}a=a.next}while(a!==u)}}catch(E){Ct(n,n.return,E)}}function xa(e,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&e)===e){var v=s.inst,E=v.destroy;if(E!==void 0){v.destroy=void 0,u=n;var I=a,$=E;try{$()}catch(he){Ct(u,I,he)}}}s=s.next}while(s!==f)}}catch(he){Ct(n,n.return,he)}}function im(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{qh(n,a)}catch(s){Ct(e,e.return,s)}}}function am(e,n,a){a.props=ar(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){Ct(e,n,s)}}function ro(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(u){Ct(e,n,u)}}function Ai(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Ct(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ct(e,n,u)}else a.current=null}function rm(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break e;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Ct(e,e.return,u)}}function nf(e,n,a){try{var s=e.stateNode;Hx(s,e.type,a,n),s[Mn]=n}catch(u){Ct(e,e.return,u)}}function sm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Aa(e.type)||e.tag===4}function af(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||sm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Aa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function rf(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ci));else if(s!==4&&(s===27&&Aa(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(rf(e,n,a),e=e.sibling;e!==null;)rf(e,n,a),e=e.sibling}function El(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(s!==4&&(s===27&&Aa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(El(e,n,a),e=e.sibling;e!==null;)El(e,n,a),e=e.sibling}function om(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);yn(n,s,a),n[$t]=e,n[Mn]=a}catch(f){Ct(e,e.return,f)}}var Fi=!1,on=!1,sf=!1,lm=typeof WeakSet=="function"?WeakSet:Set,pn=null;function xx(e,n){if(e=e.containerInfo,wf=Xl,e=yh(e),Jc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var u=s.anchorOffset,f=s.focusNode;s=s.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var v=0,E=-1,I=-1,$=0,he=0,me=e,te=null;t:for(;;){for(var ce;me!==a||u!==0&&me.nodeType!==3||(E=v+u),me!==f||s!==0&&me.nodeType!==3||(I=v+s),me.nodeType===3&&(v+=me.nodeValue.length),(ce=me.firstChild)!==null;)te=me,me=ce;for(;;){if(me===e)break t;if(te===a&&++$===u&&(E=v),te===f&&++he===s&&(I=v),(ce=me.nextSibling)!==null)break;me=te,te=me.parentNode}me=ce}a=E===-1||I===-1?null:{start:E,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(Rf={focusedElem:e,selectionRange:a},Xl=!1,pn=n;pn!==null;)if(n=pn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,pn=e;else for(;pn!==null;){switch(n=pn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,s=a.stateNode;try{var Le=ar(a.type,u);e=s.getSnapshotBeforeUpdate(Le,f),s.__reactInternalSnapshotBeforeUpdate=e}catch(Qe){Ct(a,a.return,Qe)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Df(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Df(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,pn=e;break}pn=n.return}}function cm(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Gi(e,a),s&4&&ao(5,a);break;case 1:if(Gi(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(v){Ct(a,a.return,v)}else{var u=ar(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(v){Ct(a,a.return,v)}}s&64&&im(a),s&512&&ro(a,a.return);break;case 3:if(Gi(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{qh(e,n)}catch(v){Ct(a,a.return,v)}}break;case 27:n===null&&s&4&&om(a);case 26:case 5:Gi(e,a),n===null&&s&4&&rm(a),s&512&&ro(a,a.return);break;case 12:Gi(e,a);break;case 31:Gi(e,a),s&4&&dm(e,a);break;case 13:Gi(e,a),s&4&&hm(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Rx.bind(null,a),Yx(e,a))));break;case 22:if(s=a.memoizedState!==null||Fi,!s){n=n!==null&&n.memoizedState!==null||on,u=Fi;var f=on;Fi=s,(on=n)&&!f?ki(e,a,(a.subtreeFlags&8772)!==0):Gi(e,a),Fi=u,on=f}break;case 30:break;default:Gi(e,a)}}function um(e){var n=e.alternate;n!==null&&(e.alternate=null,um(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ae(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var jt=null,On=!1;function Hi(e,n,a){for(a=a.child;a!==null;)fm(e,n,a),a=a.sibling}function fm(e,n,a){if(De&&typeof De.onCommitFiberUnmount=="function")try{De.onCommitFiberUnmount(Je,a)}catch{}switch(a.tag){case 26:on||Ai(a,n),Hi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:on||Ai(a,n);var s=jt,u=On;Aa(a.type)&&(jt=a.stateNode,On=!1),Hi(e,n,a),mo(a.stateNode),jt=s,On=u;break;case 5:on||Ai(a,n);case 6:if(s=jt,u=On,jt=null,Hi(e,n,a),jt=s,On=u,jt!==null)if(On)try{(jt.nodeType===9?jt.body:jt.nodeName==="HTML"?jt.ownerDocument.body:jt).removeChild(a.stateNode)}catch(f){Ct(a,n,f)}else try{jt.removeChild(a.stateNode)}catch(f){Ct(a,n,f)}break;case 18:jt!==null&&(On?(e=jt,ig(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),es(e)):ig(jt,a.stateNode));break;case 4:s=jt,u=On,jt=a.stateNode.containerInfo,On=!0,Hi(e,n,a),jt=s,On=u;break;case 0:case 11:case 14:case 15:xa(2,a,n),on||xa(4,a,n),Hi(e,n,a);break;case 1:on||(Ai(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&am(a,n,s)),Hi(e,n,a);break;case 21:Hi(e,n,a);break;case 22:on=(s=on)||a.memoizedState!==null,Hi(e,n,a),on=s;break;default:Hi(e,n,a)}}function dm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{es(e)}catch(a){Ct(n,n.return,a)}}}function hm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{es(e)}catch(a){Ct(n,n.return,a)}}function yx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new lm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new lm),n;default:throw Error(r(435,e.tag))}}function Tl(e,n){var a=yx(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=Cx.bind(null,e,s);s.then(u,u)}})}function zn(e,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s],f=e,v=n,E=v;e:for(;E!==null;){switch(E.tag){case 27:if(Aa(E.type)){jt=E.stateNode,On=!1;break e}break;case 5:jt=E.stateNode,On=!1;break e;case 3:case 4:jt=E.stateNode.containerInfo,On=!0;break e}E=E.return}if(jt===null)throw Error(r(160));fm(f,v,u),jt=null,On=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)pm(n,e),n=n.sibling}var mi=null;function pm(e,n){var a=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:zn(n,e),Pn(e),s&4&&(xa(3,e,e.return),ao(3,e),xa(5,e,e.return));break;case 1:zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),s&64&&Fi&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var u=mi;if(zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),s&4){var f=a!==null?a.memoizedState:null;if(s=e.memoizedState,a===null)if(s===null)if(e.stateNode===null){e:{s=e.type,a=e.memoizedProps,u=u.ownerDocument||u;t:switch(s){case"title":f=u.getElementsByTagName("title")[0],(!f||f[le]||f[$t]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(s),u.head.insertBefore(f,u.querySelector("head > title"))),yn(f,s,a),f[$t]=e,Ie(f),s=f;break e;case"link":var v=pg("link","href",u).get(s+(a.href||""));if(v){for(var E=0;E<v.length;E++)if(f=v[E],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){v.splice(E,1);break t}}f=u.createElement(s),yn(f,s,a),u.head.appendChild(f);break;case"meta":if(v=pg("meta","content",u).get(s+(a.content||""))){for(E=0;E<v.length;E++)if(f=v[E],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){v.splice(E,1);break t}}f=u.createElement(s),yn(f,s,a),u.head.appendChild(f);break;default:throw Error(r(468,s))}f[$t]=e,Ie(f),s=f}e.stateNode=s}else mg(u,e.type,e.stateNode);else e.stateNode=hg(u,s,e.memoizedProps);else f!==s?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,s===null?mg(u,e.type,e.stateNode):hg(u,s,e.memoizedProps)):s===null&&e.stateNode!==null&&nf(e,e.memoizedProps,a.memoizedProps)}break;case 27:zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),a!==null&&s&4&&nf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),e.flags&32){u=e.stateNode;try{br(u,"")}catch(Le){Ct(e,e.return,Le)}}s&4&&e.stateNode!=null&&(u=e.memoizedProps,nf(e,u,a!==null?a.memoizedProps:u)),s&1024&&(sf=!0);break;case 6:if(zn(n,e),Pn(e),s&4){if(e.stateNode===null)throw Error(r(162));s=e.memoizedProps,a=e.stateNode;try{a.nodeValue=s}catch(Le){Ct(e,e.return,Le)}}break;case 3:if(Gl=null,u=mi,mi=Fl(n.containerInfo),zn(n,e),mi=u,Pn(e),s&4&&a!==null&&a.memoizedState.isDehydrated)try{es(n.containerInfo)}catch(Le){Ct(e,e.return,Le)}sf&&(sf=!1,mm(e));break;case 4:s=mi,mi=Fl(e.stateNode.containerInfo),zn(n,e),Pn(e),mi=s;break;case 12:zn(n,e),Pn(e);break;case 31:zn(n,e),Pn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Tl(e,s)));break;case 13:zn(n,e),Pn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(wl=ve()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Tl(e,s)));break;case 22:u=e.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,$=Fi,he=on;if(Fi=$||u,on=he||I,zn(n,e),on=he,Fi=$,Pn(e),s&8192)e:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||I||Fi||on||rr(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(f=I.stateNode,u)v=f.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none";else{E=I.stateNode;var me=I.memoizedProps.style,te=me!=null&&me.hasOwnProperty("display")?me.display:null;E.style.display=te==null||typeof te=="boolean"?"":(""+te).trim()}}catch(Le){Ct(I,I.return,Le)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=u?"":I.memoizedProps}catch(Le){Ct(I,I.return,Le)}}}else if(n.tag===18){if(a===null){I=n;try{var ce=I.stateNode;u?ag(ce,!0):ag(I.stateNode,!1)}catch(Le){Ct(I,I.return,Le)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=e.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,Tl(e,a))));break;case 19:zn(n,e),Pn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Tl(e,s)));break;case 30:break;case 21:break;default:zn(n,e),Pn(e)}}function Pn(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(sm(s)){a=s;break}s=s.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=af(e);El(e,f,u);break;case 5:var v=a.stateNode;a.flags&32&&(br(v,""),a.flags&=-33);var E=af(e);El(e,E,v);break;case 3:case 4:var I=a.stateNode.containerInfo,$=af(e);rf(e,$,I);break;default:throw Error(r(161))}}catch(he){Ct(e,e.return,he)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function mm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;mm(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Gi(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)cm(e,n.alternate,n),n=n.sibling}function rr(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:xa(4,n,n.return),rr(n);break;case 1:Ai(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&am(n,n.return,a),rr(n);break;case 27:mo(n.stateNode);case 26:case 5:Ai(n,n.return),rr(n);break;case 22:n.memoizedState===null&&rr(n);break;case 30:rr(n);break;default:rr(n)}e=e.sibling}}function ki(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,u=e,f=n,v=f.flags;switch(f.tag){case 0:case 11:case 15:ki(u,f,a),ao(4,f);break;case 1:if(ki(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch($){Ct(s,s.return,$)}if(s=f,u=s.updateQueue,u!==null){var E=s.stateNode;try{var I=u.shared.hiddenCallbacks;if(I!==null)for(u.shared.hiddenCallbacks=null,u=0;u<I.length;u++)Wh(I[u],E)}catch($){Ct(s,s.return,$)}}a&&v&64&&im(f),ro(f,f.return);break;case 27:om(f);case 26:case 5:ki(u,f,a),a&&s===null&&v&4&&rm(f),ro(f,f.return);break;case 12:ki(u,f,a);break;case 31:ki(u,f,a),a&&v&4&&dm(u,f);break;case 13:ki(u,f,a),a&&v&4&&hm(u,f);break;case 22:f.memoizedState===null&&ki(u,f,a),ro(f,f.return);break;case 30:break;default:ki(u,f,a)}n=n.sibling}}function of(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Xs(a))}function lf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xs(e))}function gi(e,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)gm(e,n,a,s),n=n.sibling}function gm(e,n,a,s){var u=n.flags;switch(n.tag){case 0:case 11:case 15:gi(e,n,a,s),u&2048&&ao(9,n);break;case 1:gi(e,n,a,s);break;case 3:gi(e,n,a,s),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xs(e)));break;case 12:if(u&2048){gi(e,n,a,s),e=n.stateNode;try{var f=n.memoizedProps,v=f.id,E=f.onPostCommit;typeof E=="function"&&E(v,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(I){Ct(n,n.return,I)}}else gi(e,n,a,s);break;case 31:gi(e,n,a,s);break;case 13:gi(e,n,a,s);break;case 23:break;case 22:f=n.stateNode,v=n.alternate,n.memoizedState!==null?f._visibility&2?gi(e,n,a,s):so(e,n):f._visibility&2?gi(e,n,a,s):(f._visibility|=2,Vr(e,n,a,s,(n.subtreeFlags&10256)!==0||!1)),u&2048&&of(v,n);break;case 24:gi(e,n,a,s),u&2048&&lf(n.alternate,n);break;default:gi(e,n,a,s)}}function Vr(e,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,v=n,E=a,I=s,$=v.flags;switch(v.tag){case 0:case 11:case 15:Vr(f,v,E,I,u),ao(8,v);break;case 23:break;case 22:var he=v.stateNode;v.memoizedState!==null?he._visibility&2?Vr(f,v,E,I,u):so(f,v):(he._visibility|=2,Vr(f,v,E,I,u)),u&&$&2048&&of(v.alternate,v);break;case 24:Vr(f,v,E,I,u),u&&$&2048&&lf(v.alternate,v);break;default:Vr(f,v,E,I,u)}n=n.sibling}}function so(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,u=s.flags;switch(s.tag){case 22:so(a,s),u&2048&&of(s.alternate,s);break;case 24:so(a,s),u&2048&&lf(s.alternate,s);break;default:so(a,s)}n=n.sibling}}var oo=8192;function jr(e,n,a){if(e.subtreeFlags&oo)for(e=e.child;e!==null;)_m(e,n,a),e=e.sibling}function _m(e,n,a){switch(e.tag){case 26:jr(e,n,a),e.flags&oo&&e.memoizedState!==null&&sy(a,mi,e.memoizedState,e.memoizedProps);break;case 5:jr(e,n,a);break;case 3:case 4:var s=mi;mi=Fl(e.stateNode.containerInfo),jr(e,n,a),mi=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=oo,oo=16777216,jr(e,n,a),oo=s):jr(e,n,a));break;default:jr(e,n,a)}}function vm(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function lo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];pn=s,ym(s,e)}vm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xm(e),e=e.sibling}function xm(e){switch(e.tag){case 0:case 11:case 15:lo(e),e.flags&2048&&xa(9,e,e.return);break;case 3:lo(e);break;case 12:lo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Al(e)):lo(e);break;default:lo(e)}}function Al(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];pn=s,ym(s,e)}vm(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:xa(8,n,n.return),Al(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Al(n));break;default:Al(n)}e=e.sibling}}function ym(e,n){for(;pn!==null;){var a=pn;switch(a.tag){case 0:case 11:case 15:xa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Xs(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,pn=s;else e:for(a=e;pn!==null;){s=pn;var u=s.sibling,f=s.return;if(um(s),s===a){pn=null;break e}if(u!==null){u.return=f,pn=u;break e}pn=f}}}var Sx={getCacheForType:function(e){var n=vn(an),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return vn(an).controller.signal}},Mx=typeof WeakMap=="function"?WeakMap:Map,Mt=0,Bt=null,ht=null,mt=0,Rt=0,qn=null,ya=!1,Xr=!1,cf=!1,Vi=0,Yt=0,Sa=0,sr=0,uf=0,Yn=0,Wr=0,co=null,Bn=null,ff=!1,wl=0,Sm=0,Rl=1/0,Cl=null,Ma=null,cn=0,ba=null,qr=null,ji=0,df=0,hf=null,Mm=null,uo=0,pf=null;function Zn(){return(Mt&2)!==0&&mt!==0?mt&-mt:U.T!==null?yf():Cs()}function bm(){if(Yn===0)if((mt&536870912)===0||vt){var e=k;k<<=1,(k&3932160)===0&&(k=262144),Yn=e}else Yn=536870912;return e=Xn.current,e!==null&&(e.flags|=32),Yn}function In(e,n,a){(e===Bt&&(Rt===2||Rt===9)||e.cancelPendingCommit!==null)&&(Yr(e,0),Ea(e,mt,Yn,!1)),Zt(e,a),((Mt&2)===0||e!==Bt)&&(e===Bt&&((Mt&2)===0&&(sr|=a),Yt===4&&Ea(e,mt,Yn,!1)),wi(e))}function Em(e,n,a){if((Mt&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ve(e,n),u=s?Tx(e,n):gf(e,n,!0),f=s;do{if(u===0){Xr&&!s&&Ea(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!bx(a)){u=gf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var v=0;else v=e.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;e:{var E=e;u=co;var I=E.current.memoizedState.isDehydrated;if(I&&(Yr(E,v).flags|=256),v=gf(E,v,!1),v!==2){if(cf&&!I){E.errorRecoveryDisabledLanes|=f,sr|=f,u=4;break e}f=Bn,Bn=u,f!==null&&(Bn===null?Bn=f:Bn.push.apply(Bn,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){Yr(e,0),Ea(e,n,0,!0);break}e:{switch(s=e,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Ea(s,n,Yn,!ya);break e;case 2:Bn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=wl+300-ve(),10<u)){if(Ea(s,n,Yn,!ya),Ke(s,0,!0)!==0)break e;ji=n,s.timeoutHandle=tg(Tm.bind(null,s,a,Bn,Cl,ff,n,Yn,sr,Wr,ya,f,"Throttled",-0,0),u);break e}Tm(s,a,Bn,Cl,ff,n,Yn,sr,Wr,ya,f,null,-0,0)}}break}while(!0);wi(e)}function Tm(e,n,a,s,u,f,v,E,I,$,he,me,te,ce){if(e.timeoutHandle=-1,me=n.subtreeFlags,me&8192||(me&16785408)===16785408){me={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ci},_m(n,f,me);var Le=(f&62914560)===f?wl-ve():(f&4194048)===f?Sm-ve():0;if(Le=oy(me,Le),Le!==null){ji=f,e.cancelPendingCommit=Le(Um.bind(null,e,n,f,a,s,u,v,E,I,he,me,null,te,ce)),Ea(e,f,v,!$);return}}Um(e,n,f,a,s,u,v,E,I)}function bx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!Vn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ea(e,n,a,s){n&=~uf,n&=~sr,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var u=n;0<u;){var f=31-Xe(u),v=1<<f;s[f]=-1,u&=~v}a!==0&&hn(e,a,n)}function Nl(){return(Mt&6)===0?(fo(0),!1):!0}function mf(){if(ht!==null){if(Rt===0)var e=ht.return;else e=ht,Ui=Qa=null,Nu(e),Ir=null,qs=0,e=ht;for(;e!==null;)nm(e.alternate,e),e=e.return;ht=null}}function Yr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Vx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ji=0,mf(),Bt=e,ht=a=Di(e.current,null),mt=n,Rt=0,qn=null,ya=!1,Xr=Ve(e,n),cf=!1,Wr=Yn=uf=sr=Sa=Yt=0,Bn=co=null,ff=!1,(n&8)!==0&&(n|=n&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=n;0<s;){var u=31-Xe(s),f=1<<u;n|=e[u],s&=~f}return Vi=n,Qo(),a}function Am(e,n){at=null,U.H=to,n===Br||n===rl?(n=kh(),Rt=3):n===vu?(n=kh(),Rt=4):Rt=n===Wu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,qn=n,ht===null&&(Yt=1,xl(e,ni(n,e.current)))}function wm(){var e=Xn.current;return e===null?!0:(mt&4194048)===mt?si===null:(mt&62914560)===mt||(mt&536870912)!==0?e===si:!1}function Rm(){var e=U.H;return U.H=to,e===null?to:e}function Cm(){var e=U.A;return U.A=Sx,e}function Dl(){Yt=4,ya||(mt&4194048)!==mt&&Xn.current!==null||(Xr=!0),(Sa&134217727)===0&&(sr&134217727)===0||Bt===null||Ea(Bt,mt,Yn,!1)}function gf(e,n,a){var s=Mt;Mt|=2;var u=Rm(),f=Cm();(Bt!==e||mt!==n)&&(Cl=null,Yr(e,n)),n=!1;var v=Yt;e:do try{if(Rt!==0&&ht!==null){var E=ht,I=qn;switch(Rt){case 8:mf(),v=6;break e;case 3:case 2:case 9:case 6:Xn.current===null&&(n=!0);var $=Rt;if(Rt=0,qn=null,Zr(e,E,I,$),a&&Xr){v=0;break e}break;default:$=Rt,Rt=0,qn=null,Zr(e,E,I,$)}}Ex(),v=Yt;break}catch(he){Am(e,he)}while(!0);return n&&e.shellSuspendCounter++,Ui=Qa=null,Mt=s,U.H=u,U.A=f,ht===null&&(Bt=null,mt=0,Qo()),v}function Ex(){for(;ht!==null;)Nm(ht)}function Tx(e,n){var a=Mt;Mt|=2;var s=Rm(),u=Cm();Bt!==e||mt!==n?(Cl=null,Rl=ve()+500,Yr(e,n)):Xr=Ve(e,n);e:do try{if(Rt!==0&&ht!==null){n=ht;var f=qn;t:switch(Rt){case 1:Rt=0,qn=null,Zr(e,n,f,1);break;case 2:case 9:if(Hh(f)){Rt=0,qn=null,Dm(n);break}n=function(){Rt!==2&&Rt!==9||Bt!==e||(Rt=7),wi(e)},f.then(n,n);break e;case 3:Rt=7;break e;case 4:Rt=5;break e;case 7:Hh(f)?(Rt=0,qn=null,Dm(n)):(Rt=0,qn=null,Zr(e,n,f,7));break;case 5:var v=null;switch(ht.tag){case 26:v=ht.memoizedState;case 5:case 27:var E=ht;if(v?gg(v):E.stateNode.complete){Rt=0,qn=null;var I=E.sibling;if(I!==null)ht=I;else{var $=E.return;$!==null?(ht=$,Ll($)):ht=null}break t}}Rt=0,qn=null,Zr(e,n,f,5);break;case 6:Rt=0,qn=null,Zr(e,n,f,6);break;case 8:mf(),Yt=6;break e;default:throw Error(r(462))}}Ax();break}catch(he){Am(e,he)}while(!0);return Ui=Qa=null,U.H=s,U.A=u,Mt=a,ht!==null?0:(Bt=null,mt=0,Qo(),Yt)}function Ax(){for(;ht!==null&&!Se();)Nm(ht)}function Nm(e){var n=em(e.alternate,e,Vi);e.memoizedProps=e.pendingProps,n===null?Ll(e):ht=n}function Dm(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Yp(a,n,n.pendingProps,n.type,void 0,mt);break;case 11:n=Yp(a,n,n.pendingProps,n.type.render,n.ref,mt);break;case 5:Nu(n);default:nm(a,n),n=ht=Ch(n,Vi),n=em(a,n,Vi)}e.memoizedProps=e.pendingProps,n===null?Ll(e):ht=n}function Zr(e,n,a,s){Ui=Qa=null,Nu(n),Ir=null,qs=0;var u=n.return;try{if(px(e,u,n,a,mt)){Yt=1,xl(e,ni(a,e.current)),ht=null;return}}catch(f){if(u!==null)throw ht=u,f;Yt=1,xl(e,ni(a,e.current)),ht=null;return}n.flags&32768?(vt||s===1?e=!0:Xr||(mt&536870912)!==0?e=!1:(ya=e=!0,(s===2||s===9||s===3||s===6)&&(s=Xn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Lm(n,e)):Ll(n)}function Ll(e){var n=e;do{if((n.flags&32768)!==0){Lm(n,ya);return}e=n.return;var a=_x(n.alternate,n,Vi);if(a!==null){ht=a;return}if(n=n.sibling,n!==null){ht=n;return}ht=n=e}while(n!==null);Yt===0&&(Yt=5)}function Lm(e,n){do{var a=vx(e.alternate,e);if(a!==null){a.flags&=32767,ht=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){ht=e;return}ht=e=a}while(e!==null);Yt=6,ht=null}function Um(e,n,a,s,u,f,v,E,I){e.cancelPendingCommit=null;do Ul();while(cn!==0);if((Mt&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=iu,Dt(e,a,f,v,E,I),e===Bt&&(ht=Bt=null,mt=0),qr=n,ba=e,ji=a,df=f,hf=u,Mm=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Nx(Ye,function(){return Im(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=U.T,U.T=null,u=X.p,X.p=2,v=Mt,Mt|=4;try{xx(e,n,a)}finally{Mt=v,X.p=u,U.T=s}}cn=1,Om(),zm(),Pm()}}function Om(){if(cn===1){cn=0;var e=ba,n=qr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=U.T,U.T=null;var s=X.p;X.p=2;var u=Mt;Mt|=4;try{pm(n,e);var f=Rf,v=yh(e.containerInfo),E=f.focusedElem,I=f.selectionRange;if(v!==E&&E&&E.ownerDocument&&xh(E.ownerDocument.documentElement,E)){if(I!==null&&Jc(E)){var $=I.start,he=I.end;if(he===void 0&&(he=$),"selectionStart"in E)E.selectionStart=$,E.selectionEnd=Math.min(he,E.value.length);else{var me=E.ownerDocument||document,te=me&&me.defaultView||window;if(te.getSelection){var ce=te.getSelection(),Le=E.textContent.length,Qe=Math.min(I.start,Le),Ot=I.end===void 0?Qe:Math.min(I.end,Le);!ce.extend&&Qe>Ot&&(v=Ot,Ot=Qe,Qe=v);var q=vh(E,Qe),V=vh(E,Ot);if(q&&V&&(ce.rangeCount!==1||ce.anchorNode!==q.node||ce.anchorOffset!==q.offset||ce.focusNode!==V.node||ce.focusOffset!==V.offset)){var Q=me.createRange();Q.setStart(q.node,q.offset),ce.removeAllRanges(),Qe>Ot?(ce.addRange(Q),ce.extend(V.node,V.offset)):(Q.setEnd(V.node,V.offset),ce.addRange(Q))}}}}for(me=[],ce=E;ce=ce.parentNode;)ce.nodeType===1&&me.push({element:ce,left:ce.scrollLeft,top:ce.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<me.length;E++){var pe=me[E];pe.element.scrollLeft=pe.left,pe.element.scrollTop=pe.top}}Xl=!!wf,Rf=wf=null}finally{Mt=u,X.p=s,U.T=a}}e.current=n,cn=2}}function zm(){if(cn===2){cn=0;var e=ba,n=qr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=U.T,U.T=null;var s=X.p;X.p=2;var u=Mt;Mt|=4;try{cm(e,n.alternate,n)}finally{Mt=u,X.p=s,U.T=a}}cn=3}}function Pm(){if(cn===4||cn===3){cn=0,ye();var e=ba,n=qr,a=ji,s=Mm;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?cn=5:(cn=0,qr=ba=null,Bm(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ma=null),aa(a),n=n.stateNode,De&&typeof De.onCommitFiberRoot=="function")try{De.onCommitFiberRoot(Je,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=U.T,u=X.p,X.p=2,U.T=null;try{for(var f=e.onRecoverableError,v=0;v<s.length;v++){var E=s[v];f(E.value,{componentStack:E.stack})}}finally{U.T=n,X.p=u}}(ji&3)!==0&&Ul(),wi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===pf?uo++:(uo=0,pf=e):uo=0,fo(0)}}function Bm(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Xs(n)))}function Ul(){return Om(),zm(),Pm(),Im()}function Im(){if(cn!==5)return!1;var e=ba,n=df;df=0;var a=aa(ji),s=U.T,u=X.p;try{X.p=32>a?32:a,U.T=null,a=hf,hf=null;var f=ba,v=ji;if(cn=0,qr=ba=null,ji=0,(Mt&6)!==0)throw Error(r(331));var E=Mt;if(Mt|=4,xm(f.current),gm(f,f.current,v,a),Mt=E,fo(0,!1),De&&typeof De.onPostCommitFiberRoot=="function")try{De.onPostCommitFiberRoot(Je,f)}catch{}return!0}finally{X.p=u,U.T=s,Bm(e,n)}}function Fm(e,n,a){n=ni(a,n),n=Xu(e.stateNode,n,2),e=ga(e,n,2),e!==null&&(Zt(e,2),wi(e))}function Ct(e,n,a){if(e.tag===3)Fm(e,e,a);else for(;n!==null;){if(n.tag===3){Fm(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ma===null||!Ma.has(s))){e=ni(a,e),a=Hp(2),s=ga(n,a,2),s!==null&&(Gp(a,s,n,e),Zt(s,2),wi(s));break}}n=n.return}}function _f(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new Mx;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(cf=!0,u.add(a),e=wx.bind(null,e,n,a),n.then(e,e))}function wx(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Bt===e&&(mt&a)===a&&(Yt===4||Yt===3&&(mt&62914560)===mt&&300>ve()-wl?(Mt&2)===0&&Yr(e,0):uf|=a,Wr===mt&&(Wr=0)),wi(e)}function Hm(e,n){n===0&&(n=At()),e=Ya(e,n),e!==null&&(Zt(e,n),wi(e))}function Rx(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Hm(e,a)}function Cx(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Hm(e,a)}function Nx(e,n){return w(e,n)}var Ol=null,Kr=null,vf=!1,zl=!1,xf=!1,Ta=0;function wi(e){e!==Kr&&e.next===null&&(Kr===null?Ol=Kr=e:Kr=Kr.next=e),zl=!0,vf||(vf=!0,Lx())}function fo(e,n){if(!xf&&zl){xf=!0;do for(var a=!1,s=Ol;s!==null;){if(e!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var v=s.suspendedLanes,E=s.pingedLanes;f=(1<<31-Xe(42|e)+1)-1,f&=u&~(v&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,jm(s,f))}else f=mt,f=Ke(s,s===Bt?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Ve(s,f)||(a=!0,jm(s,f));s=s.next}while(a);xf=!1}}function Dx(){Gm()}function Gm(){zl=vf=!1;var e=0;Ta!==0&&kx()&&(e=Ta);for(var n=ve(),a=null,s=Ol;s!==null;){var u=s.next,f=km(s,n);f===0?(s.next=null,a===null?Ol=u:a.next=u,u===null&&(Kr=a)):(a=s,(e!==0||(f&3)!==0)&&(zl=!0)),s=u}cn!==0&&cn!==5||fo(e),Ta!==0&&(Ta=0)}function km(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var v=31-Xe(f),E=1<<v,I=u[v];I===-1?((E&a)===0||(E&s)!==0)&&(u[v]=Nt(E,n)):I<=n&&(e.expiredLanes|=E),f&=~E}if(n=Bt,a=mt,a=Ke(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(Rt===2||Rt===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&re(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ve(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&re(s),aa(a)){case 2:case 8:a=Ue;break;case 32:a=Ye;break;case 268435456:a=xe;break;default:a=Ye}return s=Vm.bind(null,e),a=w(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&re(s),e.callbackPriority=2,e.callbackNode=null,2}function Vm(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Ul()&&e.callbackNode!==a)return null;var s=mt;return s=Ke(e,e===Bt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(Em(e,s,n),km(e,ve()),e.callbackNode!=null&&e.callbackNode===a?Vm.bind(null,e):null)}function jm(e,n){if(Ul())return null;Em(e,n,!0)}function Lx(){jx(function(){(Mt&6)!==0?w(Re,Dx):Gm()})}function yf(){if(Ta===0){var e=zr;e===0&&(e=Ee,Ee<<=1,(Ee&261888)===0&&(Ee=256)),Ta=e}return Ta}function Xm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Vo(""+e)}function Wm(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Ux(e,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=Xm((u[Mn]||null).action),v=s.submitter;v&&(n=(n=v[Mn]||null)?Xm(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var E=new qo("action","action",null,s,u);e.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ta!==0){var I=v?Wm(u,v):new FormData(u);Fu(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(E.preventDefault(),I=v?Wm(u,v):new FormData(u),Fu(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var Sf=0;Sf<nu.length;Sf++){var Mf=nu[Sf],Ox=Mf.toLowerCase(),zx=Mf[0].toUpperCase()+Mf.slice(1);pi(Ox,"on"+zx)}pi(bh,"onAnimationEnd"),pi(Eh,"onAnimationIteration"),pi(Th,"onAnimationStart"),pi("dblclick","onDoubleClick"),pi("focusin","onFocus"),pi("focusout","onBlur"),pi(Qv,"onTransitionRun"),pi(Jv,"onTransitionStart"),pi($v,"onTransitionCancel"),pi(Ah,"onTransitionEnd"),en("onMouseEnter",["mouseout","mouseover"]),en("onMouseLeave",["mouseout","mouseover"]),en("onPointerEnter",["pointerout","pointerover"]),en("onPointerLeave",["pointerout","pointerover"]),wt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wt("onBeforeInput",["compositionend","keypress","textInput","paste"]),wt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Px=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ho));function qm(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],u=s.event;s=s.listeners;e:{var f=void 0;if(n)for(var v=s.length-1;0<=v;v--){var E=s[v],I=E.instance,$=E.currentTarget;if(E=E.listener,I!==f&&u.isPropagationStopped())break e;f=E,u.currentTarget=$;try{f(u)}catch(he){Ko(he)}u.currentTarget=null,f=I}else for(v=0;v<s.length;v++){if(E=s[v],I=E.instance,$=E.currentTarget,E=E.listener,I!==f&&u.isPropagationStopped())break e;f=E,u.currentTarget=$;try{f(u)}catch(he){Ko(he)}u.currentTarget=null,f=I}}}}function pt(e,n){var a=n[Ns];a===void 0&&(a=n[Ns]=new Set);var s=e+"__bubble";a.has(s)||(Ym(n,e,2,!1),a.add(s))}function bf(e,n,a){var s=0;n&&(s|=4),Ym(a,e,s,n)}var Pl="_reactListening"+Math.random().toString(36).slice(2);function Ef(e){if(!e[Pl]){e[Pl]=!0,et.forEach(function(a){a!=="selectionchange"&&(Px.has(a)||bf(a,!1,e),bf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Pl]||(n[Pl]=!0,bf("selectionchange",!1,n))}}function Ym(e,n,a,s){switch(bg(n)){case 2:var u=uy;break;case 8:u=fy;break;default:u=Ff}a=u.bind(null,n,a,e),u=void 0,!Vc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Tf(e,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var v=s.tag;if(v===3||v===4){var E=s.stateNode.containerInfo;if(E===u)break;if(v===4)for(v=s.return;v!==null;){var I=v.tag;if((I===3||I===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;E!==null;){if(v=Ce(E),v===null)return;if(I=v.tag,I===5||I===6||I===26||I===27){s=f=v;continue e}E=E.parentNode}}s=s.return}$d(function(){var $=f,he=Gc(a),me=[];e:{var te=wh.get(e);if(te!==void 0){var ce=qo,Le=e;switch(e){case"keypress":if(Xo(a)===0)break e;case"keydown":case"keyup":ce=Cv;break;case"focusin":Le="focus",ce=qc;break;case"focusout":Le="blur",ce=qc;break;case"beforeblur":case"afterblur":ce=qc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=nh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=_v;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=Lv;break;case bh:case Eh:case Th:ce=yv;break;case Ah:ce=Ov;break;case"scroll":case"scrollend":ce=mv;break;case"wheel":ce=Pv;break;case"copy":case"cut":case"paste":ce=Mv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=ah;break;case"toggle":case"beforetoggle":ce=Iv}var Qe=(n&4)!==0,Ot=!Qe&&(e==="scroll"||e==="scrollend"),q=Qe?te!==null?te+"Capture":null:te;Qe=[];for(var V=$,Q;V!==null;){var pe=V;if(Q=pe.stateNode,pe=pe.tag,pe!==5&&pe!==26&&pe!==27||Q===null||q===null||(pe=Os(V,q),pe!=null&&Qe.push(po(V,pe,Q))),Ot)break;V=V.return}0<Qe.length&&(te=new ce(te,Le,null,a,he),me.push({event:te,listeners:Qe}))}}if((n&7)===0){e:{if(te=e==="mouseover"||e==="pointerover",ce=e==="mouseout"||e==="pointerout",te&&a!==Hc&&(Le=a.relatedTarget||a.fromElement)&&(Ce(Le)||Le[ra]))break e;if((ce||te)&&(te=he.window===he?he:(te=he.ownerDocument)?te.defaultView||te.parentWindow:window,ce?(Le=a.relatedTarget||a.toElement,ce=$,Le=Le?Ce(Le):null,Le!==null&&(Ot=c(Le),Qe=Le.tag,Le!==Ot||Qe!==5&&Qe!==27&&Qe!==6)&&(Le=null)):(ce=null,Le=$),ce!==Le)){if(Qe=nh,pe="onMouseLeave",q="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(Qe=ah,pe="onPointerLeave",q="onPointerEnter",V="pointer"),Ot=ce==null?te:We(ce),Q=Le==null?te:We(Le),te=new Qe(pe,V+"leave",ce,a,he),te.target=Ot,te.relatedTarget=Q,pe=null,Ce(he)===$&&(Qe=new Qe(q,V+"enter",Le,a,he),Qe.target=Q,Qe.relatedTarget=Ot,pe=Qe),Ot=pe,ce&&Le)t:{for(Qe=Bx,q=ce,V=Le,Q=0,pe=q;pe;pe=Qe(pe))Q++;pe=0;for(var je=V;je;je=Qe(je))pe++;for(;0<Q-pe;)q=Qe(q),Q--;for(;0<pe-Q;)V=Qe(V),pe--;for(;Q--;){if(q===V||V!==null&&q===V.alternate){Qe=q;break t}q=Qe(q),V=Qe(V)}Qe=null}else Qe=null;ce!==null&&Zm(me,te,ce,Qe,!1),Le!==null&&Ot!==null&&Zm(me,Ot,Le,Qe,!0)}}e:{if(te=$?We($):window,ce=te.nodeName&&te.nodeName.toLowerCase(),ce==="select"||ce==="input"&&te.type==="file")var xt=dh;else if(uh(te))if(hh)xt=Yv;else{xt=Wv;var Pe=Xv}else ce=te.nodeName,!ce||ce.toLowerCase()!=="input"||te.type!=="checkbox"&&te.type!=="radio"?$&&Fc($.elementType)&&(xt=dh):xt=qv;if(xt&&(xt=xt(e,$))){fh(me,xt,a,he);break e}Pe&&Pe(e,te,$),e==="focusout"&&$&&te.type==="number"&&$.memoizedProps.value!=null&&Ic(te,"number",te.value)}switch(Pe=$?We($):window,e){case"focusin":(uh(Pe)||Pe.contentEditable==="true")&&(wr=Pe,$c=$,ks=null);break;case"focusout":ks=$c=wr=null;break;case"mousedown":eu=!0;break;case"contextmenu":case"mouseup":case"dragend":eu=!1,Sh(me,a,he);break;case"selectionchange":if(Kv)break;case"keydown":case"keyup":Sh(me,a,he)}var st;if(Zc)e:{switch(e){case"compositionstart":var gt="onCompositionStart";break e;case"compositionend":gt="onCompositionEnd";break e;case"compositionupdate":gt="onCompositionUpdate";break e}gt=void 0}else Ar?lh(e,a)&&(gt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(gt="onCompositionStart");gt&&(rh&&a.locale!=="ko"&&(Ar||gt!=="onCompositionStart"?gt==="onCompositionEnd"&&Ar&&(st=eh()):(ca=he,jc="value"in ca?ca.value:ca.textContent,Ar=!0)),Pe=Bl($,gt),0<Pe.length&&(gt=new ih(gt,e,null,a,he),me.push({event:gt,listeners:Pe}),st?gt.data=st:(st=ch(a),st!==null&&(gt.data=st)))),(st=Hv?Gv(e,a):kv(e,a))&&(gt=Bl($,"onBeforeInput"),0<gt.length&&(Pe=new ih("onBeforeInput","beforeinput",null,a,he),me.push({event:Pe,listeners:gt}),Pe.data=st)),Ux(me,e,$,a,he)}qm(me,n)})}function po(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Bl(e,n){for(var a=n+"Capture",s=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Os(e,a),u!=null&&s.unshift(po(e,u,f)),u=Os(e,n),u!=null&&s.push(po(e,u,f))),e.tag===3)return s;e=e.return}return[]}function Bx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zm(e,n,a,s,u){for(var f=n._reactName,v=[];a!==null&&a!==s;){var E=a,I=E.alternate,$=E.stateNode;if(E=E.tag,I!==null&&I===s)break;E!==5&&E!==26&&E!==27||$===null||(I=$,u?($=Os(a,f),$!=null&&v.unshift(po(a,$,I))):u||($=Os(a,f),$!=null&&v.push(po(a,$,I)))),a=a.return}v.length!==0&&e.push({event:n,listeners:v})}var Ix=/\r\n?/g,Fx=/\u0000|\uFFFD/g;function Km(e){return(typeof e=="string"?e:""+e).replace(Ix,`
`).replace(Fx,"")}function Qm(e,n){return n=Km(n),Km(e)===n}function Ut(e,n,a,s,u,f){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||br(e,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&br(e,""+s);break;case"className":Pt(e,"class",s);break;case"tabIndex":Pt(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Pt(e,a,s);break;case"style":Qd(e,s,f);break;case"data":if(n!=="object"){Pt(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Vo(""+s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ut(e,n,"name",u.name,u,null),Ut(e,n,"formEncType",u.formEncType,u,null),Ut(e,n,"formMethod",u.formMethod,u,null),Ut(e,n,"formTarget",u.formTarget,u,null)):(Ut(e,n,"encType",u.encType,u,null),Ut(e,n,"method",u.method,u,null),Ut(e,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Vo(""+s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=Ci);break;case"onScroll":s!=null&&pt("scroll",e);break;case"onScrollEnd":s!=null&&pt("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=Vo(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""+s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":pt("beforetoggle",e),pt("toggle",e),sa(e,"popover",s);break;case"xlinkActuate":gn(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":gn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":gn(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":gn(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":gn(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":gn(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":gn(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":gn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":gn(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":sa(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=hv.get(a)||a,sa(e,a,s))}}function Af(e,n,a,s,u,f){switch(a){case"style":Qd(e,s,f);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"children":typeof s=="string"?br(e,s):(typeof s=="number"||typeof s=="bigint")&&br(e,""+s);break;case"onScroll":s!=null&&pt("scroll",e);break;case"onScrollEnd":s!=null&&pt("scrollend",e);break;case"onClick":s!=null&&(e.onclick=Ci);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!tt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[Mn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof s=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,s,u);break e}a in e?e[a]=s:s===!0?e.setAttribute(a,""):sa(e,a,s)}}}function yn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pt("error",e),pt("load",e);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ut(e,n,f,v,a,null)}}u&&Ut(e,n,"srcSet",a.srcSet,a,null),s&&Ut(e,n,"src",a.src,a,null);return;case"input":pt("invalid",e);var E=f=v=u=null,I=null,$=null;for(s in a)if(a.hasOwnProperty(s)){var he=a[s];if(he!=null)switch(s){case"name":u=he;break;case"type":v=he;break;case"checked":I=he;break;case"defaultChecked":$=he;break;case"value":f=he;break;case"defaultValue":E=he;break;case"children":case"dangerouslySetInnerHTML":if(he!=null)throw Error(r(137,n));break;default:Ut(e,n,s,he,a,null)}}Us(e,f,E,I,$,v,u,!1);return;case"select":pt("invalid",e),s=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":v=E;break;case"multiple":s=E;default:Ut(e,n,u,E,a,null)}n=f,a=v,e.multiple=!!s,n!=null?Mr(e,!!s,n,!1):a!=null&&Mr(e,!!s,a,!0);return;case"textarea":pt("invalid",e),f=u=s=null;for(v in a)if(a.hasOwnProperty(v)&&(E=a[v],E!=null))switch(v){case"value":s=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Ut(e,n,v,E,a,null)}Zd(e,s,u,f);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?e.selected=s&&typeof s!="function"&&typeof s!="symbol":Ut(e,n,I,s,a,null));return;case"dialog":pt("beforetoggle",e),pt("toggle",e),pt("cancel",e),pt("close",e);break;case"iframe":case"object":pt("load",e);break;case"video":case"audio":for(s=0;s<ho.length;s++)pt(ho[s],e);break;case"image":pt("error",e),pt("load",e);break;case"details":pt("toggle",e);break;case"embed":case"source":case"link":pt("error",e),pt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(s=a[$],s!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ut(e,n,$,s,a,null)}return;default:if(Fc(n)){for(he in a)a.hasOwnProperty(he)&&(s=a[he],s!==void 0&&Af(e,n,he,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Ut(e,n,E,s,a,null))}function Hx(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,E=null,I=null,$=null,he=null;for(ce in a){var me=a[ce];if(a.hasOwnProperty(ce)&&me!=null)switch(ce){case"checked":break;case"value":break;case"defaultValue":I=me;default:s.hasOwnProperty(ce)||Ut(e,n,ce,null,s,me)}}for(var te in s){var ce=s[te];if(me=a[te],s.hasOwnProperty(te)&&(ce!=null||me!=null))switch(te){case"type":f=ce;break;case"name":u=ce;break;case"checked":$=ce;break;case"defaultChecked":he=ce;break;case"value":v=ce;break;case"defaultValue":E=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(r(137,n));break;default:ce!==me&&Ut(e,n,te,ce,s,me)}}Ls(e,v,E,I,$,he,f,u);return;case"select":ce=v=E=te=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":ce=I;default:s.hasOwnProperty(f)||Ut(e,n,f,null,s,I)}for(u in s)if(f=s[u],I=a[u],s.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":te=f;break;case"defaultValue":E=f;break;case"multiple":v=f;default:f!==I&&Ut(e,n,u,f,s,I)}n=E,a=v,s=ce,te!=null?Mr(e,!!a,te,!1):!!s!=!!a&&(n!=null?Mr(e,!!a,n,!0):Mr(e,!!a,a?[]:"",!1));return;case"textarea":ce=te=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ut(e,n,E,null,s,u)}for(v in s)if(u=s[v],f=a[v],s.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":te=u;break;case"defaultValue":ce=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Ut(e,n,v,u,s,f)}Yd(e,te,ce);return;case"option":for(var Le in a)te=a[Le],a.hasOwnProperty(Le)&&te!=null&&!s.hasOwnProperty(Le)&&(Le==="selected"?e.selected=!1:Ut(e,n,Le,null,s,te));for(I in s)te=s[I],ce=a[I],s.hasOwnProperty(I)&&te!==ce&&(te!=null||ce!=null)&&(I==="selected"?e.selected=te&&typeof te!="function"&&typeof te!="symbol":Ut(e,n,I,te,s,ce));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qe in a)te=a[Qe],a.hasOwnProperty(Qe)&&te!=null&&!s.hasOwnProperty(Qe)&&Ut(e,n,Qe,null,s,te);for($ in s)if(te=s[$],ce=a[$],s.hasOwnProperty($)&&te!==ce&&(te!=null||ce!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(te!=null)throw Error(r(137,n));break;default:Ut(e,n,$,te,s,ce)}return;default:if(Fc(n)){for(var Ot in a)te=a[Ot],a.hasOwnProperty(Ot)&&te!==void 0&&!s.hasOwnProperty(Ot)&&Af(e,n,Ot,void 0,s,te);for(he in s)te=s[he],ce=a[he],!s.hasOwnProperty(he)||te===ce||te===void 0&&ce===void 0||Af(e,n,he,te,s,ce);return}}for(var q in a)te=a[q],a.hasOwnProperty(q)&&te!=null&&!s.hasOwnProperty(q)&&Ut(e,n,q,null,s,te);for(me in s)te=s[me],ce=a[me],!s.hasOwnProperty(me)||te===ce||te==null&&ce==null||Ut(e,n,me,te,s,ce)}function Jm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Gx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,v=u.initiatorType,E=u.duration;if(f&&E&&Jm(v)){for(v=0,E=u.responseEnd,s+=1;s<a.length;s++){var I=a[s],$=I.startTime;if($>E)break;var he=I.transferSize,me=I.initiatorType;he&&Jm(me)&&(I=I.responseEnd,v+=he*(I<E?1:(E-$)/(I-$)))}if(--s,n+=8*(f+v)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var wf=null,Rf=null;function Il(e){return e.nodeType===9?e:e.ownerDocument}function $m(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function eg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Cf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Nf=null;function kx(){var e=window.event;return e&&e.type==="popstate"?e===Nf?!1:(Nf=e,!0):(Nf=null,!1)}var tg=typeof setTimeout=="function"?setTimeout:void 0,Vx=typeof clearTimeout=="function"?clearTimeout:void 0,ng=typeof Promise=="function"?Promise:void 0,jx=typeof queueMicrotask=="function"?queueMicrotask:typeof ng<"u"?function(e){return ng.resolve(null).then(e).catch(Xx)}:tg;function Xx(e){setTimeout(function(){throw e})}function Aa(e){return e==="head"}function ig(e,n){var a=n,s=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(u),es(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")mo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,mo(a);for(var f=a.firstChild;f;){var v=f.nextSibling,E=f.nodeName;f[le]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&mo(e.ownerDocument.body);a=u}while(a);es(n)}function ag(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function Df(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Df(a),ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Wx(e,n,a,s){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[le])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=oi(e.nextSibling),e===null)break}return null}function qx(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=oi(e.nextSibling),e===null))return null;return e}function rg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=oi(e.nextSibling),e===null))return null;return e}function Lf(e){return e.data==="$?"||e.data==="$~"}function Uf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Yx(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function oi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Of=null;function sg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return oi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function og(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function lg(e,n,a){switch(n=Il(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function mo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ae(e)}var li=new Map,cg=new Set;function Fl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Xi=X.d;X.d={f:Zx,r:Kx,D:Qx,C:Jx,L:$x,m:ey,X:ny,S:ty,M:iy};function Zx(){var e=Xi.f(),n=Nl();return e||n}function Kx(e){var n=ze(e);n!==null&&n.tag===5&&n.type==="form"?Ap(n):Xi.r(e)}var Qr=typeof document>"u"?null:document;function ug(e,n,a){var s=Qr;if(s&&typeof n=="string"&&n){var u=bn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),cg.has(u)||(cg.add(u),e={rel:e,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),yn(n,"link",e),Ie(n),s.head.appendChild(n)))}}function Qx(e){Xi.D(e),ug("dns-prefetch",e,null)}function Jx(e,n){Xi.C(e,n),ug("preconnect",e,n)}function $x(e,n,a){Xi.L(e,n,a);var s=Qr;if(s&&e&&n){var u='link[rel="preload"][as="'+bn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+bn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+bn(a.imageSizes)+'"]')):u+='[href="'+bn(e)+'"]';var f=u;switch(n){case"style":f=Jr(e);break;case"script":f=$r(e)}li.has(f)||(e=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),li.set(f,e),s.querySelector(u)!==null||n==="style"&&s.querySelector(go(f))||n==="script"&&s.querySelector(_o(f))||(n=s.createElement("link"),yn(n,"link",e),Ie(n),s.head.appendChild(n)))}}function ey(e,n){Xi.m(e,n);var a=Qr;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+bn(s)+'"][href="'+bn(e)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=$r(e)}if(!li.has(f)&&(e=y({rel:"modulepreload",href:e},n),li.set(f,e),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(_o(f)))return}s=a.createElement("link"),yn(s,"link",e),Ie(s),a.head.appendChild(s)}}}function ty(e,n,a){Xi.S(e,n,a);var s=Qr;if(s&&e){var u=Ze(s).hoistableStyles,f=Jr(e);n=n||"default";var v=u.get(f);if(!v){var E={loading:0,preload:null};if(v=s.querySelector(go(f)))E.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},a),(a=li.get(f))&&zf(e,a);var I=v=s.createElement("link");Ie(I),yn(I,"link",e),I._p=new Promise(function($,he){I.onload=$,I.onerror=he}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Hl(v,n,s)}v={type:"stylesheet",instance:v,count:1,state:E},u.set(f,v)}}}function ny(e,n){Xi.X(e,n);var a=Qr;if(a&&e){var s=Ze(a).hoistableScripts,u=$r(e),f=s.get(u);f||(f=a.querySelector(_o(u)),f||(e=y({src:e,async:!0},n),(n=li.get(u))&&Pf(e,n),f=a.createElement("script"),Ie(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function iy(e,n){Xi.M(e,n);var a=Qr;if(a&&e){var s=Ze(a).hoistableScripts,u=$r(e),f=s.get(u);f||(f=a.querySelector(_o(u)),f||(e=y({src:e,async:!0,type:"module"},n),(n=li.get(u))&&Pf(e,n),f=a.createElement("script"),Ie(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function fg(e,n,a,s){var u=(u=Me.current)?Fl(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Jr(a.href),a=Ze(u).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Jr(a.href);var f=Ze(u).hoistableStyles,v=f.get(e);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,v),(f=u.querySelector(go(e)))&&!f._p&&(v.instance=f,v.state.loading=5),li.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},li.set(e,a),f||ay(u,e,a,v.state))),n&&s===null)throw Error(r(528,""));return v}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=$r(a),a=Ze(u).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Jr(e){return'href="'+bn(e)+'"'}function go(e){return'link[rel="stylesheet"]['+e+"]"}function dg(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function ay(e,n,a,s){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=e.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),yn(n,"link",a),Ie(n),e.head.appendChild(n))}function $r(e){return'[src="'+bn(e)+'"]'}function _o(e){return"script[async]"+e}function hg(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+bn(a.href)+'"]');if(s)return n.instance=s,Ie(s),s;var u=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Ie(s),yn(s,"style",u),Hl(s,a.precedence,e),n.instance=s;case"stylesheet":u=Jr(a.href);var f=e.querySelector(go(u));if(f)return n.state.loading|=4,n.instance=f,Ie(f),f;s=dg(a),(u=li.get(u))&&zf(s,u),f=(e.ownerDocument||e).createElement("link"),Ie(f);var v=f;return v._p=new Promise(function(E,I){v.onload=E,v.onerror=I}),yn(f,"link",s),n.state.loading|=4,Hl(f,a.precedence,e),n.instance=f;case"script":return f=$r(a.src),(u=e.querySelector(_o(f)))?(n.instance=u,Ie(u),u):(s=a,(u=li.get(f))&&(s=y({},a),Pf(s,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ie(u),yn(u,"link",s),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Hl(s,a.precedence,e));return n.instance}function Hl(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,v=0;v<s.length;v++){var E=s[v];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function zf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Pf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Gl=null;function pg(e,n,a){if(Gl===null){var s=new Map,u=Gl=new Map;u.set(a,s)}else u=Gl,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[le]||f[$t]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=e+v;var E=s.get(v);E?E.push(f):s.set(v,[f])}}return s}function mg(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function ry(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function gg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function sy(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Jr(s.href),f=n.querySelector(go(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=kl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Ie(f);return}f=n.ownerDocument||n,s=dg(s),(u=li.get(u))&&zf(s,u),f=f.createElement("link"),Ie(f);var v=f;v._p=new Promise(function(E,I){v.onload=E,v.onerror=I}),yn(f,"link",s),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=kl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Bf=0;function oy(e,n){return e.stylesheets&&e.count===0&&jl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&jl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Bf===0&&(Bf=62500*Gx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&jl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Bf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function kl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)jl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Vl=null;function jl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Vl=new Map,n.forEach(ly,e),Vl=null,kl.call(e))}function ly(e,n){if(!(n.state.loading&4)){var a=Vl.get(e);if(a)var s=a.get(null);else{a=new Map,Vl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),s=v)}s&&a.set(null,s)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||s,f===s&&a.set(null,u),a.set(v,u),this.count++,s=kl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var vo={$$typeof:R,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function cy(e,n,a,s,u,f,v,E,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Wt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wt(0),this.hiddenUpdates=Wt(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function _g(e,n,a,s,u,f,v,E,I,$,he,me){return e=new cy(e,n,a,v,I,$,he,me,E),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),e.current=f,f.stateNode=e,n=mu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},xu(f),e}function vg(e){return e?(e=Nr,e):Nr}function xg(e,n,a,s,u,f){u=vg(u),s.context===null?s.context=u:s.pendingContext=u,s=ma(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=ga(e,s,n),a!==null&&(In(a,e,n),Zs(a,e,n))}function yg(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function If(e,n){yg(e,n),(e=e.alternate)&&yg(e,n)}function Sg(e){if(e.tag===13||e.tag===31){var n=Ya(e,67108864);n!==null&&In(n,e,67108864),If(e,67108864)}}function Mg(e){if(e.tag===13||e.tag===31){var n=Zn();n=Rs(n);var a=Ya(e,n);a!==null&&In(a,e,n),If(e,n)}}var Xl=!0;function uy(e,n,a,s){var u=U.T;U.T=null;var f=X.p;try{X.p=2,Ff(e,n,a,s)}finally{X.p=f,U.T=u}}function fy(e,n,a,s){var u=U.T;U.T=null;var f=X.p;try{X.p=8,Ff(e,n,a,s)}finally{X.p=f,U.T=u}}function Ff(e,n,a,s){if(Xl){var u=Hf(s);if(u===null)Tf(e,n,s,Wl,a),Eg(e,s);else if(hy(u,e,n,a,s))s.stopPropagation();else if(Eg(e,s),n&4&&-1<dy.indexOf(e)){for(;u!==null;){var f=ze(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=Te(f.pendingLanes);if(v!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;v;){var I=1<<31-Xe(v);E.entanglements[1]|=I,v&=~I}wi(f),(Mt&6)===0&&(Rl=ve()+500,fo(0))}}break;case 31:case 13:E=Ya(f,2),E!==null&&In(E,f,2),Nl(),If(f,2)}if(f=Hf(s),f===null&&Tf(e,n,s,Wl,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else Tf(e,n,s,null,a)}}function Hf(e){return e=Gc(e),Gf(e)}var Wl=null;function Gf(e){if(Wl=null,e=Ce(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Wl=e,null}function bg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ge()){case Re:return 2;case Ue:return 8;case Ye:case rt:return 32;case xe:return 268435456;default:return 32}default:return 32}}var kf=!1,wa=null,Ra=null,Ca=null,xo=new Map,yo=new Map,Na=[],dy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Eg(e,n){switch(e){case"focusin":case"focusout":wa=null;break;case"dragenter":case"dragleave":Ra=null;break;case"mouseover":case"mouseout":Ca=null;break;case"pointerover":case"pointerout":xo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":yo.delete(n.pointerId)}}function So(e,n,a,s,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ze(n),n!==null&&Sg(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function hy(e,n,a,s,u){switch(n){case"focusin":return wa=So(wa,e,n,a,s,u),!0;case"dragenter":return Ra=So(Ra,e,n,a,s,u),!0;case"mouseover":return Ca=So(Ca,e,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return xo.set(f,So(xo.get(f)||null,e,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,yo.set(f,So(yo.get(f)||null,e,n,a,s,u)),!0}return!1}function Tg(e){var n=Ce(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,ja(e.priority,function(){Mg(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,ja(e.priority,function(){Mg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ql(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Hf(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);Hc=s,a.target.dispatchEvent(s),Hc=null}else return n=ze(a),n!==null&&Sg(n),e.blockedOn=a,!1;n.shift()}return!0}function Ag(e,n,a){ql(e)&&a.delete(n)}function py(){kf=!1,wa!==null&&ql(wa)&&(wa=null),Ra!==null&&ql(Ra)&&(Ra=null),Ca!==null&&ql(Ca)&&(Ca=null),xo.forEach(Ag),yo.forEach(Ag)}function Yl(e,n){e.blockedOn===n&&(e.blockedOn=null,kf||(kf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,py)))}var Zl=null;function wg(e){Zl!==e&&(Zl=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Zl===e&&(Zl=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],u=e[n+2];if(typeof s!="function"){if(Gf(s||a)===null)continue;break}var f=ze(a);f!==null&&(e.splice(n,3),n-=3,Fu(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function es(e){function n(I){return Yl(I,e)}wa!==null&&Yl(wa,e),Ra!==null&&Yl(Ra,e),Ca!==null&&Yl(Ca,e),xo.forEach(n),yo.forEach(n);for(var a=0;a<Na.length;a++){var s=Na[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<Na.length&&(a=Na[0],a.blockedOn===null);)Tg(a),a.blockedOn===null&&Na.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],v=u[Mn]||null;if(typeof f=="function")v||wg(a);else if(v){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Mn]||null)E=v.formAction;else if(Gf(u)!==null)continue}else E=v.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),wg(a)}}}function Rg(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Vf(e){this._internalRoot=e}Kl.prototype.render=Vf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=Zn();xg(a,s,e,n,null,null)},Kl.prototype.unmount=Vf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;xg(e.current,2,null,e,null,null),Nl(),n[ra]=null}};function Kl(e){this._internalRoot=e}Kl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Cs();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Na.length&&n!==0&&n<Na[a].priority;a++);Na.splice(a,0,e),a===0&&Tg(e)}};var Cg=t.version;if(Cg!=="19.2.4")throw Error(r(527,Cg,"19.2.4"));X.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var my={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ql.isDisabled&&Ql.supportsFiber)try{Je=Ql.inject(my),De=Ql}catch{}}return bo.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,s="",u=Pp,f=Bp,v=Ip;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=_g(e,1,!1,null,null,a,s,null,u,f,v,Rg),e[ra]=n.current,Ef(e),new Vf(n)},bo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var s=!1,u="",f=Pp,v=Bp,E=Ip,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=_g(e,1,!0,n,a??null,s,u,I,f,v,E,Rg),n.context=vg(null),a=n.current,s=Zn(),s=Rs(s),u=ma(s),u.callback=null,ga(a,u,s),a=s,n.current.lanes=a,Zt(n,a),wi(n),e[ra]=n.current,Ef(e),new Kl(n)},bo.version="19.2.4",bo}var Fg;function Ty(){if(Fg)return Wf.exports;Fg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Wf.exports=Ey(),Wf.exports}var Ay=Ty();const wy=__(Ay),na=()=>{const o=ke.useCallback(r=>{window.history.pushState({},"",r==="home"?"/":`/${r}`),window.dispatchEvent(new PopStateEvent("popstate")),window.scrollTo(0,0)},[]),t=ke.useCallback(r=>{setTimeout(()=>{document.getElementById(r)?.scrollIntoView({behavior:"smooth"})},100)},[]),i=ke.useCallback(()=>{const r=window.location.pathname;return r==="/about"?"about":r==="/work"?"work":r==="/sponsorship"?"sponsorship":r==="/resources"?"resources":r==="/atom"?"atom":r==="/visualizer"?"visualizer":"home"},[]);return{navigateTo:o,scrollToSection:t,getInitialView:i}},No=({size:o=24,className:t=""})=>g.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,fill:"currentColor",viewBox:"0 0 16 16",className:t,children:g.jsx("path",{d:"M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"})}),Ry=({size:o=24,className:t=""})=>g.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,fill:"currentColor",viewBox:"0 0 24 24",className:t,children:g.jsx("path",{d:"M12 10.8c-1.6-3.6-5.3-5.4-8.4-5.4-1 0-1.8.1-2.3.3-.6.2-1 .8-.9 1.5.1 1.4 1.1 5.1 4.8 8.8-3.4 1.3-6.1 4.2-5.1 8.3.1.4.5.7.9.7h.1c3.5 0 7.3-3.3 10.9-9.1 3.6 5.8 7.4 9.1 10.9 9.1h.1c.4 0 .8-.3.9-.7 1-4.1-1.7-7-5.1-8.3 3.7-3.7 4.7-7.4 4.8-8.8.1-.7-.3-1.3-.9-1.5-.5-.2-1.3-.3-2.3-.3-3.1 0-6.8 1.8-8.4 5.4z"})}),Cy=({size:o=24,className:t=""})=>g.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,viewBox:"0 0 24 24",fill:"none",className:t,stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[g.jsx("defs",{children:g.jsx("clipPath",{id:"siren-eye-opening",children:g.jsx("path",{d:"M2 15.6C7 15.2 10.3 10 14.7 8.7c2.9-.8 5.4-.6 7.1-.1-1.1 1.8-3.6 4.9-5.6 6.7C12.1 17.4 6.7 17.8 2 15.6Z"})})}),g.jsxs("g",{clipPath:"url(#siren-eye-opening)",stroke:"none",children:[g.jsx("ellipse",{cx:"13.5",cy:"12.8",rx:"2.6",ry:"3.1",transform:"rotate(32 13.5 12.8)",fill:"currentColor"}),g.jsx("circle",{cx:"13.9",cy:"12.6",r:"1.1",fill:"#241c19"})]}),g.jsx("path",{d:"M3.4 7.5c4.6.4 8.9-.5 12.6-1.8 2.4-.9 4.3-2.1 6.1-3.5",strokeWidth:"1.5"}),g.jsx("path",{d:"M2 15.6C7 15.2 10.3 10 14.7 8.7c2.9-.8 5.4-.6 7.1-.1L23.6 4.8c-.1 3.9-1.8 6.8-4.5 8.7",strokeWidth:"1.55"}),g.jsx("path",{d:"M2 15.6c4.7 2.2 10.1 1.8 14.2-.3 1.1-.6 2.1-1.2 2.9-1.8",strokeWidth:"1.2"})]});const Ny=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Dy=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,r)=>r?r.toUpperCase():i.toLowerCase()),Hg=o=>{const t=Dy(o);return t.charAt(0).toUpperCase()+t.slice(1)},x_=(...o)=>o.filter((t,i,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===i).join(" ").trim(),Ly=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};var Uy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Oy=ke.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:h,...d},m)=>ke.createElement("svg",{ref:m,...Uy,width:t,height:t,stroke:o,strokeWidth:r?Number(i)*24/Number(t):i,className:x_("lucide",l),...!c&&!Ly(d)&&{"aria-hidden":"true"},...d},[...h.map(([p,_])=>ke.createElement(p,_)),...Array.isArray(c)?c:[c]]));const _t=(o,t)=>{const i=ke.forwardRef(({className:r,...l},c)=>ke.createElement(Oy,{ref:c,iconNode:t,className:x_(`lucide-${Ny(Hg(o))}`,`lucide-${o}`,r),...l}));return i.displayName=Hg(o),i};const zy=[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]],Py=_t("arrow-down-right",zy);const By=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],Iy=_t("arrow-down-to-line",By);const Fy=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],zo=_t("arrow-left",Fy);const Hy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Gg=_t("arrow-right",Hy);const Gy=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],ea=_t("arrow-up-right",Gy);const ky=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],Vy=_t("bike",ky);const jy=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],y_=_t("book-open",jy);const Xy=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Wy=_t("calendar",Xy);const qy=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Yy=_t("camera",qy);const Zy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ky=_t("check",Zy);const Qy=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]],Jy=_t("chef-hat",Qy);const $y=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],eS=_t("chevron-left",$y);const tS=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],S_=_t("chevron-right",tS);const nS=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],iS=_t("clock",nS);const aS=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],M_=_t("code-xml",aS);const rS=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],sS=_t("copy",rS);const oS=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Gd=_t("download",oS);const lS=[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z",key:"9m4mmf"}],["path",{d:"m2.5 21.5 1.4-1.4",key:"17g3f0"}],["path",{d:"m20.1 3.9 1.4-1.4",key:"1qn309"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z",key:"1t2c92"}],["path",{d:"m9.6 14.4 4.8-4.8",key:"6umqxw"}]],cS=_t("dumbbell",lS);const uS=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Lo=_t("external-link",uS);const fS=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],dS=_t("gamepad-2",fS);const hS=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],b_=_t("github",hS);const pS=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],mS=_t("instagram",pS);const gS=[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]],_S=_t("languages",gS);const vS=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],xS=_t("linkedin",vS);const yS=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Po=_t("mail",yS);const SS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],MS=_t("map-pin",SS);const bS=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],ES=_t("menu",bS);const TS=[["path",{d:"m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12",key:"80a601"}],["path",{d:"M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5",key:"j0ngtp"}],["circle",{cx:"16",cy:"7",r:"5",key:"d08jfb"}]],AS=_t("mic-vocal",TS);const wS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],RS=_t("pause",wS);const CS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],NS=_t("play",CS);const DS=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],LS=_t("tag",DS);const US=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],OS=_t("twitter",US);const zS=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],PS=_t("user",zS);const BS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],E_=_t("volume-2",BS);const IS=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Bo=_t("x",IS);const FS=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],T_=_t("youtube",FS),HS=({currentView:o,onOpenResume:t})=>{const{navigateTo:i}=na(),[r,l]=ke.useState(!1);v_.useEffect(()=>{const h=()=>{l(!1)};if(r)return window.addEventListener("scroll",h),()=>window.removeEventListener("scroll",h)},[r]);const c=h=>{h(),l(!1)};return g.jsxs("nav",{className:"site-nav site-nav--editorial",children:[g.jsxs("div",{className:"site-nav__inner",children:[g.jsxs("a",{href:"/",onClick:h=>{h.preventDefault(),i("home")},className:"site-nav__brand",children:[g.jsx(Cy,{size:27,className:"site-nav__mark"}),g.jsx("span",{children:"ajenaration"})]}),g.jsxs("div",{className:"site-nav__links",children:[g.jsx("button",{onClick:()=>i("home"),className:`site-nav__link ${o==="home"?"is-active":""}`,children:"Home"}),g.jsx("button",{onClick:()=>i("about"),className:`site-nav__link ${o==="about"?"is-active":""}`,children:"About"}),g.jsx("button",{onClick:()=>i("work"),className:`site-nav__link ${o==="work"?"is-active":""}`,children:"Work"}),g.jsx("button",{onClick:()=>i("resources"),className:`site-nav__link ${o==="resources"?"is-active":""}`,children:"Resources"}),g.jsx("button",{onClick:()=>i("sponsorship"),className:`site-nav__link ${o==="sponsorship"?"is-active":""}`,children:"Sponsorship"}),g.jsx("button",{onClick:t,className:"site-nav__hire",children:"Hire Me"})]}),g.jsx("button",{className:"site-nav__menu-toggle",onClick:()=>l(!r),"aria-label":r?"Close navigation menu":"Open navigation menu","aria-expanded":r,"aria-controls":"mobile-navigation",children:r?g.jsx(Bo,{size:24}):g.jsx(ES,{size:24})})]}),r&&g.jsx("div",{id:"mobile-navigation",className:"site-nav__mobile",children:g.jsxs("div",{className:"site-nav__mobile-inner",children:[g.jsx("button",{onClick:()=>c(()=>i("home")),className:`site-nav__mobile-link ${o==="home"?"is-active":""}`,children:"Home"}),g.jsx("button",{onClick:()=>c(()=>i("about")),className:`site-nav__mobile-link ${o==="about"?"is-active":""}`,children:"About"}),g.jsx("button",{onClick:()=>c(()=>i("work")),className:`site-nav__mobile-link ${o==="work"?"is-active":""}`,children:"Work"}),g.jsx("button",{onClick:()=>c(()=>i("resources")),className:`site-nav__mobile-link ${o==="resources"?"is-active":""}`,children:"Resources"}),g.jsx("button",{onClick:()=>c(()=>i("sponsorship")),className:`site-nav__mobile-link ${o==="sponsorship"?"is-active":""}`,children:"Sponsorship"}),g.jsx("button",{onClick:()=>{c(t)},className:"site-nav__hire site-nav__hire--mobile",children:"Hire Me"})]})})]})},GS=()=>g.jsx("footer",{className:"py-10 border-t border-white/10 text-center text-gray-500 text-sm",children:g.jsxs("p",{children:["© 2026 ",g.jsx("span",{className:"font-accent",children:"ajenaration"}),"."]})}),or={github:"https://github.com/ajenaration",twitter:"https://twitter.com/ajenaration",instagram:"https://instagram.com/ajenaration",tiktok:"https://tiktok.com/@ajenaration",youtube:"https://youtube.com/@ajenaration",bluesky:"https://bsky.app/profile/ajenaration.bsky.social",linkedin:"https://linkedin.com/in/ayana-n/"},Ec=["TECHGEAR","ROGERS","FIDO","A&CO","LOGIC","MLH","TAIT"],kS=[{id:"smash-bros",title:"PC/Switch Gamer",story:"Super Smash Bros. Ultimate is my fave, but I also play Marvel Rivals, Valorant, Hex Puzzle Adventure, and The Legend of Zelda: Tears of the Kingdom.",icon:dS,position:"top-left"},{id:"strength-training",title:"Strength training since 15",story:"My dad enrolled me and I’ve been hooked.",icon:cS,position:"top-right"},{id:"languages",title:"15 dialects",story:"I can probably say a sentence in your language.",icon:_S,position:"middle-left"},{id:"honey-jerk-salmon",title:"Cheffin’",story:"You’ll love my honey jerk salmon.",icon:Jy,position:"middle-right"},{id:"egmond-ride",title:"Fixed gear",story:"I biked 50 km to the closest McDonald’s in Egmond aan Zee.",icon:Vy,position:"bottom-left"},{id:"freestyle",title:"Freestyling",story:"I’ll win a freestyle against you.",icon:AS,position:"bottom-center"},{id:"model-campaigns",title:"Moggin’ n Modelling",story:"I’ve campaigned in Asia.",icon:Yy,position:"bottom-right"}],VS=()=>{const[o,t]=ke.useState(null),[i,r]=ke.useState(null),[l,c]=ke.useState(null),[h,d]=ke.useState(!1),[m,p]=ke.useState(!1);ke.useEffect(()=>{const b=window.matchMedia("(prefers-reduced-motion: reduce)"),A=()=>p(b.matches);return A(),b.addEventListener("change",A),()=>b.removeEventListener("change",A)},[]);const _=h||m,y=m?"Motion reduced by system preference":h?"Resume floating icons":"Pause floating icons",S=i??l??o;return g.jsxs("div",{className:`home-stickers${_?" is-paused":""}`,role:"group","aria-label":"Off the clock",children:[g.jsx("button",{type:"button",className:"home-stickers__motion-control",onClick:()=>d(b=>!b),"aria-label":y,"aria-pressed":_,disabled:m,children:_?g.jsx(NS,{size:14,"aria-hidden":"true"}):g.jsx(RS,{size:14,"aria-hidden":"true"})}),kS.map(({id:b,title:A,story:T,icon:M,position:x},B)=>{const R=S===b,z=`home-sticker-story-${b}`;return g.jsxs("button",{type:"button",className:`home-sticker home-sticker--${x}${R?" is-visible":""}`,onClick:()=>t(o===b?null:b),onPointerEnter:W=>{W.pointerType==="mouse"&&r(b)},onPointerLeave:()=>r(W=>W===b?null:W),onFocus:()=>c(b),onBlur:()=>c(W=>W===b?null:W),"aria-label":A,"aria-expanded":R,"aria-controls":z,"aria-describedby":z,style:{animationDelay:`${B*-.45}s`},children:[g.jsx(M,{size:20,"aria-hidden":"true"}),g.jsxs("span",{id:z,className:"home-sticker__story",children:[g.jsx("strong",{children:A}),g.jsx("span",{children:T})]})]},b)})]})},jS=({onOpenAboutModal:o})=>g.jsx("section",{id:"home",className:"home-hero",children:g.jsxs("div",{className:"home-hero__inner",children:[g.jsxs("div",{className:"home-hero__copy",children:[g.jsxs("button",{type:"button",onClick:o,className:"home-hero__availability",children:[g.jsx("span",{className:"home-hero__availability-dot","aria-hidden":"true"}),g.jsx("span",{children:"Available for Developer Advocate and Backend roles"}),g.jsx(ea,{size:16,"aria-hidden":"true"})]}),g.jsx("p",{className:"home-hero__name",children:"Ayana “ajena” Nithey"}),g.jsxs("p",{className:"home-hero__eyebrow",children:["Backend engineer ",g.jsx("span",{"aria-hidden":"true",children:"/"})," Developer advocate"]}),g.jsx("h1",{className:"home-hero__title",children:"I build backend systems and help developers get the most out of them."}),g.jsx("p",{className:"home-hero__description",children:"Engineering, practical education, and technical storytelling. Grounded in the work and the people behind it."}),g.jsxs("div",{className:"home-hero__actions",children:[g.jsxs("a",{href:"#work",className:"editorial-button editorial-button--primary",children:["Explore my work ",g.jsx(Py,{size:17,"aria-hidden":"true"})]}),g.jsxs("a",{href:"/ayana-n-resume.pdf",download:!0,className:"editorial-button editorial-button--text",children:["Download résumé ",g.jsx(Gd,{size:16,"aria-hidden":"true"})]})]}),g.jsxs("div",{className:"home-hero__socials","aria-label":"Social profiles",children:[g.jsx("a",{href:or.linkedin,target:"_blank",rel:"noopener noreferrer","aria-label":"LinkedIn",children:g.jsx(xS,{size:18})}),g.jsx("a",{href:or.github,target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",children:g.jsx(b_,{size:18})}),g.jsx("a",{href:or.twitter,target:"_blank",rel:"noopener noreferrer","aria-label":"Twitter",children:g.jsx(OS,{size:18})}),g.jsx("a",{href:or.instagram,target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:g.jsx(mS,{size:18})}),g.jsx("a",{href:or.youtube,target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",children:g.jsx(T_,{size:18})}),g.jsx("a",{href:or.tiktok,target:"_blank",rel:"noopener noreferrer","aria-label":"TikTok",children:g.jsx(No,{size:18})}),g.jsx("a",{href:or.bluesky,target:"_blank",rel:"noopener noreferrer","aria-label":"Bluesky",children:g.jsx(Ry,{size:18})})]})]}),g.jsxs("figure",{className:"home-hero__portrait",children:[g.jsx("img",{src:"/images/ayana-hero.png",alt:"Portrait of Ayana with a white cutout outline"}),g.jsx(VS,{}),g.jsx("figcaption",{children:g.jsxs("span",{children:[g.jsx(MS,{size:14,"aria-hidden":"true"})," Toronto & New York"]})})]})]})}),XS=[{id:1,title:"Atom: Generative Particle Study",description:"A creative-coding experiment built while learning Claude: procedural Three.js particles morph through six forms, with Claude generating short reflections on the visuals.",tags:["Three.js","React","TypeScript","Claude API","Generative Art"],image:"/images/atom-particles.svg",link:"",demoUrl:"/atom"},{id:2,title:"Pokéview",description:"Built a community data platform for Pokémon trainers with collection analytics, trainer profiles, and searchable in-game data.",tags:["PHP","AWS","MySQL","JavaScript"],image:"/images/pv-01.gif",link:"https://github.com/ajenaration/pokeview"},{id:3,title:"Mobile/Web Inventory Upgrade @ Rogers/Fido",description:"Contributed to a Rogers/Fido inventory upgrade focused on dependable tracking, reconciliation, and order processing across web and mobile workflows.",tags:["React","Node.js","Supply Chain","Full Stack","Enterprise Systems"],image:"/images/r-01.gif",link:""}],WS=[{id:13,title:"Think Like a Lead Engineer: System Design for Beginners",excerpt:"Demystifying system design through three mental models refined from 100+ production engineering interviews. Learn the Sprocky Checklist, think about what others miss, and apply the Grandma Test to solve any system design problem with confidence.",date:"January 18, 2026",readTime:"15 min read",platform:"Medium",url:"#"},{id:1,title:"AI Tools & Workflows: Building Your Development Stack in 2025",excerpt:"Explore essential AI tools and workflows that are transforming development. From code generation to automation, discover how to integrate these tools into your development process.",date:"January 18, 2026",readTime:"13 min read",platform:"Medium",url:"#"},{id:2,title:"Documenting AI: Best Practices for AI Tool Integration",excerpt:"Learn how to document and standardize AI tool usage across your team. Create workflows that maximize efficiency while maintaining code quality and team collaboration.",date:"January 16, 2026",readTime:"11 min read",platform:"Dev.to",url:"#"}],A_=({videoUrl:o,phoneVideoUrl:t,poster:i,phonePoster:r,className:l=""})=>{const[c,h]=ke.useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches);ke.useEffect(()=>{const m=window.matchMedia("(prefers-reduced-motion: reduce)"),p=_=>{h(_.matches)};return m.addEventListener("change",p),()=>m.removeEventListener("change",p)},[]);const d=m=>{const p=m==="phone",_=p?t??o:o,y=p?r??i:i,S=p&&t?" portfolio-device-preview__screen-content--phone-with-video":"";return g.jsx("div",{className:`portfolio-device-preview__screen-content portfolio-device-preview__screen-content--${m}${S}`,children:c?g.jsx("img",{src:y,alt:""}):g.jsx("video",{src:_,poster:y,autoPlay:!0,loop:!0,muted:!0,playsInline:!0,preload:"metadata"})})};return g.jsxs("div",{className:`portfolio-device-preview ${t?"portfolio-device-preview--mobile-walkthrough":""} ${l}`.trim(),"aria-hidden":"true",children:[g.jsxs("div",{className:"portfolio-device-preview__laptop",children:[g.jsx("div",{className:"portfolio-device-preview__laptop-screen",children:d("laptop")}),g.jsx("div",{className:"portfolio-device-preview__laptop-base"})]}),g.jsxs("div",{className:"portfolio-device-preview__phone",children:[g.jsx("div",{className:"portfolio-device-preview__phone-camera"}),d("phone")]})]})},w_=({project:o,onClick:t,variant:i="default"})=>g.jsxs("button",{type:"button",onClick:t,className:`project-card group ${i==="editorial"?"project-card--editorial":"relative w-full text-left bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all cursor-pointer"}`,children:[g.jsxs("div",{className:i==="editorial"?"project-card__image":"h-48 overflow-hidden",children:[i==="default"&&g.jsx("div",{className:"absolute inset-0 bg-cyan-500/10 group-hover:bg-cyan-500/0 transition-colors z-10"}),o.previewVideoUrl?g.jsx(A_,{videoUrl:o.previewVideoUrl,phoneVideoUrl:o.phonePreviewVideoUrl,poster:o.image,phonePoster:o.phonePreviewPoster}):g.jsx("img",{src:o.image,alt:o.title,className:"w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"})]}),g.jsxs("div",{className:i==="editorial"?"project-card__content":"p-6",children:[g.jsx("div",{className:i==="editorial"?"project-card__tags":"flex flex-wrap gap-2 mb-4",children:o.tags.map(r=>g.jsx("span",{className:i==="editorial"?"project-card__tag":"text-xs font-bold px-2 py-1 bg-white/5 rounded text-cyan-400",children:r},r))}),g.jsxs("h3",{className:i==="editorial"?"project-card__title":"text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors flex items-center gap-2",children:[o.title," ",g.jsx(Lo,{size:16,className:"opacity-0 group-hover:opacity-100 transition-opacity"})]}),g.jsx("p",{className:i==="editorial"?"project-card__description":"text-gray-400 text-sm leading-relaxed",children:o.description})]})]}),R_=({post:o,onClick:t,variant:i="default"})=>g.jsxs("button",{type:"button",onClick:t,className:`blog-card group ${i==="editorial"?"blog-card--editorial":"block w-full text-left p-6 bg-[#1a1a1a] border border-white/10 rounded-2xl hover:border-cyan-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all cursor-pointer"}`,children:[g.jsxs("div",{className:i==="editorial"?"blog-card__meta":"flex justify-between items-start mb-4",children:[g.jsx("span",{className:i==="editorial"?"blog-card__platform":"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:o.platform}),g.jsxs("span",{className:i==="editorial"?"blog-card__date":"text-xs text-gray-500",children:[o.date," • ",o.readTime]})]}),g.jsx("h3",{className:i==="editorial"?"blog-card__title":"text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors",children:o.title}),g.jsx("p",{className:i==="editorial"?"blog-card__excerpt":"text-gray-400 text-sm mb-4",children:o.excerpt}),g.jsxs("div",{className:i==="editorial"?"blog-card__link":"flex items-center gap-2 text-sm font-bold text-white group-hover:text-cyan-400 transition-colors",children:["Read Article ",g.jsx(S_,{size:16,"aria-hidden":"true"})]})]}),qS=({onOpenProjectDetail:o,onOpenBlogDetail:t})=>{const{navigateTo:i}=na(),[r,l]=ke.useState("projects");return g.jsx("section",{id:"work",className:"home-section",children:g.jsxs("div",{className:"home-section__inner",children:[g.jsxs("div",{className:"home-section__heading",children:[g.jsxs("div",{children:[g.jsx("p",{className:"home-section__eyebrow",children:"Selected work"}),g.jsx("h2",{className:"home-section__title",children:"Things I’ve made & shared"})]}),g.jsxs("div",{role:"tablist","aria-label":"Featured content",className:"home-tabs",children:[g.jsxs("button",{role:"tab",id:"projects-tab","aria-controls":"projects-panel","aria-selected":r==="projects",onClick:()=>l("projects"),className:`home-tabs__tab ${r==="projects"?"is-active":""}`,children:[g.jsx(M_,{size:18})," Projects"]}),g.jsxs("button",{role:"tab",id:"blog-tab","aria-controls":"blog-panel","aria-selected":r==="blog",onClick:()=>l("blog"),className:`home-tabs__tab ${r==="blog"?"is-active":""}`,children:[g.jsx(y_,{size:18})," Blog Posts"]})]})]}),r==="projects"?g.jsxs("div",{role:"tabpanel",id:"projects-panel","aria-labelledby":"projects-tab",children:[g.jsx("div",{className:"home-project-grid",children:XS.map(c=>g.jsx(w_,{project:c,variant:"editorial",onClick:()=>o(c)},c.id))}),g.jsx("div",{className:"home-section__more",children:g.jsxs("button",{onClick:()=>i("work"),className:"editorial-button editorial-button--text",children:["View All Projects ",g.jsx(Gg,{size:20})]})})]}):g.jsxs("div",{role:"tabpanel",id:"blog-panel","aria-labelledby":"blog-tab",children:[g.jsx("div",{className:"home-blog-list",children:WS.map(c=>g.jsx(R_,{post:c,variant:"editorial",onClick:()=>t(c)},c.id))}),g.jsx("div",{className:"home-section__more",children:g.jsxs("button",{onClick:()=>i("work"),className:"editorial-button editorial-button--text",children:["View All Articles ",g.jsx(Gg,{size:20})]})})]})]})})},YS=()=>{const{navigateTo:o}=na();return g.jsx("section",{id:"sponsorship",className:"partner-strip",children:g.jsxs("div",{className:"partner-strip__inner",children:[g.jsxs("div",{className:"partner-strip__intro",children:[g.jsx("p",{className:"partner-strip__eyebrow",children:"Past collaborators"}),g.jsx("p",{className:"partner-strip__copy",children:"Technical stories, hardware, and developer tools."}),g.jsxs("button",{type:"button",onClick:()=>o("sponsorship"),className:"partner-strip__link",children:["Partnership details ",g.jsx(ea,{size:15,"aria-hidden":"true"})]})]}),g.jsx("div",{className:"partner-strip__marquee marquee-mask","aria-label":`Previous partners: ${Ec.join(", ")}`,children:g.jsx("div",{className:"partner-strip__track animate-scroll","aria-hidden":"true",children:[...Ec,...Ec].map((t,i)=>g.jsx("span",{children:t},`${t}-${i}`))})})]})})},Jl=(o,t,i)=>`mailto:${o}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(i)}`,Ac={partnership:Jl("collab@ajenaration.com","Partnership idea",`Hi Ayana,

I’d like to explore a partnership.

Company or brand:
Product, tool, or setup:
Who we want to reach:
The story or idea we have in mind:
Timing:
What success would look like:

Thanks,
[Your name]`),opportunity:Jl("work@ajenaration.com","Developer Advocate or Backend role",`Hi Ayana,

I’m reaching out about a role.

Company or team:
Role and job link:
What makes this opportunity a fit:
Timing:

Thanks,
[Your name]`),other:Jl("collab@ajenaration.com","A note for Ayana",`Hi Ayana,

I’d like to get in touch about:

A little context:
Timing:
What would be a helpful next step?

Thanks,
[Your name]`),technicalStory:Jl("collab@ajenaration.com","Technical story idea",`Hi Ayana,

I came across your Technical Story Brief and would like to talk about:

The idea or question:
Who it could help:
Timing:

Thanks,
[Your name]`)},ZS=()=>{const{navigateTo:o}=na(),[t,i]=ke.useState("partnership");return g.jsx("section",{className:"contact-cta",children:g.jsxs("div",{className:"contact-cta__panel",children:[g.jsx("p",{className:"contact-cta__eyebrow",children:"Next chapter"}),g.jsx("h2",{children:"Let’s make good technology easier to understand."}),g.jsx("p",{children:"I’m looking for a full-time Developer Advocate role and thoughtful partnerships around developer tools and computer setups."}),g.jsxs("div",{className:"contact-cta__email-start",children:[g.jsx("label",{htmlFor:"contact-inquiry-type",children:"What would you like to discuss?"}),g.jsxs("select",{id:"contact-inquiry-type",value:t,onChange:r=>i(r.target.value),children:[g.jsx("option",{value:"partnership",children:"A brand or sponsorship partnership"}),g.jsx("option",{value:"opportunity",children:"A Developer Advocate or Backend role"}),g.jsx("option",{value:"other",children:"Something else"})]}),g.jsxs("a",{href:Ac[t],className:"editorial-button editorial-button--light",children:[g.jsx(Po,{size:17,"aria-hidden":"true"})," Draft an email"]}),g.jsx("p",{children:"Opens a draft in your email app. Review it and send when you’re ready."})]}),g.jsx("div",{className:"contact-cta__actions",children:g.jsxs("button",{type:"button",onClick:()=>o("sponsorship"),className:"contact-cta__link",children:["Sponsorships & collaborations ",g.jsx(ea,{size:16,"aria-hidden":"true"})]})})]})})},KS=({onOpenAboutModal:o,onOpenProjectDetail:t,onOpenBlogDetail:i})=>{const{navigateTo:r}=na();return g.jsxs(g.Fragment,{children:[g.jsx(jS,{onOpenAboutModal:o}),g.jsx(YS,{}),g.jsx(qS,{onOpenProjectDetail:t,onOpenBlogDetail:i}),g.jsx("section",{className:"home-resource",children:g.jsxs("div",{className:"home-resource__inner",children:[g.jsxs("div",{children:[g.jsx("p",{className:"editorial-eyebrow",children:"Free resource"}),g.jsx("h2",{children:"A practical brief for your next technical story."}),g.jsx("p",{children:"Plan a tutorial, video, or product walkthrough with an open, no-signup template."})]}),g.jsxs("button",{type:"button",onClick:()=>r("resources"),className:"editorial-button editorial-button--text",children:["Explore the template ",g.jsx(ea,{size:16,"aria-hidden":"true"})]})]})}),g.jsx(ZS,{})]})},C_={"Languages & Frameworks":["Python","C#",".NET","Swift","Bash","Java","AngularJS","PHP","Spring Boot"],"Cloud & DevOps":["AWS","Azure","Docker","Kubernetes","GitHub Actions","Terraform"],Databases:["MySQL","PostgreSQL","MongoDB","ELK Stack","Oracle SQL"],"Tools & Observability":["Git","Postman","Linux","Dynatrace","JIRA","Grafana","Datadog","Splunk"],Security:["VPN","PKI","SSL","Vault","Incident Management"],"AI & ML":["TensorFlow","PyTorch","Scikit-learn","MLOps","Predictive Analytics"]},N_="/assets/fullname-DrKbOSlP.mp3",QS=({onNavigate:o})=>{const t=()=>{new Audio(N_).play()};return g.jsx("main",{className:"about-page",children:g.jsxs("div",{className:"about-page__inner",children:[g.jsxs("div",{className:"about-page__topline",children:[g.jsx("p",{className:"editorial-eyebrow",children:"A little about me"}),g.jsxs("button",{type:"button",onClick:()=>o("home"),className:"editorial-back-link",children:[g.jsx(zo,{size:16,"aria-hidden":"true"})," Back home"]})]}),g.jsxs("section",{className:"about-page__intro",children:[g.jsx("h1",{children:"I’m ajena."}),g.jsxs("p",{className:"about-page__pronunciation",children:[g.jsx("span",{children:"Backend engineer and developer advocate, based at the intersection of hardware and software."}),g.jsx("button",{type:"button",onClick:t,"aria-label":"Hear how to pronounce ajena",children:g.jsx(E_,{size:17,"aria-hidden":"true"})})]}),g.jsx("p",{className:"about-page__copy",children:"My work focuses on making complex technology accessible through storytelling and interactive media. I care about building meaningful connections and helping developer communities learn by doing."})]}),g.jsxs("section",{className:"about-page__tech","aria-labelledby":"about-tech-heading",children:[g.jsxs("div",{className:"about-page__section-heading",children:[g.jsx("p",{className:"editorial-eyebrow",children:"Tools of the trade"}),g.jsx("h2",{id:"about-tech-heading",children:"Technology I work with"})]}),g.jsx("div",{className:"about-page__tech-grid",children:Object.entries(C_).map(([i,r])=>g.jsxs("div",{className:"about-page__tech-group",children:[g.jsx("h3",{children:i}),g.jsx("div",{className:"about-page__tech-list",children:r.map(l=>g.jsx("span",{children:l},l))})]},i))})]}),g.jsxs("section",{className:"about-page__partnerships",children:[g.jsxs("div",{children:[g.jsx("p",{className:"editorial-eyebrow",children:"For teams & brands"}),g.jsx("h2",{children:"Developer advocacy, technical stories, and thoughtful partnerships."}),g.jsx("p",{children:"I’m interested in full-time Developer Advocate roles and collaborations with developer-tool and computer-hardware brands. I create practical technical content that helps people understand what they’re building with and what they’re building on."})]}),g.jsxs("div",{className:"about-page__actions",children:[g.jsxs("a",{href:"mailto:collab@ajenaration.com?subject=Media%20Kit%20Request&body=Hi%20Ayana%2C%0A%0AI%27d%20like%20to%20request%20your%20media%20kit!%0A%0AThank%20you%2C",className:"editorial-button editorial-button--primary",children:["Request media kit ",g.jsx(ea,{size:16,"aria-hidden":"true"})]}),g.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"editorial-button editorial-button--text",children:[g.jsx(Po,{size:16,"aria-hidden":"true"})," Email me"]})]})]})]})})},JS=[{platform:"YouTube",icon:g.jsx(T_,{size:20}),url:"https://www.youtube.com/watch?v=8m58xF2bnI8",views:"12.5K",title:"FlixList Project Walkthrough",image:"https://img.youtube.com/vi/8m58xF2bnI8/maxresdefault.jpg"},{platform:"TikTok",icon:g.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7563638573807766814",views:"45.2K",title:"What I Do When us-east-1 is Down",image:"/images/r-01.gif"},{platform:"TikTok",icon:g.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7563720367739505951",views:"82.1K",title:"Day in the Life ft. PagerDuty",image:"/images/r-02.gif"},{platform:"TikTok",icon:g.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7574134173900885279",views:"28.4K",title:"Working Hard When Cloudflare is Down",image:"/images/r-03.png"},{platform:"TikTok",icon:g.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7574331979953474846",views:"156K",title:"Work vs Personal: Another Cloudflare Outage",image:"/images/hello-2.jpg"}],$S=({onNavigate:o})=>g.jsxs("main",{className:"sponsorship-page",children:[g.jsx("section",{className:"sponsorship-page__hero",children:g.jsxs("div",{className:"sponsorship-page__hero-inner",children:[g.jsxs("div",{className:"sponsorship-page__hero-top",children:[g.jsx("p",{className:"editorial-eyebrow",children:"Partnerships"}),g.jsxs("button",{type:"button",onClick:()=>o("home"),className:"editorial-back-link",children:[g.jsx(zo,{size:16,"aria-hidden":"true"})," Back home"]})]}),g.jsx("h1",{children:"Good tools deserve good stories."}),g.jsx("p",{children:"I’m interested in partnerships with developer-tool and computer-hardware brands. My focus is hands-on technical content that helps people understand what they’re building with and what they’re building on."}),g.jsxs("a",{href:Ac.partnership,className:"editorial-button editorial-button--primary",children:[g.jsx(Po,{size:16,"aria-hidden":"true"})," Start a conversation"]})]})}),g.jsx("section",{className:"sponsorship-page__partners","aria-label":"Previous partners",children:g.jsxs("div",{className:"sponsorship-page__partners-inner",children:[g.jsx("p",{className:"editorial-eyebrow",children:"Past collaborators"}),g.jsx("div",{className:"sponsorship-page__partner-list",children:Ec.map(t=>g.jsx("span",{children:t},t))})]})}),g.jsxs("section",{className:"sponsorship-page__content",children:[g.jsxs("div",{className:"sponsorship-page__section-heading",children:[g.jsxs("div",{children:[g.jsx("p",{className:"editorial-eyebrow",children:"Selected campaigns"}),g.jsx("h2",{children:"Content showcase"})]}),g.jsx("p",{children:"Technical explainers, product stories, and behind-the-scenes moments."})]}),g.jsx("div",{className:"sponsorship-page__grid",children:JS.map(t=>g.jsxs("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:"sponsorship-content-card",children:[g.jsxs("div",{className:"sponsorship-content-card__image",children:[g.jsx("img",{src:t.image,alt:t.title}),g.jsx("span",{className:"sponsorship-content-card__play","aria-hidden":"true",children:t.icon})]}),g.jsxs("div",{className:"sponsorship-content-card__meta",children:[g.jsx("span",{children:t.platform}),g.jsxs("span",{children:[t.views," views"]})]}),g.jsxs("h3",{children:[t.title,g.jsx(ea,{size:16,"aria-hidden":"true"})]})]},t.title))})]}),g.jsx("section",{className:"sponsorship-page__cta",children:g.jsxs("div",{className:"sponsorship-page__cta-inner",children:[g.jsx("p",{className:"editorial-eyebrow",children:"Hardware, software, community"}),g.jsx("h2",{children:"Have a setup or a story in mind?"}),g.jsx("p",{children:"I’m open to sponsorships involving computer setups, hardware, and developer tools. Tell me what you’re making and who you want to reach."}),g.jsxs("a",{href:Ac.partnership,className:"editorial-button editorial-button--light",children:["Pitch a partnership ",g.jsx(ea,{size:16,"aria-hidden":"true"})]}),g.jsx("p",{className:"sponsorship-page__email-note",children:"Opens an email draft with a few prompts to help start the conversation."})]})})]}),kg=({children:o,title:t,className:i=""})=>{const r=ke.useRef(null),[l,c]=ke.useState(!1),[h,d]=ke.useState(!1),[m,p]=ke.useState(0),[_,y]=ke.useState(0),S=M=>{d(!0),p(M.pageX-(r.current?.offsetLeft||0)),y(r.current?.scrollLeft||0)},b=()=>d(!1),A=M=>{if(!h||!r.current)return;M.preventDefault();const x=M.pageX-r.current.offsetLeft;r.current.scrollLeft=_-(x-m)*2},T=M=>{r.current?.scrollBy({left:M==="left"?-400:400,behavior:"smooth"})};return g.jsx("section",{className:`editorial-carousel ${i}`,children:g.jsxs("div",{className:"editorial-carousel__inner",children:[g.jsxs("header",{className:"editorial-carousel__header",children:[g.jsxs("div",{children:[g.jsx("p",{className:"editorial-eyebrow",children:"Browse the collection"}),g.jsx("h2",{children:t})]}),g.jsx("p",{className:"editorial-carousel__hint",children:h?"Release to stop":"Drag or use arrows to explore"})]}),g.jsxs("div",{className:"editorial-carousel__frame",onMouseEnter:()=>c(!0),onMouseLeave:()=>{c(!1),d(!1)},children:[g.jsx("div",{ref:r,onMouseDown:S,onMouseUp:b,onMouseMove:A,className:`editorial-carousel__track ${h?"is-dragging":""}`,style:{userSelect:"none"},children:o}),l&&g.jsxs("div",{className:"editorial-carousel__controls",children:[g.jsx("button",{type:"button",onClick:()=>T("left"),"aria-label":"Scroll left",children:g.jsx(eS,{size:18})}),g.jsx("button",{type:"button",onClick:()=>T("right"),"aria-label":"Scroll right",children:g.jsx(S_,{size:18})})]})]}),g.jsx("p",{className:"editorial-carousel__mobile-hint",children:"Swipe to explore"})]})})},Vg=[{id:1,title:"Atom: Generative Particle Study",description:"A creative-coding experiment built while learning Claude. Three.js positions and morphs particles through an atom, a fixed-gear bicycle, a deadlift, coffee, code, and a heart. Claude generates short reflections; the particle geometry itself is calculated in the app.",tags:["Three.js","React","TypeScript","Claude API","Generative Art","Mathematical Visualization"],image:"/images/atom-particles.svg",link:"",demoUrl:"/atom"},{id:2,title:"Pokéview",description:"Built a community data platform for Pokémon trainers with collection analytics, trainer profiles, and searchable in-game data.",tags:["PHP","AWS","MySQL","JavaScript","Data Analytics"],image:"/images/pv-01.gif",link:"https://github.com/ajenaration/pokeview"},{id:3,title:"Mobile/Web Inventory Upgrade @ Rogers/Fido",description:"Contributed to a Rogers/Fido inventory upgrade focused on dependable tracking, reconciliation, and order processing across web and mobile workflows.",tags:["React","Node.js","Supply Chain","Full Stack","Enterprise Systems"],image:"/images/r-01.gif",link:""},{id:4,title:"Processing @ Brain",description:"Created generative visuals that combine Processing, sound reactivity, and interactive motion for immersive art and music experiences.",tags:["Processing","Generative Art","Creative Coding","Sound Reactivity"],image:"/images/fl-01.gif",link:"https://github.com/ajenaration/visuals"},{id:18,title:"Particle Network Visualizer",description:"A reusable React and Canvas 2D version of the particle network from my previous portfolio. The walkthrough shows the original site in context on a laptop and phone.",tags:["React","Canvas 2D","TypeScript","Generative Art","Open Source"],image:"/images/previous-portfolio-poster.jpg",link:"https://github.com/ajenaration/blue-portfolio",demoUrl:"/visualizer",previewVideoUrl:"/videos/previous-portfolio-walkthrough.mp4",phonePreviewVideoUrl:"/videos/previous-portfolio-mobile.mp4",phonePreviewPoster:"/images/previous-portfolio-mobile-poster.jpg"},{id:5,title:"WarZone",description:"Built a Python and Jupyter model for exploring the likelihood of conflict between countries, pairing analytical methods with clear visualizations.",tags:["Python","Jupyter Notebooks","Data Science"],image:"/images/r-03.png",link:"https://github.com/ajenaration/warzone"},{id:6,title:"OverTheLuna",description:"Built a Shopify storefront for handmade products with AJAX-powered browsing and a responsive purchase experience.",tags:["Shopify","AJAX","jQuery","JavaScript","PowerBI"],image:"/images/otl-01.gif",link:"https://github.com/ajenaration/overtheluna"},{id:7,title:"Learn2Code",description:"A hackathon project designed to help learners develop technical, empathetic, and mental well-being skills through multimedia.",tags:["Python","Flask","HTML","JavaScript","Angular"],image:"/images/ltc-01.gif",link:"https://github.com/ajenaration/hackTheMountain"},{id:8,title:"5G Network Integration @ Rogers",description:"Contributed to seamless 5G network infrastructure integration with focus on optimization, reliability, and security. Developed automation scripts for deployment and monitoring.",tags:["5G","Network Engineering","Automation","DevOps","Infrastructure"],image:"/images/r-02.gif",link:""},{id:9,title:"FlixList",description:"A robust media tracking platform built at MLH hackathon with Python, Flask, Docker, and monitoring with Prometheus & Grafana.",tags:["Python","Flask","Docker","AWS","PostgreSQL"],image:"/images/fl-02.jpg",link:"https://github.com/ajenaration/flixlist"},{id:10,title:"YouTubify",description:"A Python app that leverages YouTube and Spotify APIs to create curated playlists using NLP and recommendation algorithms.",tags:["Python","ML/AI","YouTube API","Spotify API"],image:"/images/mr-01.gif",link:"https://github.com/ajenaration/youtubify"},{id:11,title:"Daily Report",description:"A Python automation script that sends daily email reports using SMTP, demonstrating mail automation and scheduled tasks.",tags:["Python","SMTP","HTML","Automation"],image:"/images/hello-2.jpg",link:"https://github.com/ajenaration/daily-report"},{id:12,title:"The Detailed Friend",description:"A personal diary application that helps users keep track of life's important moments with Django and React.",tags:["Python","Django","JavaScript","React"],image:"/images/fl-03.png",link:"https://github.com/ajenaration/the-detailed-friend"},{id:13,title:"Eater",description:"A fun collaborative app that helps friends decide what to eat together using React.",tags:["JavaScript","React"],image:"/images/otl-04.png",link:"https://github.com/ajenaration/eater"},{id:14,title:"BirthYay!",description:"An automated birthday reminder system using Google Sheets and App Scripts with email notifications.",tags:["Google Sheets","App Scripts","Automation"],image:"/images/hello.jpg",link:"https://github.com/ajenaration/birthyay"},{id:15,title:"Multiplication & Me",description:"An educational app built with Elm to help grade 2 students learn multiplication through design thinking.",tags:["Elm","Functional Programming","Design Thinking"],image:"/images/ltc-02.png",link:"https://github.com/ajenaration/mult-and-me"},{id:16,title:"Portfolio for Derya",description:"A professional portfolio website showcasing skills and work experience, built at MLH hackathon.",tags:["Python","HTML","CSS","JavaScript"],image:"/images/f-03.png",link:"https://github.com/ajenaration/Portfolio"},{id:17,title:"Meal Randomizer Mobile App",description:"A fun and intuitive mobile application that helps users discover new meal ideas with customizable dietary filters and ingredient preferences.",tags:["Mobile Development","React Native","API Integration","UX Design"],image:"/images/mr-02.png",link:""}],jg=[{id:13,title:"Think Like a Lead Engineer: System Design for Beginners",excerpt:"Demystifying system design through three mental models refined from 100+ production engineering interviews. Learn the Sprocky Checklist, think about what others miss, and apply the Grandma Test to solve any system design problem with confidence.",date:"January 18, 2026",readTime:"15 min read",platform:"Medium",url:"#"},{id:1,title:"AI Tools & Workflows: Building Your Development Stack in 2025",excerpt:"Explore essential AI tools and workflows that are transforming development. From code generation to automation, discover how to integrate these tools into your development process.",date:"January 18, 2026",readTime:"13 min read",platform:"Medium",url:"#"},{id:2,title:"Documenting AI: Best Practices for AI Tool Integration",excerpt:"Learn how to document and standardize AI tool usage across your team. Create workflows that maximize efficiency while maintaining code quality and team collaboration.",date:"January 16, 2026",readTime:"11 min read",platform:"Dev.to",url:"#"},{id:3,title:"AI in Everyday Life: How Algorithms Shape Our World",excerpt:"Artificial Intelligence isn't just a futuristic concept confined to sci-fi movies. It's an integral part of our daily lives, shaping our experiences from morning routines to work productivity.",date:"July 18, 2025",readTime:"10 min read",platform:"Medium",url:"#"},{id:4,title:"Beyond Frameworks: The Power of Vanilla JavaScript",excerpt:"While modern frameworks are powerful, there's incredible strength in understanding vanilla JavaScript fundamentals. Explore why going framework-less can be liberating and efficient.",date:"July 10, 2025",readTime:"9 min read",platform:"Dev.to",url:"#"},{id:5,title:"Ethical AI: Building Responsible Technology",excerpt:"As AI becomes more prevalent, the importance of building ethical AI systems cannot be overstated. This article explores responsibility in technology development.",date:"June 28, 2025",readTime:"11 min read",platform:"Medium",url:"#"},{id:6,title:"Demystifying Cloud Computing: A Beginner's Guide",excerpt:"Cloud computing has revolutionized how we deploy and scale applications. A comprehensive guide to understanding the cloud and its various models.",date:"June 15, 2025",readTime:"8 min read",platform:"Dev.to",url:"#"},{id:7,title:"The Art of Debugging: A Developer's Essential Skill",excerpt:"Debugging isn't just about fixing bugs. It's about understanding your code deeply. Learn strategies and techniques that make you a more effective developer.",date:"May 30, 2025",readTime:"12 min read",platform:"Medium",url:"#"},{id:8,title:"Beyond Aesthetics: Designing for User Experience",excerpt:"Good design goes beyond beauty. Discover how UX design principles can create products that are both beautiful and functional.",date:"May 12, 2025",readTime:"7 min read",platform:"Dev.to",url:"#"},{id:9,title:"Mastering Markdown for Developers and Documentarians",excerpt:"Markdown is a powerful tool for documentation and communication. Learn how to write clear, professional documentation using Markdown.",date:"April 25, 2025",readTime:"6 min read",platform:"Medium",url:"#"},{id:10,title:"The Evolution of Dark Mode: More Than Just a Trend",excerpt:"Dark mode has evolved from a niche feature to a standard expectation. Explore its history, benefits, and implementation best practices.",date:"April 10, 2025",readTime:"8 min read",platform:"Dev.to",url:"#"},{id:11,title:"Navigating Burnout: Strategies for Sustainable Development",excerpt:"Developer burnout is real. Learn practical strategies to maintain a sustainable pace and keep your passion for coding alive.",date:"March 28, 2025",readTime:"10 min read",platform:"Medium",url:"#"},{id:12,title:"Cultivating Creativity in a Tech-Driven World",excerpt:"In a world of algorithms and data, how do we maintain our creative edge? Explore the intersection of technology and creativity.",date:"March 15, 2025",readTime:"9 min read",platform:"Dev.to",url:"#"}],eM=({onOpenProjectDetail:o,onOpenBlogDetail:t})=>{const{navigateTo:i}=na();return g.jsxs("main",{className:"work-page",children:[g.jsx("section",{className:"work-page__hero",children:g.jsxs("div",{className:"work-page__hero-inner",children:[g.jsx("p",{className:"editorial-eyebrow",children:"Selected work"}),g.jsx("h1",{children:"Projects, systems & stories."}),g.jsx("p",{className:"work-page__intro",children:"A collection of things I’ve built, explored, and written about, spanning backend systems, creative technology, and developer education."}),g.jsxs("div",{className:"work-page__counts","aria-label":"Portfolio totals",children:[g.jsxs("span",{children:[g.jsx(M_,{size:16,"aria-hidden":"true"})," ",Vg.length," projects"]}),g.jsxs("span",{children:[g.jsx(y_,{size:16,"aria-hidden":"true"})," ",jg.length," articles"]})]})]})}),g.jsx(kg,{title:"Selected projects",className:"work-page__carousel",children:Vg.map(r=>g.jsx("div",{className:"editorial-carousel__item editorial-carousel__item--project",children:g.jsx(w_,{project:r,variant:"editorial",onClick:()=>o(r)})},r.id))}),g.jsx(kg,{title:"Writing & technical stories",className:"work-page__carousel",children:jg.map(r=>g.jsx("div",{className:"editorial-carousel__item editorial-carousel__item--article",children:g.jsx(R_,{post:r,variant:"editorial",onClick:()=>t(r)})},r.id))}),g.jsx("section",{className:"work-page__cta",children:g.jsxs("div",{className:"work-page__cta-inner",children:[g.jsx("p",{className:"editorial-eyebrow",children:"Let’s work together"}),g.jsx("h2",{children:"Engineering for developers. Stories for everyone."}),g.jsx("p",{children:"I’m open to full-time Developer Advocate roles and thoughtful technical partnerships across developer tools and computer hardware."}),g.jsxs("div",{className:"work-page__cta-actions",children:[g.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"editorial-button editorial-button--primary",children:[g.jsx(Po,{size:16,"aria-hidden":"true"})," Get in touch"]}),g.jsxs("button",{type:"button",onClick:()=>i("sponsorship"),className:"editorial-button editorial-button--light",children:["Sponsorship details ",g.jsx(ea,{size:16,"aria-hidden":"true"})]})]})]})})]})},tM=["Who the story is for and what they should take away","The real problem, workflow, or question behind it","A clear outline for the explanation and demo","Technical checks, caveats, and sponsorship disclosure","A useful next step and a way to learn what resonated"],nM=()=>{const{navigateTo:o}=na();return g.jsxs("main",{className:"resources-page",children:[g.jsx("section",{className:"resources-page__hero",children:g.jsxs("div",{className:"resources-page__hero-inner",children:[g.jsxs("div",{className:"resources-page__topline",children:[g.jsx("p",{className:"editorial-eyebrow",children:"Resources"}),g.jsxs("button",{type:"button",onClick:()=>o("home"),className:"editorial-back-link",children:[g.jsx(zo,{size:16,"aria-hidden":"true"})," Back home"]})]}),g.jsx("h1",{children:"Make technical ideas easier to share."}),g.jsx("p",{children:"Practical tools for planning clear tutorials, thoughtful product stories, and useful developer education."})]})}),g.jsxs("section",{className:"resources-page__collection","aria-labelledby":"technical-story-brief-title",children:[g.jsxs("article",{className:"resources-page__resource",children:[g.jsxs("div",{className:"resources-page__resource-copy",children:[g.jsx("p",{className:"editorial-eyebrow",children:"Free template · No signup"}),g.jsx("h2",{id:"technical-story-brief-title",children:"Technical story brief"}),g.jsx("p",{children:"A reusable planning sheet for turning an engineering idea, tool, or workflow into a clear story people can follow."}),g.jsxs("a",{href:"/resources/technical-story-brief.md",download:!0,className:"editorial-button editorial-button--primary",children:[g.jsx(Iy,{size:17,"aria-hidden":"true"})," Download the template"]}),g.jsx("span",{className:"resources-page__file-note",children:"Markdown file. Open it in any text editor or copy it into your notes app."})]}),g.jsxs("div",{className:"resources-page__preview",children:[g.jsx("p",{className:"resources-page__preview-label",children:"Inside the brief"}),g.jsx("ol",{children:tM.map((t,i)=>g.jsxs("li",{children:[g.jsx("span",{children:String(i+1).padStart(2,"0")}),t]},t))})]})]}),g.jsx("p",{className:"resources-page__note",children:"Use it for your own work, adapt it to your voice, and keep the claims grounded in what you can show."})]}),g.jsxs("section",{className:"resources-page__contact",children:[g.jsx("p",{className:"editorial-eyebrow",children:"Have a story in mind?"}),g.jsx("h2",{children:"Let’s make it useful to the people you want to reach."}),g.jsxs("a",{href:Ac.technicalStory,className:"editorial-button editorial-button--text",children:["Start a conversation ",g.jsx(ea,{size:16,"aria-hidden":"true"})]})]})]})};const kd="160",iM=0,Xg=1,aM=2,D_=1,rM=2,Qi=3,Va=0,Gn=1,Ji=2,Ha=0,xs=1,Wg=2,qg=3,Yg=4,sM=5,pr=100,oM=101,lM=102,Zg=103,Kg=104,cM=200,uM=201,fM=202,dM=203,Cd=204,Nd=205,hM=206,pM=207,mM=208,gM=209,_M=210,vM=211,xM=212,yM=213,SM=214,MM=0,bM=1,EM=2,wc=3,TM=4,AM=5,wM=6,RM=7,L_=0,CM=1,NM=2,Ga=0,DM=1,LM=2,UM=3,OM=4,zM=5,PM=6,U_=300,Ss=301,Ms=302,Dd=303,Ld=304,Uc=306,Ud=1e3,Si=1001,Od=1002,Nn=1003,Qg=1004,Kf=1005,ui=1006,BM=1007,Uo=1008,ka=1009,IM=1010,FM=1011,Vd=1012,O_=1013,Ba=1014,Ia=1015,Oo=1016,z_=1017,P_=1018,gr=1020,HM=1021,Mi=1023,GM=1024,kM=1025,_r=1026,bs=1027,VM=1028,B_=1029,jM=1030,I_=1031,F_=1033,Qf=33776,Jf=33777,$f=33778,ed=33779,Jg=35840,$g=35841,e0=35842,t0=35843,H_=36196,n0=37492,i0=37496,a0=37808,r0=37809,s0=37810,o0=37811,l0=37812,c0=37813,u0=37814,f0=37815,d0=37816,h0=37817,p0=37818,m0=37819,g0=37820,_0=37821,td=36492,v0=36494,x0=36495,XM=36283,y0=36284,S0=36285,M0=36286,G_=3e3,vr=3001,WM=3200,qM=3201,YM=0,ZM=1,fi="",Sn="srgb",ta="srgb-linear",jd="display-p3",Oc="display-p3-linear",Rc="linear",kt="srgb",Cc="rec709",Nc="p3",ts=7680,b0=519,KM=512,QM=513,JM=514,k_=515,$M=516,eb=517,tb=518,nb=519,E0=35044,T0="300 es",zd=1035,$i=2e3,Dc=2001;class Ts{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const r=this._listeners[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=Math.PI/180,Pd=180/Math.PI;function Io(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Tn[o&255]+Tn[o>>8&255]+Tn[o>>16&255]+Tn[o>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[i&63|128]+Tn[i>>8&255]+"-"+Tn[i>>16&255]+Tn[i>>24&255]+Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]).toLowerCase()}function Hn(o,t,i){return Math.max(t,Math.min(i,o))}function ib(o,t){return(o%t+t)%t}function id(o,t,i){return(1-i)*o+i*t}function A0(o){return(o&o-1)===0&&o!==0}function Bd(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Eo(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Fn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Et{constructor(t=0,i=0){Et.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Hn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*r-h*l+t.x,this.y=c*l+h*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(t,i,r,l,c,h,d,m,p){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,h,d,m,p)}set(t,i,r,l,c,h,d,m,p){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=m,_[6]=r,_[7]=h,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],m=r[6],p=r[1],_=r[4],y=r[7],S=r[2],b=r[5],A=r[8],T=l[0],M=l[3],x=l[6],B=l[1],R=l[4],z=l[7],W=l[2],G=l[5],P=l[8];return c[0]=h*T+d*B+m*W,c[3]=h*M+d*R+m*G,c[6]=h*x+d*z+m*P,c[1]=p*T+_*B+y*W,c[4]=p*M+_*R+y*G,c[7]=p*x+_*z+y*P,c[2]=S*T+b*B+A*W,c[5]=S*M+b*R+A*G,c[8]=S*x+b*z+A*P,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],_=t[8];return i*h*_-i*d*p-r*c*_+r*d*m+l*c*p-l*h*m}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],_=t[8],y=_*h-d*p,S=d*m-_*c,b=p*c-h*m,A=i*y+r*S+l*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(l*p-_*r)*T,t[2]=(d*r-l*h)*T,t[3]=S*T,t[4]=(_*i-l*m)*T,t[5]=(l*c-d*i)*T,t[6]=b*T,t[7]=(r*m-p*i)*T,t[8]=(h*i-r*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*h+p*d)+h+t,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(ad.makeScale(t,i)),this}rotate(t){return this.premultiply(ad.makeRotation(-t)),this}translate(t,i){return this.premultiply(ad.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ad=new dt;function V_(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Lc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ab(){const o=Lc("canvas");return o.style.display="block",o}const w0={};function Do(o){o in w0||(w0[o]=!0,console.warn(o))}const R0=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),C0=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$l={[ta]:{transfer:Rc,primaries:Cc,toReference:o=>o,fromReference:o=>o},[Sn]:{transfer:kt,primaries:Cc,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[Oc]:{transfer:Rc,primaries:Nc,toReference:o=>o.applyMatrix3(C0),fromReference:o=>o.applyMatrix3(R0)},[jd]:{transfer:kt,primaries:Nc,toReference:o=>o.convertSRGBToLinear().applyMatrix3(C0),fromReference:o=>o.applyMatrix3(R0).convertLinearToSRGB()}},rb=new Set([ta,Oc]),zt={enabled:!0,_workingColorSpace:ta,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!rb.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,t,i){if(this.enabled===!1||t===i||!t||!i)return o;const r=$l[t].toReference,l=$l[i].fromReference;return l(r(o))},fromWorkingColorSpace:function(o,t){return this.convert(o,this._workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this._workingColorSpace)},getPrimaries:function(o){return $l[o].primaries},getTransfer:function(o){return o===fi?Rc:$l[o].transfer}};function ys(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function rd(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ns;class j_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ns===void 0&&(ns=Lc("canvas")),ns.width=t.width,ns.height=t.height;const r=ns.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ns}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Lc("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=ys(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(ys(i[r]/255)*255):i[r]=ys(i[r]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sb=0;class X_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Io(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(sd(l[h].image)):c.push(sd(l[h]))}else c=sd(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function sd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?j_.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ob=0;class $n extends Ts{constructor(t=$n.DEFAULT_IMAGE,i=$n.DEFAULT_MAPPING,r=Si,l=Si,c=ui,h=Uo,d=Mi,m=ka,p=$n.DEFAULT_ANISOTROPY,_=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Io(),this.name="",this.source=new X_(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof _=="string"?this.colorSpace=_:(Do("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=_===vr?Sn:fi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==U_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ud:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Od:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ud:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Od:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Do("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Sn?vr:G_}set encoding(t){Do("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===vr?Sn:fi}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=U_;$n.DEFAULT_ANISOTROPY=1;class Xt{constructor(t=0,i=0,r=0,l=1){Xt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const m=t.elements,p=m[0],_=m[4],y=m[8],S=m[1],b=m[5],A=m[9],T=m[2],M=m[6],x=m[10];if(Math.abs(_-S)<.01&&Math.abs(y-T)<.01&&Math.abs(A-M)<.01){if(Math.abs(_+S)<.1&&Math.abs(y+T)<.1&&Math.abs(A+M)<.1&&Math.abs(p+b+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const R=(p+1)/2,z=(b+1)/2,W=(x+1)/2,G=(_+S)/4,P=(y+T)/4,ge=(A+M)/4;return R>z&&R>W?R<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(R),l=G/r,c=P/r):z>W?z<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(z),r=G/l,c=ge/l):W<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(W),r=P/c,l=ge/c),this.set(r,l,c,i),this}let B=Math.sqrt((M-A)*(M-A)+(y-T)*(y-T)+(S-_)*(S-_));return Math.abs(B)<.001&&(B=1),this.x=(M-A)/B,this.y=(y-T)/B,this.z=(S-_)/B,this.w=Math.acos((p+b+x-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lb extends Ts{constructor(t=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Xt(0,0,t,i),this.scissorTest=!1,this.viewport=new Xt(0,0,t,i);const l={width:t,height:i,depth:1};r.encoding!==void 0&&(Do("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===vr?Sn:fi),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new $n(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(t,i,r=1){(this.width!==t||this.height!==i||this.depth!==r)&&(this.width=t,this.height=i,this.depth=r,this.texture.image.width=t,this.texture.image.height=i,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new X_(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yr extends lb{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class W_ extends $n{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cb extends $n{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fo{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,h,d){let m=r[l+0],p=r[l+1],_=r[l+2],y=r[l+3];const S=c[h+0],b=c[h+1],A=c[h+2],T=c[h+3];if(d===0){t[i+0]=m,t[i+1]=p,t[i+2]=_,t[i+3]=y;return}if(d===1){t[i+0]=S,t[i+1]=b,t[i+2]=A,t[i+3]=T;return}if(y!==T||m!==S||p!==b||_!==A){let M=1-d;const x=m*S+p*b+_*A+y*T,B=x>=0?1:-1,R=1-x*x;if(R>Number.EPSILON){const W=Math.sqrt(R),G=Math.atan2(W,x*B);M=Math.sin(M*G)/W,d=Math.sin(d*G)/W}const z=d*B;if(m=m*M+S*z,p=p*M+b*z,_=_*M+A*z,y=y*M+T*z,M===1-d){const W=1/Math.sqrt(m*m+p*p+_*_+y*y);m*=W,p*=W,_*=W,y*=W}}t[i]=m,t[i+1]=p,t[i+2]=_,t[i+3]=y}static multiplyQuaternionsFlat(t,i,r,l,c,h){const d=r[l],m=r[l+1],p=r[l+2],_=r[l+3],y=c[h],S=c[h+1],b=c[h+2],A=c[h+3];return t[i]=d*A+_*y+m*b-p*S,t[i+1]=m*A+_*S+p*y-d*b,t[i+2]=p*A+_*b+d*S-m*y,t[i+3]=_*A-d*y-m*S-p*b,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,m=Math.sin,p=d(r/2),_=d(l/2),y=d(c/2),S=m(r/2),b=m(l/2),A=m(c/2);switch(h){case"XYZ":this._x=S*_*y+p*b*A,this._y=p*b*y-S*_*A,this._z=p*_*A+S*b*y,this._w=p*_*y-S*b*A;break;case"YXZ":this._x=S*_*y+p*b*A,this._y=p*b*y-S*_*A,this._z=p*_*A-S*b*y,this._w=p*_*y+S*b*A;break;case"ZXY":this._x=S*_*y-p*b*A,this._y=p*b*y+S*_*A,this._z=p*_*A+S*b*y,this._w=p*_*y-S*b*A;break;case"ZYX":this._x=S*_*y-p*b*A,this._y=p*b*y+S*_*A,this._z=p*_*A-S*b*y,this._w=p*_*y+S*b*A;break;case"YZX":this._x=S*_*y+p*b*A,this._y=p*b*y+S*_*A,this._z=p*_*A-S*b*y,this._w=p*_*y-S*b*A;break;case"XZY":this._x=S*_*y-p*b*A,this._y=p*b*y-S*_*A,this._z=p*_*A+S*b*y,this._w=p*_*y+S*b*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],_=i[6],y=i[10],S=r+d+y;if(S>0){const b=.5/Math.sqrt(S+1);this._w=.25/b,this._x=(_-m)*b,this._y=(c-p)*b,this._z=(h-l)*b}else if(r>d&&r>y){const b=2*Math.sqrt(1+r-d-y);this._w=(_-m)/b,this._x=.25*b,this._y=(l+h)/b,this._z=(c+p)/b}else if(d>y){const b=2*Math.sqrt(1+d-r-y);this._w=(c-p)/b,this._x=(l+h)/b,this._y=.25*b,this._z=(m+_)/b}else{const b=2*Math.sqrt(1+y-r-d);this._w=(h-l)/b,this._x=(c+p)/b,this._y=(m+_)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,h=t._w,d=i._x,m=i._y,p=i._z,_=i._w;return this._x=r*_+h*d+l*p-c*m,this._y=l*_+h*m+c*d-r*p,this._z=c*_+h*p+r*m-l*d,this._w=h*_-r*d-l*m-c*p,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+r*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const b=1-i;return this._w=b*h+i*this._w,this._x=b*r+i*this._x,this._y=b*l+i*this._y,this._z=b*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),_=Math.atan2(p,d),y=Math.sin((1-i)*_)/p,S=Math.sin(i*_)/p;return this._w=h*y+this._w*S,this._x=r*y+this._x*S,this._y=l*y+this._y*S,this._z=c*y+this._z*S,this._onChangeCallback(),this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=Math.random(),i=Math.sqrt(1-t),r=Math.sqrt(t),l=2*Math.PI*Math.random(),c=2*Math.PI*Math.random();return this.set(i*Math.cos(l),r*Math.sin(c),r*Math.cos(c),i*Math.sin(l))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(t=0,i=0,r=0){ee.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(N0.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(N0.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,h=t.y,d=t.z,m=t.w,p=2*(h*l-d*r),_=2*(d*i-c*l),y=2*(c*r-h*i);return this.x=i+m*p+h*y-d*_,this.y=r+m*_+d*p-c*y,this.z=l+m*y+c*_-h*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-r*m,this.z=r*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return od.copy(this).projectOnVector(t),this.sub(od)}reflect(t){return this.sub(od.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Hn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,r=Math.sqrt(1-t**2);return this.x=r*Math.cos(i),this.y=r*Math.sin(i),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const od=new ee,N0=new Fo;class Ho{constructor(t=new ee(1/0,1/0,1/0),i=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(_i.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(_i.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=_i.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,_i):_i.fromBufferAttribute(c,h),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ec.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ec.copy(r.boundingBox)),ec.applyMatrix4(t.matrixWorld),this.union(ec)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),tc.subVectors(this.max,To),is.subVectors(t.a,To),as.subVectors(t.b,To),rs.subVectors(t.c,To),La.subVectors(as,is),Ua.subVectors(rs,as),lr.subVectors(is,rs);let i=[0,-La.z,La.y,0,-Ua.z,Ua.y,0,-lr.z,lr.y,La.z,0,-La.x,Ua.z,0,-Ua.x,lr.z,0,-lr.x,-La.y,La.x,0,-Ua.y,Ua.x,0,-lr.y,lr.x,0];return!ld(i,is,as,rs,tc)||(i=[1,0,0,0,1,0,0,0,1],!ld(i,is,as,rs,tc))?!1:(nc.crossVectors(La,Ua),i=[nc.x,nc.y,nc.z],ld(i,is,as,rs,tc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],_i=new ee,ec=new Ho,is=new ee,as=new ee,rs=new ee,La=new ee,Ua=new ee,lr=new ee,To=new ee,tc=new ee,nc=new ee,cr=new ee;function ld(o,t,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){cr.fromArray(o,c);const d=l.x*Math.abs(cr.x)+l.y*Math.abs(cr.y)+l.z*Math.abs(cr.z),m=t.dot(cr),p=i.dot(cr),_=r.dot(cr);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>d)return!1}return!0}const ub=new Ho,Ao=new ee,cd=new ee;class zc{constructor(t=new ee,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):ub.setFromPoints(t).getCenter(r);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);const i=Ao.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Ao,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(cd)),this.expandByPoint(Ao.copy(t.center).sub(cd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new ee,ud=new ee,ic=new ee,Oa=new ee,fd=new ee,ac=new ee,dd=new ee;class q_{constructor(t=new ee,i=new ee(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=qi.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,i),qi.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){ud.copy(t).add(i).multiplyScalar(.5),ic.copy(i).sub(t).normalize(),Oa.copy(this.origin).sub(ud);const c=t.distanceTo(i)*.5,h=-this.direction.dot(ic),d=Oa.dot(this.direction),m=-Oa.dot(ic),p=Oa.lengthSq(),_=Math.abs(1-h*h);let y,S,b,A;if(_>0)if(y=h*m-d,S=h*d-m,A=c*_,y>=0)if(S>=-A)if(S<=A){const T=1/_;y*=T,S*=T,b=y*(y+h*S+2*d)+S*(h*y+S+2*m)+p}else S=c,y=Math.max(0,-(h*S+d)),b=-y*y+S*(S+2*m)+p;else S=-c,y=Math.max(0,-(h*S+d)),b=-y*y+S*(S+2*m)+p;else S<=-A?(y=Math.max(0,-(-h*c+d)),S=y>0?-c:Math.min(Math.max(-c,-m),c),b=-y*y+S*(S+2*m)+p):S<=A?(y=0,S=Math.min(Math.max(-c,-m),c),b=S*(S+2*m)+p):(y=Math.max(0,-(h*c+d)),S=y>0?c:Math.min(Math.max(-c,-m),c),b=-y*y+S*(S+2*m)+p);else S=h>0?-c:c,y=Math.max(0,-(h*S+d)),b=-y*y+S*(S+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,y),l&&l.copy(ud).addScaledVector(ic,S),b}intersectSphere(t,i){qi.subVectors(t.center,this.origin);const r=qi.dot(this.direction),l=qi.dot(qi)-r*r,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,m=r+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,h,d,m;const p=1/this.direction.x,_=1/this.direction.y,y=1/this.direction.z,S=this.origin;return p>=0?(r=(t.min.x-S.x)*p,l=(t.max.x-S.x)*p):(r=(t.max.x-S.x)*p,l=(t.min.x-S.x)*p),_>=0?(c=(t.min.y-S.y)*_,h=(t.max.y-S.y)*_):(c=(t.max.y-S.y)*_,h=(t.min.y-S.y)*_),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),y>=0?(d=(t.min.z-S.z)*y,m=(t.max.z-S.z)*y):(d=(t.max.z-S.z)*y,m=(t.min.z-S.z)*y),r>m||d>l)||((d>r||r!==r)&&(r=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,i,r,l,c){fd.subVectors(i,t),ac.subVectors(r,t),dd.crossVectors(fd,ac);let h=this.direction.dot(dd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Oa.subVectors(this.origin,t);const m=d*this.direction.dot(ac.crossVectors(Oa,ac));if(m<0)return null;const p=d*this.direction.dot(fd.cross(Oa));if(p<0||m+p>h)return null;const _=-d*Oa.dot(dd);return _<0?null:this.at(_/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,i,r,l,c,h,d,m,p,_,y,S,b,A,T,M){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,h,d,m,p,_,y,S,b,A,T,M)}set(t,i,r,l,c,h,d,m,p,_,y,S,b,A,T,M){const x=this.elements;return x[0]=t,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=m,x[2]=p,x[6]=_,x[10]=y,x[14]=S,x[3]=b,x[7]=A,x[11]=T,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,r=t.elements,l=1/ss.setFromMatrixColumn(t,0).length(),c=1/ss.setFromMatrixColumn(t,1).length(),h=1/ss.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,h=Math.cos(r),d=Math.sin(r),m=Math.cos(l),p=Math.sin(l),_=Math.cos(c),y=Math.sin(c);if(t.order==="XYZ"){const S=h*_,b=h*y,A=d*_,T=d*y;i[0]=m*_,i[4]=-m*y,i[8]=p,i[1]=b+A*p,i[5]=S-T*p,i[9]=-d*m,i[2]=T-S*p,i[6]=A+b*p,i[10]=h*m}else if(t.order==="YXZ"){const S=m*_,b=m*y,A=p*_,T=p*y;i[0]=S+T*d,i[4]=A*d-b,i[8]=h*p,i[1]=h*y,i[5]=h*_,i[9]=-d,i[2]=b*d-A,i[6]=T+S*d,i[10]=h*m}else if(t.order==="ZXY"){const S=m*_,b=m*y,A=p*_,T=p*y;i[0]=S-T*d,i[4]=-h*y,i[8]=A+b*d,i[1]=b+A*d,i[5]=h*_,i[9]=T-S*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(t.order==="ZYX"){const S=h*_,b=h*y,A=d*_,T=d*y;i[0]=m*_,i[4]=A*p-b,i[8]=S*p+T,i[1]=m*y,i[5]=T*p+S,i[9]=b*p-A,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(t.order==="YZX"){const S=h*m,b=h*p,A=d*m,T=d*p;i[0]=m*_,i[4]=T-S*y,i[8]=A*y+b,i[1]=y,i[5]=h*_,i[9]=-d*_,i[2]=-p*_,i[6]=b*y+A,i[10]=S-T*y}else if(t.order==="XZY"){const S=h*m,b=h*p,A=d*m,T=d*p;i[0]=m*_,i[4]=-y,i[8]=p*_,i[1]=S*y+T,i[5]=h*_,i[9]=b*y-A,i[2]=A*y-b,i[6]=d*_,i[10]=T*y+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fb,t,db)}lookAt(t,i,r){const l=this.elements;return Kn.subVectors(t,i),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),za.crossVectors(r,Kn),za.lengthSq()===0&&(Math.abs(r.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),za.crossVectors(r,Kn)),za.normalize(),rc.crossVectors(Kn,za),l[0]=za.x,l[4]=rc.x,l[8]=Kn.x,l[1]=za.y,l[5]=rc.y,l[9]=Kn.y,l[2]=za.z,l[6]=rc.z,l[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],m=r[8],p=r[12],_=r[1],y=r[5],S=r[9],b=r[13],A=r[2],T=r[6],M=r[10],x=r[14],B=r[3],R=r[7],z=r[11],W=r[15],G=l[0],P=l[4],ge=l[8],N=l[12],O=l[1],oe=l[5],fe=l[9],_e=l[13],j=l[2],ne=l[6],U=l[10],X=l[14],K=l[3],J=l[7],ue=l[11],D=l[15];return c[0]=h*G+d*O+m*j+p*K,c[4]=h*P+d*oe+m*ne+p*J,c[8]=h*ge+d*fe+m*U+p*ue,c[12]=h*N+d*_e+m*X+p*D,c[1]=_*G+y*O+S*j+b*K,c[5]=_*P+y*oe+S*ne+b*J,c[9]=_*ge+y*fe+S*U+b*ue,c[13]=_*N+y*_e+S*X+b*D,c[2]=A*G+T*O+M*j+x*K,c[6]=A*P+T*oe+M*ne+x*J,c[10]=A*ge+T*fe+M*U+x*ue,c[14]=A*N+T*_e+M*X+x*D,c[3]=B*G+R*O+z*j+W*K,c[7]=B*P+R*oe+z*ne+W*J,c[11]=B*ge+R*fe+z*U+W*ue,c[15]=B*N+R*_e+z*X+W*D,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],h=t[1],d=t[5],m=t[9],p=t[13],_=t[2],y=t[6],S=t[10],b=t[14],A=t[3],T=t[7],M=t[11],x=t[15];return A*(+c*m*y-l*p*y-c*d*S+r*p*S+l*d*b-r*m*b)+T*(+i*m*b-i*p*S+c*h*S-l*h*b+l*p*_-c*m*_)+M*(+i*p*y-i*d*b-c*h*y+r*h*b+c*d*_-r*p*_)+x*(-l*d*_-i*m*y+i*d*S+l*h*y-r*h*S+r*m*_)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],_=t[8],y=t[9],S=t[10],b=t[11],A=t[12],T=t[13],M=t[14],x=t[15],B=y*M*p-T*S*p+T*m*b-d*M*b-y*m*x+d*S*x,R=A*S*p-_*M*p-A*m*b+h*M*b+_*m*x-h*S*x,z=_*T*p-A*y*p+A*d*b-h*T*b-_*d*x+h*y*x,W=A*y*m-_*T*m-A*d*S+h*T*S+_*d*M-h*y*M,G=i*B+r*R+l*z+c*W;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/G;return t[0]=B*P,t[1]=(T*S*c-y*M*c-T*l*b+r*M*b+y*l*x-r*S*x)*P,t[2]=(d*M*c-T*m*c+T*l*p-r*M*p-d*l*x+r*m*x)*P,t[3]=(y*m*c-d*S*c-y*l*p+r*S*p+d*l*b-r*m*b)*P,t[4]=R*P,t[5]=(_*M*c-A*S*c+A*l*b-i*M*b-_*l*x+i*S*x)*P,t[6]=(A*m*c-h*M*c-A*l*p+i*M*p+h*l*x-i*m*x)*P,t[7]=(h*S*c-_*m*c+_*l*p-i*S*p-h*l*b+i*m*b)*P,t[8]=z*P,t[9]=(A*y*c-_*T*c-A*r*b+i*T*b+_*r*x-i*y*x)*P,t[10]=(h*T*c-A*d*c+A*r*p-i*T*p-h*r*x+i*d*x)*P,t[11]=(_*d*c-h*y*c-_*r*p+i*y*p+h*r*b-i*d*b)*P,t[12]=W*P,t[13]=(_*T*l-A*y*l+A*r*S-i*T*S-_*r*M+i*y*M)*P,t[14]=(A*d*l-h*T*l-A*r*m+i*T*m+h*r*M-i*d*M)*P,t[15]=(h*y*l-_*d*l+_*r*m-i*y*m-h*r*S+i*d*S)*P,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=t.x,d=t.y,m=t.z,p=c*h,_=c*d;return this.set(p*h+r,p*d-l*m,p*m+l*d,0,p*d+l*m,_*d+r,_*m-l*h,0,p*m-l*d,_*m+l*h,c*m*m+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,h){return this.set(1,r,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,_=h+h,y=d+d,S=c*p,b=c*_,A=c*y,T=h*_,M=h*y,x=d*y,B=m*p,R=m*_,z=m*y,W=r.x,G=r.y,P=r.z;return l[0]=(1-(T+x))*W,l[1]=(b+z)*W,l[2]=(A-R)*W,l[3]=0,l[4]=(b-z)*G,l[5]=(1-(S+x))*G,l[6]=(M+B)*G,l[7]=0,l[8]=(A+R)*P,l[9]=(M-B)*P,l[10]=(1-(S+T))*P,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;let c=ss.set(l[0],l[1],l[2]).length();const h=ss.set(l[4],l[5],l[6]).length(),d=ss.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],vi.copy(this);const p=1/c,_=1/h,y=1/d;return vi.elements[0]*=p,vi.elements[1]*=p,vi.elements[2]*=p,vi.elements[4]*=_,vi.elements[5]*=_,vi.elements[6]*=_,vi.elements[8]*=y,vi.elements[9]*=y,vi.elements[10]*=y,i.setFromRotationMatrix(vi),r.x=c,r.y=h,r.z=d,this}makePerspective(t,i,r,l,c,h,d=$i){const m=this.elements,p=2*c/(i-t),_=2*c/(r-l),y=(i+t)/(i-t),S=(r+l)/(r-l);let b,A;if(d===$i)b=-(h+c)/(h-c),A=-2*h*c/(h-c);else if(d===Dc)b=-h/(h-c),A=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=p,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=_,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,r,l,c,h,d=$i){const m=this.elements,p=1/(i-t),_=1/(r-l),y=1/(h-c),S=(i+t)*p,b=(r+l)*_;let A,T;if(d===$i)A=(h+c)*y,T=-2*y;else if(d===Dc)A=c*y,T=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-S,m[1]=0,m[5]=2*_,m[9]=0,m[13]=-b,m[2]=0,m[6]=0,m[10]=T,m[14]=-A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}}const ss=new ee,vi=new Jt,fb=new ee(0,0,0),db=new ee(1,1,1),za=new ee,rc=new ee,Kn=new ee,D0=new Jt,L0=new Fo;class Pc{constructor(t=0,i=0,r=0,l=Pc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],_=l[9],y=l[2],S=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,b),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,b),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-y,c),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-y,b),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Hn(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(S,b),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Hn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-y,c)):(this._x=0,this._y=Math.atan2(d,b));break;case"XZY":this._z=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return D0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(D0,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return L0.setFromEuler(this),this.setFromQuaternion(L0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pc.DEFAULT_ORDER="XYZ";class Y_{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hb=0;const U0=new ee,os=new Fo,Yi=new Jt,sc=new ee,wo=new ee,pb=new ee,mb=new Fo,O0=new ee(1,0,0),z0=new ee(0,1,0),P0=new ee(0,0,1),gb={type:"added"},_b={type:"removed"};class Dn extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dn.DEFAULT_UP.clone();const t=new ee,i=new Pc,r=new Fo,l=new ee(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Jt},normalMatrix:{value:new dt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Y_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return os.setFromAxisAngle(t,i),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,i){return os.setFromAxisAngle(t,i),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(O0,t)}rotateY(t){return this.rotateOnAxis(z0,t)}rotateZ(t){return this.rotateOnAxis(P0,t)}translateOnAxis(t,i){return U0.copy(t).applyQuaternion(this.quaternion),this.position.add(U0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(O0,t)}translateY(t){return this.translateOnAxis(z0,t)}translateZ(t){return this.translateOnAxis(P0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?sc.copy(t):sc.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(wo,sc,this.up):Yi.lookAt(sc,wo,this.up),this.quaternion.setFromRotationMatrix(Yi),l&&(Yi.extractRotation(l.matrixWorld),os.setFromRotationMatrix(Yi),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(gb)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(_b)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,pb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,mb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++){const c=i[r];(c.matrixWorldAutoUpdate===!0||t===!0)&&c.updateMatrixWorld(t)}}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++){const d=l[c];d.matrixWorldAutoUpdate===!0&&d.updateWorldMatrix(!1,!0)}}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxGeometryCount=this._maxGeometryCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const y=m[p];c(t.shapes,y)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(t.materials,this.material[m]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(t.animations,m))}}if(i){const d=h(t.geometries),m=h(t.materials),p=h(t.textures),_=h(t.images),y=h(t.shapes),S=h(t.skeletons),b=h(t.animations),A=h(t.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),y.length>0&&(r.shapes=y),S.length>0&&(r.skeletons=S),b.length>0&&(r.animations=b),A.length>0&&(r.nodes=A)}return r.object=l,r;function h(d){const m=[];for(const p in d){const _=d[p];delete _.metadata,m.push(_)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}Dn.DEFAULT_UP=new ee(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new ee,Zi=new ee,hd=new ee,Ki=new ee,ls=new ee,cs=new ee,B0=new ee,pd=new ee,md=new ee,gd=new ee;let oc=!1;class yi{constructor(t=new ee,i=new ee,r=new ee){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),xi.subVectors(t,i),l.cross(xi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){xi.subVectors(l,i),Zi.subVectors(r,i),hd.subVectors(t,i);const h=xi.dot(xi),d=xi.dot(Zi),m=xi.dot(hd),p=Zi.dot(Zi),_=Zi.dot(hd),y=h*p-d*d;if(y===0)return c.set(0,0,0),null;const S=1/y,b=(p*m-d*_)*S,A=(h*_-d*m)*S;return c.set(1-b-A,A,b)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getUV(t,i,r,l,c,h,d,m){return oc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oc=!0),this.getInterpolation(t,i,r,l,c,h,d,m)}static getInterpolation(t,i,r,l,c,h,d,m){return this.getBarycoord(t,i,r,l,Ki)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ki.x),m.addScaledVector(h,Ki.y),m.addScaledVector(d,Ki.z),m)}static isFrontFacing(t,i,r,l){return xi.subVectors(r,i),Zi.subVectors(t,i),xi.cross(Zi).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return yi.getBarycoord(t,this.a,this.b,this.c,i)}getUV(t,i,r,l,c){return oc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oc=!0),yi.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}getInterpolation(t,i,r,l,c){return yi.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let h,d;ls.subVectors(l,r),cs.subVectors(c,r),pd.subVectors(t,r);const m=ls.dot(pd),p=cs.dot(pd);if(m<=0&&p<=0)return i.copy(r);md.subVectors(t,l);const _=ls.dot(md),y=cs.dot(md);if(_>=0&&y<=_)return i.copy(l);const S=m*y-_*p;if(S<=0&&m>=0&&_<=0)return h=m/(m-_),i.copy(r).addScaledVector(ls,h);gd.subVectors(t,c);const b=ls.dot(gd),A=cs.dot(gd);if(A>=0&&b<=A)return i.copy(c);const T=b*p-m*A;if(T<=0&&p>=0&&A<=0)return d=p/(p-A),i.copy(r).addScaledVector(cs,d);const M=_*A-b*y;if(M<=0&&y-_>=0&&b-A>=0)return B0.subVectors(c,l),d=(y-_)/(y-_+(b-A)),i.copy(l).addScaledVector(B0,d);const x=1/(M+T+S);return h=T*x,d=S*x,i.copy(r).addScaledVector(ls,h).addScaledVector(cs,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Z_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pa={h:0,s:0,l:0},lc={h:0,s:0,l:0};function _d(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class bt{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.toWorkingColorSpace(this,i),this}setRGB(t,i,r,l=zt.workingColorSpace){return this.r=t,this.g=i,this.b=r,zt.toWorkingColorSpace(this,l),this}setHSL(t,i,r,l=zt.workingColorSpace){if(t=ib(t,1),i=Hn(i,0,1),r=Hn(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=_d(h,c,t+1/3),this.g=_d(h,c,t),this.b=_d(h,c,t-1/3)}return zt.toWorkingColorSpace(this,l),this}setStyle(t,i=Sn){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Sn){const r=Z_[t.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=rd(t.r),this.g=rd(t.g),this.b=rd(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return zt.fromWorkingColorSpace(An.copy(this),t),Math.round(Hn(An.r*255,0,255))*65536+Math.round(Hn(An.g*255,0,255))*256+Math.round(Hn(An.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=zt.workingColorSpace){zt.fromWorkingColorSpace(An.copy(this),i);const r=An.r,l=An.g,c=An.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let m,p;const _=(d+h)/2;if(d===h)m=0,p=0;else{const y=h-d;switch(p=_<=.5?y/(h+d):y/(2-h-d),h){case r:m=(l-c)/y+(l<c?6:0);break;case l:m=(c-r)/y+2;break;case c:m=(r-l)/y+4;break}m/=6}return t.h=m,t.s=p,t.l=_,t}getRGB(t,i=zt.workingColorSpace){return zt.fromWorkingColorSpace(An.copy(this),i),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Sn){zt.fromWorkingColorSpace(An.copy(this),t);const i=An.r,r=An.g,l=An.b;return t!==Sn?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(Pa),this.setHSL(Pa.h+t,Pa.s+i,Pa.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(Pa),t.getHSL(lc);const r=id(Pa.h,lc.h,i),l=id(Pa.s,lc.s,i),c=id(Pa.l,lc.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new bt;bt.NAMES=Z_;let vb=0;class Go extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=xs,this.side=Va,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cd,this.blendDst=Nd,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=wc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(r.blending=this.blending),this.side!==Va&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Cd&&(r.blendSrc=this.blendSrc),this.blendDst!==Nd&&(r.blendDst=this.blendDst),this.blendEquation!==pr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==wc&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==b0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class K_ extends Go{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=L_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ln=new ee,cc=new Et;class di{constructor(t,i,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=E0,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ia,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)cc.fromBufferAttribute(this,i),cc.applyMatrix3(t),this.setXY(i,cc.x,cc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix3(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix4(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyNormalMatrix(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.transformDirection(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=Eo(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Fn(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Eo(i,this.array)),i}setX(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Eo(i,this.array)),i}setY(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Eo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Eo(i,this.array)),i}setW(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),r=Fn(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),r=Fn(r,this.array),l=Fn(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),r=Fn(r,this.array),l=Fn(l,this.array),c=Fn(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==E0&&(t.usage=this.usage),t}}class Q_ extends di{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class J_ extends di{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class xr extends di{constructor(t,i,r){super(new Float32Array(t),i,r)}}let xb=0;const ci=new Jt,vd=new Dn,us=new ee,Qn=new Ho,Ro=new Ho,mn=new ee;class ia extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(V_(t)?J_:Q_)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new dt().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,i,r){return ci.makeTranslation(t,i,r),this.applyMatrix4(ci),this}scale(t,i,r){return ci.makeScale(t,i,r),this.applyMatrix4(ci),this}lookAt(t){return vd.lookAt(t),vd.updateMatrix(),this.applyMatrix4(vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const i=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];i.push(c.x,c.y,c.z||0)}return this.setAttribute("position",new xr(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ho);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];Qn.setFromBufferAttribute(c),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zc);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ee,1/0);return}if(t){const r=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Ro.setFromBufferAttribute(d),this.morphTargetsRelative?(mn.addVectors(Qn.min,Ro.min),Qn.expandByPoint(mn),mn.addVectors(Qn.max,Ro.max),Qn.expandByPoint(mn)):(Qn.expandByPoint(Ro.min),Qn.expandByPoint(Ro.max))}Qn.getCenter(r);let l=0;for(let c=0,h=t.count;c<h;c++)mn.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(mn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)mn.fromBufferAttribute(d,p),m&&(us.fromBufferAttribute(t,p),mn.add(us)),l=Math.max(l,r.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.array,l=i.position.array,c=i.normal.array,h=i.uv.array,d=l.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*d),4));const m=this.getAttribute("tangent").array,p=[],_=[];for(let O=0;O<d;O++)p[O]=new ee,_[O]=new ee;const y=new ee,S=new ee,b=new ee,A=new Et,T=new Et,M=new Et,x=new ee,B=new ee;function R(O,oe,fe){y.fromArray(l,O*3),S.fromArray(l,oe*3),b.fromArray(l,fe*3),A.fromArray(h,O*2),T.fromArray(h,oe*2),M.fromArray(h,fe*2),S.sub(y),b.sub(y),T.sub(A),M.sub(A);const _e=1/(T.x*M.y-M.x*T.y);isFinite(_e)&&(x.copy(S).multiplyScalar(M.y).addScaledVector(b,-T.y).multiplyScalar(_e),B.copy(b).multiplyScalar(T.x).addScaledVector(S,-M.x).multiplyScalar(_e),p[O].add(x),p[oe].add(x),p[fe].add(x),_[O].add(B),_[oe].add(B),_[fe].add(B))}let z=this.groups;z.length===0&&(z=[{start:0,count:r.length}]);for(let O=0,oe=z.length;O<oe;++O){const fe=z[O],_e=fe.start,j=fe.count;for(let ne=_e,U=_e+j;ne<U;ne+=3)R(r[ne+0],r[ne+1],r[ne+2])}const W=new ee,G=new ee,P=new ee,ge=new ee;function N(O){P.fromArray(c,O*3),ge.copy(P);const oe=p[O];W.copy(oe),W.sub(P.multiplyScalar(P.dot(oe))).normalize(),G.crossVectors(ge,oe);const _e=G.dot(_[O])<0?-1:1;m[O*4]=W.x,m[O*4+1]=W.y,m[O*4+2]=W.z,m[O*4+3]=_e}for(let O=0,oe=z.length;O<oe;++O){const fe=z[O],_e=fe.start,j=fe.count;for(let ne=_e,U=_e+j;ne<U;ne+=3)N(r[ne+0]),N(r[ne+1]),N(r[ne+2])}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new di(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,b=r.count;S<b;S++)r.setXYZ(S,0,0,0);const l=new ee,c=new ee,h=new ee,d=new ee,m=new ee,p=new ee,_=new ee,y=new ee;if(t)for(let S=0,b=t.count;S<b;S+=3){const A=t.getX(S+0),T=t.getX(S+1),M=t.getX(S+2);l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),_.subVectors(h,c),y.subVectors(l,c),_.cross(y),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),d.add(_),m.add(_),p.add(_),r.setXYZ(A,d.x,d.y,d.z),r.setXYZ(T,m.x,m.y,m.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let S=0,b=i.count;S<b;S+=3)l.fromBufferAttribute(i,S+0),c.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),_.subVectors(h,c),y.subVectors(l,c),_.cross(y),r.setXYZ(S+0,_.x,_.y,_.z),r.setXYZ(S+1,_.x,_.y,_.z),r.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)mn.fromBufferAttribute(t,i),mn.normalize(),t.setXYZ(i,mn.x,mn.y,mn.z)}toNonIndexed(){function t(d,m){const p=d.array,_=d.itemSize,y=d.normalized,S=new p.constructor(m.length*_);let b=0,A=0;for(let T=0,M=m.length;T<M;T++){d.isInterleavedBufferAttribute?b=m[T]*d.data.stride+d.offset:b=m[T]*_;for(let x=0;x<_;x++)S[A++]=p[b++]}return new di(S,_,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ia,r=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=t(m,r);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let _=0,y=p.length;_<y;_++){const S=p[_],b=t(S,r);m.push(b)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let y=0,S=p.length;y<S;y++){const b=p[y];_.push(b.toJSON(t.data))}_.length>0&&(l[m]=_,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(i));const l=t.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const c=t.morphAttributes;for(const p in c){const _=[],y=c[p];for(let S=0,b=y.length;S<b;S++)_.push(y[S].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let p=0,_=h.length;p<_;p++){const y=h[p];this.addGroup(y.start,y.count,y.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const I0=new Jt,ur=new q_,uc=new zc,F0=new ee,fs=new ee,ds=new ee,hs=new ee,xd=new ee,fc=new ee,dc=new Et,hc=new Et,pc=new Et,H0=new ee,G0=new ee,k0=new ee,mc=new ee,gc=new ee;class Fa extends Dn{constructor(t=new ia,i=new K_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){fc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const _=d[m],y=c[m];_!==0&&(xd.fromBufferAttribute(y,t),h?fc.addScaledVector(xd,_):fc.addScaledVector(xd.sub(i),_))}i.add(fc)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),uc.copy(r.boundingSphere),uc.applyMatrix4(c),ur.copy(t.ray).recast(t.near),!(uc.containsPoint(ur.origin)===!1&&(ur.intersectSphere(uc,F0)===null||ur.origin.distanceToSquared(F0)>(t.far-t.near)**2))&&(I0.copy(c).invert(),ur.copy(t.ray).applyMatrix4(I0),!(r.boundingBox!==null&&ur.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,ur)))}_computeIntersections(t,i,r){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,y=c.attributes.normal,S=c.groups,b=c.drawRange;if(d!==null)if(Array.isArray(h))for(let A=0,T=S.length;A<T;A++){const M=S[A],x=h[M.materialIndex],B=Math.max(M.start,b.start),R=Math.min(d.count,Math.min(M.start+M.count,b.start+b.count));for(let z=B,W=R;z<W;z+=3){const G=d.getX(z),P=d.getX(z+1),ge=d.getX(z+2);l=_c(this,x,t,r,p,_,y,G,P,ge),l&&(l.faceIndex=Math.floor(z/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const A=Math.max(0,b.start),T=Math.min(d.count,b.start+b.count);for(let M=A,x=T;M<x;M+=3){const B=d.getX(M),R=d.getX(M+1),z=d.getX(M+2);l=_c(this,h,t,r,p,_,y,B,R,z),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let A=0,T=S.length;A<T;A++){const M=S[A],x=h[M.materialIndex],B=Math.max(M.start,b.start),R=Math.min(m.count,Math.min(M.start+M.count,b.start+b.count));for(let z=B,W=R;z<W;z+=3){const G=z,P=z+1,ge=z+2;l=_c(this,x,t,r,p,_,y,G,P,ge),l&&(l.faceIndex=Math.floor(z/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const A=Math.max(0,b.start),T=Math.min(m.count,b.start+b.count);for(let M=A,x=T;M<x;M+=3){const B=M,R=M+1,z=M+2;l=_c(this,h,t,r,p,_,y,B,R,z),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function yb(o,t,i,r,l,c,h,d){let m;if(t.side===Gn?m=r.intersectTriangle(h,c,l,!0,d):m=r.intersectTriangle(l,c,h,t.side===Va,d),m===null)return null;gc.copy(d),gc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(gc);return p<i.near||p>i.far?null:{distance:p,point:gc.clone(),object:o}}function _c(o,t,i,r,l,c,h,d,m,p){o.getVertexPosition(d,fs),o.getVertexPosition(m,ds),o.getVertexPosition(p,hs);const _=yb(o,t,i,r,fs,ds,hs,mc);if(_){l&&(dc.fromBufferAttribute(l,d),hc.fromBufferAttribute(l,m),pc.fromBufferAttribute(l,p),_.uv=yi.getInterpolation(mc,fs,ds,hs,dc,hc,pc,new Et)),c&&(dc.fromBufferAttribute(c,d),hc.fromBufferAttribute(c,m),pc.fromBufferAttribute(c,p),_.uv1=yi.getInterpolation(mc,fs,ds,hs,dc,hc,pc,new Et),_.uv2=_.uv1),h&&(H0.fromBufferAttribute(h,d),G0.fromBufferAttribute(h,m),k0.fromBufferAttribute(h,p),_.normal=yi.getInterpolation(mc,fs,ds,hs,H0,G0,k0,new ee),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const y={a:d,b:m,c:p,normal:new ee,materialIndex:0};yi.getNormal(fs,ds,hs,y.normal),_.face=y}return _}class ko extends ia{constructor(t=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],_=[],y=[];let S=0,b=0;A("z","y","x",-1,-1,r,i,t,h,c,0),A("z","y","x",1,-1,r,i,-t,h,c,1),A("x","z","y",1,1,t,r,i,l,h,2),A("x","z","y",1,-1,t,r,-i,l,h,3),A("x","y","z",1,-1,t,i,r,l,c,4),A("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new xr(p,3)),this.setAttribute("normal",new xr(_,3)),this.setAttribute("uv",new xr(y,2));function A(T,M,x,B,R,z,W,G,P,ge,N){const O=z/P,oe=W/ge,fe=z/2,_e=W/2,j=G/2,ne=P+1,U=ge+1;let X=0,K=0;const J=new ee;for(let ue=0;ue<U;ue++){const D=ue*oe-_e;for(let F=0;F<ne;F++){const H=F*O-fe;J[T]=H*B,J[M]=D*R,J[x]=j,p.push(J.x,J.y,J.z),J[T]=0,J[M]=0,J[x]=G>0?1:-1,_.push(J.x,J.y,J.z),y.push(F/P),y.push(1-ue/ge),X+=1}}for(let ue=0;ue<ge;ue++)for(let D=0;D<P;D++){const F=S+D+ne*ue,H=S+D+ne*(ue+1),Y=S+(D+1)+ne*(ue+1),de=S+(D+1)+ne*ue;m.push(F,H,de),m.push(H,Y,de),K+=6}d.addGroup(b,K,N),b+=K,S+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone():Array.isArray(l)?t[i][r]=l.slice():t[i][r]=l}}return t}function Cn(o){const t={};for(let i=0;i<o.length;i++){const r=Es(o[i]);for(const l in r)t[l]=r[l]}return t}function Sb(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function $_(o){return o.getRenderTarget()===null?o.outputColorSpace:zt.workingColorSpace}const Mb={clone:Es,merge:Cn};var bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sr extends Go{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bb,this.fragmentShader=Eb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Sb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class ev extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=$i}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Jn extends ev{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Pd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pd*2*Math.atan(Math.tan(nd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,i,r,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(nd*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*r/p,l*=h.width/m,r*=h.height/p}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ps=-90,ms=1;class Tb extends Dn{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Jn(ps,ms,t,i);l.layers=this.layers,this.add(l);const c=new Jn(ps,ms,t,i);c.layers=this.layers,this.add(c);const h=new Jn(ps,ms,t,i);h.layers=this.layers,this.add(h);const d=new Jn(ps,ms,t,i);d.layers=this.layers,this.add(d);const m=new Jn(ps,ms,t,i);m.layers=this.layers,this.add(m);const p=new Jn(ps,ms,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(t===$i)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Dc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,_]=this.children,y=t.getRenderTarget(),S=t.getActiveCubeFace(),b=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,l),t.render(i,c),t.setRenderTarget(r,1,l),t.render(i,h),t.setRenderTarget(r,2,l),t.render(i,d),t.setRenderTarget(r,3,l),t.render(i,m),t.setRenderTarget(r,4,l),t.render(i,p),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,l),t.render(i,_),t.setRenderTarget(y,S,b),t.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class tv extends $n{constructor(t,i,r,l,c,h,d,m,p,_){t=t!==void 0?t:[],i=i!==void 0?i:Ss,super(t,i,r,l,c,h,d,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ab extends yr{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];i.encoding!==void 0&&(Do("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===vr?Sn:fi),this.texture=new tv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ui}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ko(5,5,5),c=new Sr({name:"CubemapFromEquirect",uniforms:Es(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Gn,blending:Ha});c.uniforms.tEquirect.value=i;const h=new Fa(l,c),d=i.minFilter;return i.minFilter===Uo&&(i.minFilter=ui),new Tb(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,r,l){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,r,l);t.setRenderTarget(c)}}const yd=new ee,wb=new ee,Rb=new dt;class dr{constructor(t=new ee(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=yd.subVectors(r,i).cross(wb.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const r=t.delta(yd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||Rb.getNormalMatrix(t),l=this.coplanarPoint(yd).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fr=new zc,vc=new ee;class Xd{constructor(t=new dr,i=new dr,r=new dr,l=new dr,c=new dr,h=new dr){this.planes=[t,i,r,l,c,h]}set(t,i,r,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=$i){const r=this.planes,l=t.elements,c=l[0],h=l[1],d=l[2],m=l[3],p=l[4],_=l[5],y=l[6],S=l[7],b=l[8],A=l[9],T=l[10],M=l[11],x=l[12],B=l[13],R=l[14],z=l[15];if(r[0].setComponents(m-c,S-p,M-b,z-x).normalize(),r[1].setComponents(m+c,S+p,M+b,z+x).normalize(),r[2].setComponents(m+h,S+_,M+A,z+B).normalize(),r[3].setComponents(m-h,S-_,M-A,z-B).normalize(),r[4].setComponents(m-d,S-y,M-T,z-R).normalize(),i===$i)r[5].setComponents(m+d,S+y,M+T,z+R).normalize();else if(i===Dc)r[5].setComponents(d,y,T,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(vc.x=l.normal.x>0?t.max.x:t.min.x,vc.y=l.normal.y>0?t.max.y:t.min.y,vc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(vc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nv(){let o=null,t=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(r=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function Cb(o,t){const i=t.isWebGL2,r=new WeakMap;function l(p,_){const y=p.array,S=p.usage,b=y.byteLength,A=o.createBuffer();o.bindBuffer(_,A),o.bufferData(_,y,S),p.onUploadCallback();let T;if(y instanceof Float32Array)T=o.FLOAT;else if(y instanceof Uint16Array)if(p.isFloat16BufferAttribute)if(i)T=o.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else T=o.UNSIGNED_SHORT;else if(y instanceof Int16Array)T=o.SHORT;else if(y instanceof Uint32Array)T=o.UNSIGNED_INT;else if(y instanceof Int32Array)T=o.INT;else if(y instanceof Int8Array)T=o.BYTE;else if(y instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:A,type:T,bytesPerElement:y.BYTES_PER_ELEMENT,version:p.version,size:b}}function c(p,_,y){const S=_.array,b=_._updateRange,A=_.updateRanges;if(o.bindBuffer(y,p),b.count===-1&&A.length===0&&o.bufferSubData(y,0,S),A.length!==0){for(let T=0,M=A.length;T<M;T++){const x=A[T];i?o.bufferSubData(y,x.start*S.BYTES_PER_ELEMENT,S,x.start,x.count):o.bufferSubData(y,x.start*S.BYTES_PER_ELEMENT,S.subarray(x.start,x.start+x.count))}_.clearUpdateRanges()}b.count!==-1&&(i?o.bufferSubData(y,b.offset*S.BYTES_PER_ELEMENT,S,b.offset,b.count):o.bufferSubData(y,b.offset*S.BYTES_PER_ELEMENT,S.subarray(b.offset,b.offset+b.count)),b.count=-1),_.onUploadCallback()}function h(p){return p.isInterleavedBufferAttribute&&(p=p.data),r.get(p)}function d(p){p.isInterleavedBufferAttribute&&(p=p.data);const _=r.get(p);_&&(o.deleteBuffer(_.buffer),r.delete(p))}function m(p,_){if(p.isGLBufferAttribute){const S=r.get(p);(!S||S.version<p.version)&&r.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}p.isInterleavedBufferAttribute&&(p=p.data);const y=r.get(p);if(y===void 0)r.set(p,l(p,_));else if(y.version<p.version){if(y.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");c(y.buffer,p,_),y.version=p.version}}return{get:h,remove:d,update:m}}class Wd extends ia{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(r),m=Math.floor(l),p=d+1,_=m+1,y=t/d,S=i/m,b=[],A=[],T=[],M=[];for(let x=0;x<_;x++){const B=x*S-h;for(let R=0;R<p;R++){const z=R*y-c;A.push(z,-B,0),T.push(0,0,1),M.push(R/d),M.push(1-x/m)}}for(let x=0;x<m;x++)for(let B=0;B<d;B++){const R=B+p*x,z=B+p*(x+1),W=B+1+p*(x+1),G=B+1+p*x;b.push(R,z,G),b.push(z,W,G)}this.setIndex(b),this.setAttribute("position",new xr(A,3)),this.setAttribute("normal",new xr(T,3)),this.setAttribute("uv",new xr(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wd(t.width,t.height,t.widthSegments,t.heightSegments)}}var Nb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Db=`#ifdef USE_ALPHAHASH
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
#endif`,Lb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ub=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ob=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,zb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pb=`#ifdef USE_AOMAP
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
#endif`,Bb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ib=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Fb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Hb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vb=`#ifdef USE_IRIDESCENCE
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
#endif`,jb=`#ifdef USE_BUMPMAP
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Jb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$b=`#define PI 3.141592653589793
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
} // validated`,e1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t1=`vec3 transformedNormal = objectNormal;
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
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`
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
}`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_1=`#ifdef USE_GRADIENTMAP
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
}`,v1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M1=`uniform bool receiveShadow;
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
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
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
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,C1=`struct PhysicalMaterial {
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
}`,N1=`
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H1=`#if defined( USE_POINTS_UV )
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
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j1=`#ifdef USE_MORPHNORMALS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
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
#endif`,W1=`#ifdef USE_MORPHTARGETS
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
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J1=`#ifdef USE_NORMALMAP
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
#endif`,$1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pE=`float getShadowMask() {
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
}`,mE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gE=`#ifdef USE_SKINNING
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
#endif`,_E=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vE=`#ifdef USE_SKINNING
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
#endif`,xE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ME=`#ifndef saturate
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bE=`#ifdef USE_TRANSMISSION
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
#endif`,EE=`#ifdef USE_TRANSMISSION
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
#endif`,TE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NE=`uniform sampler2D t2D;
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
}`,DE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,UE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zE=`#include <common>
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
}`,PE=`#if DEPTH_PACKING == 3200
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
}`,BE=`#define DISTANCE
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
}`,IE=`#define DISTANCE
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
}`,FE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GE=`uniform float scale;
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
}`,kE=`uniform vec3 diffuse;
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
}`,VE=`#include <common>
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
}`,jE=`uniform vec3 diffuse;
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
}`,XE=`#define LAMBERT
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
}`,WE=`#define LAMBERT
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
}`,qE=`#define MATCAP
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
}`,YE=`#define MATCAP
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
}`,ZE=`#define NORMAL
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
}`,KE=`#define NORMAL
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
}`,QE=`#define PHONG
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
}`,JE=`#define PHONG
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
}`,$E=`#define STANDARD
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
}`,eT=`#define STANDARD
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
}`,tT=`#define TOON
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
}`,nT=`#define TOON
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
}`,iT=`uniform float size;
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
}`,aT=`uniform vec3 diffuse;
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
}`,rT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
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
}`,sT=`uniform vec3 color;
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
}`,oT=`uniform float rotation;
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
}`,lT=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Nb,alphahash_pars_fragment:Db,alphamap_fragment:Lb,alphamap_pars_fragment:Ub,alphatest_fragment:Ob,alphatest_pars_fragment:zb,aomap_fragment:Pb,aomap_pars_fragment:Bb,batching_pars_vertex:Ib,batching_vertex:Fb,begin_vertex:Hb,beginnormal_vertex:Gb,bsdfs:kb,iridescence_fragment:Vb,bumpmap_pars_fragment:jb,clipping_planes_fragment:Xb,clipping_planes_pars_fragment:Wb,clipping_planes_pars_vertex:qb,clipping_planes_vertex:Yb,color_fragment:Zb,color_pars_fragment:Kb,color_pars_vertex:Qb,color_vertex:Jb,common:$b,cube_uv_reflection_fragment:e1,defaultnormal_vertex:t1,displacementmap_pars_vertex:n1,displacementmap_vertex:i1,emissivemap_fragment:a1,emissivemap_pars_fragment:r1,colorspace_fragment:s1,colorspace_pars_fragment:o1,envmap_fragment:l1,envmap_common_pars_fragment:c1,envmap_pars_fragment:u1,envmap_pars_vertex:f1,envmap_physical_pars_fragment:b1,envmap_vertex:d1,fog_vertex:h1,fog_pars_vertex:p1,fog_fragment:m1,fog_pars_fragment:g1,gradientmap_pars_fragment:_1,lightmap_fragment:v1,lightmap_pars_fragment:x1,lights_lambert_fragment:y1,lights_lambert_pars_fragment:S1,lights_pars_begin:M1,lights_toon_fragment:E1,lights_toon_pars_fragment:T1,lights_phong_fragment:A1,lights_phong_pars_fragment:w1,lights_physical_fragment:R1,lights_physical_pars_fragment:C1,lights_fragment_begin:N1,lights_fragment_maps:D1,lights_fragment_end:L1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:z1,logdepthbuf_vertex:P1,map_fragment:B1,map_pars_fragment:I1,map_particle_fragment:F1,map_particle_pars_fragment:H1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:k1,morphcolor_vertex:V1,morphnormal_vertex:j1,morphtarget_pars_vertex:X1,morphtarget_vertex:W1,normal_fragment_begin:q1,normal_fragment_maps:Y1,normal_pars_fragment:Z1,normal_pars_vertex:K1,normal_vertex:Q1,normalmap_pars_fragment:J1,clearcoat_normal_fragment_begin:$1,clearcoat_normal_fragment_maps:eE,clearcoat_pars_fragment:tE,iridescence_pars_fragment:nE,opaque_fragment:iE,packing:aE,premultiplied_alpha_fragment:rE,project_vertex:sE,dithering_fragment:oE,dithering_pars_fragment:lE,roughnessmap_fragment:cE,roughnessmap_pars_fragment:uE,shadowmap_pars_fragment:fE,shadowmap_pars_vertex:dE,shadowmap_vertex:hE,shadowmask_pars_fragment:pE,skinbase_vertex:mE,skinning_pars_vertex:gE,skinning_vertex:_E,skinnormal_vertex:vE,specularmap_fragment:xE,specularmap_pars_fragment:yE,tonemapping_fragment:SE,tonemapping_pars_fragment:ME,transmission_fragment:bE,transmission_pars_fragment:EE,uv_pars_fragment:TE,uv_pars_vertex:AE,uv_vertex:wE,worldpos_vertex:RE,background_vert:CE,background_frag:NE,backgroundCube_vert:DE,backgroundCube_frag:LE,cube_vert:UE,cube_frag:OE,depth_vert:zE,depth_frag:PE,distanceRGBA_vert:BE,distanceRGBA_frag:IE,equirect_vert:FE,equirect_frag:HE,linedashed_vert:GE,linedashed_frag:kE,meshbasic_vert:VE,meshbasic_frag:jE,meshlambert_vert:XE,meshlambert_frag:WE,meshmatcap_vert:qE,meshmatcap_frag:YE,meshnormal_vert:ZE,meshnormal_frag:KE,meshphong_vert:QE,meshphong_frag:JE,meshphysical_vert:$E,meshphysical_frag:eT,meshtoon_vert:tT,meshtoon_frag:nT,points_vert:iT,points_frag:aT,shadow_vert:rT,shadow_frag:sT,sprite_vert:oT,sprite_frag:lT},Ae={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ri={basic:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new bt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new bt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Cn([Ae.points,Ae.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Cn([Ae.common,Ae.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Cn([Ae.sprite,Ae.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Cn([Ae.lights,Ae.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ri.physical={uniforms:Cn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const xc={r:0,b:0,g:0};function cT(o,t,i,r,l,c,h){const d=new bt(0);let m=c===!0?0:1,p,_,y=null,S=0,b=null;function A(M,x){let B=!1,R=x.isScene===!0?x.background:null;R&&R.isTexture&&(R=(x.backgroundBlurriness>0?i:t).get(R)),R===null?T(d,m):R&&R.isColor&&(T(R,1),B=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?r.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||B)&&o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil),R&&(R.isCubeTexture||R.mapping===Uc)?(_===void 0&&(_=new Fa(new ko(1,1,1),new Sr({name:"BackgroundCubeMaterial",uniforms:Es(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(W,G,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),_.material.uniforms.envMap.value=R,_.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,_.material.toneMapped=zt.getTransfer(R.colorSpace)!==kt,(y!==R||S!==R.version||b!==o.toneMapping)&&(_.material.needsUpdate=!0,y=R,S=R.version,b=o.toneMapping),_.layers.enableAll(),M.unshift(_,_.geometry,_.material,0,0,null)):R&&R.isTexture&&(p===void 0&&(p=new Fa(new Wd(2,2),new Sr({name:"BackgroundMaterial",uniforms:Es(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Va,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,p.material.toneMapped=zt.getTransfer(R.colorSpace)!==kt,R.matrixAutoUpdate===!0&&R.updateMatrix(),p.material.uniforms.uvTransform.value.copy(R.matrix),(y!==R||S!==R.version||b!==o.toneMapping)&&(p.material.needsUpdate=!0,y=R,S=R.version,b=o.toneMapping),p.layers.enableAll(),M.unshift(p,p.geometry,p.material,0,0,null))}function T(M,x){M.getRGB(xc,$_(o)),r.buffers.color.setClear(xc.r,xc.g,xc.b,x,h)}return{getClearColor:function(){return d},setClearColor:function(M,x=1){d.set(M),m=x,T(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(M){m=M,T(d,m)},render:A}}function uT(o,t,i,r){const l=o.getParameter(o.MAX_VERTEX_ATTRIBS),c=r.isWebGL2?null:t.get("OES_vertex_array_object"),h=r.isWebGL2||c!==null,d={},m=M(null);let p=m,_=!1;function y(j,ne,U,X,K){let J=!1;if(h){const ue=T(X,U,ne);p!==ue&&(p=ue,b(p.object)),J=x(j,X,U,K),J&&B(j,X,U,K)}else{const ue=ne.wireframe===!0;(p.geometry!==X.id||p.program!==U.id||p.wireframe!==ue)&&(p.geometry=X.id,p.program=U.id,p.wireframe=ue,J=!0)}K!==null&&i.update(K,o.ELEMENT_ARRAY_BUFFER),(J||_)&&(_=!1,ge(j,ne,U,X),K!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,i.get(K).buffer))}function S(){return r.isWebGL2?o.createVertexArray():c.createVertexArrayOES()}function b(j){return r.isWebGL2?o.bindVertexArray(j):c.bindVertexArrayOES(j)}function A(j){return r.isWebGL2?o.deleteVertexArray(j):c.deleteVertexArrayOES(j)}function T(j,ne,U){const X=U.wireframe===!0;let K=d[j.id];K===void 0&&(K={},d[j.id]=K);let J=K[ne.id];J===void 0&&(J={},K[ne.id]=J);let ue=J[X];return ue===void 0&&(ue=M(S()),J[X]=ue),ue}function M(j){const ne=[],U=[],X=[];for(let K=0;K<l;K++)ne[K]=0,U[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:U,attributeDivisors:X,object:j,attributes:{},index:null}}function x(j,ne,U,X){const K=p.attributes,J=ne.attributes;let ue=0;const D=U.getAttributes();for(const F in D)if(D[F].location>=0){const Y=K[F];let de=J[F];if(de===void 0&&(F==="instanceMatrix"&&j.instanceMatrix&&(de=j.instanceMatrix),F==="instanceColor"&&j.instanceColor&&(de=j.instanceColor)),Y===void 0||Y.attribute!==de||de&&Y.data!==de.data)return!0;ue++}return p.attributesNum!==ue||p.index!==X}function B(j,ne,U,X){const K={},J=ne.attributes;let ue=0;const D=U.getAttributes();for(const F in D)if(D[F].location>=0){let Y=J[F];Y===void 0&&(F==="instanceMatrix"&&j.instanceMatrix&&(Y=j.instanceMatrix),F==="instanceColor"&&j.instanceColor&&(Y=j.instanceColor));const de={};de.attribute=Y,Y&&Y.data&&(de.data=Y.data),K[F]=de,ue++}p.attributes=K,p.attributesNum=ue,p.index=X}function R(){const j=p.newAttributes;for(let ne=0,U=j.length;ne<U;ne++)j[ne]=0}function z(j){W(j,0)}function W(j,ne){const U=p.newAttributes,X=p.enabledAttributes,K=p.attributeDivisors;U[j]=1,X[j]===0&&(o.enableVertexAttribArray(j),X[j]=1),K[j]!==ne&&((r.isWebGL2?o:t.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](j,ne),K[j]=ne)}function G(){const j=p.newAttributes,ne=p.enabledAttributes;for(let U=0,X=ne.length;U<X;U++)ne[U]!==j[U]&&(o.disableVertexAttribArray(U),ne[U]=0)}function P(j,ne,U,X,K,J,ue){ue===!0?o.vertexAttribIPointer(j,ne,U,K,J):o.vertexAttribPointer(j,ne,U,X,K,J)}function ge(j,ne,U,X){if(r.isWebGL2===!1&&(j.isInstancedMesh||X.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;R();const K=X.attributes,J=U.getAttributes(),ue=ne.defaultAttributeValues;for(const D in J){const F=J[D];if(F.location>=0){let H=K[D];if(H===void 0&&(D==="instanceMatrix"&&j.instanceMatrix&&(H=j.instanceMatrix),D==="instanceColor"&&j.instanceColor&&(H=j.instanceColor)),H!==void 0){const Y=H.normalized,de=H.itemSize,Me=i.get(H);if(Me===void 0)continue;const be=Me.buffer,Fe=Me.type,Oe=Me.bytesPerElement,qe=r.isWebGL2===!0&&(Fe===o.INT||Fe===o.UNSIGNED_INT||H.gpuType===O_);if(H.isInterleavedBufferAttribute){const ft=H.data,ie=ft.stride,dn=H.offset;if(ft.isInstancedInterleavedBuffer){for(let He=0;He<F.locationSize;He++)W(F.location+He,ft.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let He=0;He<F.locationSize;He++)z(F.location+He);o.bindBuffer(o.ARRAY_BUFFER,be);for(let He=0;He<F.locationSize;He++)P(F.location+He,de/F.locationSize,Fe,Y,ie*Oe,(dn+de/F.locationSize*He)*Oe,qe)}else{if(H.isInstancedBufferAttribute){for(let ft=0;ft<F.locationSize;ft++)W(F.location+ft,H.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ft=0;ft<F.locationSize;ft++)z(F.location+ft);o.bindBuffer(o.ARRAY_BUFFER,be);for(let ft=0;ft<F.locationSize;ft++)P(F.location+ft,de/F.locationSize,Fe,Y,de*Oe,de/F.locationSize*ft*Oe,qe)}}else if(ue!==void 0){const Y=ue[D];if(Y!==void 0)switch(Y.length){case 2:o.vertexAttrib2fv(F.location,Y);break;case 3:o.vertexAttrib3fv(F.location,Y);break;case 4:o.vertexAttrib4fv(F.location,Y);break;default:o.vertexAttrib1fv(F.location,Y)}}}}G()}function N(){fe();for(const j in d){const ne=d[j];for(const U in ne){const X=ne[U];for(const K in X)A(X[K].object),delete X[K];delete ne[U]}delete d[j]}}function O(j){if(d[j.id]===void 0)return;const ne=d[j.id];for(const U in ne){const X=ne[U];for(const K in X)A(X[K].object),delete X[K];delete ne[U]}delete d[j.id]}function oe(j){for(const ne in d){const U=d[ne];if(U[j.id]===void 0)continue;const X=U[j.id];for(const K in X)A(X[K].object),delete X[K];delete U[j.id]}}function fe(){_e(),_=!0,p!==m&&(p=m,b(p.object))}function _e(){m.geometry=null,m.program=null,m.wireframe=!1}return{setup:y,reset:fe,resetDefaultState:_e,dispose:N,releaseStatesOfGeometry:O,releaseStatesOfProgram:oe,initAttributes:R,enableAttribute:z,disableUnusedAttributes:G}}function fT(o,t,i,r){const l=r.isWebGL2;let c;function h(_){c=_}function d(_,y){o.drawArrays(c,_,y),i.update(y,c,1)}function m(_,y,S){if(S===0)return;let b,A;if(l)b=o,A="drawArraysInstanced";else if(b=t.get("ANGLE_instanced_arrays"),A="drawArraysInstancedANGLE",b===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}b[A](c,_,y,S),i.update(y,c,S)}function p(_,y,S){if(S===0)return;const b=t.get("WEBGL_multi_draw");if(b===null)for(let A=0;A<S;A++)this.render(_[A],y[A]);else{b.multiDrawArraysWEBGL(c,_,0,y,0,S);let A=0;for(let T=0;T<S;T++)A+=y[T];i.update(A,c,1)}}this.setMode=h,this.render=d,this.renderInstances=m,this.renderMultiDraw=p}function dT(o,t,i){let r;function l(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");r=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function c(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const h=typeof WebGL2RenderingContext<"u"&&o.constructor.name==="WebGL2RenderingContext";let d=i.precision!==void 0?i.precision:"highp";const m=c(d);m!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);const p=h||t.has("WEBGL_draw_buffers"),_=i.logarithmicDepthBuffer===!0,y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),S=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),A=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),T=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),x=o.getParameter(o.MAX_VARYING_VECTORS),B=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=S>0,z=h||t.has("OES_texture_float"),W=R&&z,G=h?o.getParameter(o.MAX_SAMPLES):0;return{isWebGL2:h,drawBuffers:p,getMaxAnisotropy:l,getMaxPrecision:c,precision:d,logarithmicDepthBuffer:_,maxTextures:y,maxVertexTextures:S,maxTextureSize:b,maxCubemapSize:A,maxAttributes:T,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:B,vertexTextures:R,floatFragmentTextures:z,floatVertexTextures:W,maxSamples:G}}function hT(o){const t=this;let i=null,r=0,l=!1,c=!1;const h=new dr,d=new dt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(y,S){const b=y.length!==0||S||r!==0||l;return l=S,r=y.length,b},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(y,S){i=_(y,S,0)},this.setState=function(y,S,b){const A=y.clippingPlanes,T=y.clipIntersection,M=y.clipShadows,x=o.get(y);if(!l||A===null||A.length===0||c&&!M)c?_(null):p();else{const B=c?0:r,R=B*4;let z=x.clippingState||null;m.value=z,z=_(A,S,R,b);for(let W=0;W!==R;++W)z[W]=i[W];x.clippingState=z,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=B}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function _(y,S,b,A){const T=y!==null?y.length:0;let M=null;if(T!==0){if(M=m.value,A!==!0||M===null){const x=b+T*4,B=S.matrixWorldInverse;d.getNormalMatrix(B),(M===null||M.length<x)&&(M=new Float32Array(x));for(let R=0,z=b;R!==T;++R,z+=4)h.copy(y[R]).applyMatrix4(B,d),h.normal.toArray(M,z),M[z+3]=h.constant}m.value=M,m.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function pT(o){let t=new WeakMap;function i(h,d){return d===Dd?h.mapping=Ss:d===Ld&&(h.mapping=Ms),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Dd||d===Ld)if(t.has(h)){const m=t.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new Ab(m.height/2);return p.fromEquirectangularTexture(o,h),t.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}class mT extends ev{constructor(t=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,h=r+t,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=_*this.view.offsetY,m=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const _s=4,V0=[.125,.215,.35,.446,.526,.582],mr=20,Sd=new mT,j0=new bt;let Md=null,bd=0,Ed=0;const hr=(1+Math.sqrt(5))/2,gs=1/hr,X0=[new ee(1,1,1),new ee(-1,1,1),new ee(1,1,-1),new ee(-1,1,-1),new ee(0,hr,gs),new ee(0,hr,-gs),new ee(gs,0,hr),new ee(-gs,0,hr),new ee(hr,gs,0),new ee(-hr,gs,0)];class W0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,r=.1,l=100){Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Md,bd,Ed),t.scissorTest=!1,yc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Ss||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel();const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Oo,format:Mi,colorSpace:ta,depthBuffer:!1},l=q0(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=q0(t,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gT(c)),this._blurMaterial=_T(c,t,i)}return l}_compileMaterial(t){const i=new Fa(this._lodPlanes[0],t);this._renderer.compile(i,Sd)}_sceneToCubeUV(t,i,r,l){const d=new Jn(90,1,i,r),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],_=this._renderer,y=_.autoClear,S=_.toneMapping;_.getClearColor(j0),_.toneMapping=Ga,_.autoClear=!1;const b=new K_({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),A=new Fa(new ko,b);let T=!1;const M=t.background;M?M.isColor&&(b.color.copy(M),t.background=null,T=!0):(b.color.copy(j0),T=!0);for(let x=0;x<6;x++){const B=x%3;B===0?(d.up.set(0,m[x],0),d.lookAt(p[x],0,0)):B===1?(d.up.set(0,0,m[x]),d.lookAt(0,p[x],0)):(d.up.set(0,m[x],0),d.lookAt(0,0,p[x]));const R=this._cubeSize;yc(l,B*R,x>2?R:0,R,R),_.setRenderTarget(l),T&&_.render(A,d),_.render(t,d)}A.geometry.dispose(),A.material.dispose(),_.toneMapping=S,_.autoClear=y,t.background=M}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===Ss||t.mapping===Ms;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Y0());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Fa(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const m=this._cubeSize;yc(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(h,Sd)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;for(let l=1;l<this._lodPlanes.length;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=X0[(l-1)%X0.length];this._blur(t,l-1,l,c,h)}i.autoClear=r}_blur(t,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,r,l,"latitudinal",c),this._halfBlur(h,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,y=new Fa(this._lodPlanes[l],p),S=p.uniforms,b=this._sizeLods[r]-1,A=isFinite(c)?Math.PI/(2*b):2*Math.PI/(2*mr-1),T=c/A,M=isFinite(c)?1+Math.floor(_*T):mr;M>mr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${mr}`);const x=[];let B=0;for(let P=0;P<mr;++P){const ge=P/T,N=Math.exp(-ge*ge/2);x.push(N),P===0?B+=N:P<M&&(B+=2*N)}for(let P=0;P<x.length;P++)x[P]=x[P]/B;S.envMap.value=t.texture,S.samples.value=M,S.weights.value=x,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:R}=this;S.dTheta.value=A,S.mipInt.value=R-r;const z=this._sizeLods[l],W=3*z*(l>R-_s?l-R+_s:0),G=4*(this._cubeSize-z);yc(i,W,G,3*z,2*z),m.setRenderTarget(i),m.render(y,Sd)}}function gT(o){const t=[],i=[],r=[];let l=o;const c=o-_s+1+V0.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-_s?m=V0[h-o+_s-1]:h===0&&(m=0),r.push(m);const p=1/(d-2),_=-p,y=1+p,S=[_,_,y,_,y,y,_,_,y,y,_,y],b=6,A=6,T=3,M=2,x=1,B=new Float32Array(T*A*b),R=new Float32Array(M*A*b),z=new Float32Array(x*A*b);for(let G=0;G<b;G++){const P=G%3*2/3-1,ge=G>2?0:-1,N=[P,ge,0,P+2/3,ge,0,P+2/3,ge+1,0,P,ge,0,P+2/3,ge+1,0,P,ge+1,0];B.set(N,T*A*G),R.set(S,M*A*G);const O=[G,G,G,G,G,G];z.set(O,x*A*G)}const W=new ia;W.setAttribute("position",new di(B,T)),W.setAttribute("uv",new di(R,M)),W.setAttribute("faceIndex",new di(z,x)),t.push(W),l>_s&&l--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function q0(o,t,i){const r=new yr(o,t,i);return r.texture.mapping=Uc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function yc(o,t,i,r,l){o.viewport.set(t,i,r,l),o.scissor.set(t,i,r,l)}function _T(o,t,i){const r=new Float32Array(mr),l=new ee(0,1,0);return new Sr({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:qd(),fragmentShader:`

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
		`,blending:Ha,depthTest:!1,depthWrite:!1})}function Y0(){return new Sr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qd(),fragmentShader:`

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
		`,blending:Ha,depthTest:!1,depthWrite:!1})}function Z0(){return new Sr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ha,depthTest:!1,depthWrite:!1})}function qd(){return`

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
	`}function vT(o){let t=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const m=d.mapping,p=m===Dd||m===Ld,_=m===Ss||m===Ms;if(p||_)if(d.isRenderTargetTexture&&d.needsPMREMUpdate===!0){d.needsPMREMUpdate=!1;let y=t.get(d);return i===null&&(i=new W0(o)),y=p?i.fromEquirectangular(d,y):i.fromCubemap(d,y),t.set(d,y),y.texture}else{if(t.has(d))return t.get(d).texture;{const y=d.image;if(p&&y&&y.height>0||_&&y&&l(y)){i===null&&(i=new W0(o));const S=p?i.fromEquirectangular(d):i.fromCubemap(d);return t.set(d,S),d.addEventListener("dispose",c),S.texture}else return null}}}return d}function l(d){let m=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function xT(o){const t={};function i(r){if(t[r]!==void 0)return t[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){const l=i(r);return l===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function yT(o,t,i,r){const l={},c=new WeakMap;function h(y){const S=y.target;S.index!==null&&t.remove(S.index);for(const A in S.attributes)t.remove(S.attributes[A]);for(const A in S.morphAttributes){const T=S.morphAttributes[A];for(let M=0,x=T.length;M<x;M++)t.remove(T[M])}S.removeEventListener("dispose",h),delete l[S.id];const b=c.get(S);b&&(t.remove(b),c.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(y,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function m(y){const S=y.attributes;for(const A in S)t.update(S[A],o.ARRAY_BUFFER);const b=y.morphAttributes;for(const A in b){const T=b[A];for(let M=0,x=T.length;M<x;M++)t.update(T[M],o.ARRAY_BUFFER)}}function p(y){const S=[],b=y.index,A=y.attributes.position;let T=0;if(b!==null){const B=b.array;T=b.version;for(let R=0,z=B.length;R<z;R+=3){const W=B[R+0],G=B[R+1],P=B[R+2];S.push(W,G,G,P,P,W)}}else if(A!==void 0){const B=A.array;T=A.version;for(let R=0,z=B.length/3-1;R<z;R+=3){const W=R+0,G=R+1,P=R+2;S.push(W,G,G,P,P,W)}}else return;const M=new(V_(S)?J_:Q_)(S,1);M.version=T;const x=c.get(y);x&&t.remove(x),c.set(y,M)}function _(y){const S=c.get(y);if(S){const b=y.index;b!==null&&S.version<b.version&&p(y)}else p(y);return c.get(y)}return{get:d,update:m,getWireframeAttribute:_}}function ST(o,t,i,r){const l=r.isWebGL2;let c;function h(b){c=b}let d,m;function p(b){d=b.type,m=b.bytesPerElement}function _(b,A){o.drawElements(c,A,d,b*m),i.update(A,c,1)}function y(b,A,T){if(T===0)return;let M,x;if(l)M=o,x="drawElementsInstanced";else if(M=t.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",M===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}M[x](c,A,d,b*m,T),i.update(A,c,T)}function S(b,A,T){if(T===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<T;x++)this.render(b[x]/m,A[x]);else{M.multiDrawElementsWEBGL(c,A,0,d,b,0,T);let x=0;for(let B=0;B<T;B++)x+=A[B];i.update(x,c,1)}}this.setMode=h,this.setIndex=p,this.render=_,this.renderInstances=y,this.renderMultiDraw=S}function MT(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function bT(o,t){return o[0]-t[0]}function ET(o,t){return Math.abs(t[1])-Math.abs(o[1])}function TT(o,t,i){const r={},l=new Float32Array(8),c=new WeakMap,h=new Xt,d=[];for(let p=0;p<8;p++)d[p]=[p,0];function m(p,_,y){const S=p.morphTargetInfluences;if(t.isWebGL2===!0){const A=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,T=A!==void 0?A.length:0;let M=c.get(_);if(M===void 0||M.count!==T){let ne=function(){_e.dispose(),c.delete(_),_.removeEventListener("dispose",ne)};var b=ne;M!==void 0&&M.texture.dispose();const R=_.morphAttributes.position!==void 0,z=_.morphAttributes.normal!==void 0,W=_.morphAttributes.color!==void 0,G=_.morphAttributes.position||[],P=_.morphAttributes.normal||[],ge=_.morphAttributes.color||[];let N=0;R===!0&&(N=1),z===!0&&(N=2),W===!0&&(N=3);let O=_.attributes.position.count*N,oe=1;O>t.maxTextureSize&&(oe=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const fe=new Float32Array(O*oe*4*T),_e=new W_(fe,O,oe,T);_e.type=Ia,_e.needsUpdate=!0;const j=N*4;for(let U=0;U<T;U++){const X=G[U],K=P[U],J=ge[U],ue=O*oe*4*U;for(let D=0;D<X.count;D++){const F=D*j;R===!0&&(h.fromBufferAttribute(X,D),fe[ue+F+0]=h.x,fe[ue+F+1]=h.y,fe[ue+F+2]=h.z,fe[ue+F+3]=0),z===!0&&(h.fromBufferAttribute(K,D),fe[ue+F+4]=h.x,fe[ue+F+5]=h.y,fe[ue+F+6]=h.z,fe[ue+F+7]=0),W===!0&&(h.fromBufferAttribute(J,D),fe[ue+F+8]=h.x,fe[ue+F+9]=h.y,fe[ue+F+10]=h.z,fe[ue+F+11]=J.itemSize===4?h.w:1)}}M={count:T,texture:_e,size:new Et(O,oe)},c.set(_,M),_.addEventListener("dispose",ne)}let x=0;for(let R=0;R<S.length;R++)x+=S[R];const B=_.morphTargetsRelative?1:1-x;y.getUniforms().setValue(o,"morphTargetBaseInfluence",B),y.getUniforms().setValue(o,"morphTargetInfluences",S),y.getUniforms().setValue(o,"morphTargetsTexture",M.texture,i),y.getUniforms().setValue(o,"morphTargetsTextureSize",M.size)}else{const A=S===void 0?0:S.length;let T=r[_.id];if(T===void 0||T.length!==A){T=[];for(let z=0;z<A;z++)T[z]=[z,0];r[_.id]=T}for(let z=0;z<A;z++){const W=T[z];W[0]=z,W[1]=S[z]}T.sort(ET);for(let z=0;z<8;z++)z<A&&T[z][1]?(d[z][0]=T[z][0],d[z][1]=T[z][1]):(d[z][0]=Number.MAX_SAFE_INTEGER,d[z][1]=0);d.sort(bT);const M=_.morphAttributes.position,x=_.morphAttributes.normal;let B=0;for(let z=0;z<8;z++){const W=d[z],G=W[0],P=W[1];G!==Number.MAX_SAFE_INTEGER&&P?(M&&_.getAttribute("morphTarget"+z)!==M[G]&&_.setAttribute("morphTarget"+z,M[G]),x&&_.getAttribute("morphNormal"+z)!==x[G]&&_.setAttribute("morphNormal"+z,x[G]),l[z]=P,B+=P):(M&&_.hasAttribute("morphTarget"+z)===!0&&_.deleteAttribute("morphTarget"+z),x&&_.hasAttribute("morphNormal"+z)===!0&&_.deleteAttribute("morphNormal"+z),l[z]=0)}const R=_.morphTargetsRelative?1:1-B;y.getUniforms().setValue(o,"morphTargetBaseInfluence",R),y.getUniforms().setValue(o,"morphTargetInfluences",l)}}return{update:m}}function AT(o,t,i,r){let l=new WeakMap;function c(m){const p=r.render.frame,_=m.geometry,y=t.get(m,_);if(l.get(y)!==p&&(t.update(y),l.set(y,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const S=m.skeleton;l.get(S)!==p&&(S.update(),l.set(S,p))}return y}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}class iv extends $n{constructor(t,i,r,l,c,h,d,m,p,_){if(_=_!==void 0?_:_r,_!==_r&&_!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===_r&&(r=Ba),r===void 0&&_===bs&&(r=gr),super(null,l,c,h,d,m,_,r,p),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Nn,this.minFilter=m!==void 0?m:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const av=new $n,rv=new iv(1,1);rv.compareFunction=k_;const sv=new W_,ov=new cb,lv=new tv,K0=[],Q0=[],J0=new Float32Array(16),$0=new Float32Array(9),e_=new Float32Array(4);function As(o,t,i){const r=o[0];if(r<=0||r>0)return o;const l=t*i;let c=K0[l];if(c===void 0&&(c=new Float32Array(l),K0[l]=c),t!==0){r.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function un(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function fn(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function Bc(o,t){let i=Q0[t];i===void 0&&(i=new Int32Array(t),Q0[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function wT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function RT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2fv(this.addr,t),fn(i,t)}}function CT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(un(i,t))return;o.uniform3fv(this.addr,t),fn(i,t)}}function NT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4fv(this.addr,t),fn(i,t)}}function DT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;e_.set(r),o.uniformMatrix2fv(this.addr,!1,e_),fn(i,r)}}function LT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;$0.set(r),o.uniformMatrix3fv(this.addr,!1,$0),fn(i,r)}}function UT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;J0.set(r),o.uniformMatrix4fv(this.addr,!1,J0),fn(i,r)}}function OT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function zT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2iv(this.addr,t),fn(i,t)}}function PT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3iv(this.addr,t),fn(i,t)}}function BT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4iv(this.addr,t),fn(i,t)}}function IT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function FT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2uiv(this.addr,t),fn(i,t)}}function HT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3uiv(this.addr,t),fn(i,t)}}function GT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4uiv(this.addr,t),fn(i,t)}}function kT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);const c=this.type===o.SAMPLER_2D_SHADOW?rv:av;i.setTexture2D(t||c,l)}function VT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||ov,l)}function jT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||lv,l)}function XT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||sv,l)}function WT(o){switch(o){case 5126:return wT;case 35664:return RT;case 35665:return CT;case 35666:return NT;case 35674:return DT;case 35675:return LT;case 35676:return UT;case 5124:case 35670:return OT;case 35667:case 35671:return zT;case 35668:case 35672:return PT;case 35669:case 35673:return BT;case 5125:return IT;case 36294:return FT;case 36295:return HT;case 36296:return GT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return VT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return XT}}function qT(o,t){o.uniform1fv(this.addr,t)}function YT(o,t){const i=As(t,this.size,2);o.uniform2fv(this.addr,i)}function ZT(o,t){const i=As(t,this.size,3);o.uniform3fv(this.addr,i)}function KT(o,t){const i=As(t,this.size,4);o.uniform4fv(this.addr,i)}function QT(o,t){const i=As(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function JT(o,t){const i=As(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function $T(o,t){const i=As(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function eA(o,t){o.uniform1iv(this.addr,t)}function tA(o,t){o.uniform2iv(this.addr,t)}function nA(o,t){o.uniform3iv(this.addr,t)}function iA(o,t){o.uniform4iv(this.addr,t)}function aA(o,t){o.uniform1uiv(this.addr,t)}function rA(o,t){o.uniform2uiv(this.addr,t)}function sA(o,t){o.uniform3uiv(this.addr,t)}function oA(o,t){o.uniform4uiv(this.addr,t)}function lA(o,t,i){const r=this.cache,l=t.length,c=Bc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||av,c[h])}function cA(o,t,i){const r=this.cache,l=t.length,c=Bc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||ov,c[h])}function uA(o,t,i){const r=this.cache,l=t.length,c=Bc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||lv,c[h])}function fA(o,t,i){const r=this.cache,l=t.length,c=Bc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||sv,c[h])}function dA(o){switch(o){case 5126:return qT;case 35664:return YT;case 35665:return ZT;case 35666:return KT;case 35674:return QT;case 35675:return JT;case 35676:return $T;case 5124:case 35670:return eA;case 35667:case 35671:return tA;case 35668:case 35672:return nA;case 35669:case 35673:return iA;case 5125:return aA;case 36294:return rA;case 36295:return sA;case 36296:return oA;case 35678:case 36198:case 36298:case 36306:case 35682:return lA;case 35679:case 36299:case 36307:return cA;case 35680:case 36300:case 36308:case 36293:return uA;case 36289:case 36303:case 36311:case 36292:return fA}}class hA{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=WT(i.type)}}class pA{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=dA(i.type)}}class mA{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],r)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function t_(o,t){o.seq.push(t),o.map[t.id]=t}function gA(o,t,i){const r=o.name,l=r.length;for(Td.lastIndex=0;;){const c=Td.exec(r),h=Td.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){t_(i,p===void 0?new hA(d,o,t):new pA(d,o,t));break}else{let y=i.map[d];y===void 0&&(y=new mA(d),t_(i,y)),i=y}}}class Tc{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);gA(c,h,this)}}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=r[d.id];m.needsUpdate!==!1&&d.setValue(t,m.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&r.push(h)}return r}}function n_(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const _A=37297;let vA=0;function xA(o,t){const i=o.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}function yA(o){const t=zt.getPrimaries(zt.workingColorSpace),i=zt.getPrimaries(o);let r;switch(t===i?r="":t===Nc&&i===Cc?r="LinearDisplayP3ToLinearSRGB":t===Cc&&i===Nc&&(r="LinearSRGBToLinearDisplayP3"),o){case ta:case Oc:return[r,"LinearTransferOETF"];case Sn:case jd:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[r,"LinearTransferOETF"]}}function i_(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+xA(o.getShaderSource(t),h)}else return l}function SA(o,t){const i=yA(t);return`vec4 ${o}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function MA(o,t){let i;switch(t){case DM:i="Linear";break;case LM:i="Reinhard";break;case UM:i="OptimizedCineon";break;case OM:i="ACESFilmic";break;case PM:i="AgX";break;case zM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function bA(o){return[o.extensionDerivatives||o.envMapCubeUVHeight||o.bumpMap||o.normalMapTangentSpace||o.clearcoatNormalMap||o.flatShading||o.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(o.extensionFragDepth||o.logarithmicDepthBuffer)&&o.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",o.extensionDrawBuffers&&o.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(o.extensionShaderTextureLOD||o.envMap||o.transmission)&&o.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vs).join(`
`)}function EA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vs).join(`
`)}function TA(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function AA(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function vs(o){return o!==""}function a_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function r_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const wA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(o){return o.replace(wA,CA)}const RA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function CA(o,t){let i=ct[t];if(i===void 0){const r=RA.get(t);if(r!==void 0)i=ct[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Id(i)}const NA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s_(o){return o.replace(NA,DA)}function DA(o,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function o_(o){let t="precision "+o.precision+` float;
precision `+o.precision+" int;";return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function LA(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===D_?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===rM?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function UA(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ss:case Ms:t="ENVMAP_TYPE_CUBE";break;case Uc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function OA(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function zA(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case L_:t="ENVMAP_BLENDING_MULTIPLY";break;case CM:t="ENVMAP_BLENDING_MIX";break;case NM:t="ENVMAP_BLENDING_ADD";break}return t}function PA(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function BA(o,t,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=LA(i),p=UA(i),_=OA(i),y=zA(i),S=PA(i),b=i.isWebGL2?"":bA(i),A=EA(i),T=TA(c),M=l.createProgram();let x,B,R=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vs).join(`
`),x.length>0&&(x+=`
`),B=[b,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vs).join(`
`),B.length>0&&(B+=`
`)):(x=[o_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),B=[b,o_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+y:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ga?"#define TONE_MAPPING":"",i.toneMapping!==Ga?ct.tonemapping_pars_fragment:"",i.toneMapping!==Ga?MA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,SA("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vs).join(`
`)),h=Id(h),h=a_(h,i),h=r_(h,i),d=Id(d),d=a_(d,i),d=r_(d,i),h=s_(h),d=s_(d),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,x=[A,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,B=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===T0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===T0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+B);const z=R+x+h,W=R+B+d,G=n_(l,l.VERTEX_SHADER,z),P=n_(l,l.FRAGMENT_SHADER,W);l.attachShader(M,G),l.attachShader(M,P),i.index0AttributeName!==void 0?l.bindAttribLocation(M,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(M,0,"position"),l.linkProgram(M);function ge(fe){if(o.debug.checkShaderErrors){const _e=l.getProgramInfoLog(M).trim(),j=l.getShaderInfoLog(G).trim(),ne=l.getShaderInfoLog(P).trim();let U=!0,X=!0;if(l.getProgramParameter(M,l.LINK_STATUS)===!1)if(U=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,M,G,P);else{const K=i_(l,G,"vertex"),J=i_(l,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(M,l.VALIDATE_STATUS)+`

Program Info Log: `+_e+`
`+K+`
`+J)}else _e!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_e):(j===""||ne==="")&&(X=!1);X&&(fe.diagnostics={runnable:U,programLog:_e,vertexShader:{log:j,prefix:x},fragmentShader:{log:ne,prefix:B}})}l.deleteShader(G),l.deleteShader(P),N=new Tc(l,M),O=AA(l,M)}let N;this.getUniforms=function(){return N===void 0&&ge(this),N};let O;this.getAttributes=function(){return O===void 0&&ge(this),O};let oe=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return oe===!1&&(oe=l.getProgramParameter(M,_A)),oe},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(M),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=vA++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=G,this.fragmentShader=P,this}let IA=0;class FA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new HA(t),i.set(t,r)),r}}class HA{constructor(t){this.id=IA++,this.code=t,this.usedTimes=0}}function GA(o,t,i,r,l,c,h){const d=new Y_,m=new FA,p=[],_=l.isWebGL2,y=l.logarithmicDepthBuffer,S=l.vertexTextures;let b=l.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return N===0?"uv":`uv${N}`}function M(N,O,oe,fe,_e){const j=fe.fog,ne=_e.geometry,U=N.isMeshStandardMaterial?fe.environment:null,X=(N.isMeshStandardMaterial?i:t).get(N.envMap||U),K=X&&X.mapping===Uc?X.image.height:null,J=A[N.type];N.precision!==null&&(b=l.getMaxPrecision(N.precision),b!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",b,"instead."));const ue=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,D=ue!==void 0?ue.length:0;let F=0;ne.morphAttributes.position!==void 0&&(F=1),ne.morphAttributes.normal!==void 0&&(F=2),ne.morphAttributes.color!==void 0&&(F=3);let H,Y,de,Me;if(J){const Zt=Ri[J];H=Zt.vertexShader,Y=Zt.fragmentShader}else H=N.vertexShader,Y=N.fragmentShader,m.update(N),de=m.getVertexShaderID(N),Me=m.getFragmentShaderID(N);const be=o.getRenderTarget(),Fe=_e.isInstancedMesh===!0,Oe=_e.isBatchedMesh===!0,qe=!!N.map,ft=!!N.matcap,ie=!!X,dn=!!N.aoMap,He=!!N.lightMap,$e=!!N.bumpMap,Be=!!N.normalMap,Ft=!!N.displacementMap,it=!!N.emissiveMap,L=!!N.metalnessMap,w=!!N.roughnessMap,re=N.anisotropy>0,Se=N.clearcoat>0,ye=N.iridescence>0,ve=N.sheen>0,Ge=N.transmission>0,Re=re&&!!N.anisotropyMap,Ue=Se&&!!N.clearcoatMap,Ye=Se&&!!N.clearcoatNormalMap,rt=Se&&!!N.clearcoatRoughnessMap,xe=ye&&!!N.iridescenceMap,Tt=ye&&!!N.iridescenceThicknessMap,ut=ve&&!!N.sheenColorMap,Je=ve&&!!N.sheenRoughnessMap,De=!!N.specularMap,Ne=!!N.specularColorMap,Xe=!!N.specularIntensityMap,St=Ge&&!!N.transmissionMap,Vt=Ge&&!!N.thicknessMap,ot=!!N.gradientMap,Ee=!!N.alphaMap,k=N.alphaTest>0,we=!!N.alphaHash,Te=!!N.extensions,Ke=!!ne.attributes.uv1,Ve=!!ne.attributes.uv2,Nt=!!ne.attributes.uv3;let At=Ga;return N.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(At=o.toneMapping),{isWebGL2:_,shaderID:J,shaderType:N.type,shaderName:N.name,vertexShader:H,fragmentShader:Y,defines:N.defines,customVertexShaderID:de,customFragmentShaderID:Me,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:b,batching:Oe,instancing:Fe,instancingColor:Fe&&_e.instanceColor!==null,supportsVertexTextures:S,outputColorSpace:be===null?o.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ta,map:qe,matcap:ft,envMap:ie,envMapMode:ie&&X.mapping,envMapCubeUVHeight:K,aoMap:dn,lightMap:He,bumpMap:$e,normalMap:Be,displacementMap:S&&Ft,emissiveMap:it,normalMapObjectSpace:Be&&N.normalMapType===ZM,normalMapTangentSpace:Be&&N.normalMapType===YM,metalnessMap:L,roughnessMap:w,anisotropy:re,anisotropyMap:Re,clearcoat:Se,clearcoatMap:Ue,clearcoatNormalMap:Ye,clearcoatRoughnessMap:rt,iridescence:ye,iridescenceMap:xe,iridescenceThicknessMap:Tt,sheen:ve,sheenColorMap:ut,sheenRoughnessMap:Je,specularMap:De,specularColorMap:Ne,specularIntensityMap:Xe,transmission:Ge,transmissionMap:St,thicknessMap:Vt,gradientMap:ot,opaque:N.transparent===!1&&N.blending===xs,alphaMap:Ee,alphaTest:k,alphaHash:we,combine:N.combine,mapUv:qe&&T(N.map.channel),aoMapUv:dn&&T(N.aoMap.channel),lightMapUv:He&&T(N.lightMap.channel),bumpMapUv:$e&&T(N.bumpMap.channel),normalMapUv:Be&&T(N.normalMap.channel),displacementMapUv:Ft&&T(N.displacementMap.channel),emissiveMapUv:it&&T(N.emissiveMap.channel),metalnessMapUv:L&&T(N.metalnessMap.channel),roughnessMapUv:w&&T(N.roughnessMap.channel),anisotropyMapUv:Re&&T(N.anisotropyMap.channel),clearcoatMapUv:Ue&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:Je&&T(N.sheenRoughnessMap.channel),specularMapUv:De&&T(N.specularMap.channel),specularColorMapUv:Ne&&T(N.specularColorMap.channel),specularIntensityMapUv:Xe&&T(N.specularIntensityMap.channel),transmissionMapUv:St&&T(N.transmissionMap.channel),thicknessMapUv:Vt&&T(N.thicknessMap.channel),alphaMapUv:Ee&&T(N.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Be||re),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,vertexUv1s:Ke,vertexUv2s:Ve,vertexUv3s:Nt,pointsUvs:_e.isPoints===!0&&!!ne.attributes.uv&&(qe||Ee),fog:!!j,useFog:N.fog===!0,fogExp2:j&&j.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:y,skinning:_e.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:F,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&oe.length>0,shadowMapType:o.shadowMap.type,toneMapping:At,useLegacyLights:o._useLegacyLights,decodeVideoTexture:qe&&N.map.isVideoTexture===!0&&zt.getTransfer(N.map.colorSpace)===kt,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Ji,flipSided:N.side===Gn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionDerivatives:Te&&N.extensions.derivatives===!0,extensionFragDepth:Te&&N.extensions.fragDepth===!0,extensionDrawBuffers:Te&&N.extensions.drawBuffers===!0,extensionShaderTextureLOD:Te&&N.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Te&&N.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:_||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:_||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:_||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()}}function x(N){const O=[];if(N.shaderID?O.push(N.shaderID):(O.push(N.customVertexShaderID),O.push(N.customFragmentShaderID)),N.defines!==void 0)for(const oe in N.defines)O.push(oe),O.push(N.defines[oe]);return N.isRawShaderMaterial===!1&&(B(O,N),R(O,N),O.push(o.outputColorSpace)),O.push(N.customProgramCacheKey),O.join()}function B(N,O){N.push(O.precision),N.push(O.outputColorSpace),N.push(O.envMapMode),N.push(O.envMapCubeUVHeight),N.push(O.mapUv),N.push(O.alphaMapUv),N.push(O.lightMapUv),N.push(O.aoMapUv),N.push(O.bumpMapUv),N.push(O.normalMapUv),N.push(O.displacementMapUv),N.push(O.emissiveMapUv),N.push(O.metalnessMapUv),N.push(O.roughnessMapUv),N.push(O.anisotropyMapUv),N.push(O.clearcoatMapUv),N.push(O.clearcoatNormalMapUv),N.push(O.clearcoatRoughnessMapUv),N.push(O.iridescenceMapUv),N.push(O.iridescenceThicknessMapUv),N.push(O.sheenColorMapUv),N.push(O.sheenRoughnessMapUv),N.push(O.specularMapUv),N.push(O.specularColorMapUv),N.push(O.specularIntensityMapUv),N.push(O.transmissionMapUv),N.push(O.thicknessMapUv),N.push(O.combine),N.push(O.fogExp2),N.push(O.sizeAttenuation),N.push(O.morphTargetsCount),N.push(O.morphAttributeCount),N.push(O.numDirLights),N.push(O.numPointLights),N.push(O.numSpotLights),N.push(O.numSpotLightMaps),N.push(O.numHemiLights),N.push(O.numRectAreaLights),N.push(O.numDirLightShadows),N.push(O.numPointLightShadows),N.push(O.numSpotLightShadows),N.push(O.numSpotLightShadowsWithMaps),N.push(O.numLightProbes),N.push(O.shadowMapType),N.push(O.toneMapping),N.push(O.numClippingPlanes),N.push(O.numClipIntersection),N.push(O.depthPacking)}function R(N,O){d.disableAll(),O.isWebGL2&&d.enable(0),O.supportsVertexTextures&&d.enable(1),O.instancing&&d.enable(2),O.instancingColor&&d.enable(3),O.matcap&&d.enable(4),O.envMap&&d.enable(5),O.normalMapObjectSpace&&d.enable(6),O.normalMapTangentSpace&&d.enable(7),O.clearcoat&&d.enable(8),O.iridescence&&d.enable(9),O.alphaTest&&d.enable(10),O.vertexColors&&d.enable(11),O.vertexAlphas&&d.enable(12),O.vertexUv1s&&d.enable(13),O.vertexUv2s&&d.enable(14),O.vertexUv3s&&d.enable(15),O.vertexTangents&&d.enable(16),O.anisotropy&&d.enable(17),O.alphaHash&&d.enable(18),O.batching&&d.enable(19),N.push(d.mask),d.disableAll(),O.fog&&d.enable(0),O.useFog&&d.enable(1),O.flatShading&&d.enable(2),O.logarithmicDepthBuffer&&d.enable(3),O.skinning&&d.enable(4),O.morphTargets&&d.enable(5),O.morphNormals&&d.enable(6),O.morphColors&&d.enable(7),O.premultipliedAlpha&&d.enable(8),O.shadowMapEnabled&&d.enable(9),O.useLegacyLights&&d.enable(10),O.doubleSided&&d.enable(11),O.flipSided&&d.enable(12),O.useDepthPacking&&d.enable(13),O.dithering&&d.enable(14),O.transmission&&d.enable(15),O.sheen&&d.enable(16),O.opaque&&d.enable(17),O.pointsUvs&&d.enable(18),O.decodeVideoTexture&&d.enable(19),N.push(d.mask)}function z(N){const O=A[N.type];let oe;if(O){const fe=Ri[O];oe=Mb.clone(fe.uniforms)}else oe=N.uniforms;return oe}function W(N,O){let oe;for(let fe=0,_e=p.length;fe<_e;fe++){const j=p[fe];if(j.cacheKey===O){oe=j,++oe.usedTimes;break}}return oe===void 0&&(oe=new BA(o,O,N,c),p.push(oe)),oe}function G(N){if(--N.usedTimes===0){const O=p.indexOf(N);p[O]=p[p.length-1],p.pop(),N.destroy()}}function P(N){m.remove(N)}function ge(){m.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:z,acquireProgram:W,releaseProgram:G,releaseShaderCache:P,programs:p,dispose:ge}}function kA(){let o=new WeakMap;function t(c){let h=o.get(c);return h===void 0&&(h={},o.set(c,h)),h}function i(c){o.delete(c)}function r(c,h,d){o.get(c)[h]=d}function l(){o=new WeakMap}return{get:t,remove:i,update:r,dispose:l}}function VA(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function l_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function c_(){const o=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function h(y,S,b,A,T,M){let x=o[t];return x===void 0?(x={id:y.id,object:y,geometry:S,material:b,groupOrder:A,renderOrder:y.renderOrder,z:T,group:M},o[t]=x):(x.id=y.id,x.object=y,x.geometry=S,x.material=b,x.groupOrder=A,x.renderOrder=y.renderOrder,x.z=T,x.group=M),t++,x}function d(y,S,b,A,T,M){const x=h(y,S,b,A,T,M);b.transmission>0?r.push(x):b.transparent===!0?l.push(x):i.push(x)}function m(y,S,b,A,T,M){const x=h(y,S,b,A,T,M);b.transmission>0?r.unshift(x):b.transparent===!0?l.unshift(x):i.unshift(x)}function p(y,S){i.length>1&&i.sort(y||VA),r.length>1&&r.sort(S||l_),l.length>1&&l.sort(S||l_)}function _(){for(let y=t,S=o.length;y<S;y++){const b=o[y];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:m,finish:_,sort:p}}function jA(){let o=new WeakMap;function t(r,l){const c=o.get(r);let h;return c===void 0?(h=new c_,o.set(r,[h])):l>=c.length?(h=new c_,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function XA(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new ee,color:new bt};break;case"SpotLight":i={position:new ee,direction:new ee,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ee,color:new bt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ee,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":i={color:new bt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return o[t.id]=i,i}}}function WA(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let qA=0;function YA(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function ZA(o,t){const i=new XA,r=WA(),l={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)l.probe.push(new ee);const c=new ee,h=new Jt,d=new Jt;function m(_,y){let S=0,b=0,A=0;for(let fe=0;fe<9;fe++)l.probe[fe].set(0,0,0);let T=0,M=0,x=0,B=0,R=0,z=0,W=0,G=0,P=0,ge=0,N=0;_.sort(YA);const O=y===!0?Math.PI:1;for(let fe=0,_e=_.length;fe<_e;fe++){const j=_[fe],ne=j.color,U=j.intensity,X=j.distance,K=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)S+=ne.r*U*O,b+=ne.g*U*O,A+=ne.b*U*O;else if(j.isLightProbe){for(let J=0;J<9;J++)l.probe[J].addScaledVector(j.sh.coefficients[J],U);N++}else if(j.isDirectionalLight){const J=i.get(j);if(J.color.copy(j.color).multiplyScalar(j.intensity*O),j.castShadow){const ue=j.shadow,D=r.get(j);D.shadowBias=ue.bias,D.shadowNormalBias=ue.normalBias,D.shadowRadius=ue.radius,D.shadowMapSize=ue.mapSize,l.directionalShadow[T]=D,l.directionalShadowMap[T]=K,l.directionalShadowMatrix[T]=j.shadow.matrix,z++}l.directional[T]=J,T++}else if(j.isSpotLight){const J=i.get(j);J.position.setFromMatrixPosition(j.matrixWorld),J.color.copy(ne).multiplyScalar(U*O),J.distance=X,J.coneCos=Math.cos(j.angle),J.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),J.decay=j.decay,l.spot[x]=J;const ue=j.shadow;if(j.map&&(l.spotLightMap[P]=j.map,P++,ue.updateMatrices(j),j.castShadow&&ge++),l.spotLightMatrix[x]=ue.matrix,j.castShadow){const D=r.get(j);D.shadowBias=ue.bias,D.shadowNormalBias=ue.normalBias,D.shadowRadius=ue.radius,D.shadowMapSize=ue.mapSize,l.spotShadow[x]=D,l.spotShadowMap[x]=K,G++}x++}else if(j.isRectAreaLight){const J=i.get(j);J.color.copy(ne).multiplyScalar(U),J.halfWidth.set(j.width*.5,0,0),J.halfHeight.set(0,j.height*.5,0),l.rectArea[B]=J,B++}else if(j.isPointLight){const J=i.get(j);if(J.color.copy(j.color).multiplyScalar(j.intensity*O),J.distance=j.distance,J.decay=j.decay,j.castShadow){const ue=j.shadow,D=r.get(j);D.shadowBias=ue.bias,D.shadowNormalBias=ue.normalBias,D.shadowRadius=ue.radius,D.shadowMapSize=ue.mapSize,D.shadowCameraNear=ue.camera.near,D.shadowCameraFar=ue.camera.far,l.pointShadow[M]=D,l.pointShadowMap[M]=K,l.pointShadowMatrix[M]=j.shadow.matrix,W++}l.point[M]=J,M++}else if(j.isHemisphereLight){const J=i.get(j);J.skyColor.copy(j.color).multiplyScalar(U*O),J.groundColor.copy(j.groundColor).multiplyScalar(U*O),l.hemi[R]=J,R++}}B>0&&(t.isWebGL2?o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_FLOAT_1,l.rectAreaLTC2=Ae.LTC_FLOAT_2):(l.rectAreaLTC1=Ae.LTC_HALF_1,l.rectAreaLTC2=Ae.LTC_HALF_2):o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_FLOAT_1,l.rectAreaLTC2=Ae.LTC_FLOAT_2):o.has("OES_texture_half_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_HALF_1,l.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),l.ambient[0]=S,l.ambient[1]=b,l.ambient[2]=A;const oe=l.hash;(oe.directionalLength!==T||oe.pointLength!==M||oe.spotLength!==x||oe.rectAreaLength!==B||oe.hemiLength!==R||oe.numDirectionalShadows!==z||oe.numPointShadows!==W||oe.numSpotShadows!==G||oe.numSpotMaps!==P||oe.numLightProbes!==N)&&(l.directional.length=T,l.spot.length=x,l.rectArea.length=B,l.point.length=M,l.hemi.length=R,l.directionalShadow.length=z,l.directionalShadowMap.length=z,l.pointShadow.length=W,l.pointShadowMap.length=W,l.spotShadow.length=G,l.spotShadowMap.length=G,l.directionalShadowMatrix.length=z,l.pointShadowMatrix.length=W,l.spotLightMatrix.length=G+P-ge,l.spotLightMap.length=P,l.numSpotLightShadowsWithMaps=ge,l.numLightProbes=N,oe.directionalLength=T,oe.pointLength=M,oe.spotLength=x,oe.rectAreaLength=B,oe.hemiLength=R,oe.numDirectionalShadows=z,oe.numPointShadows=W,oe.numSpotShadows=G,oe.numSpotMaps=P,oe.numLightProbes=N,l.version=qA++)}function p(_,y){let S=0,b=0,A=0,T=0,M=0;const x=y.matrixWorldInverse;for(let B=0,R=_.length;B<R;B++){const z=_[B];if(z.isDirectionalLight){const W=l.directional[S];W.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),W.direction.sub(c),W.direction.transformDirection(x),S++}else if(z.isSpotLight){const W=l.spot[A];W.position.setFromMatrixPosition(z.matrixWorld),W.position.applyMatrix4(x),W.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),W.direction.sub(c),W.direction.transformDirection(x),A++}else if(z.isRectAreaLight){const W=l.rectArea[T];W.position.setFromMatrixPosition(z.matrixWorld),W.position.applyMatrix4(x),d.identity(),h.copy(z.matrixWorld),h.premultiply(x),d.extractRotation(h),W.halfWidth.set(z.width*.5,0,0),W.halfHeight.set(0,z.height*.5,0),W.halfWidth.applyMatrix4(d),W.halfHeight.applyMatrix4(d),T++}else if(z.isPointLight){const W=l.point[b];W.position.setFromMatrixPosition(z.matrixWorld),W.position.applyMatrix4(x),b++}else if(z.isHemisphereLight){const W=l.hemi[M];W.direction.setFromMatrixPosition(z.matrixWorld),W.direction.transformDirection(x),M++}}}return{setup:m,setupView:p,state:l}}function u_(o,t){const i=new ZA(o,t),r=[],l=[];function c(){r.length=0,l.length=0}function h(y){r.push(y)}function d(y){l.push(y)}function m(y){i.setup(r,y)}function p(y){i.setupView(r,y)}return{init:c,state:{lightsArray:r,shadowsArray:l,lights:i},setupLights:m,setupLightsView:p,pushLight:h,pushShadow:d}}function KA(o,t){let i=new WeakMap;function r(c,h=0){const d=i.get(c);let m;return d===void 0?(m=new u_(o,t),i.set(c,[m])):h>=d.length?(m=new u_(o,t),d.push(m)):m=d[h],m}function l(){i=new WeakMap}return{get:r,dispose:l}}class QA extends Go{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=WM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class JA extends Go{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $A=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e2=`uniform sampler2D shadow_pass;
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
}`;function t2(o,t,i){let r=new Xd;const l=new Et,c=new Et,h=new Xt,d=new QA({depthPacking:qM}),m=new JA,p={},_=i.maxTextureSize,y={[Va]:Gn,[Gn]:Va,[Ji]:Ji},S=new Sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:$A,fragmentShader:e2}),b=S.clone();b.defines.HORIZONTAL_PASS=1;const A=new ia;A.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Fa(A,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=D_;let x=this.type;this.render=function(G,P,ge){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||G.length===0)return;const N=o.getRenderTarget(),O=o.getActiveCubeFace(),oe=o.getActiveMipmapLevel(),fe=o.state;fe.setBlending(Ha),fe.buffers.color.setClear(1,1,1,1),fe.buffers.depth.setTest(!0),fe.setScissorTest(!1);const _e=x!==Qi&&this.type===Qi,j=x===Qi&&this.type!==Qi;for(let ne=0,U=G.length;ne<U;ne++){const X=G[ne],K=X.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const J=K.getFrameExtents();if(l.multiply(J),c.copy(K.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/J.x),l.x=c.x*J.x,K.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/J.y),l.y=c.y*J.y,K.mapSize.y=c.y)),K.map===null||_e===!0||j===!0){const D=this.type!==Qi?{minFilter:Nn,magFilter:Nn}:{};K.map!==null&&K.map.dispose(),K.map=new yr(l.x,l.y,D),K.map.texture.name=X.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const ue=K.getViewportCount();for(let D=0;D<ue;D++){const F=K.getViewport(D);h.set(c.x*F.x,c.y*F.y,c.x*F.z,c.y*F.w),fe.viewport(h),K.updateMatrices(X,D),r=K.getFrustum(),z(P,ge,K.camera,X,this.type)}K.isPointLightShadow!==!0&&this.type===Qi&&B(K,ge),K.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(N,O,oe)};function B(G,P){const ge=t.update(T);S.defines.VSM_SAMPLES!==G.blurSamples&&(S.defines.VSM_SAMPLES=G.blurSamples,b.defines.VSM_SAMPLES=G.blurSamples,S.needsUpdate=!0,b.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new yr(l.x,l.y)),S.uniforms.shadow_pass.value=G.map.texture,S.uniforms.resolution.value=G.mapSize,S.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(P,null,ge,S,T,null),b.uniforms.shadow_pass.value=G.mapPass.texture,b.uniforms.resolution.value=G.mapSize,b.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(P,null,ge,b,T,null)}function R(G,P,ge,N){let O=null;const oe=ge.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(oe!==void 0)O=oe;else if(O=ge.isPointLight===!0?m:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const fe=O.uuid,_e=P.uuid;let j=p[fe];j===void 0&&(j={},p[fe]=j);let ne=j[_e];ne===void 0&&(ne=O.clone(),j[_e]=ne,P.addEventListener("dispose",W)),O=ne}if(O.visible=P.visible,O.wireframe=P.wireframe,N===Qi?O.side=P.shadowSide!==null?P.shadowSide:P.side:O.side=P.shadowSide!==null?P.shadowSide:y[P.side],O.alphaMap=P.alphaMap,O.alphaTest=P.alphaTest,O.map=P.map,O.clipShadows=P.clipShadows,O.clippingPlanes=P.clippingPlanes,O.clipIntersection=P.clipIntersection,O.displacementMap=P.displacementMap,O.displacementScale=P.displacementScale,O.displacementBias=P.displacementBias,O.wireframeLinewidth=P.wireframeLinewidth,O.linewidth=P.linewidth,ge.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const fe=o.properties.get(O);fe.light=ge}return O}function z(G,P,ge,N,O){if(G.visible===!1)return;if(G.layers.test(P.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&O===Qi)&&(!G.frustumCulled||r.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,G.matrixWorld);const _e=t.update(G),j=G.material;if(Array.isArray(j)){const ne=_e.groups;for(let U=0,X=ne.length;U<X;U++){const K=ne[U],J=j[K.materialIndex];if(J&&J.visible){const ue=R(G,J,N,O);G.onBeforeShadow(o,G,P,ge,_e,ue,K),o.renderBufferDirect(ge,null,_e,ue,G,K),G.onAfterShadow(o,G,P,ge,_e,ue,K)}}}else if(j.visible){const ne=R(G,j,N,O);G.onBeforeShadow(o,G,P,ge,_e,ne,null),o.renderBufferDirect(ge,null,_e,ne,G,null),G.onAfterShadow(o,G,P,ge,_e,ne,null)}}const fe=G.children;for(let _e=0,j=fe.length;_e<j;_e++)z(fe[_e],P,ge,N,O)}function W(G){G.target.removeEventListener("dispose",W);for(const ge in p){const N=p[ge],O=G.target.uuid;O in N&&(N[O].dispose(),delete N[O])}}}function n2(o,t,i){const r=i.isWebGL2;function l(){let k=!1;const we=new Xt;let Te=null;const Ke=new Xt(0,0,0,0);return{setMask:function(Ve){Te!==Ve&&!k&&(o.colorMask(Ve,Ve,Ve,Ve),Te=Ve)},setLocked:function(Ve){k=Ve},setClear:function(Ve,Nt,At,Wt,Zt){Zt===!0&&(Ve*=Wt,Nt*=Wt,At*=Wt),we.set(Ve,Nt,At,Wt),Ke.equals(we)===!1&&(o.clearColor(Ve,Nt,At,Wt),Ke.copy(we))},reset:function(){k=!1,Te=null,Ke.set(-1,0,0,0)}}}function c(){let k=!1,we=null,Te=null,Ke=null;return{setTest:function(Ve){Ve?Oe(o.DEPTH_TEST):qe(o.DEPTH_TEST)},setMask:function(Ve){we!==Ve&&!k&&(o.depthMask(Ve),we=Ve)},setFunc:function(Ve){if(Te!==Ve){switch(Ve){case MM:o.depthFunc(o.NEVER);break;case bM:o.depthFunc(o.ALWAYS);break;case EM:o.depthFunc(o.LESS);break;case wc:o.depthFunc(o.LEQUAL);break;case TM:o.depthFunc(o.EQUAL);break;case AM:o.depthFunc(o.GEQUAL);break;case wM:o.depthFunc(o.GREATER);break;case RM:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Te=Ve}},setLocked:function(Ve){k=Ve},setClear:function(Ve){Ke!==Ve&&(o.clearDepth(Ve),Ke=Ve)},reset:function(){k=!1,we=null,Te=null,Ke=null}}}function h(){let k=!1,we=null,Te=null,Ke=null,Ve=null,Nt=null,At=null,Wt=null,Zt=null;return{setTest:function(Dt){k||(Dt?Oe(o.STENCIL_TEST):qe(o.STENCIL_TEST))},setMask:function(Dt){we!==Dt&&!k&&(o.stencilMask(Dt),we=Dt)},setFunc:function(Dt,hn,kn){(Te!==Dt||Ke!==hn||Ve!==kn)&&(o.stencilFunc(Dt,hn,kn),Te=Dt,Ke=hn,Ve=kn)},setOp:function(Dt,hn,kn){(Nt!==Dt||At!==hn||Wt!==kn)&&(o.stencilOp(Dt,hn,kn),Nt=Dt,At=hn,Wt=kn)},setLocked:function(Dt){k=Dt},setClear:function(Dt){Zt!==Dt&&(o.clearStencil(Dt),Zt=Dt)},reset:function(){k=!1,we=null,Te=null,Ke=null,Ve=null,Nt=null,At=null,Wt=null,Zt=null}}}const d=new l,m=new c,p=new h,_=new WeakMap,y=new WeakMap;let S={},b={},A=new WeakMap,T=[],M=null,x=!1,B=null,R=null,z=null,W=null,G=null,P=null,ge=null,N=new bt(0,0,0),O=0,oe=!1,fe=null,_e=null,j=null,ne=null,U=null;const X=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,J=0;const ue=o.getParameter(o.VERSION);ue.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(ue)[1]),K=J>=1):ue.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),K=J>=2);let D=null,F={};const H=o.getParameter(o.SCISSOR_BOX),Y=o.getParameter(o.VIEWPORT),de=new Xt().fromArray(H),Me=new Xt().fromArray(Y);function be(k,we,Te,Ke){const Ve=new Uint8Array(4),Nt=o.createTexture();o.bindTexture(k,Nt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let At=0;At<Te;At++)r&&(k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY)?o.texImage3D(we,0,o.RGBA,1,1,Ke,0,o.RGBA,o.UNSIGNED_BYTE,Ve):o.texImage2D(we+At,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ve);return Nt}const Fe={};Fe[o.TEXTURE_2D]=be(o.TEXTURE_2D,o.TEXTURE_2D,1),Fe[o.TEXTURE_CUBE_MAP]=be(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Fe[o.TEXTURE_2D_ARRAY]=be(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Fe[o.TEXTURE_3D]=be(o.TEXTURE_3D,o.TEXTURE_3D,1,1)),d.setClear(0,0,0,1),m.setClear(1),p.setClear(0),Oe(o.DEPTH_TEST),m.setFunc(wc),it(!1),L(Xg),Oe(o.CULL_FACE),Be(Ha);function Oe(k){S[k]!==!0&&(o.enable(k),S[k]=!0)}function qe(k){S[k]!==!1&&(o.disable(k),S[k]=!1)}function ft(k,we){return b[k]!==we?(o.bindFramebuffer(k,we),b[k]=we,r&&(k===o.DRAW_FRAMEBUFFER&&(b[o.FRAMEBUFFER]=we),k===o.FRAMEBUFFER&&(b[o.DRAW_FRAMEBUFFER]=we)),!0):!1}function ie(k,we){let Te=T,Ke=!1;if(k)if(Te=A.get(we),Te===void 0&&(Te=[],A.set(we,Te)),k.isWebGLMultipleRenderTargets){const Ve=k.texture;if(Te.length!==Ve.length||Te[0]!==o.COLOR_ATTACHMENT0){for(let Nt=0,At=Ve.length;Nt<At;Nt++)Te[Nt]=o.COLOR_ATTACHMENT0+Nt;Te.length=Ve.length,Ke=!0}}else Te[0]!==o.COLOR_ATTACHMENT0&&(Te[0]=o.COLOR_ATTACHMENT0,Ke=!0);else Te[0]!==o.BACK&&(Te[0]=o.BACK,Ke=!0);Ke&&(i.isWebGL2?o.drawBuffers(Te):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Te))}function dn(k){return M!==k?(o.useProgram(k),M=k,!0):!1}const He={[pr]:o.FUNC_ADD,[oM]:o.FUNC_SUBTRACT,[lM]:o.FUNC_REVERSE_SUBTRACT};if(r)He[Zg]=o.MIN,He[Kg]=o.MAX;else{const k=t.get("EXT_blend_minmax");k!==null&&(He[Zg]=k.MIN_EXT,He[Kg]=k.MAX_EXT)}const $e={[cM]:o.ZERO,[uM]:o.ONE,[fM]:o.SRC_COLOR,[Cd]:o.SRC_ALPHA,[_M]:o.SRC_ALPHA_SATURATE,[mM]:o.DST_COLOR,[hM]:o.DST_ALPHA,[dM]:o.ONE_MINUS_SRC_COLOR,[Nd]:o.ONE_MINUS_SRC_ALPHA,[gM]:o.ONE_MINUS_DST_COLOR,[pM]:o.ONE_MINUS_DST_ALPHA,[vM]:o.CONSTANT_COLOR,[xM]:o.ONE_MINUS_CONSTANT_COLOR,[yM]:o.CONSTANT_ALPHA,[SM]:o.ONE_MINUS_CONSTANT_ALPHA};function Be(k,we,Te,Ke,Ve,Nt,At,Wt,Zt,Dt){if(k===Ha){x===!0&&(qe(o.BLEND),x=!1);return}if(x===!1&&(Oe(o.BLEND),x=!0),k!==sM){if(k!==B||Dt!==oe){if((R!==pr||G!==pr)&&(o.blendEquation(o.FUNC_ADD),R=pr,G=pr),Dt)switch(k){case xs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wg:o.blendFunc(o.ONE,o.ONE);break;case qg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Yg:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case xs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wg:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case qg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Yg:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}z=null,W=null,P=null,ge=null,N.set(0,0,0),O=0,B=k,oe=Dt}return}Ve=Ve||we,Nt=Nt||Te,At=At||Ke,(we!==R||Ve!==G)&&(o.blendEquationSeparate(He[we],He[Ve]),R=we,G=Ve),(Te!==z||Ke!==W||Nt!==P||At!==ge)&&(o.blendFuncSeparate($e[Te],$e[Ke],$e[Nt],$e[At]),z=Te,W=Ke,P=Nt,ge=At),(Wt.equals(N)===!1||Zt!==O)&&(o.blendColor(Wt.r,Wt.g,Wt.b,Zt),N.copy(Wt),O=Zt),B=k,oe=!1}function Ft(k,we){k.side===Ji?qe(o.CULL_FACE):Oe(o.CULL_FACE);let Te=k.side===Gn;we&&(Te=!Te),it(Te),k.blending===xs&&k.transparent===!1?Be(Ha):Be(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),m.setFunc(k.depthFunc),m.setTest(k.depthTest),m.setMask(k.depthWrite),d.setMask(k.colorWrite);const Ke=k.stencilWrite;p.setTest(Ke),Ke&&(p.setMask(k.stencilWriteMask),p.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),p.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),re(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Oe(o.SAMPLE_ALPHA_TO_COVERAGE):qe(o.SAMPLE_ALPHA_TO_COVERAGE)}function it(k){fe!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),fe=k)}function L(k){k!==iM?(Oe(o.CULL_FACE),k!==_e&&(k===Xg?o.cullFace(o.BACK):k===aM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):qe(o.CULL_FACE),_e=k}function w(k){k!==j&&(K&&o.lineWidth(k),j=k)}function re(k,we,Te){k?(Oe(o.POLYGON_OFFSET_FILL),(ne!==we||U!==Te)&&(o.polygonOffset(we,Te),ne=we,U=Te)):qe(o.POLYGON_OFFSET_FILL)}function Se(k){k?Oe(o.SCISSOR_TEST):qe(o.SCISSOR_TEST)}function ye(k){k===void 0&&(k=o.TEXTURE0+X-1),D!==k&&(o.activeTexture(k),D=k)}function ve(k,we,Te){Te===void 0&&(D===null?Te=o.TEXTURE0+X-1:Te=D);let Ke=F[Te];Ke===void 0&&(Ke={type:void 0,texture:void 0},F[Te]=Ke),(Ke.type!==k||Ke.texture!==we)&&(D!==Te&&(o.activeTexture(Te),D=Te),o.bindTexture(k,we||Fe[k]),Ke.type=k,Ke.texture=we)}function Ge(){const k=F[D];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Re(){try{o.compressedTexImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{o.compressedTexImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ye(){try{o.texSubImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{o.texSubImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{o.texStorage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Je(){try{o.texStorage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{o.texImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{o.texImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(k){de.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),de.copy(k))}function St(k){Me.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),Me.copy(k))}function Vt(k,we){let Te=y.get(we);Te===void 0&&(Te=new WeakMap,y.set(we,Te));let Ke=Te.get(k);Ke===void 0&&(Ke=o.getUniformBlockIndex(we,k.name),Te.set(k,Ke))}function ot(k,we){const Ke=y.get(we).get(k);_.get(we)!==Ke&&(o.uniformBlockBinding(we,Ke,k.__bindingPointIndex),_.set(we,Ke))}function Ee(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),r===!0&&(o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null)),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),S={},D=null,F={},b={},A=new WeakMap,T=[],M=null,x=!1,B=null,R=null,z=null,W=null,G=null,P=null,ge=null,N=new bt(0,0,0),O=0,oe=!1,fe=null,_e=null,j=null,ne=null,U=null,de.set(0,0,o.canvas.width,o.canvas.height),Me.set(0,0,o.canvas.width,o.canvas.height),d.reset(),m.reset(),p.reset()}return{buffers:{color:d,depth:m,stencil:p},enable:Oe,disable:qe,bindFramebuffer:ft,drawBuffers:ie,useProgram:dn,setBlending:Be,setMaterial:Ft,setFlipSided:it,setCullFace:L,setLineWidth:w,setPolygonOffset:re,setScissorTest:Se,activeTexture:ye,bindTexture:ve,unbindTexture:Ge,compressedTexImage2D:Re,compressedTexImage3D:Ue,texImage2D:De,texImage3D:Ne,updateUBOMapping:Vt,uniformBlockBinding:ot,texStorage2D:ut,texStorage3D:Je,texSubImage2D:Ye,texSubImage3D:rt,compressedTexSubImage2D:xe,compressedTexSubImage3D:Tt,scissor:Xe,viewport:St,reset:Ee}}function i2(o,t,i,r,l,c,h){const d=l.isWebGL2,m=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new WeakMap;let y;const S=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(L,w){return b?new OffscreenCanvas(L,w):Lc("canvas")}function T(L,w,re,Se){let ye=1;if((L.width>Se||L.height>Se)&&(ye=Se/Math.max(L.width,L.height)),ye<1||w===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const ve=w?Bd:Math.floor,Ge=ve(ye*L.width),Re=ve(ye*L.height);y===void 0&&(y=A(Ge,Re));const Ue=re?A(Ge,Re):y;return Ue.width=Ge,Ue.height=Re,Ue.getContext("2d").drawImage(L,0,0,Ge,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Ge+"x"+Re+")."),Ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function M(L){return A0(L.width)&&A0(L.height)}function x(L){return d?!1:L.wrapS!==Si||L.wrapT!==Si||L.minFilter!==Nn&&L.minFilter!==ui}function B(L,w){return L.generateMipmaps&&w&&L.minFilter!==Nn&&L.minFilter!==ui}function R(L){o.generateMipmap(L)}function z(L,w,re,Se,ye=!1){if(d===!1)return w;if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ve=w;if(w===o.RED&&(re===o.FLOAT&&(ve=o.R32F),re===o.HALF_FLOAT&&(ve=o.R16F),re===o.UNSIGNED_BYTE&&(ve=o.R8)),w===o.RED_INTEGER&&(re===o.UNSIGNED_BYTE&&(ve=o.R8UI),re===o.UNSIGNED_SHORT&&(ve=o.R16UI),re===o.UNSIGNED_INT&&(ve=o.R32UI),re===o.BYTE&&(ve=o.R8I),re===o.SHORT&&(ve=o.R16I),re===o.INT&&(ve=o.R32I)),w===o.RG&&(re===o.FLOAT&&(ve=o.RG32F),re===o.HALF_FLOAT&&(ve=o.RG16F),re===o.UNSIGNED_BYTE&&(ve=o.RG8)),w===o.RGBA){const Ge=ye?Rc:zt.getTransfer(Se);re===o.FLOAT&&(ve=o.RGBA32F),re===o.HALF_FLOAT&&(ve=o.RGBA16F),re===o.UNSIGNED_BYTE&&(ve=Ge===kt?o.SRGB8_ALPHA8:o.RGBA8),re===o.UNSIGNED_SHORT_4_4_4_4&&(ve=o.RGBA4),re===o.UNSIGNED_SHORT_5_5_5_1&&(ve=o.RGB5_A1)}return(ve===o.R16F||ve===o.R32F||ve===o.RG16F||ve===o.RG32F||ve===o.RGBA16F||ve===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ve}function W(L,w,re){return B(L,re)===!0||L.isFramebufferTexture&&L.minFilter!==Nn&&L.minFilter!==ui?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function G(L){return L===Nn||L===Qg||L===Kf?o.NEAREST:o.LINEAR}function P(L){const w=L.target;w.removeEventListener("dispose",P),N(w),w.isVideoTexture&&_.delete(w)}function ge(L){const w=L.target;w.removeEventListener("dispose",ge),oe(w)}function N(L){const w=r.get(L);if(w.__webglInit===void 0)return;const re=L.source,Se=S.get(re);if(Se){const ye=Se[w.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&O(L),Object.keys(Se).length===0&&S.delete(re)}r.remove(L)}function O(L){const w=r.get(L);o.deleteTexture(w.__webglTexture);const re=L.source,Se=S.get(re);delete Se[w.__cacheKey],h.memory.textures--}function oe(L){const w=L.texture,re=r.get(L),Se=r.get(w);if(Se.__webglTexture!==void 0&&(o.deleteTexture(Se.__webglTexture),h.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(re.__webglFramebuffer[ye]))for(let ve=0;ve<re.__webglFramebuffer[ye].length;ve++)o.deleteFramebuffer(re.__webglFramebuffer[ye][ve]);else o.deleteFramebuffer(re.__webglFramebuffer[ye]);re.__webglDepthbuffer&&o.deleteRenderbuffer(re.__webglDepthbuffer[ye])}else{if(Array.isArray(re.__webglFramebuffer))for(let ye=0;ye<re.__webglFramebuffer.length;ye++)o.deleteFramebuffer(re.__webglFramebuffer[ye]);else o.deleteFramebuffer(re.__webglFramebuffer);if(re.__webglDepthbuffer&&o.deleteRenderbuffer(re.__webglDepthbuffer),re.__webglMultisampledFramebuffer&&o.deleteFramebuffer(re.__webglMultisampledFramebuffer),re.__webglColorRenderbuffer)for(let ye=0;ye<re.__webglColorRenderbuffer.length;ye++)re.__webglColorRenderbuffer[ye]&&o.deleteRenderbuffer(re.__webglColorRenderbuffer[ye]);re.__webglDepthRenderbuffer&&o.deleteRenderbuffer(re.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let ye=0,ve=w.length;ye<ve;ye++){const Ge=r.get(w[ye]);Ge.__webglTexture&&(o.deleteTexture(Ge.__webglTexture),h.memory.textures--),r.remove(w[ye])}r.remove(w),r.remove(L)}let fe=0;function _e(){fe=0}function j(){const L=fe;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),fe+=1,L}function ne(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function U(L,w){const re=r.get(L);if(L.isVideoTexture&&Ft(L),L.isRenderTargetTexture===!1&&L.version>0&&re.__version!==L.version){const Se=L.image;if(Se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(re,L,w);return}}i.bindTexture(o.TEXTURE_2D,re.__webglTexture,o.TEXTURE0+w)}function X(L,w){const re=r.get(L);if(L.version>0&&re.__version!==L.version){de(re,L,w);return}i.bindTexture(o.TEXTURE_2D_ARRAY,re.__webglTexture,o.TEXTURE0+w)}function K(L,w){const re=r.get(L);if(L.version>0&&re.__version!==L.version){de(re,L,w);return}i.bindTexture(o.TEXTURE_3D,re.__webglTexture,o.TEXTURE0+w)}function J(L,w){const re=r.get(L);if(L.version>0&&re.__version!==L.version){Me(re,L,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,re.__webglTexture,o.TEXTURE0+w)}const ue={[Ud]:o.REPEAT,[Si]:o.CLAMP_TO_EDGE,[Od]:o.MIRRORED_REPEAT},D={[Nn]:o.NEAREST,[Qg]:o.NEAREST_MIPMAP_NEAREST,[Kf]:o.NEAREST_MIPMAP_LINEAR,[ui]:o.LINEAR,[BM]:o.LINEAR_MIPMAP_NEAREST,[Uo]:o.LINEAR_MIPMAP_LINEAR},F={[KM]:o.NEVER,[nb]:o.ALWAYS,[QM]:o.LESS,[k_]:o.LEQUAL,[JM]:o.EQUAL,[tb]:o.GEQUAL,[$M]:o.GREATER,[eb]:o.NOTEQUAL};function H(L,w,re){if(re?(o.texParameteri(L,o.TEXTURE_WRAP_S,ue[w.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,ue[w.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,ue[w.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,D[w.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,D[w.minFilter])):(o.texParameteri(L,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(L,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,o.CLAMP_TO_EDGE),(w.wrapS!==Si||w.wrapT!==Si)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),o.texParameteri(L,o.TEXTURE_MAG_FILTER,G(w.magFilter)),o.texParameteri(L,o.TEXTURE_MIN_FILTER,G(w.minFilter)),w.minFilter!==Nn&&w.minFilter!==ui&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const Se=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===Nn||w.minFilter!==Kf&&w.minFilter!==Uo||w.type===Ia&&t.has("OES_texture_float_linear")===!1||d===!1&&w.type===Oo&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||r.get(w).__currentAnisotropy)&&(o.texParameterf(L,Se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy)}}function Y(L,w){let re=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",P));const Se=w.source;let ye=S.get(Se);ye===void 0&&(ye={},S.set(Se,ye));const ve=ne(w);if(ve!==L.__cacheKey){ye[ve]===void 0&&(ye[ve]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,re=!0),ye[ve].usedTimes++;const Ge=ye[L.__cacheKey];Ge!==void 0&&(ye[L.__cacheKey].usedTimes--,Ge.usedTimes===0&&O(w)),L.__cacheKey=ve,L.__webglTexture=ye[ve].texture}return re}function de(L,w,re){let Se=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Se=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Se=o.TEXTURE_3D);const ye=Y(L,w),ve=w.source;i.bindTexture(Se,L.__webglTexture,o.TEXTURE0+re);const Ge=r.get(ve);if(ve.version!==Ge.__version||ye===!0){i.activeTexture(o.TEXTURE0+re);const Re=zt.getPrimaries(zt.workingColorSpace),Ue=w.colorSpace===fi?null:zt.getPrimaries(w.colorSpace),Ye=w.colorSpace===fi||Re===Ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);const rt=x(w)&&M(w.image)===!1;let xe=T(w.image,rt,!1,l.maxTextureSize);xe=it(w,xe);const Tt=M(xe)||d,ut=c.convert(w.format,w.colorSpace);let Je=c.convert(w.type),De=z(w.internalFormat,ut,Je,w.colorSpace,w.isVideoTexture);H(Se,w,Tt);let Ne;const Xe=w.mipmaps,St=d&&w.isVideoTexture!==!0&&De!==H_,Vt=Ge.__version===void 0||ye===!0,ot=W(w,xe,Tt);if(w.isDepthTexture)De=o.DEPTH_COMPONENT,d?w.type===Ia?De=o.DEPTH_COMPONENT32F:w.type===Ba?De=o.DEPTH_COMPONENT24:w.type===gr?De=o.DEPTH24_STENCIL8:De=o.DEPTH_COMPONENT16:w.type===Ia&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===_r&&De===o.DEPTH_COMPONENT&&w.type!==Vd&&w.type!==Ba&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ba,Je=c.convert(w.type)),w.format===bs&&De===o.DEPTH_COMPONENT&&(De=o.DEPTH_STENCIL,w.type!==gr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=gr,Je=c.convert(w.type))),Vt&&(St?i.texStorage2D(o.TEXTURE_2D,1,De,xe.width,xe.height):i.texImage2D(o.TEXTURE_2D,0,De,xe.width,xe.height,0,ut,Je,null));else if(w.isDataTexture)if(Xe.length>0&&Tt){St&&Vt&&i.texStorage2D(o.TEXTURE_2D,ot,De,Xe[0].width,Xe[0].height);for(let Ee=0,k=Xe.length;Ee<k;Ee++)Ne=Xe[Ee],St?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,ut,Je,Ne.data):i.texImage2D(o.TEXTURE_2D,Ee,De,Ne.width,Ne.height,0,ut,Je,Ne.data);w.generateMipmaps=!1}else St?(Vt&&i.texStorage2D(o.TEXTURE_2D,ot,De,xe.width,xe.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,xe.width,xe.height,ut,Je,xe.data)):i.texImage2D(o.TEXTURE_2D,0,De,xe.width,xe.height,0,ut,Je,xe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){St&&Vt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ot,De,Xe[0].width,Xe[0].height,xe.depth);for(let Ee=0,k=Xe.length;Ee<k;Ee++)Ne=Xe[Ee],w.format!==Mi?ut!==null?St?i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,xe.depth,ut,Ne.data,0,0):i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ee,De,Ne.width,Ne.height,xe.depth,0,Ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,xe.depth,ut,Je,Ne.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ee,De,Ne.width,Ne.height,xe.depth,0,ut,Je,Ne.data)}else{St&&Vt&&i.texStorage2D(o.TEXTURE_2D,ot,De,Xe[0].width,Xe[0].height);for(let Ee=0,k=Xe.length;Ee<k;Ee++)Ne=Xe[Ee],w.format!==Mi?ut!==null?St?i.compressedTexSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,ut,Ne.data):i.compressedTexImage2D(o.TEXTURE_2D,Ee,De,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,ut,Je,Ne.data):i.texImage2D(o.TEXTURE_2D,Ee,De,Ne.width,Ne.height,0,ut,Je,Ne.data)}else if(w.isDataArrayTexture)St?(Vt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ot,De,xe.width,xe.height,xe.depth),i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,ut,Je,xe.data)):i.texImage3D(o.TEXTURE_2D_ARRAY,0,De,xe.width,xe.height,xe.depth,0,ut,Je,xe.data);else if(w.isData3DTexture)St?(Vt&&i.texStorage3D(o.TEXTURE_3D,ot,De,xe.width,xe.height,xe.depth),i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,ut,Je,xe.data)):i.texImage3D(o.TEXTURE_3D,0,De,xe.width,xe.height,xe.depth,0,ut,Je,xe.data);else if(w.isFramebufferTexture){if(Vt)if(St)i.texStorage2D(o.TEXTURE_2D,ot,De,xe.width,xe.height);else{let Ee=xe.width,k=xe.height;for(let we=0;we<ot;we++)i.texImage2D(o.TEXTURE_2D,we,De,Ee,k,0,ut,Je,null),Ee>>=1,k>>=1}}else if(Xe.length>0&&Tt){St&&Vt&&i.texStorage2D(o.TEXTURE_2D,ot,De,Xe[0].width,Xe[0].height);for(let Ee=0,k=Xe.length;Ee<k;Ee++)Ne=Xe[Ee],St?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,ut,Je,Ne):i.texImage2D(o.TEXTURE_2D,Ee,De,ut,Je,Ne);w.generateMipmaps=!1}else St?(Vt&&i.texStorage2D(o.TEXTURE_2D,ot,De,xe.width,xe.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,ut,Je,xe)):i.texImage2D(o.TEXTURE_2D,0,De,ut,Je,xe);B(w,Tt)&&R(Se),Ge.__version=ve.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Me(L,w,re){if(w.image.length!==6)return;const Se=Y(L,w),ye=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+re);const ve=r.get(ye);if(ye.version!==ve.__version||Se===!0){i.activeTexture(o.TEXTURE0+re);const Ge=zt.getPrimaries(zt.workingColorSpace),Re=w.colorSpace===fi?null:zt.getPrimaries(w.colorSpace),Ue=w.colorSpace===fi||Ge===Re?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ye=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,xe=[];for(let Ee=0;Ee<6;Ee++)!Ye&&!rt?xe[Ee]=T(w.image[Ee],!1,!0,l.maxCubemapSize):xe[Ee]=rt?w.image[Ee].image:w.image[Ee],xe[Ee]=it(w,xe[Ee]);const Tt=xe[0],ut=M(Tt)||d,Je=c.convert(w.format,w.colorSpace),De=c.convert(w.type),Ne=z(w.internalFormat,Je,De,w.colorSpace),Xe=d&&w.isVideoTexture!==!0,St=ve.__version===void 0||Se===!0;let Vt=W(w,Tt,ut);H(o.TEXTURE_CUBE_MAP,w,ut);let ot;if(Ye){Xe&&St&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,Ne,Tt.width,Tt.height);for(let Ee=0;Ee<6;Ee++){ot=xe[Ee].mipmaps;for(let k=0;k<ot.length;k++){const we=ot[k];w.format!==Mi?Je!==null?Xe?i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,k,0,0,we.width,we.height,Je,we.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,k,Ne,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,k,0,0,we.width,we.height,Je,De,we.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,k,Ne,we.width,we.height,0,Je,De,we.data)}}}else{ot=w.mipmaps,Xe&&St&&(ot.length>0&&Vt++,i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,Ne,xe[0].width,xe[0].height));for(let Ee=0;Ee<6;Ee++)if(rt){Xe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,xe[Ee].width,xe[Ee].height,Je,De,xe[Ee].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ne,xe[Ee].width,xe[Ee].height,0,Je,De,xe[Ee].data);for(let k=0;k<ot.length;k++){const Te=ot[k].image[Ee].image;Xe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,k+1,0,0,Te.width,Te.height,Je,De,Te.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,k+1,Ne,Te.width,Te.height,0,Je,De,Te.data)}}else{Xe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Je,De,xe[Ee]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ne,Je,De,xe[Ee]);for(let k=0;k<ot.length;k++){const we=ot[k];Xe?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,k+1,0,0,Je,De,we.image[Ee]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,k+1,Ne,Je,De,we.image[Ee])}}}B(w,ut)&&R(o.TEXTURE_CUBE_MAP),ve.__version=ye.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function be(L,w,re,Se,ye,ve){const Ge=c.convert(re.format,re.colorSpace),Re=c.convert(re.type),Ue=z(re.internalFormat,Ge,Re,re.colorSpace);if(!r.get(w).__hasExternalTextures){const rt=Math.max(1,w.width>>ve),xe=Math.max(1,w.height>>ve);ye===o.TEXTURE_3D||ye===o.TEXTURE_2D_ARRAY?i.texImage3D(ye,ve,Ue,rt,xe,w.depth,0,Ge,Re,null):i.texImage2D(ye,ve,Ue,rt,xe,0,Ge,Re,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Be(w)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Se,ye,r.get(re).__webglTexture,0,$e(w)):(ye===o.TEXTURE_2D||ye>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Se,ye,r.get(re).__webglTexture,ve),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Fe(L,w,re){if(o.bindRenderbuffer(o.RENDERBUFFER,L),w.depthBuffer&&!w.stencilBuffer){let Se=d===!0?o.DEPTH_COMPONENT24:o.DEPTH_COMPONENT16;if(re||Be(w)){const ye=w.depthTexture;ye&&ye.isDepthTexture&&(ye.type===Ia?Se=o.DEPTH_COMPONENT32F:ye.type===Ba&&(Se=o.DEPTH_COMPONENT24));const ve=$e(w);Be(w)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,Se,w.width,w.height):o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,Se,w.width,w.height)}else o.renderbufferStorage(o.RENDERBUFFER,Se,w.width,w.height);o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,L)}else if(w.depthBuffer&&w.stencilBuffer){const Se=$e(w);re&&Be(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Se,o.DEPTH24_STENCIL8,w.width,w.height):Be(w)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Se,o.DEPTH24_STENCIL8,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_STENCIL,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.RENDERBUFFER,L)}else{const Se=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ye=0;ye<Se.length;ye++){const ve=Se[ye],Ge=c.convert(ve.format,ve.colorSpace),Re=c.convert(ve.type),Ue=z(ve.internalFormat,Ge,Re,ve.colorSpace),Ye=$e(w);re&&Be(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye,Ue,w.width,w.height):Be(w)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye,Ue,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Ue,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Oe(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);const Se=r.get(w.depthTexture).__webglTexture,ye=$e(w);if(w.depthTexture.format===_r)Be(w)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Se,0,ye):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Se,0);else if(w.depthTexture.format===bs)Be(w)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Se,0,ye):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function qe(L){const w=r.get(L),re=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");Oe(w.__webglFramebuffer,L)}else if(re){w.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[Se]),w.__webglDepthbuffer[Se]=o.createRenderbuffer(),Fe(w.__webglDepthbuffer[Se],L,!1)}else i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=o.createRenderbuffer(),Fe(w.__webglDepthbuffer,L,!1);i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(L,w,re){const Se=r.get(L);w!==void 0&&be(Se.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),re!==void 0&&qe(L)}function ie(L){const w=L.texture,re=r.get(L),Se=r.get(w);L.addEventListener("dispose",ge),L.isWebGLMultipleRenderTargets!==!0&&(Se.__webglTexture===void 0&&(Se.__webglTexture=o.createTexture()),Se.__version=w.version,h.memory.textures++);const ye=L.isWebGLCubeRenderTarget===!0,ve=L.isWebGLMultipleRenderTargets===!0,Ge=M(L)||d;if(ye){re.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(d&&w.mipmaps&&w.mipmaps.length>0){re.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)re.__webglFramebuffer[Re][Ue]=o.createFramebuffer()}else re.__webglFramebuffer[Re]=o.createFramebuffer()}else{if(d&&w.mipmaps&&w.mipmaps.length>0){re.__webglFramebuffer=[];for(let Re=0;Re<w.mipmaps.length;Re++)re.__webglFramebuffer[Re]=o.createFramebuffer()}else re.__webglFramebuffer=o.createFramebuffer();if(ve)if(l.drawBuffers){const Re=L.texture;for(let Ue=0,Ye=Re.length;Ue<Ye;Ue++){const rt=r.get(Re[Ue]);rt.__webglTexture===void 0&&(rt.__webglTexture=o.createTexture(),h.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(d&&L.samples>0&&Be(L)===!1){const Re=ve?w:[w];re.__webglMultisampledFramebuffer=o.createFramebuffer(),re.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Re.length;Ue++){const Ye=Re[Ue];re.__webglColorRenderbuffer[Ue]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,re.__webglColorRenderbuffer[Ue]);const rt=c.convert(Ye.format,Ye.colorSpace),xe=c.convert(Ye.type),Tt=z(Ye.internalFormat,rt,xe,Ye.colorSpace,L.isXRRenderTarget===!0),ut=$e(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,ut,Tt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.RENDERBUFFER,re.__webglColorRenderbuffer[Ue])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(re.__webglDepthRenderbuffer=o.createRenderbuffer(),Fe(re.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ye){i.bindTexture(o.TEXTURE_CUBE_MAP,Se.__webglTexture),H(o.TEXTURE_CUBE_MAP,w,Ge);for(let Re=0;Re<6;Re++)if(d&&w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)be(re.__webglFramebuffer[Re][Ue],L,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else be(re.__webglFramebuffer[Re],L,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);B(w,Ge)&&R(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ve){const Re=L.texture;for(let Ue=0,Ye=Re.length;Ue<Ye;Ue++){const rt=Re[Ue],xe=r.get(rt);i.bindTexture(o.TEXTURE_2D,xe.__webglTexture),H(o.TEXTURE_2D,rt,Ge),be(re.__webglFramebuffer,L,rt,o.COLOR_ATTACHMENT0+Ue,o.TEXTURE_2D,0),B(rt,Ge)&&R(o.TEXTURE_2D)}i.unbindTexture()}else{let Re=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(d?Re=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(Re,Se.__webglTexture),H(Re,w,Ge),d&&w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)be(re.__webglFramebuffer[Ue],L,w,o.COLOR_ATTACHMENT0,Re,Ue);else be(re.__webglFramebuffer,L,w,o.COLOR_ATTACHMENT0,Re,0);B(w,Ge)&&R(Re),i.unbindTexture()}L.depthBuffer&&qe(L)}function dn(L){const w=M(L)||d,re=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let Se=0,ye=re.length;Se<ye;Se++){const ve=re[Se];if(B(ve,w)){const Ge=L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,Re=r.get(ve).__webglTexture;i.bindTexture(Ge,Re),R(Ge),i.unbindTexture()}}}function He(L){if(d&&L.samples>0&&Be(L)===!1){const w=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],re=L.width,Se=L.height;let ye=o.COLOR_BUFFER_BIT;const ve=[],Ge=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=r.get(L),Ue=L.isWebGLMultipleRenderTargets===!0;if(Ue)for(let Ye=0;Ye<w.length;Ye++)i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ye=0;Ye<w.length;Ye++){ve.push(o.COLOR_ATTACHMENT0+Ye),L.depthBuffer&&ve.push(Ge);const rt=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(rt===!1&&(L.depthBuffer&&(ye|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&(ye|=o.STENCIL_BUFFER_BIT)),Ue&&o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Re.__webglColorRenderbuffer[Ye]),rt===!0&&(o.invalidateFramebuffer(o.READ_FRAMEBUFFER,[Ge]),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[Ge])),Ue){const xe=r.get(w[Ye]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,xe,0)}o.blitFramebuffer(0,0,re,Se,0,0,re,Se,ye,o.NEAREST),p&&o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ve)}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ue)for(let Ye=0;Ye<w.length;Ye++){i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.RENDERBUFFER,Re.__webglColorRenderbuffer[Ye]);const rt=r.get(w[Ye]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.TEXTURE_2D,rt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function $e(L){return Math.min(l.maxSamples,L.samples)}function Be(L){const w=r.get(L);return d&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ft(L){const w=h.render.frame;_.get(L)!==w&&(_.set(L,w),L.update())}function it(L,w){const re=L.colorSpace,Se=L.format,ye=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===zd||re!==ta&&re!==fi&&(zt.getTransfer(re)===kt?d===!1?t.has("EXT_sRGB")===!0&&Se===Mi?(L.format=zd,L.minFilter=ui,L.generateMipmaps=!1):w=j_.sRGBToLinear(w):(Se!==Mi||ye!==ka)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),w}this.allocateTextureUnit=j,this.resetTextureUnits=_e,this.setTexture2D=U,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=J,this.rebindTextures=ft,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=dn,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Be}function a2(o,t,i){const r=i.isWebGL2;function l(c,h=fi){let d;const m=zt.getTransfer(h);if(c===ka)return o.UNSIGNED_BYTE;if(c===z_)return o.UNSIGNED_SHORT_4_4_4_4;if(c===P_)return o.UNSIGNED_SHORT_5_5_5_1;if(c===IM)return o.BYTE;if(c===FM)return o.SHORT;if(c===Vd)return o.UNSIGNED_SHORT;if(c===O_)return o.INT;if(c===Ba)return o.UNSIGNED_INT;if(c===Ia)return o.FLOAT;if(c===Oo)return r?o.HALF_FLOAT:(d=t.get("OES_texture_half_float"),d!==null?d.HALF_FLOAT_OES:null);if(c===HM)return o.ALPHA;if(c===Mi)return o.RGBA;if(c===GM)return o.LUMINANCE;if(c===kM)return o.LUMINANCE_ALPHA;if(c===_r)return o.DEPTH_COMPONENT;if(c===bs)return o.DEPTH_STENCIL;if(c===zd)return d=t.get("EXT_sRGB"),d!==null?d.SRGB_ALPHA_EXT:null;if(c===VM)return o.RED;if(c===B_)return o.RED_INTEGER;if(c===jM)return o.RG;if(c===I_)return o.RG_INTEGER;if(c===F_)return o.RGBA_INTEGER;if(c===Qf||c===Jf||c===$f||c===ed)if(m===kt)if(d=t.get("WEBGL_compressed_texture_s3tc_srgb"),d!==null){if(c===Qf)return d.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===Jf)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===$f)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===ed)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(d=t.get("WEBGL_compressed_texture_s3tc"),d!==null){if(c===Qf)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===Jf)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===$f)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===ed)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===Jg||c===$g||c===e0||c===t0)if(d=t.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(c===Jg)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===$g)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===e0)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===t0)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===H_)return d=t.get("WEBGL_compressed_texture_etc1"),d!==null?d.COMPRESSED_RGB_ETC1_WEBGL:null;if(c===n0||c===i0)if(d=t.get("WEBGL_compressed_texture_etc"),d!==null){if(c===n0)return m===kt?d.COMPRESSED_SRGB8_ETC2:d.COMPRESSED_RGB8_ETC2;if(c===i0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:d.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(c===a0||c===r0||c===s0||c===o0||c===l0||c===c0||c===u0||c===f0||c===d0||c===h0||c===p0||c===m0||c===g0||c===_0)if(d=t.get("WEBGL_compressed_texture_astc"),d!==null){if(c===a0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:d.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===r0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:d.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===s0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:d.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===o0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:d.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===l0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:d.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===c0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:d.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===u0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:d.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===f0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:d.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===d0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:d.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===h0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:d.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===p0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:d.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===m0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:d.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===g0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:d.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===_0)return m===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:d.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===td||c===v0||c===x0)if(d=t.get("EXT_texture_compression_bptc"),d!==null){if(c===td)return m===kt?d.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:d.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===v0)return d.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===x0)return d.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===XM||c===y0||c===S0||c===M0)if(d=t.get("EXT_texture_compression_rgtc"),d!==null){if(c===td)return d.COMPRESSED_RED_RGTC1_EXT;if(c===y0)return d.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===S0)return d.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===M0)return d.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return c===gr?r?o.UNSIGNED_INT_24_8:(d=t.get("WEBGL_depth_texture"),d!==null?d.UNSIGNED_INT_24_8_WEBGL:null):o[c]!==void 0?o[c]:null}return{convert:l}}class r2 extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Sc extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const s2={type:"move"};class Ad{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){h=!0;for(const T of t.hand.values()){const M=i.getJointPose(T,r),x=this._getHandJoint(p,T);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const _=p.joints["index-finger-tip"],y=p.joints["thumb-tip"],S=_.position.distanceTo(y.position),b=.02,A=.005;p.inputState.pinching&&S>b+A?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&S<=b-A&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(s2)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new Sc;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}class o2 extends Ts{constructor(t,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,_=null,y=null,S=null,b=null,A=null;const T=i.getContextAttributes();let M=null,x=null;const B=[],R=[],z=new Et;let W=null;const G=new Jn;G.layers.enable(1),G.viewport=new Xt;const P=new Jn;P.layers.enable(2),P.viewport=new Xt;const ge=[G,P],N=new r2;N.layers.enable(1),N.layers.enable(2);let O=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=B[H];return Y===void 0&&(Y=new Ad,B[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=B[H];return Y===void 0&&(Y=new Ad,B[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=B[H];return Y===void 0&&(Y=new Ad,B[H]=Y),Y.getHandSpace()};function fe(H){const Y=R.indexOf(H.inputSource);if(Y===-1)return;const de=B[Y];de!==void 0&&(de.update(H.inputSource,H.frame,p||h),de.dispatchEvent({type:H.type,data:H.inputSource}))}function _e(){l.removeEventListener("select",fe),l.removeEventListener("selectstart",fe),l.removeEventListener("selectend",fe),l.removeEventListener("squeeze",fe),l.removeEventListener("squeezestart",fe),l.removeEventListener("squeezeend",fe),l.removeEventListener("end",_e),l.removeEventListener("inputsourceschange",j);for(let H=0;H<B.length;H++){const Y=R[H];Y!==null&&(R[H]=null,B[H].disconnect(Y))}O=null,oe=null,t.setRenderTarget(M),b=null,S=null,y=null,l=null,x=null,F.stop(),r.isPresenting=!1,t.setPixelRatio(W),t.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){c=H,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){d=H,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(H){p=H},this.getBaseLayer=function(){return S!==null?S:b},this.getBinding=function(){return y},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(H){if(l=H,l!==null){if(M=t.getRenderTarget(),l.addEventListener("select",fe),l.addEventListener("selectstart",fe),l.addEventListener("selectend",fe),l.addEventListener("squeeze",fe),l.addEventListener("squeezestart",fe),l.addEventListener("squeezeend",fe),l.addEventListener("end",_e),l.addEventListener("inputsourceschange",j),T.xrCompatible!==!0&&await i.makeXRCompatible(),W=t.getPixelRatio(),t.getSize(z),l.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const Y={antialias:l.renderState.layers===void 0?T.antialias:!0,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(l,i,Y),l.updateRenderState({baseLayer:b}),t.setPixelRatio(1),t.setSize(b.framebufferWidth,b.framebufferHeight,!1),x=new yr(b.framebufferWidth,b.framebufferHeight,{format:Mi,type:ka,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil})}else{let Y=null,de=null,Me=null;T.depth&&(Me=T.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Y=T.stencil?bs:_r,de=T.stencil?gr:Ba);const be={colorFormat:i.RGBA8,depthFormat:Me,scaleFactor:c};y=new XRWebGLBinding(l,i),S=y.createProjectionLayer(be),l.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),x=new yr(S.textureWidth,S.textureHeight,{format:Mi,type:ka,depthTexture:new iv(S.textureWidth,S.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0});const Fe=t.properties.get(x);Fe.__ignoreDepthValues=S.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),F.setContext(l),F.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode};function j(H){for(let Y=0;Y<H.removed.length;Y++){const de=H.removed[Y],Me=R.indexOf(de);Me>=0&&(R[Me]=null,B[Me].disconnect(de))}for(let Y=0;Y<H.added.length;Y++){const de=H.added[Y];let Me=R.indexOf(de);if(Me===-1){for(let Fe=0;Fe<B.length;Fe++)if(Fe>=R.length){R.push(de),Me=Fe;break}else if(R[Fe]===null){R[Fe]=de,Me=Fe;break}if(Me===-1)break}const be=B[Me];be&&be.connect(de)}}const ne=new ee,U=new ee;function X(H,Y,de){ne.setFromMatrixPosition(Y.matrixWorld),U.setFromMatrixPosition(de.matrixWorld);const Me=ne.distanceTo(U),be=Y.projectionMatrix.elements,Fe=de.projectionMatrix.elements,Oe=be[14]/(be[10]-1),qe=be[14]/(be[10]+1),ft=(be[9]+1)/be[5],ie=(be[9]-1)/be[5],dn=(be[8]-1)/be[0],He=(Fe[8]+1)/Fe[0],$e=Oe*dn,Be=Oe*He,Ft=Me/(-dn+He),it=Ft*-dn;Y.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(it),H.translateZ(Ft),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();const L=Oe+Ft,w=qe+Ft,re=$e-it,Se=Be+(Me-it),ye=ft*qe/w*L,ve=ie*qe/w*L;H.projectionMatrix.makePerspective(re,Se,ye,ve,L,w),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function K(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(l===null)return;N.near=P.near=G.near=H.near,N.far=P.far=G.far=H.far,(O!==N.near||oe!==N.far)&&(l.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,oe=N.far);const Y=H.parent,de=N.cameras;K(N,Y);for(let Me=0;Me<de.length;Me++)K(de[Me],Y);de.length===2?X(N,G,P):N.projectionMatrix.copy(G.projectionMatrix),J(H,N,Y)};function J(H,Y,de){de===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(de.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Pd*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(S===null&&b===null))return m},this.setFoveation=function(H){m=H,S!==null&&(S.fixedFoveation=H),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=H)};let ue=null;function D(H,Y){if(_=Y.getViewerPose(p||h),A=Y,_!==null){const de=_.views;b!==null&&(t.setRenderTargetFramebuffer(x,b.framebuffer),t.setRenderTarget(x));let Me=!1;de.length!==N.cameras.length&&(N.cameras.length=0,Me=!0);for(let be=0;be<de.length;be++){const Fe=de[be];let Oe=null;if(b!==null)Oe=b.getViewport(Fe);else{const ft=y.getViewSubImage(S,Fe);Oe=ft.viewport,be===0&&(t.setRenderTargetTextures(x,ft.colorTexture,S.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(x))}let qe=ge[be];qe===void 0&&(qe=new Jn,qe.layers.enable(be),qe.viewport=new Xt,ge[be]=qe),qe.matrix.fromArray(Fe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Fe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),be===0&&(N.matrix.copy(qe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Me===!0&&N.cameras.push(qe)}}for(let de=0;de<B.length;de++){const Me=R[de],be=B[de];Me!==null&&be!==void 0&&be.update(Me,Y,p||h)}ue&&ue(H,Y),Y.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Y}),A=null}const F=new nv;F.setAnimationLoop(D),this.setAnimationLoop=function(H){ue=H},this.dispose=function(){}}}function l2(o,t){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function r(M,x){x.color.getRGB(M.fogColor.value,$_(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,B,R,z){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),y(M,x)):x.isMeshPhongMaterial?(c(M,x),_(M,x)):x.isMeshStandardMaterial?(c(M,x),S(M,x),x.isMeshPhysicalMaterial&&b(M,x,z)):x.isMeshMatcapMaterial?(c(M,x),A(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),T(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?m(M,x,B,R):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Gn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Gn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const B=t.get(x).envMap;if(B&&(M.envMap.value=B,M.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap){M.lightMap.value=x.lightMap;const R=o._useLegacyLights===!0?Math.PI:1;M.lightMapIntensity.value=x.lightMapIntensity*R,i(x.lightMap,M.lightMapTransform)}x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function m(M,x,B,R){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*B,M.scale.value=R*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function _(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function y(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function S(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),t.get(x).envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function b(M,x,B){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Gn&&M.clearcoatNormalScale.value.negate())),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=B.texture,M.transmissionSamplerSize.value.set(B.width,B.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function A(M,x){x.matcap&&(M.matcap.value=x.matcap)}function T(M,x){const B=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(B.matrixWorld),M.nearDistance.value=B.shadow.camera.near,M.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function c2(o,t,i,r){let l={},c={},h=[];const d=i.isWebGL2?o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS):0;function m(B,R){const z=R.program;r.uniformBlockBinding(B,z)}function p(B,R){let z=l[B.id];z===void 0&&(A(B),z=_(B),l[B.id]=z,B.addEventListener("dispose",M));const W=R.program;r.updateUBOMapping(B,W);const G=t.render.frame;c[B.id]!==G&&(S(B),c[B.id]=G)}function _(B){const R=y();B.__bindingPointIndex=R;const z=o.createBuffer(),W=B.__size,G=B.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,W,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,R,z),z}function y(){for(let B=0;B<d;B++)if(h.indexOf(B)===-1)return h.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(B){const R=l[B.id],z=B.uniforms,W=B.__cache;o.bindBuffer(o.UNIFORM_BUFFER,R);for(let G=0,P=z.length;G<P;G++){const ge=Array.isArray(z[G])?z[G]:[z[G]];for(let N=0,O=ge.length;N<O;N++){const oe=ge[N];if(b(oe,G,N,W)===!0){const fe=oe.__offset,_e=Array.isArray(oe.value)?oe.value:[oe.value];let j=0;for(let ne=0;ne<_e.length;ne++){const U=_e[ne],X=T(U);typeof U=="number"||typeof U=="boolean"?(oe.__data[0]=U,o.bufferSubData(o.UNIFORM_BUFFER,fe+j,oe.__data)):U.isMatrix3?(oe.__data[0]=U.elements[0],oe.__data[1]=U.elements[1],oe.__data[2]=U.elements[2],oe.__data[3]=0,oe.__data[4]=U.elements[3],oe.__data[5]=U.elements[4],oe.__data[6]=U.elements[5],oe.__data[7]=0,oe.__data[8]=U.elements[6],oe.__data[9]=U.elements[7],oe.__data[10]=U.elements[8],oe.__data[11]=0):(U.toArray(oe.__data,j),j+=X.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,fe,oe.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(B,R,z,W){const G=B.value,P=R+"_"+z;if(W[P]===void 0)return typeof G=="number"||typeof G=="boolean"?W[P]=G:W[P]=G.clone(),!0;{const ge=W[P];if(typeof G=="number"||typeof G=="boolean"){if(ge!==G)return W[P]=G,!0}else if(ge.equals(G)===!1)return ge.copy(G),!0}return!1}function A(B){const R=B.uniforms;let z=0;const W=16;for(let P=0,ge=R.length;P<ge;P++){const N=Array.isArray(R[P])?R[P]:[R[P]];for(let O=0,oe=N.length;O<oe;O++){const fe=N[O],_e=Array.isArray(fe.value)?fe.value:[fe.value];for(let j=0,ne=_e.length;j<ne;j++){const U=_e[j],X=T(U),K=z%W;K!==0&&W-K<X.boundary&&(z+=W-K),fe.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),fe.__offset=z,z+=X.storage}}}const G=z%W;return G>0&&(z+=W-G),B.__size=z,B.__cache={},this}function T(B){const R={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(R.boundary=4,R.storage=4):B.isVector2?(R.boundary=8,R.storage=8):B.isVector3||B.isColor?(R.boundary=16,R.storage=12):B.isVector4?(R.boundary=16,R.storage=16):B.isMatrix3?(R.boundary=48,R.storage=48):B.isMatrix4?(R.boundary=64,R.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),R}function M(B){const R=B.target;R.removeEventListener("dispose",M);const z=h.indexOf(R.__bindingPointIndex);h.splice(z,1),o.deleteBuffer(l[R.id]),delete l[R.id],delete c[R.id]}function x(){for(const B in l)o.deleteBuffer(l[B]);h=[],l={},c={}}return{bind:m,update:p,dispose:x}}class cv{constructor(t={}){const{canvas:i=ab(),context:r=null,depth:l=!0,stencil:c=!0,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:y=!1}=t;this.isWebGLRenderer=!0;let S;r!==null?S=r.getContextAttributes().alpha:S=h;const b=new Uint32Array(4),A=new Int32Array(4);let T=null,M=null;const x=[],B=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this._useLegacyLights=!1,this.toneMapping=Ga,this.toneMappingExposure=1;const R=this;let z=!1,W=0,G=0,P=null,ge=-1,N=null;const O=new Xt,oe=new Xt;let fe=null;const _e=new bt(0);let j=0,ne=i.width,U=i.height,X=1,K=null,J=null;const ue=new Xt(0,0,ne,U),D=new Xt(0,0,ne,U);let F=!1;const H=new Xd;let Y=!1,de=!1,Me=null;const be=new Jt,Fe=new Et,Oe=new ee,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ft(){return P===null?X:1}let ie=r;function dn(C,Z){for(let se=0;se<C.length;se++){const le=C[se],ae=i.getContext(le,Z);if(ae!==null)return ae}return null}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:y};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${kd}`),i.addEventListener("webglcontextlost",Ee,!1),i.addEventListener("webglcontextrestored",k,!1),i.addEventListener("webglcontextcreationerror",we,!1),ie===null){const Z=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&Z.shift(),ie=dn(Z,C),ie===null)throw dn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ie instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ie.getShaderPrecisionFormat===void 0&&(ie.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let He,$e,Be,Ft,it,L,w,re,Se,ye,ve,Ge,Re,Ue,Ye,rt,xe,Tt,ut,Je,De,Ne,Xe,St;function Vt(){He=new xT(ie),$e=new dT(ie,He,t),He.init($e),Ne=new a2(ie,He,$e),Be=new n2(ie,He,$e),Ft=new MT(ie),it=new kA,L=new i2(ie,He,Be,it,$e,Ne,Ft),w=new pT(R),re=new vT(R),Se=new Cb(ie,$e),Xe=new uT(ie,He,Se,$e),ye=new yT(ie,Se,Ft,Xe),ve=new AT(ie,ye,Se,Ft),ut=new TT(ie,$e,L),rt=new hT(it),Ge=new GA(R,w,re,He,$e,Xe,rt),Re=new l2(R,it),Ue=new jA,Ye=new KA(He,$e),Tt=new cT(R,w,re,Be,ve,S,m),xe=new t2(R,ve,$e),St=new c2(ie,Ft,$e,Be),Je=new fT(ie,He,Ft,$e),De=new ST(ie,He,Ft,$e),Ft.programs=Ge.programs,R.capabilities=$e,R.extensions=He,R.properties=it,R.renderLists=Ue,R.shadowMap=xe,R.state=Be,R.info=Ft}Vt();const ot=new o2(R,ie);this.xr=ot,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){const C=He.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=He.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(C){C!==void 0&&(X=C,this.setSize(ne,U,!1))},this.getSize=function(C){return C.set(ne,U)},this.setSize=function(C,Z,se=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=C,U=Z,i.width=Math.floor(C*X),i.height=Math.floor(Z*X),se===!0&&(i.style.width=C+"px",i.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(ne*X,U*X).floor()},this.setDrawingBufferSize=function(C,Z,se){ne=C,U=Z,X=se,i.width=Math.floor(C*se),i.height=Math.floor(Z*se),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,Z,se,le){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,Z,se,le),Be.viewport(O.copy(ue).multiplyScalar(X).floor())},this.getScissor=function(C){return C.copy(D)},this.setScissor=function(C,Z,se,le){C.isVector4?D.set(C.x,C.y,C.z,C.w):D.set(C,Z,se,le),Be.scissor(oe.copy(D).multiplyScalar(X).floor())},this.getScissorTest=function(){return F},this.setScissorTest=function(C){Be.setScissorTest(F=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(C=!0,Z=!0,se=!0){let le=0;if(C){let ae=!1;if(P!==null){const Ce=P.texture.format;ae=Ce===F_||Ce===I_||Ce===B_}if(ae){const Ce=P.texture.type,ze=Ce===ka||Ce===Ba||Ce===Vd||Ce===gr||Ce===z_||Ce===P_,We=Tt.getClearColor(),Ze=Tt.getClearAlpha(),Ie=We.r,et=We.g,tt=We.b;ze?(b[0]=Ie,b[1]=et,b[2]=tt,b[3]=Ze,ie.clearBufferuiv(ie.COLOR,0,b)):(A[0]=Ie,A[1]=et,A[2]=tt,A[3]=Ze,ie.clearBufferiv(ie.COLOR,0,A))}else le|=ie.COLOR_BUFFER_BIT}Z&&(le|=ie.DEPTH_BUFFER_BIT),se&&(le|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ee,!1),i.removeEventListener("webglcontextrestored",k,!1),i.removeEventListener("webglcontextcreationerror",we,!1),Ue.dispose(),Ye.dispose(),it.dispose(),w.dispose(),re.dispose(),ve.dispose(),Xe.dispose(),St.dispose(),Ge.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Zt),ot.removeEventListener("sessionend",Dt),Me&&(Me.dispose(),Me=null),hn.stop()};function Ee(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const C=Ft.autoReset,Z=xe.enabled,se=xe.autoUpdate,le=xe.needsUpdate,ae=xe.type;Vt(),Ft.autoReset=C,xe.enabled=Z,xe.autoUpdate=se,xe.needsUpdate=le,xe.type=ae}function we(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Te(C){const Z=C.target;Z.removeEventListener("dispose",Te),Ke(Z)}function Ke(C){Ve(C),it.remove(C)}function Ve(C){const Z=it.get(C).programs;Z!==void 0&&(Z.forEach(function(se){Ge.releaseProgram(se)}),C.isShaderMaterial&&Ge.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,se,le,ae,Ce){Z===null&&(Z=qe);const ze=ae.isMesh&&ae.matrixWorld.determinant()<0,We=Mn(C,Z,se,le,ae);Be.setMaterial(le,ze);let Ze=se.index,Ie=1;if(le.wireframe===!0){if(Ze=ye.getWireframeAttribute(se),Ze===void 0)return;Ie=2}const et=se.drawRange,tt=se.attributes.position;let wt=et.start*Ie,en=(et.start+et.count)*Ie;Ce!==null&&(wt=Math.max(wt,Ce.start*Ie),en=Math.min(en,(Ce.start+Ce.count)*Ie)),Ze!==null?(wt=Math.max(wt,0),en=Math.min(en,Ze.count)):tt!=null&&(wt=Math.max(wt,0),en=Math.min(en,tt.count));const tn=en-wt;if(tn<0||tn===1/0)return;Xe.setup(ae,le,We,se,Ze);let ei,It=Je;if(Ze!==null&&(ei=Se.get(Ze),It=De,It.setIndex(ei)),ae.isMesh)le.wireframe===!0?(Be.setLineWidth(le.wireframeLinewidth*ft()),It.setMode(ie.LINES)):It.setMode(ie.TRIANGLES);else if(ae.isLine){let lt=le.linewidth;lt===void 0&&(lt=1),Be.setLineWidth(lt*ft()),ae.isLineSegments?It.setMode(ie.LINES):ae.isLineLoop?It.setMode(ie.LINE_LOOP):It.setMode(ie.LINE_STRIP)}else ae.isPoints?It.setMode(ie.POINTS):ae.isSprite&&It.setMode(ie.TRIANGLES);if(ae.isBatchedMesh)It.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)It.renderInstances(wt,tn,ae.count);else if(se.isInstancedBufferGeometry){const lt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,sa=Math.min(se.instanceCount,lt);It.renderInstances(wt,tn,sa)}else It.render(wt,tn)};function Nt(C,Z,se){C.transparent===!0&&C.side===Ji&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,ja(C,Z,se),C.side=Va,C.needsUpdate=!0,ja(C,Z,se),C.side=Ji):ja(C,Z,se)}this.compile=function(C,Z,se=null){se===null&&(se=C),M=Ye.get(se),M.init(),B.push(M),se.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),C!==se&&C.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),M.setupLights(R._useLegacyLights);const le=new Set;return C.traverse(function(ae){const Ce=ae.material;if(Ce)if(Array.isArray(Ce))for(let ze=0;ze<Ce.length;ze++){const We=Ce[ze];Nt(We,se,ae),le.add(We)}else Nt(Ce,se,ae),le.add(Ce)}),B.pop(),M=null,le},this.compileAsync=function(C,Z,se=null){const le=this.compile(C,Z,se);return new Promise(ae=>{function Ce(){if(le.forEach(function(ze){it.get(ze).currentProgram.isReady()&&le.delete(ze)}),le.size===0){ae(C);return}setTimeout(Ce,10)}He.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let At=null;function Wt(C){At&&At(C)}function Zt(){hn.stop()}function Dt(){hn.start()}const hn=new nv;hn.setAnimationLoop(Wt),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(C){At=C,ot.setAnimationLoop(C),C===null?hn.stop():hn.start()},ot.addEventListener("sessionstart",Zt),ot.addEventListener("sessionend",Dt),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(Z),Z=ot.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,Z,P),M=Ye.get(C,B.length),M.init(),B.push(M),be.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H.setFromProjectionMatrix(be),de=this.localClippingEnabled,Y=rt.init(this.clippingPlanes,de),T=Ue.get(C,x.length),T.init(),x.push(T),kn(C,Z,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort(K,J),this.info.render.frame++,Y===!0&&rt.beginShadows();const se=M.state.shadowsArray;if(xe.render(se,C,Z),Y===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Tt.render(T,C),M.setupLights(R._useLegacyLights),Z.isArrayCamera){const le=Z.cameras;for(let ae=0,Ce=le.length;ae<Ce;ae++){const ze=le[ae];ws(T,C,ze,ze.viewport)}}else ws(T,C,Z);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(R,C,Z),Xe.resetDefaultState(),ge=-1,N=null,B.pop(),B.length>0?M=B[B.length-1]:M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null};function kn(C,Z,se,le){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){le&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(be);const ze=ve.update(C),We=C.material;We.visible&&T.push(C,ze,We,se,Oe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){const ze=ve.update(C),We=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Oe.copy(ze.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4(be)),Array.isArray(We)){const Ze=ze.groups;for(let Ie=0,et=Ze.length;Ie<et;Ie++){const tt=Ze[Ie],wt=We[tt.materialIndex];wt&&wt.visible&&T.push(C,ze,wt,se,Oe.z,tt)}}else We.visible&&T.push(C,ze,We,se,Oe.z,null)}}const Ce=C.children;for(let ze=0,We=Ce.length;ze<We;ze++)kn(Ce[ze],Z,se,le)}function ws(C,Z,se,le){const ae=C.opaque,Ce=C.transmissive,ze=C.transparent;M.setupLightsView(se),Y===!0&&rt.setGlobalState(R.clippingPlanes,se),Ce.length>0&&Rs(ae,Ce,Z,se),le&&Be.viewport(O.copy(le)),ae.length>0&&aa(ae,Z,se),Ce.length>0&&aa(Ce,Z,se),ze.length>0&&aa(ze,Z,se),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Rs(C,Z,se,le){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;const Ce=$e.isWebGL2;Me===null&&(Me=new yr(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")?Oo:ka,minFilter:Uo,samples:Ce?4:0})),R.getDrawingBufferSize(Fe),Ce?Me.setSize(Fe.x,Fe.y):Me.setSize(Bd(Fe.x),Bd(Fe.y));const ze=R.getRenderTarget();R.setRenderTarget(Me),R.getClearColor(_e),j=R.getClearAlpha(),j<1&&R.setClearColor(16777215,.5),R.clear();const We=R.toneMapping;R.toneMapping=Ga,aa(C,se,le),L.updateMultisampleRenderTarget(Me),L.updateRenderTargetMipmap(Me);let Ze=!1;for(let Ie=0,et=Z.length;Ie<et;Ie++){const tt=Z[Ie],wt=tt.object,en=tt.geometry,tn=tt.material,ei=tt.group;if(tn.side===Ji&&wt.layers.test(le.layers)){const It=tn.side;tn.side=Gn,tn.needsUpdate=!0,Cs(wt,se,le,en,tn,ei),tn.side=It,tn.needsUpdate=!0,Ze=!0}}Ze===!0&&(L.updateMultisampleRenderTarget(Me),L.updateRenderTargetMipmap(Me)),R.setRenderTarget(ze),R.setClearColor(_e,j),R.toneMapping=We}function aa(C,Z,se){const le=Z.isScene===!0?Z.overrideMaterial:null;for(let ae=0,Ce=C.length;ae<Ce;ae++){const ze=C[ae],We=ze.object,Ze=ze.geometry,Ie=le===null?ze.material:le,et=ze.group;We.layers.test(se.layers)&&Cs(We,Z,se,Ze,Ie,et)}}function Cs(C,Z,se,le,ae,Ce){C.onBeforeRender(R,Z,se,le,ae,Ce),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ae.onBeforeRender(R,Z,se,le,C,Ce),ae.transparent===!0&&ae.side===Ji&&ae.forceSinglePass===!1?(ae.side=Gn,ae.needsUpdate=!0,R.renderBufferDirect(se,Z,le,ae,C,Ce),ae.side=Va,ae.needsUpdate=!0,R.renderBufferDirect(se,Z,le,ae,C,Ce),ae.side=Ji):R.renderBufferDirect(se,Z,le,ae,C,Ce),C.onAfterRender(R,Z,se,le,ae,Ce)}function ja(C,Z,se){Z.isScene!==!0&&(Z=qe);const le=it.get(C),ae=M.state.lights,Ce=M.state.shadowsArray,ze=ae.state.version,We=Ge.getParameters(C,ae.state,Ce,Z,se),Ze=Ge.getProgramCacheKey(We);let Ie=le.programs;le.environment=C.isMeshStandardMaterial?Z.environment:null,le.fog=Z.fog,le.envMap=(C.isMeshStandardMaterial?re:w).get(C.envMap||le.environment),Ie===void 0&&(C.addEventListener("dispose",Te),Ie=new Map,le.programs=Ie);let et=Ie.get(Ze);if(et!==void 0){if(le.currentProgram===et&&le.lightsStateVersion===ze)return $t(C,We),et}else We.uniforms=Ge.getUniforms(C),C.onBuild(se,We,R),C.onBeforeCompile(We,R),et=Ge.acquireProgram(We,Ze),Ie.set(Ze,et),le.uniforms=We.uniforms;const tt=le.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(tt.clippingPlanes=rt.uniform),$t(C,We),le.needsLights=Ns(C),le.lightsStateVersion=ze,le.needsLights&&(tt.ambientLightColor.value=ae.state.ambient,tt.lightProbe.value=ae.state.probe,tt.directionalLights.value=ae.state.directional,tt.directionalLightShadows.value=ae.state.directionalShadow,tt.spotLights.value=ae.state.spot,tt.spotLightShadows.value=ae.state.spotShadow,tt.rectAreaLights.value=ae.state.rectArea,tt.ltc_1.value=ae.state.rectAreaLTC1,tt.ltc_2.value=ae.state.rectAreaLTC2,tt.pointLights.value=ae.state.point,tt.pointLightShadows.value=ae.state.pointShadow,tt.hemisphereLights.value=ae.state.hemi,tt.directionalShadowMap.value=ae.state.directionalShadowMap,tt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,tt.spotShadowMap.value=ae.state.spotShadowMap,tt.spotLightMatrix.value=ae.state.spotLightMatrix,tt.spotLightMap.value=ae.state.spotLightMap,tt.pointShadowMap.value=ae.state.pointShadowMap,tt.pointShadowMatrix.value=ae.state.pointShadowMatrix),le.currentProgram=et,le.uniformsList=null,et}function hi(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Tc.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function $t(C,Z){const se=it.get(C);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function Mn(C,Z,se,le,ae){Z.isScene!==!0&&(Z=qe),L.resetTextureUnits();const Ce=Z.fog,ze=le.isMeshStandardMaterial?Z.environment:null,We=P===null?R.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ta,Ze=(le.isMeshStandardMaterial?re:w).get(le.envMap||ze),Ie=le.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,et=!!se.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),tt=!!se.morphAttributes.position,wt=!!se.morphAttributes.normal,en=!!se.morphAttributes.color;let tn=Ga;le.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(tn=R.toneMapping);const ei=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,It=ei!==void 0?ei.length:0,lt=it.get(le),sa=M.state.lights;if(Y===!0&&(de===!0||C!==N)){const Ln=C===N&&le.id===ge;rt.setState(le,C,Ln)}let Pt=!1;le.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==sa.state.version||lt.outputColorSpace!==We||ae.isBatchedMesh&&lt.batching===!1||!ae.isBatchedMesh&&lt.batching===!0||ae.isInstancedMesh&&lt.instancing===!1||!ae.isInstancedMesh&&lt.instancing===!0||ae.isSkinnedMesh&&lt.skinning===!1||!ae.isSkinnedMesh&&lt.skinning===!0||ae.isInstancedMesh&&lt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&lt.instancingColor===!1&&ae.instanceColor!==null||lt.envMap!==Ze||le.fog===!0&&lt.fog!==Ce||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==rt.numPlanes||lt.numIntersection!==rt.numIntersection)||lt.vertexAlphas!==Ie||lt.vertexTangents!==et||lt.morphTargets!==tt||lt.morphNormals!==wt||lt.morphColors!==en||lt.toneMapping!==tn||$e.isWebGL2===!0&&lt.morphTargetsCount!==It)&&(Pt=!0):(Pt=!0,lt.__version=le.version);let gn=lt.currentProgram;Pt===!0&&(gn=ja(le,Z,ae));let wn=!1,oa=!1,Ds=!1;const nn=gn.getUniforms(),bi=lt.uniforms;if(Be.useProgram(gn.program)&&(wn=!0,oa=!0,Ds=!0),le.id!==ge&&(ge=le.id,oa=!0),wn||N!==C){nn.setValue(ie,"projectionMatrix",C.projectionMatrix),nn.setValue(ie,"viewMatrix",C.matrixWorldInverse);const Ln=nn.map.cameraPosition;Ln!==void 0&&Ln.setValue(ie,Oe.setFromMatrixPosition(C.matrixWorld)),$e.logarithmicDepthBuffer&&nn.setValue(ie,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&nn.setValue(ie,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,oa=!0,Ds=!0)}if(ae.isSkinnedMesh){nn.setOptional(ie,ae,"bindMatrix"),nn.setOptional(ie,ae,"bindMatrixInverse");const Ln=ae.skeleton;Ln&&($e.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),nn.setValue(ie,"boneTexture",Ln.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ae.isBatchedMesh&&(nn.setOptional(ie,ae,"batchingTexture"),nn.setValue(ie,"batchingTexture",ae._matricesTexture,L));const la=se.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0&&$e.isWebGL2===!0)&&ut.update(ae,se,gn),(oa||lt.receiveShadow!==ae.receiveShadow)&&(lt.receiveShadow=ae.receiveShadow,nn.setValue(ie,"receiveShadow",ae.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(bi.envMap.value=Ze,bi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),oa&&(nn.setValue(ie,"toneMappingExposure",R.toneMappingExposure),lt.needsLights&&ra(bi,Ds),Ce&&le.fog===!0&&Re.refreshFogUniforms(bi,Ce),Re.refreshMaterialUniforms(bi,le,X,U,Me),Tc.upload(ie,hi(lt),bi,L)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Tc.upload(ie,hi(lt),bi,L),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&nn.setValue(ie,"center",ae.center),nn.setValue(ie,"modelViewMatrix",ae.modelViewMatrix),nn.setValue(ie,"normalMatrix",ae.normalMatrix),nn.setValue(ie,"modelMatrix",ae.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Ln=le.uniformsGroups;for(let bn=0,Ls=Ln.length;bn<Ls;bn++)if($e.isWebGL2){const Us=Ln[bn];St.update(Us,gn),St.bind(Us,gn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gn}function ra(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Ns(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,Z,se){it.get(C.texture).__webglTexture=Z,it.get(C.depthTexture).__webglTexture=se;const le=it.get(C);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=se===void 0,le.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Z){const se=it.get(C);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,se=0){P=C,W=Z,G=se;let le=!0,ae=null,Ce=!1,ze=!1;if(C){const Ze=it.get(C);Ze.__useDefaultFramebuffer!==void 0?(Be.bindFramebuffer(ie.FRAMEBUFFER,null),le=!1):Ze.__webglFramebuffer===void 0?L.setupRenderTarget(C):Ze.__hasExternalTextures&&L.rebindTextures(C,it.get(C.texture).__webglTexture,it.get(C.depthTexture).__webglTexture);const Ie=C.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ze=!0);const et=it.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(et[Z])?ae=et[Z][se]:ae=et[Z],Ce=!0):$e.isWebGL2&&C.samples>0&&L.useMultisampledRTT(C)===!1?ae=it.get(C).__webglMultisampledFramebuffer:Array.isArray(et)?ae=et[se]:ae=et,O.copy(C.viewport),oe.copy(C.scissor),fe=C.scissorTest}else O.copy(ue).multiplyScalar(X).floor(),oe.copy(D).multiplyScalar(X).floor(),fe=F;if(Be.bindFramebuffer(ie.FRAMEBUFFER,ae)&&$e.drawBuffers&&le&&Be.drawBuffers(C,ae),Be.viewport(O),Be.scissor(oe),Be.setScissorTest(fe),Ce){const Ze=it.get(C.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ze.__webglTexture,se)}else if(ze){const Ze=it.get(C.texture),Ie=Z||0;ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Ze.__webglTexture,se||0,Ie)}ge=-1},this.readRenderTargetPixels=function(C,Z,se,le,ae,Ce,ze){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=it.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We){Be.bindFramebuffer(ie.FRAMEBUFFER,We);try{const Ze=C.texture,Ie=Ze.format,et=Ze.type;if(Ie!==Mi&&Ne.convert(Ie)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const tt=et===Oo&&(He.has("EXT_color_buffer_half_float")||$e.isWebGL2&&He.has("EXT_color_buffer_float"));if(et!==ka&&Ne.convert(et)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===Ia&&($e.isWebGL2||He.has("OES_texture_float")||He.has("WEBGL_color_buffer_float")))&&!tt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-le&&se>=0&&se<=C.height-ae&&ie.readPixels(Z,se,le,ae,Ne.convert(Ie),Ne.convert(et),Ce)}finally{const Ze=P!==null?it.get(P).__webglFramebuffer:null;Be.bindFramebuffer(ie.FRAMEBUFFER,Ze)}}},this.copyFramebufferToTexture=function(C,Z,se=0){const le=Math.pow(2,-se),ae=Math.floor(Z.image.width*le),Ce=Math.floor(Z.image.height*le);L.setTexture2D(Z,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,se,0,0,C.x,C.y,ae,Ce),Be.unbindTexture()},this.copyTextureToTexture=function(C,Z,se,le=0){const ae=Z.image.width,Ce=Z.image.height,ze=Ne.convert(se.format),We=Ne.convert(se.type);L.setTexture2D(se,0),ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,se.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,se.unpackAlignment),Z.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,le,C.x,C.y,ae,Ce,ze,We,Z.image.data):Z.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,le,C.x,C.y,Z.mipmaps[0].width,Z.mipmaps[0].height,ze,Z.mipmaps[0].data):ie.texSubImage2D(ie.TEXTURE_2D,le,C.x,C.y,ze,We,Z.image),le===0&&se.generateMipmaps&&ie.generateMipmap(ie.TEXTURE_2D),Be.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,se,le,ae=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ce=C.max.x-C.min.x+1,ze=C.max.y-C.min.y+1,We=C.max.z-C.min.z+1,Ze=Ne.convert(le.format),Ie=Ne.convert(le.type);let et;if(le.isData3DTexture)L.setTexture3D(le,0),et=ie.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)L.setTexture2DArray(le,0),et=ie.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,le.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,le.unpackAlignment);const tt=ie.getParameter(ie.UNPACK_ROW_LENGTH),wt=ie.getParameter(ie.UNPACK_IMAGE_HEIGHT),en=ie.getParameter(ie.UNPACK_SKIP_PIXELS),tn=ie.getParameter(ie.UNPACK_SKIP_ROWS),ei=ie.getParameter(ie.UNPACK_SKIP_IMAGES),It=se.isCompressedTexture?se.mipmaps[ae]:se.image;ie.pixelStorei(ie.UNPACK_ROW_LENGTH,It.width),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,It.height),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,C.min.x),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,C.min.y),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,C.min.z),se.isDataTexture||se.isData3DTexture?ie.texSubImage3D(et,ae,Z.x,Z.y,Z.z,Ce,ze,We,Ze,Ie,It.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ie.compressedTexSubImage3D(et,ae,Z.x,Z.y,Z.z,Ce,ze,We,Ze,It.data)):ie.texSubImage3D(et,ae,Z.x,Z.y,Z.z,Ce,ze,We,Ze,Ie,It),ie.pixelStorei(ie.UNPACK_ROW_LENGTH,tt),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,wt),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,en),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,tn),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,ei),ae===0&&le.generateMipmaps&&ie.generateMipmap(et),Be.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Be.unbindTexture()},this.resetState=function(){W=0,G=0,P=null,Be.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=t===jd?"display-p3":"srgb",i.unpackColorSpace=zt.workingColorSpace===Oc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Sn?vr:G_}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===vr?Sn:ta}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class u2 extends cv{}u2.prototype.isWebGL1Renderer=!0;class f2 extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i}}class uv extends Go{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const f_=new Jt,Fd=new q_,Mc=new zc,bc=new ee;class d2 extends Dn{constructor(t=new ia,i=new uv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Mc.copy(r.boundingSphere),Mc.applyMatrix4(l),Mc.radius+=c,t.ray.intersectsSphere(Mc)===!1)return;f_.copy(l).invert(),Fd.copy(t.ray).applyMatrix4(f_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=r.index,y=r.attributes.position;if(p!==null){const S=Math.max(0,h.start),b=Math.min(p.count,h.start+h.count);for(let A=S,T=b;A<T;A++){const M=p.getX(A);bc.fromBufferAttribute(y,M),d_(bc,M,m,l,t,i,this)}}else{const S=Math.max(0,h.start),b=Math.min(y.count,h.start+h.count);for(let A=S,T=b;A<T;A++)bc.fromBufferAttribute(y,A),d_(bc,A,m,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function d_(o,t,i,r,l,c,h){const d=Fd.distanceSqToPoint(o);if(d<i){const m=new ee;Fd.closestPointToPoint(o,m),m.applyMatrix4(r);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:t,face:null,object:h})}}class fv extends Dn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),i}}const wd=new Jt,h_=new ee,p_=new ee;class h2{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xd,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,r=this.matrix;h_.setFromMatrixPosition(t.matrixWorld),i.position.copy(h_),p_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(p_),i.updateMatrixWorld(),wd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(wd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const m_=new Jt,Co=new ee,Rd=new ee;class p2 extends h2{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Xt(2,1,1,1),new Xt(0,1,1,1),new Xt(3,1,1,1),new Xt(1,1,1,1),new Xt(3,0,1,1),new Xt(1,0,1,1)],this._cubeDirections=[new ee(1,0,0),new ee(-1,0,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,1,0),new ee(0,-1,0)],this._cubeUps=[new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,0,1),new ee(0,0,-1)]}updateMatrices(t,i=0){const r=this.camera,l=this.matrix,c=t.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),Co.setFromMatrixPosition(t.matrixWorld),r.position.copy(Co),Rd.copy(r.position),Rd.add(this._cubeDirections[i]),r.up.copy(this._cubeUps[i]),r.lookAt(Rd),r.updateMatrixWorld(),l.makeTranslation(-Co.x,-Co.y,-Co.z),m_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(m_)}}class g_ extends fv{constructor(t,i,r=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=l,this.shadow=new p2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class m2 extends fv{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kd);const g2=()=>{ke.useEffect(()=>{const R=document.title;return document.title="Atom | Generative Particle Study",()=>{document.title=R}},[]);const o=ke.useRef(null),t=ke.useRef(null),i=ke.useRef(null),r=ke.useRef([]),l=ke.useRef(0),c=ke.useRef(!1),h=ke.useRef(0),d=ke.useRef(0),[m,p]=ke.useState("ATOM"),[_,y]=ke.useState(!1),[S,b]=ke.useState(null),[A,T]=ke.useState(null),M=ke.useRef();ke.useEffect(()=>{if(!o.current)return;const R=new f2;R.background=new bt(657930);const z=new Jn(60,window.innerWidth/window.innerHeight,.1,1e3);z.position.z=25,t.current=z;const W=new cv({antialias:!0});W.setSize(window.innerWidth,window.innerHeight),o.current.replaceChildren(W.domElement),i.current=W;const G=new m2(16777215,.5);R.add(G);const P=new g_(16777215,1);P.position.set(10,10,10),R.add(P);const ge=new g_(16737894,.5);ge.position.set(-10,-10,5),R.add(ge);const N=[v2(),x2(),y2(),S2(),M2(),b2()],O=Math.max(...N.map(J=>J.length)),oe=N.map(J=>{for(;J.length<O;)J.push({...J[0]});return J});r.current=oe;const fe=new ia,_e=new Float32Array(O*3),j=new Float32Array(O*3);for(let J=0;J<O;J++)_e[J*3]=oe[0][J].x,_e[J*3+1]=oe[0][J].y,_e[J*3+2]=oe[0][J].z,j[J*3]=1,j[J*3+1]=1,j[J*3+2]=1;fe.setAttribute("position",new di(_e,3)),fe.setAttribute("color",new di(j,3));const ne=new uv({size:.25,vertexColors:!0,transparent:!0,opacity:.95,sizeAttenuation:!0}),U=new d2(fe,ne);U.scale.setScalar(Math.min(1,z.aspect/.8)),R.add(U);const X=()=>{M.current=requestAnimationFrame(X),d.current+=.01;const J=U.geometry.attributes.position.array,ue=U.geometry.attributes.color.array;if(c.current){h.current+=.015,h.current>=1&&(h.current=0,c.current=!1,l.current=(l.current+1)%r.current.length,x());const D=(l.current+1)%r.current.length,F=r.current[l.current],H=r.current[D],Y=_2(h.current);for(let de=0;de<F.length;de++)J[de*3]=F[de].x+(H[de].x-F[de].x)*Y,J[de*3+1]=F[de].y+(H[de].y-F[de].y)*Y,J[de*3+2]=F[de].z+(H[de].z-F[de].z)*Y,D===r.current.length-1?(ue[de*3]=1,ue[de*3+1]=1-Y*.8,ue[de*3+2]=1-Y*.8):l.current===r.current.length-1&&(ue[de*3]=1,ue[de*3+1]=.2+Y*.8,ue[de*3+2]=.2+Y*.8);U.material.opacity=.95}else{const D=r.current[l.current];for(let F=0;F<D.length;F++){const H=Math.sin(d.current+F*.01)*.05;J[F*3]=D[F].x*(1+H),J[F*3+1]=D[F].y*(1+H),J[F*3+2]=D[F].z*(1+H)}}U.geometry.attributes.position.needsUpdate=!0,U.geometry.attributes.color.needsUpdate=!0,U.rotation.y+=.003,U.rotation.x=Math.sin(d.current*.3)*.1,W.render(R,z)};X();const K=()=>{!t.current||!i.current||(t.current.aspect=window.innerWidth/window.innerHeight,t.current.updateProjectionMatrix(),i.current.setSize(window.innerWidth,window.innerHeight),U.scale.setScalar(Math.min(1,t.current.aspect/.8)))};return window.addEventListener("resize",K),()=>{window.removeEventListener("resize",K),M.current&&cancelAnimationFrame(M.current),W.dispose(),fe.dispose(),ne.dispose(),W.domElement.remove()}},[]);const x=()=>{p(["ATOM","FIXED GEAR","DEADLIFT","COFFEE","CODE","HEART"][l.current])},B=async()=>{if(!(c.current||_)){c.current=!0,h.current=0,T(null),y(!0);try{const R=await fetch("/api/generate-atom-insight?count=1");if(!R.ok)throw new Error(`Insight request failed with status ${R.status}`);const z=await R.json();if(z.success&&Array.isArray(z.insights)&&z.insights.length>0)b(z.insights[0]);else throw new Error("The insight service returned no content")}catch(R){console.error("Error generating Atom insight:",R),T("Could not generate an insight. Please try again.")}finally{y(!1)}}};return g.jsxs("div",{className:"w-full h-screen bg-[#0a0a0a] text-white overflow-hidden",children:[g.jsx("div",{ref:o,role:"img","aria-label":"Animated 3D particle forms",className:"absolute inset-0"}),g.jsxs("header",{className:"fixed top-0 left-0 right-0 z-10 flex items-start justify-between gap-4 px-6 py-5 sm:px-10",children:[g.jsxs("div",{children:[g.jsx("p",{className:"font-mono text-sm tracking-[0.3em] text-red-500",children:"ATOM / PARTICLE STUDY"}),g.jsx("p",{className:"mt-1 text-xs text-gray-400",children:"Procedural forms in Three.js · Claude-generated reflections"})]}),g.jsx("a",{href:"/",className:"shrink-0 rounded border border-white/20 px-3 py-2 text-sm text-gray-300 transition-colors hover:border-red-500 hover:text-white",children:"Portfolio"})]}),g.jsx("div",{className:"fixed bottom-40 sm:bottom-80 left-0 right-0 px-4 py-4 sm:px-10 sm:py-6 bg-black bg-opacity-92 border-t-2 border-b-2 border-red-600 z-10",style:{borderTopWidth:"3px",borderBottomWidth:"3px"},children:g.jsxs("div",{className:"flex justify-center items-center gap-5 sm:gap-10 flex-wrap",children:[g.jsxs("div",{"aria-live":"polite",className:"text-white text-lg font-bold tracking-widest",children:["Current: ",g.jsx("span",{className:"text-red-600",children:m})]}),g.jsx("button",{type:"button",onClick:B,disabled:_,className:"px-6 py-3 sm:px-10 sm:py-4 text-sm sm:text-lg font-bold uppercase tracking-widest bg-white text-black border-2 border-white rounded transition-all duration-300 hover:bg-red-600 hover:text-white hover:border-red-600 hover:shadow-lg disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed disabled:border-gray-600",style:{transition:"all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)"},onMouseEnter:R=>{_||(R.currentTarget.style.transform="scale(1.1)",R.currentTarget.style.boxShadow="0 0 30px rgba(255, 51, 51, 0.8), inset 0 0 20px rgba(255, 51, 51, 0.3)")},onMouseLeave:R=>{R.currentTarget.style.transform="scale(1)",R.currentTarget.style.boxShadow="none"},children:_?"GENERATING INSIGHT...":"MORPH + GENERATE INSIGHT"})]})}),g.jsx("div",{className:"fixed bottom-0 left-0 right-0 h-40 sm:h-80 px-4 py-4 sm:px-10 sm:py-8 bg-black bg-opacity-99 border-t-2 border-red-600 overflow-y-auto z-9",style:{borderTopWidth:"3px"},children:g.jsx("div",{className:"flex items-center justify-center h-full",children:_?g.jsx("div",{className:"text-red-600 text-center font-mono text-lg tracking-widest animate-pulse",children:"Generating insight..."}):A?g.jsx("div",{role:"status",className:"text-red-400 text-center font-mono text-sm tracking-wide",children:A}):S?g.jsxs("div",{className:"bg-gradient-to-br from-red-600 from-20% to-red-900 to-80% border-2 border-red-600 p-9 rounded text-center max-w-3xl",style:{animation:"slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",boxShadow:"0 0 20px rgba(255, 51, 51, 0.2), inset 0 0 10px rgba(255, 51, 51, 0.05)"},children:[g.jsxs("div",{className:"text-red-300 text-sm uppercase tracking-widest mb-4 font-bold opacity-95",children:["✦ ",S.category.replace(/_/g," ")," ✦"]}),g.jsxs("div",{className:"text-white text-xl italic font-light leading-relaxed",children:['"',S.text,'"']})]}):g.jsx("div",{className:"text-gray-500 text-center font-mono text-base tracking-wide",children:"Morph the particles to generate a Claude insight"})})}),g.jsx("style",{children:`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `})]})};function _2(o){return o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2}function v2(){const o=[];for(let l=0;l<240;l++){const c=Math.cbrt(Math.random())*1.1,h=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1);o.push({x:c*Math.sin(d)*Math.cos(h),y:c*Math.sin(d)*Math.sin(h),z:c*Math.cos(d)})}const i=[4,7,10],r=[0,Math.PI/3,-Math.PI/3];return i.forEach((l,c)=>{const h=r[c];for(let d=0;d<420;d++){const m=d/420*Math.PI*2,p=(Math.random()-.5)*.12,_=Math.cos(m)*(l+p),y=Math.sin(m)*(l+p);o.push({x:_,y:y*Math.cos(h),z:y*Math.sin(h)})}}),o}function x2(){const o=[];for(let l=0;l<150;l++){const c=l/150*Math.PI*2;if(o.push({x:4+Math.cos(c)*3,y:-3+Math.sin(c)*3,z:(Math.random()-.5)*.5}),l%10===0)for(let h=0;h<15;h++){const d=h/15;o.push({x:4+Math.cos(c)*3*d,y:-3+Math.sin(c)*3*d,z:(Math.random()-.5)*.3})}}for(let l=0;l<150;l++){const c=l/150*Math.PI*2;if(o.push({x:-4+Math.cos(c)*3,y:-3+Math.sin(c)*3,z:(Math.random()-.5)*.5}),l%10===0)for(let h=0;h<15;h++){const d=h/15;o.push({x:-4+Math.cos(c)*3*d,y:-3+Math.sin(c)*3*d,z:(Math.random()-.5)*.3})}}[{x1:-4,y1:-3,x2:-2,y2:2},{x1:-2,y1:2,x2:4,y2:-3},{x1:-2,y1:2,x2:4,y2:2},{x1:4,y1:2,x2:4,y2:-3},{x1:-4,y1:-3,x2:0,y2:-3},{x1:0,y1:-3,x2:-2,y2:2}].forEach(l=>{for(let c=0;c<40;c++){const h=c/40;o.push({x:l.x1+(l.x2-l.x1)*h,y:l.y1+(l.y2-l.y1)*h,z:(Math.random()-.5)*.4})}});for(let l=0;l<30;l++){const c=l/30;o.push({x:4+(c-.5)*2,y:3,z:(Math.random()-.5)*.3})}for(let l=0;l<20;l++){const c=l/20;o.push({x:-2+(c-.5)*1,y:2.5,z:(Math.random()-.5)*.3})}return o}function y2(){const o=[];for(let i=0;i<80;i++){const r=i/80*Math.PI*2,l=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(r)*l,y:6+Math.sin(r)*l,z:(Math.random()-.5)*.6})}for(let i=0;i<30;i++){const r=i/30,c=(Math.random()-.5)*.8;o.push({x:c,y:5+r*.8,z:(Math.random()-.5)*.8})}for(let i=0;i<250;i++){const r=i/250,l=2+r*3.5;let c;r<.3?c=3.5:r<.6?c=3.2-(r-.3)*2:c=2.5;const h=(Math.random()-.5)*c,d=(Math.random()-.5)*1.8;o.push({x:h,y:l,z:d})}for(let i=0;i<50;i++){const l=(i<25?-1:1)*(.5+Math.random()*1.2);o.push({x:l,y:4.5+(Math.random()-.5)*.8,z:.5+Math.random()*.5})}for(let i=0;i<80;i++){const r=i/80,l=r<.5?.6+r*.8:.6,c=(Math.random()-.5)*l;o.push({x:-1.5-r*2.5+c*.5,y:5-r*2.5,z:c})}for(let i=0;i<80;i++){const r=i/80,l=r<.5?.6+r*.8:.6,c=(Math.random()-.5)*l;o.push({x:1.5+r*2.5+c*.5,y:5-r*2.5,z:c})}for(let i of[-1,1])for(let r=0;r<40;r++){const l=r/40,h=(Math.random()-.5)*.5;o.push({x:i*(4-l*.5)+h,y:2.5-l*.5,z:(Math.random()-.5)*.6})}for(let i=0;i<100;i++){const r=i/100,l=r<.5?1.2:.8,c=(Math.random()-.5)*l;o.push({x:-1-r*.3+c*.3,y:2-r*5,z:c})}for(let i=0;i<100;i++){const r=i/100,l=r<.5?1.2:.8,c=(Math.random()-.5)*l;o.push({x:1+r*.3+c*.3,y:2-r*5,z:c})}for(let i=0;i<150;i++){const r=i/150,c=(Math.random()-.5)*.3;o.push({x:-5.5+r*11,y:1.8+c,z:(Math.random()-.5)*.3})}for(let i of[-5,5]){for(let r=0;r<100;r++){const l=r/100*Math.PI*2,c=Math.sqrt(Math.random())*1.5;o.push({x:i+Math.cos(l)*c*.4,y:1.8+Math.sin(l)*c,z:(Math.random()-.5)*1.2})}for(let r=1;r<=2;r++)for(let l=0;l<60;l++){const c=l/60*Math.PI*2,h=Math.sqrt(Math.random())*1.4;o.push({x:i+(i>0?.3:-.3)*r+Math.cos(c)*h*.4,y:1.8+Math.sin(c)*h,z:(Math.random()-.5)*1})}}return o}function S2(){const o=[];for(let l=0;l<80;l++){const c=l/80*Math.PI*2,h=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(c)*h,y:5+Math.sin(c)*h,z:(Math.random()-.5)*.6})}for(let l=0;l<200;l++){const c=l/200,h=1+c*3.5,d=2+Math.sin(c*Math.PI)*1.5,m=(Math.random()-.5)*d;o.push({x:m,y:h,z:(Math.random()-.5)*1.5})}for(let l=0;l<50;l++){const c=l/50;o.push({x:-1.5-c*1.5,y:4-c*.5,z:(Math.random()-.5)*.5})}for(let l=0;l<50;l++){const c=l/50;o.push({x:1.5,y:4-c*2,z:(Math.random()-.5)*.5})}const i=-3,r=3.5;for(let l=0;l<80;l++){const h=l/80*Math.PI*2,d=.6,m=Math.random()*1;o.push({x:i+Math.cos(h)*d,y:r+m-.5,z:Math.sin(h)*d})}for(let l=0;l<30;l++){const c=l/30,h=Math.PI+c*Math.PI;o.push({x:i+.6+Math.cos(h)*.4,y:r+Math.sin(h)*.4,z:0})}for(let l=0;l<40;l++){const c=(Math.random()-.5)*.5,h=Math.random()*2;o.push({x:i+c,y:r+.5+h,z:(Math.random()-.5)*.3})}return o}function M2(){const o=[];for(let h=0;h<80;h++){const d=h/80*Math.PI*2,m=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(d)*m,y:3+Math.sin(d)*m,z:(Math.random()-.5)*.6})}for(let h=0;h<20;h++){const d=h/20;o.push({x:(Math.random()-.5)*.5,y:2+d,z:(Math.random()-.5)*.4})}for(let h=0;h<120;h++){const d=h/120,m=-1+d*3,p=1.8-Math.abs(d-.5)*.5,_=(Math.random()-.5)*p;o.push({x:_,y:m,z:(Math.random()-.5)*1})}for(let h=0;h<60;h++){const d=h/60;o.push({x:-.8-d*2,y:2-d*2.5,z:d*2+(Math.random()-.5)*.4})}for(let h=0;h<60;h++){const d=h/60;o.push({x:.8+d*2,y:2-d*2.5,z:d*2+(Math.random()-.5)*.4})}for(let h of[-2.5,2.5])for(let d=0;d<30;d++)o.push({x:h+(Math.random()-.5)*.6,y:-.5,z:2+(Math.random()-.5)*.3});for(let h=0;h<200;h++){const d=-7+Math.random()*14,m=0+Math.random()*4;o.push({x:d,y:-1,z:m})}for(let h=0;h<80;h++){const d=h/80;o.push({x:-7+d*14,y:-1,z:0}),o.push({x:-7+d*14,y:-1,z:4})}for(let h=0;h<200;h++){const d=Math.floor(h/40),p=-4+h%40/40*8,_=0+d/5*4,y=-2-d/5*2;o.push({x:p,y:_,z:y+(Math.random()-.5)*.2})}for(let h=0;h<60;h++){const d=h/60;o.push({x:-4+d*8,y:4,z:-2.1}),o.push({x:-4+d*8,y:0,z:-.1}),o.push({x:-4,y:d*4,z:-1-d}),o.push({x:4,y:d*4,z:-1-d})}for(let h=0;h<180;h++){const d=Math.floor(h/45),p=-4.5+h%45/45*9,_=.5+d/4*3;o.push({x:p,y:-.8,z:_})}for(let h=0;h<100;h++)o.push({x:-4+Math.random()*8,y:-.75,z:1+Math.random()*2.5});for(let h=0;h<40;h++){const d=-1+(Math.random()-.5)*2,m=3+(Math.random()-.5)*.8;o.push({x:d,y:-.8,z:m})}const i=8;for(let h=0;h<i;h++){const d=.5+h*.4,m=20+Math.random()*20;for(let p=0;p<m;p++)o.push({x:-3.5+p*.15,y:d,z:-1.05-h*.15})}const r=6,l=-.5,c=2;for(let h=0;h<60;h++){const d=h/60*Math.PI*2,m=.4,p=Math.random()*.8;o.push({x:r+Math.cos(d)*m,y:l+p,z:c+Math.sin(d)*m})}return o}function b2(){const o=[];for(let r=0;r<50;r++){const l=(r/50-.5)*8,c=1-Math.abs(l)/10;for(let h=0;h<80;h++){const d=h/80*Math.PI*2,m=16*Math.pow(Math.sin(d),3)*c,p=(13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d))*c;o.push({x:m*.4,y:p*.4-1,z:l})}}return o}const E2=({className:o="",color:t="#22d3ee",particleCount:i=60,connectionDistance:r=100,paused:l})=>{const c=ke.useRef(null),h=ke.useRef(l),d=ke.useRef(null);return h.current=l,ke.useEffect(()=>{const m=c.current,p=m?.getContext("2d");if(!m||!p)return;const _=window.matchMedia("(prefers-reduced-motion: reduce)"),y=Number.isFinite(i)?Math.max(0,Math.floor(i)):60,S=Number.isFinite(r)?Math.max(0,r):100;let b=_.matches,A=0,T=0,M=0,x=0,B=[],R=null;const z=()=>{B=Array.from({length:y},()=>({x:Math.random()*T,y:Math.random()*M,vx:(Math.random()-.5)*.8,vy:(Math.random()-.5)*.8,radius:Math.random()*1.5+1}))},W=(oe,fe=1)=>{p.clearRect(0,0,T,M),B.forEach((_e,j)=>{oe&&(_e.x+=_e.vx*fe,_e.y+=_e.vy*fe,(_e.x<0||_e.x>T)&&(_e.vx*=-1),(_e.y<0||_e.y>M)&&(_e.vy*=-1)),p.beginPath(),p.arc(_e.x,_e.y,_e.radius,0,Math.PI*2),p.fillStyle=t,p.fill();for(let ne=j+1;ne<B.length;ne+=1){const U=B[ne],X=_e.x-U.x,K=_e.y-U.y,J=X*X+K*K;if(J<S*S){const ue=Math.sqrt(J);p.beginPath(),p.globalAlpha=1-ue/S,p.strokeStyle=t,p.lineWidth=.6,p.moveTo(_e.x,_e.y),p.lineTo(U.x,U.y),p.stroke()}}}),p.globalAlpha=1},G=oe=>{const fe=x?Math.min((oe-x)/16.666666666666668,2):1;x=oe,W(!0,fe),A=window.requestAnimationFrame(G)},P=()=>{window.cancelAnimationFrame(A),A=0,x=0},ge=()=>{P(),W(!1),(h.current??b)||(A=window.requestAnimationFrame(G))},N=()=>{const oe=m.getBoundingClientRect(),fe=Math.min(window.devicePixelRatio||1,2);T=oe.width,M=oe.height,m.width=Math.round(T*fe),m.height=Math.round(M*fe),p.setTransform(fe,0,0,fe,0,0),z(),ge()},O=oe=>{b=oe.matches,ge()};return d.current=ge,"ResizeObserver"in window?(R=new ResizeObserver(N),R.observe(m)):window.addEventListener("resize",N),_.addEventListener("change",O),N(),()=>{P(),d.current=null,R?.disconnect(),window.removeEventListener("resize",N),_.removeEventListener("change",O)}},[t,r,i]),ke.useEffect(()=>{d.current?.()},[l]),g.jsx("canvas",{ref:c,"aria-hidden":"true",className:`particle-network-canvas ${o}`.trim()})},T2="https://github.com/ajenaration/ajenaration/tree/main/src/visualizers/particle-network",A2="https://github.com/ajenaration/blue-portfolio",w2="/videos/previous-portfolio-walkthrough.mp4",R2="/images/previous-portfolio-poster.jpg",C2="/videos/previous-portfolio-mobile.mp4",N2="/images/previous-portfolio-mobile-poster.jpg",D2=()=>{const{navigateTo:o}=na(),[t,i]=ke.useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches);return ke.useEffect(()=>{const r=document.title;document.title="Previous Portfolio Walkthrough | Ayana Nithey";const l=window.matchMedia("(prefers-reduced-motion: reduce)"),c=h=>{i(h.matches)};return l.addEventListener("change",c),()=>{l.removeEventListener("change",c),document.title=r}},[]),g.jsxs("main",{className:"particle-visualizer-page",children:[g.jsxs("div",{className:"particle-visualizer-page__scene",children:[g.jsx(E2,{className:"particle-visualizer-page__canvas",color:"#71e2e8",particleCount:76,connectionDistance:128,paused:t}),g.jsx("div",{className:"particle-visualizer-page__shade","aria-hidden":"true"})]}),g.jsxs("header",{className:"particle-visualizer-page__header",children:[g.jsxs("button",{type:"button",onClick:()=>o("home"),className:"particle-visualizer-page__brand",children:[g.jsx(zo,{size:16,"aria-hidden":"true"}),g.jsx("span",{children:"ajenaration"})]}),g.jsx("button",{type:"button",onClick:()=>o("work"),className:"particle-visualizer-page__back",children:"Back to selected work"})]}),g.jsxs("section",{className:"particle-visualizer-page__hero","aria-labelledby":"particle-visualizer-title",children:[g.jsx("p",{className:"particle-visualizer-page__eyebrow",children:"Portfolio walkthrough / creative code"}),g.jsxs("h1",{id:"particle-visualizer-title",children:["My previous portfolio,",g.jsx("br",{}),"in motion."]}),g.jsx("p",{className:"particle-visualizer-page__intro",children:"A guided look at the portfolio that inspired my reusable particle-network visualizer, shown as a walkthrough on both a laptop and a phone."}),g.jsx(A_,{videoUrl:w2,phoneVideoUrl:C2,poster:R2,phonePoster:N2,className:"portfolio-device-preview--showcase"}),g.jsxs("div",{className:"particle-visualizer-page__actions",children:[g.jsxs("a",{className:"particle-visualizer-page__button particle-visualizer-page__button--secondary",href:A2,target:"_blank",rel:"noopener noreferrer",children:["View the previous portfolio repo ",g.jsx(Lo,{size:16,"aria-hidden":"true"})]}),g.jsxs("a",{className:"particle-visualizer-page__button particle-visualizer-page__button--secondary",href:T2,target:"_blank",rel:"noopener noreferrer",children:["View the reusable visualizer source ",g.jsx(Lo,{size:16,"aria-hidden":"true"})]})]}),g.jsxs("p",{className:"particle-visualizer-page__note",children:["Desktop + mobile walkthrough ",g.jsx("span",{"aria-hidden":"true",children:"/"})," Muted loops",g.jsx("span",{"aria-hidden":"true",children:"/"})," Reduced-motion friendly"]})]}),g.jsxs("section",{className:"particle-visualizer-page__details","aria-label":"About the visualizer",children:[g.jsxs("div",{children:[g.jsx("p",{className:"particle-visualizer-page__eyebrow",children:"The original experience"}),g.jsx("h2",{children:"One portfolio, from desktop to phone."})]}),g.jsx("p",{children:"The original experience paired a bold developer-advocate hero with a terminal-style About, project and blog views, a drag-to-explore carousel, and an in-page résumé viewer. These previews use the desktop and updated mobile recordings you shared; the reusable particle-network component is separately available under the MIT License."})]})]})},L2=({isOpen:o,onClose:t,onOpenTechStack:i,onPlayNameAudio:r})=>o?g.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm about-modal-overlay",onClick:t,children:g.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:l=>l.stopPropagation(),children:g.jsxs("div",{className:"about-modal-window bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden max-h-[90vh]",children:[g.jsxs("div",{className:"about-modal-header flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a] sticky top-0 z-10 flex-shrink-0",children:[g.jsx("p",{className:"about-modal-title",children:"About Ayana"}),g.jsx("button",{onClick:t,"aria-label":"Close about dialog",className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white flex-shrink-0",children:g.jsx(Bo,{size:20})})]}),g.jsxs("div",{className:"about-modal-body p-4 md:p-8 space-y-6 md:space-y-12 bg-[#0a0a0a] overflow-y-auto custom-scrollbar flex-1",children:[g.jsxs("div",{children:[g.jsxs("h3",{className:"text-lg md:text-xl font-bold mb-2 text-white",children:["I'm ajena (/ə ˈjenə/)",g.jsx("button",{onClick:r,className:"inline-flex mx-2 align-middle p-1.5 bg-white/10 rounded-full hover:bg-cyan-500/20 text-cyan-400 transition-colors flex-shrink-0",children:g.jsx(E_,{size:16})}),g.jsx("span",{className:"block md:inline",children:", a Production Engineer based at the intersection of hardware and software."})]}),g.jsx("p",{className:"text-sm md:text-base text-gray-400 leading-relaxed",children:"My work focuses on making complex technology accessible through storytelling and interactive media. My journey in tech is fueled by curiosity, creativity, and a relentless pursuit of knowledge. I'm a passionate technologist driven by the desire to build meaningful connections and foster innovation within developer communities."})]}),g.jsxs("div",{children:[g.jsx("h4",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4",children:"Tech Stack"}),g.jsxs("div",{className:"flex flex-wrap gap-2",children:[["Python","Java","React","AWS","Docker","Kubernetes","Terraform","GitHub Actions","PostgreSQL","AI/ML"].map(l=>g.jsx("span",{className:"px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm font-medium text-gray-300",children:l},l)),g.jsx("button",{onClick:i,className:"px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs md:text-sm font-bold text-cyan-400 hover:bg-cyan-500/20 transition-colors",children:"+ View All"})]})]}),g.jsxs("div",{children:[g.jsx("h4",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-2",children:"DevRel & Sponsorships"}),g.jsx("p",{className:"text-sm md:text-base text-gray-400 leading-relaxed mb-6",children:"I partner with innovative dev tools, API platforms, and open-source projects to create technical content that drives adoption. From SDK walkthroughs to infrastructure deep-dives, I help developers build the future."}),g.jsxs("div",{className:"flex flex-col md:flex-row gap-4",children:[g.jsxs("a",{href:"mailto:collab@ajenaration.com?subject=Media%20Kit%20Request&body=Hi%20Ayana%2C%0A%0AI%27d%20like%20to%20request%20your%20media%20kit!%0A%0AThank%20you%2C",className:"flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all w-full md:w-auto text-sm",children:[g.jsx(Gd,{size:18})," Download Media Kit"]}),g.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all w-full md:w-auto text-sm",children:[g.jsx(Po,{size:18})," Email Me"]})]})]})]})]})})}):null,U2=({isOpen:o,onClose:t,terminalInput:i,setTerminalInput:r})=>o?g.jsx("div",{className:"fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm tech-stack-modal-overlay",onClick:t,children:g.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:l=>l.stopPropagation(),children:g.jsxs("div",{className:"tech-stack-modal-window bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[g.jsxs("div",{className:"tech-stack-modal-header flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a] sticky top-0 z-10",children:[g.jsx("div",{className:"flex items-center gap-4 flex-1",children:g.jsxs("div",{className:"font-mono text-xs md:text-sm flex items-center gap-2 flex-1 min-w-0",children:[g.jsx("span",{className:"tech-stack-modal-prompt",children:"~/tech-stack $"}),g.jsx("input",{type:"text",value:i,onChange:l=>r(l.target.value),onKeyDown:l=>{l.key==="Enter"&&i.trim()==="cd .."&&(r(""),t())},className:"tech-stack-modal-input bg-transparent border-none outline-none flex-1 focus:ring-0 min-w-0",placeholder:"type 'cd ..' to go back",autoFocus:!0})]})}),g.jsx("div",{className:"flex items-center gap-2 flex-shrink-0 ml-2",children:g.jsxs("button",{onClick:()=>{r(""),t()},className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-400 hover:text-white transition-colors",children:[g.jsx(zo,{size:14})," Back"]})})]}),g.jsx("div",{className:"tech-stack-modal-body p-6 md:p-8 space-y-8 bg-[#0a0a0a] max-h-[calc(90vh-80px)] overflow-y-auto custom-scrollbar",children:Object.entries(C_).map(([l,c])=>g.jsxs("div",{children:[g.jsx("h3",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4",children:l}),g.jsx("div",{className:"flex flex-wrap gap-2 md:gap-3",children:c.map(h=>g.jsx("span",{className:"px-3 md:px-4 py-1.5 md:py-2 bg-white/5 border border-white/10 rounded-lg text-xs md:text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors",children:h},h))})]},l))})]})})}):null,O2=({isOpen:o,onClose:t})=>{const[i,r]=ke.useState(!1);return o?g.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm resume-modal-overlay",onClick:t,children:g.jsx("div",{className:"relative w-full max-w-5xl h-[85vh]",onClick:l=>l.stopPropagation(),children:g.jsxs("div",{className:"resume-modal-window bg-[#0a0a0a] w-full h-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[g.jsxs("div",{className:"resume-modal-header flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a]",children:[g.jsx("p",{className:"resume-modal-title",children:"Résumé & contact"}),g.jsxs("div",{className:"flex items-center gap-4",children:[g.jsxs("a",{href:"/ayana-n-resume.pdf",download:!0,className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors",children:[g.jsx(Gd,{size:14})," Download PDF"]}),g.jsxs("button",{onClick:()=>{navigator.clipboard.writeText("work@ajenaration.com"),r(!0),setTimeout(()=>r(!1),2e3)},className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors",children:[i?g.jsx(Ky,{size:14}):g.jsx(sS,{size:14}),i?"Copied!":"Copy Email"]}),g.jsx("button",{onClick:t,className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white",children:g.jsx(Bo,{size:20})})]})]}),g.jsx("div",{className:"resume-modal-body flex-1 bg-[#1a1a1a] p-1 overflow-hidden",children:g.jsx("iframe",{src:"/ayana-n-resume.pdf",className:"w-full h-full rounded-lg bg-white",title:"Resume PDF"})})]})})}):null},z2=({project:o,isOpen:t,onClose:i})=>!t||!o?null:g.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm project-detail-modal-overlay",onClick:i,children:g.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:r=>r.stopPropagation(),children:g.jsxs("div",{className:"project-detail-modal-window bg-[#0a0a0a] w-full rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]",children:[g.jsx("button",{onClick:i,"aria-label":"Close project details",className:"absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white",children:g.jsx(Bo,{size:24})}),g.jsxs("div",{className:"project-detail-modal-image relative w-full h-48 overflow-hidden flex-shrink-0",children:[g.jsx("img",{src:o.image,alt:o.title,className:"w-full h-full object-cover"}),g.jsx("div",{className:"project-detail-modal-image-gradient absolute inset-0"})]}),g.jsxs("div",{className:"p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1",children:[g.jsxs("div",{children:[g.jsx("h1",{className:"text-4xl font-bold mb-4",children:o.title}),g.jsx("p",{className:"text-lg text-gray-300 leading-relaxed",children:o.description})]}),g.jsxs("div",{children:[g.jsx("h2",{className:"text-xl font-bold text-cyan-400 mb-4",children:"Technologies Used"}),g.jsx("div",{className:"flex flex-wrap gap-3",children:o.tags.map(r=>g.jsxs("span",{className:"px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors flex items-center gap-2",children:[g.jsx(LS,{size:14}),r]},r))})]}),g.jsxs("div",{className:"pt-6 border-t border-white/10",children:[g.jsx("h2",{className:"text-xl font-bold text-cyan-400 mb-4",children:"Explore Project"}),g.jsxs("div",{className:"flex flex-wrap gap-3",children:[o.link&&g.jsxs("a",{href:o.link,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all",children:[g.jsx(b_,{size:20})," View Repository"]}),o.demoUrl&&g.jsxs("a",{href:o.demoUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all",children:[g.jsx(Lo,{size:20})," Open Interactive Demo"]}),!o.link&&!o.demoUrl&&g.jsx("p",{className:"text-gray-400",children:"No public repository or demo is available for this project."})]})]})]})]})})}),P2=({post:o,isOpen:t,onClose:i})=>!t||!o?null:g.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm blog-detail-modal-overlay",onClick:i,children:g.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:r=>r.stopPropagation(),children:g.jsxs("div",{className:"blog-detail-modal-window bg-[#0a0a0a] w-full rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]",children:[g.jsx("button",{onClick:i,className:"absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white",children:g.jsx(Bo,{size:24})}),g.jsx("div",{className:"blog-detail-modal-header p-8 border-b border-white/10 flex-shrink-0",children:g.jsxs("div",{className:"space-y-4",children:[g.jsxs("div",{className:"flex flex-wrap gap-4 text-sm text-gray-400",children:[g.jsxs("div",{className:"flex items-center gap-2",children:[g.jsx(Wy,{size:16,className:"text-cyan-400"}),o.date]}),g.jsxs("div",{className:"flex items-center gap-2",children:[g.jsx(iS,{size:16,className:"text-cyan-400"}),o.readTime]}),g.jsxs("div",{className:"flex items-center gap-2",children:[g.jsx(PS,{size:16,className:"text-cyan-400"}),o.platform]})]}),g.jsx("h1",{className:"text-4xl font-bold leading-tight",children:o.title}),g.jsx("p",{className:"text-lg text-gray-300 leading-relaxed",children:o.excerpt})]})}),g.jsxs("div",{className:"p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1",children:[g.jsxs("section",{className:"space-y-4",children:[g.jsx("h2",{className:"text-2xl font-bold text-cyan-400",children:"Key Insights"}),g.jsxs("div",{className:"space-y-4 text-gray-300 leading-relaxed",children:[g.jsx("p",{children:"This article explores important aspects of modern development and technology trends. Whether you're a seasoned engineer or just starting your journey, there are valuable takeaways here."}),g.jsx("p",{children:"Throughout this piece, we delve into practical applications, real-world challenges, and innovative solutions that can help you stay ahead in the rapidly evolving tech landscape."}),g.jsx("p",{children:"The intersection of technology and human creativity is where the most exciting innovations happen. This article attempts to bridge that gap and provide actionable insights."})]})]}),g.jsxs("section",{className:"space-y-4",children:[g.jsx("h2",{className:"text-2xl font-bold text-cyan-400",children:"Topics Covered"}),g.jsxs("ul",{className:"space-y-3 text-gray-300",children:[g.jsxs("li",{className:"flex gap-3",children:[g.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),g.jsx("span",{children:"Understanding the fundamentals and core concepts"})]}),g.jsxs("li",{className:"flex gap-3",children:[g.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),g.jsx("span",{children:"Practical implementation strategies and best practices"})]}),g.jsxs("li",{className:"flex gap-3",children:[g.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),g.jsx("span",{children:"Real-world case studies and use cases"})]}),g.jsxs("li",{className:"flex gap-3",children:[g.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),g.jsx("span",{children:"Future trends and emerging technologies"})]}),g.jsxs("li",{className:"flex gap-3",children:[g.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),g.jsx("span",{children:"Resources and tools for further learning"})]})]})]}),g.jsxs("section",{className:"space-y-4 p-6 bg-white/5 border border-white/10 rounded-lg",children:[g.jsx("h2",{className:"text-xl font-bold text-cyan-400",children:"Main Takeaway"}),g.jsx("p",{className:"text-gray-300 leading-relaxed",children:"The key to success in technology is continuous learning and adaptation. By understanding these concepts and applying them thoughtfully to your projects, you can build more robust, scalable, and user-friendly solutions."})]}),g.jsx("div",{className:"pt-6 border-t border-white/10",children:g.jsxs("a",{href:o.url||"#",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all",children:[g.jsx(Lo,{size:20}),"Read Full Article on ",o.platform]})})]})]})})}),B2=()=>{const{getInitialView:o,navigateTo:t}=na(),[i,r]=ke.useState(o()),[l,c]=ke.useState(!1),[h,d]=ke.useState(!1),[m,p]=ke.useState(!1),[_,y]=ke.useState(null),[S,b]=ke.useState(null),[A,T]=ke.useState("");ke.useEffect(()=>{const R=()=>{r(o())};return window.addEventListener("popstate",R),()=>window.removeEventListener("popstate",R)},[o]);const M=R=>{r(R),t(R)},x=()=>{new Audio(N_).play()},B=i==="atom"||i==="visualizer";return g.jsxs("div",{className:B?"site-shell min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-cyan-500 selection:text-white":"site-shell editorial-home min-h-screen",children:[i==="atom"?g.jsx(g2,{}):i==="visualizer"?g.jsx(D2,{}):g.jsx(g.Fragment,{children:g.jsxs("div",{className:"relative z-10",children:[g.jsx(HS,{currentView:i,onOpenResume:()=>p(!0)}),i==="home"&&g.jsx(KS,{onOpenAboutModal:()=>c(!0),onOpenProjectDetail:y,onOpenBlogDetail:b}),i==="about"&&g.jsx(QS,{onNavigate:M}),i==="work"&&g.jsx(eM,{onOpenProjectDetail:y,onOpenBlogDetail:b}),i==="sponsorship"&&g.jsx($S,{onNavigate:M}),i==="resources"&&g.jsx(nM,{}),g.jsx(GS,{})]})}),g.jsx(L2,{isOpen:l,onClose:()=>c(!1),onOpenTechStack:()=>{c(!1),d(!0)},onPlayNameAudio:x}),g.jsx(U2,{isOpen:h,onClose:()=>{d(!1),c(!0)},terminalInput:A,setTerminalInput:T}),g.jsx(O2,{isOpen:m,onClose:()=>p(!1)}),g.jsx(z2,{project:_,isOpen:!!_,onClose:()=>y(null)}),g.jsx(P2,{post:S,isOpen:!!S,onClose:()=>b(null)})]})};wy.createRoot(document.getElementById("root")).render(g.jsx(v_.StrictMode,{children:g.jsx(B2,{})}));
