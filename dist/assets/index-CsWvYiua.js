(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function __(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Vf={exports:{}},Mo={};var Dg;function gy(){if(Dg)return Mo;Dg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:c}}return Mo.Fragment=t,Mo.jsx=i,Mo.jsxs=i,Mo}var Lg;function _y(){return Lg||(Lg=1,Vf.exports=gy()),Vf.exports}var y=_y(),jf={exports:{}},nt={};var Ng;function vy(){if(Ng)return nt;Ng=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),S=Symbol.iterator;function b(L){return L===null||typeof L!="object"?null:(L=S&&L[S]||L["@@iterator"],typeof L=="function"?L:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function v(L,F,H){this.props=L,this.context=F,this.refs=M,this.updater=H||A}v.prototype.isReactComponent={},v.prototype.setState=function(L,F){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,F,"setState")},v.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function P(){}P.prototype=v.prototype;function R(L,F,H){this.props=L,this.context=F,this.refs=M,this.updater=H||A}var z=R.prototype=new P;z.constructor=R,T(z,v.prototype),z.isPureReactComponent=!0;var q=Array.isArray;function V(){}var B={H:null,A:null,T:null,S:null},ge=Object.prototype.hasOwnProperty;function D(L,F,H){var Y=H.ref;return{$$typeof:o,type:L,key:F,ref:Y!==void 0?Y:null,props:H}}function U(L,F){return D(L.type,F,L.props)}function fe(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function he(L){var F={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(H){return F[H]})}var Me=/\/+/g;function j(L,F){return typeof L=="object"&&L!==null&&L.key!=null?he(""+L.key):F.toString(36)}function ne(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(V,V):(L.status="pending",L.then(function(F){L.status==="pending"&&(L.status="fulfilled",L.value=F)},function(F){L.status==="pending"&&(L.status="rejected",L.reason=F)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function O(L,F,H,Y,ue){var Se=typeof L;(Se==="undefined"||Se==="boolean")&&(L=null);var be=!1;if(L===null)be=!0;else switch(Se){case"bigint":case"string":case"number":be=!0;break;case"object":switch(L.$$typeof){case o:case t:be=!0;break;case g:return be=L._init,O(be(L._payload),F,H,Y,ue)}}if(be)return ue=ue(L),be=Y===""?"."+j(L,0):Y,q(ue)?(H="",be!=null&&(H=be.replace(Me,"$&/")+"/"),O(ue,F,H,"",function(We){return We})):ue!=null&&(fe(ue)&&(ue=U(ue,H+(ue.key==null||L&&L.key===ue.key?"":(""+ue.key).replace(Me,"$&/")+"/")+be)),F.push(ue)),1;be=0;var Fe=Y===""?".":Y+":";if(q(L))for(var Oe=0;Oe<L.length;Oe++)Y=L[Oe],Se=Fe+j(Y,Oe),be+=O(Y,F,H,Se,ue);else if(Oe=b(L),typeof Oe=="function")for(L=Oe.call(L),Oe=0;!(Y=L.next()).done;)Y=Y.value,Se=Fe+j(Y,Oe++),be+=O(Y,F,H,Se,ue);else if(Se==="object"){if(typeof L.then=="function")return O(ne(L),F,H,Y,ue);throw F=String(L),Error("Objects are not valid as a React child (found: "+(F==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":F)+"). If you meant to render a collection of children, use an array instead.")}return be}function W(L,F,H){if(L==null)return L;var Y=[],ue=0;return O(L,Y,"","",function(Se){return F.call(H,Se,ue++)}),Y}function J(L){if(L._status===-1){var F=L._result;F=F(),F.then(function(H){(L._status===0||L._status===-1)&&(L._status=1,L._result=H)},function(H){(L._status===0||L._status===-1)&&(L._status=2,L._result=H)}),L._status===-1&&(L._status=0,L._result=F)}if(L._status===1)return L._result.default;throw L._result}var $=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var F=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(F))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)},ce={map:W,forEach:function(L,F,H){W(L,function(){F.apply(this,arguments)},H)},count:function(L){var F=0;return W(L,function(){F++}),F},toArray:function(L){return W(L,function(F){return F})||[]},only:function(L){if(!fe(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return nt.Activity=x,nt.Children=ce,nt.Component=v,nt.Fragment=i,nt.Profiler=l,nt.PureComponent=R,nt.StrictMode=r,nt.Suspense=p,nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,nt.__COMPILER_RUNTIME={__proto__:null,c:function(L){return B.H.useMemoCache(L)}},nt.cache=function(L){return function(){return L.apply(null,arguments)}},nt.cacheSignal=function(){return null},nt.cloneElement=function(L,F,H){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var Y=T({},L.props),ue=L.key;if(F!=null)for(Se in F.key!==void 0&&(ue=""+F.key),F)!ge.call(F,Se)||Se==="key"||Se==="__self"||Se==="__source"||Se==="ref"&&F.ref===void 0||(Y[Se]=F[Se]);var Se=arguments.length-2;if(Se===1)Y.children=H;else if(1<Se){for(var be=Array(Se),Fe=0;Fe<Se;Fe++)be[Fe]=arguments[Fe+2];Y.children=be}return D(L.type,ue,Y)},nt.createContext=function(L){return L={$$typeof:h,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:c,_context:L},L},nt.createElement=function(L,F,H){var Y,ue={},Se=null;if(F!=null)for(Y in F.key!==void 0&&(Se=""+F.key),F)ge.call(F,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(ue[Y]=F[Y]);var be=arguments.length-2;if(be===1)ue.children=H;else if(1<be){for(var Fe=Array(be),Oe=0;Oe<be;Oe++)Fe[Oe]=arguments[Oe+2];ue.children=Fe}if(L&&L.defaultProps)for(Y in be=L.defaultProps,be)ue[Y]===void 0&&(ue[Y]=be[Y]);return D(L,Se,ue)},nt.createRef=function(){return{current:null}},nt.forwardRef=function(L){return{$$typeof:d,render:L}},nt.isValidElement=fe,nt.lazy=function(L){return{$$typeof:g,_payload:{_status:-1,_result:L},_init:J}},nt.memo=function(L,F){return{$$typeof:m,type:L,compare:F===void 0?null:F}},nt.startTransition=function(L){var F=B.T,H={};B.T=H;try{var Y=L(),ue=B.S;ue!==null&&ue(H,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(V,$)}catch(Se){$(Se)}finally{F!==null&&H.types!==null&&(F.types=H.types),B.T=F}},nt.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},nt.use=function(L){return B.H.use(L)},nt.useActionState=function(L,F,H){return B.H.useActionState(L,F,H)},nt.useCallback=function(L,F){return B.H.useCallback(L,F)},nt.useContext=function(L){return B.H.useContext(L)},nt.useDebugValue=function(){},nt.useDeferredValue=function(L,F){return B.H.useDeferredValue(L,F)},nt.useEffect=function(L,F){return B.H.useEffect(L,F)},nt.useEffectEvent=function(L){return B.H.useEffectEvent(L)},nt.useId=function(){return B.H.useId()},nt.useImperativeHandle=function(L,F,H){return B.H.useImperativeHandle(L,F,H)},nt.useInsertionEffect=function(L,F){return B.H.useInsertionEffect(L,F)},nt.useLayoutEffect=function(L,F){return B.H.useLayoutEffect(L,F)},nt.useMemo=function(L,F){return B.H.useMemo(L,F)},nt.useOptimistic=function(L,F){return B.H.useOptimistic(L,F)},nt.useReducer=function(L,F,H){return B.H.useReducer(L,F,H)},nt.useRef=function(L){return B.H.useRef(L)},nt.useState=function(L){return B.H.useState(L)},nt.useSyncExternalStore=function(L,F,H){return B.H.useSyncExternalStore(L,F,H)},nt.useTransition=function(){return B.H.useTransition()},nt.version="19.2.4",nt}var Ug;function Fd(){return Ug||(Ug=1,jf.exports=vy()),jf.exports}var Je=Fd();const v_=__(Je);var Xf={exports:{}},bo={},Wf={exports:{}},qf={};var Og;function xy(){return Og||(Og=1,(function(o){function t(O,W){var J=O.length;O.push(W);e:for(;0<J;){var $=J-1>>>1,ce=O[$];if(0<l(ce,W))O[$]=W,O[J]=ce,J=$;else break e}}function i(O){return O.length===0?null:O[0]}function r(O){if(O.length===0)return null;var W=O[0],J=O.pop();if(J!==W){O[0]=J;e:for(var $=0,ce=O.length,L=ce>>>1;$<L;){var F=2*($+1)-1,H=O[F],Y=F+1,ue=O[Y];if(0>l(H,J))Y<ce&&0>l(ue,H)?(O[$]=ue,O[Y]=J,$=Y):(O[$]=H,O[F]=J,$=F);else if(Y<ce&&0>l(ue,J))O[$]=ue,O[Y]=J,$=Y;else break e}}return W}function l(O,W){var J=O.sortIndex-W.sortIndex;return J!==0?J:O.id-W.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],g=1,x=null,S=3,b=!1,A=!1,T=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function z(O){for(var W=i(m);W!==null;){if(W.callback===null)r(m);else if(W.startTime<=O)r(m),W.sortIndex=W.expirationTime,t(p,W);else break;W=i(m)}}function q(O){if(T=!1,z(O),!A)if(i(p)!==null)A=!0,V||(V=!0,he());else{var W=i(m);W!==null&&ne(q,W.startTime-O)}}var V=!1,B=-1,ge=5,D=-1;function U(){return M?!0:!(o.unstable_now()-D<ge)}function fe(){if(M=!1,V){var O=o.unstable_now();D=O;var W=!0;try{e:{A=!1,T&&(T=!1,P(B),B=-1),b=!0;var J=S;try{t:{for(z(O),x=i(p);x!==null&&!(x.expirationTime>O&&U());){var $=x.callback;if(typeof $=="function"){x.callback=null,S=x.priorityLevel;var ce=$(x.expirationTime<=O);if(O=o.unstable_now(),typeof ce=="function"){x.callback=ce,z(O),W=!0;break t}x===i(p)&&r(p),z(O)}else r(p);x=i(p)}if(x!==null)W=!0;else{var L=i(m);L!==null&&ne(q,L.startTime-O),W=!1}}break e}finally{x=null,S=J,b=!1}W=void 0}}finally{W?he():V=!1}}}var he;if(typeof R=="function")he=function(){R(fe)};else if(typeof MessageChannel<"u"){var Me=new MessageChannel,j=Me.port2;Me.port1.onmessage=fe,he=function(){j.postMessage(null)}}else he=function(){v(fe,0)};function ne(O,W){B=v(function(){O(o.unstable_now())},W)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(O){O.callback=null},o.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ge=0<O?Math.floor(1e3/O):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(O){switch(S){case 1:case 2:case 3:var W=3;break;default:W=S}var J=S;S=W;try{return O()}finally{S=J}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(O,W){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var J=S;S=O;try{return W()}finally{S=J}},o.unstable_scheduleCallback=function(O,W,J){var $=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?$+J:$):J=$,O){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=J+ce,O={id:g++,callback:W,priorityLevel:O,startTime:J,expirationTime:ce,sortIndex:-1},J>$?(O.sortIndex=J,t(m,O),i(p)===null&&O===i(m)&&(T?(P(B),B=-1):T=!0,ne(q,J-$))):(O.sortIndex=ce,t(p,O),A||b||(A=!0,V||(V=!0,he()))),O},o.unstable_shouldYield=U,o.unstable_wrapCallback=function(O){var W=S;return function(){var J=S;S=W;try{return O.apply(this,arguments)}finally{S=J}}}})(qf)),qf}var zg;function yy(){return zg||(zg=1,Wf.exports=xy()),Wf.exports}var Yf={exports:{}},En={};var Pg;function Sy(){if(Pg)return En;Pg=1;var o=Fd();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:""+x,children:p,containerInfo:m,implementation:g}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return En.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,En.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},En.flushSync=function(p){var m=h.T,g=r.p;try{if(h.T=null,r.p=2,p)return p()}finally{h.T=m,r.p=g,r.d.f()}},En.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(p,m))},En.prefetchDNS=function(p){typeof p=="string"&&r.d.D(p)},En.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,x=d(g,m.crossOrigin),S=typeof m.integrity=="string"?m.integrity:void 0,b=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?r.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:x,integrity:S,fetchPriority:b}):g==="script"&&r.d.X(p,{crossOrigin:x,integrity:S,fetchPriority:b,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},En.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=d(m.as,m.crossOrigin);r.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(p)},En.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,x=d(g,m.crossOrigin);r.d.L(p,g,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},En.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=d(m.as,m.crossOrigin);r.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(p)},En.requestFormReset=function(p){r.d.r(p)},En.unstable_batchedUpdates=function(p,m){return p(m)},En.useFormState=function(p,m,g){return h.H.useFormState(p,m,g)},En.useFormStatus=function(){return h.H.useHostTransitionStatus()},En.version="19.2.4",En}var Bg;function My(){if(Bg)return Yf.exports;Bg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Yf.exports=Sy(),Yf.exports}var Ig;function by(){if(Ig)return bo;Ig=1;var o=yy(),t=Fd(),i=My();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(r(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===s)return p(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var _=!1,E=u.child;E;){if(E===a){_=!0,a=u,s=f;break}if(E===s){_=!0,s=u,a=f;break}E=E.sibling}if(!_){for(E=f.child;E;){if(E===a){_=!0,a=f,s=u;break}if(E===s){_=!0,s=f,a=u;break}E=E.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var x=Object.assign,S=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),P=Symbol.for("react.consumer"),R=Symbol.for("react.context"),z=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),U=Symbol.for("react.memo_cache_sentinel"),fe=Symbol.iterator;function he(e){return e===null||typeof e!="object"?null:(e=fe&&e[fe]||e["@@iterator"],typeof e=="function"?e:null)}var Me=Symbol.for("react.client.reference");function j(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Me?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case v:return"Profiler";case M:return"StrictMode";case q:return"Suspense";case V:return"SuspenseList";case D:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case A:return"Portal";case R:return e.displayName||"Context";case P:return(e._context.displayName||"Context")+".Consumer";case z:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return n=e.displayName||null,n!==null?n:j(e.type)||"Memo";case ge:n=e._payload,e=e._init;try{return j(e(n))}catch{}}return null}var ne=Array.isArray,O=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J={pending:!1,data:null,method:null,action:null},$=[],ce=-1;function L(e){return{current:e}}function F(e){0>ce||(e.current=$[ce],$[ce]=null,ce--)}function H(e,n){ce++,$[ce]=e.current,e.current=n}var Y=L(null),ue=L(null),Se=L(null),be=L(null);function Fe(e,n){switch(H(Se,n),H(ue,e),H(Y,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?$m(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=$m(n),e=eg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}F(Y),H(Y,e)}function Oe(){F(Y),F(ue),F(Se)}function We(e){e.memoizedState!==null&&H(be,e);var n=Y.current,a=eg(n,e.type);n!==a&&(H(ue,e),H(Y,a))}function ft(e){ue.current===e&&(F(Y),F(ue)),be.current===e&&(F(be),vo._currentValue=J)}var ie,dn;function He(e){if(ie===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ie=n&&n[1]||"",dn=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ie+e+dn}var $e=!1;function Be(e,n){if(!e||$e)return"";$e=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var me=function(){throw Error()};if(Object.defineProperty(me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(me,[])}catch(le){var te=le}Reflect.construct(e,[],me)}else{try{me.call()}catch(le){te=le}e.call(me.prototype)}}else{try{throw Error()}catch(le){te=le}(me=e())&&typeof me.catch=="function"&&me.catch(function(){})}}catch(le){if(le&&te&&typeof le.stack=="string")return[le.stack,te.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),_=f[0],E=f[1];if(_&&E){var I=_.split(`
`),Q=E.split(`
`);for(u=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(s===I.length||u===Q.length)for(s=I.length-1,u=Q.length-1;1<=s&&0<=u&&I[s]!==Q[u];)u--;for(;1<=s&&0<=u;s--,u--)if(I[s]!==Q[u]){if(s!==1||u!==1)do if(s--,u--,0>u||I[s]!==Q[u]){var de=`
`+I[s].replace(" at new "," at ");return e.displayName&&de.includes("<anonymous>")&&(de=de.replace("<anonymous>",e.displayName)),de}while(1<=s&&0<=u);break}}}finally{$e=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?He(a):""}function Ft(e,n){switch(e.tag){case 26:case 27:case 5:return He(e.type);case 16:return He("Lazy");case 13:return e.child!==n&&n!==null?He("Suspense Fallback"):He("Suspense");case 19:return He("SuspenseList");case 0:case 15:return Be(e.type,!1);case 11:return Be(e.type.render,!1);case 1:return Be(e.type,!0);case 31:return He("Activity");default:return""}}function it(e){try{var n="",a=null;do n+=Ft(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var N=Object.prototype.hasOwnProperty,w=o.unstable_scheduleCallback,re=o.unstable_cancelCallback,ye=o.unstable_shouldYield,xe=o.unstable_requestPaint,_e=o.unstable_now,Ge=o.unstable_getCurrentPriorityLevel,Re=o.unstable_ImmediatePriority,Ue=o.unstable_UserBlockingPriority,qe=o.unstable_NormalPriority,rt=o.unstable_LowPriority,ve=o.unstable_IdlePriority,Tt=o.log,ut=o.unstable_setDisableYieldValue,Qe=null,Le=null;function De(e){if(typeof Tt=="function"&&ut(e),Le&&typeof Le.setStrictMode=="function")try{Le.setStrictMode(Qe,e)}catch{}}var je=Math.clz32?Math.clz32:ot,St=Math.log,Vt=Math.LN2;function ot(e){return e>>>=0,e===0?32:31-(St(e)/Vt|0)|0}var Ee=256,G=262144,we=4194304;function Te(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ze(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var u=0,f=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var E=s&134217727;return E!==0?(s=E&~f,s!==0?u=Te(s):(_&=E,_!==0?u=Te(_):a||(a=E&~e,a!==0&&(u=Te(a))))):(E=s&~f,E!==0?u=Te(E):_!==0?u=Te(_):a||(a=s&~e,a!==0&&(u=Te(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function ke(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Dt(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function At(){var e=we;return we<<=1,(we&62914560)===0&&(we=4194304),e}function Wt(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Zt(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Lt(e,n,a,s,u,f){var _=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var E=e.entanglements,I=e.expirationTimes,Q=e.hiddenUpdates;for(a=_&~a;0<a;){var de=31-je(a),me=1<<de;E[de]=0,I[de]=-1;var te=Q[de];if(te!==null)for(Q[de]=null,de=0;de<te.length;de++){var le=te[de];le!==null&&(le.lane&=-536870913)}a&=~me}s!==0&&hn(e,s,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(_&~n))}function hn(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-je(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function kn(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-je(a),u=1<<s;u&n|e[s]&n&&(e[s]|=n),a&=~u}}function ws(e,n){var a=n&-n;return a=(a&42)!==0?1:Rs(a),(a&(e.suspendedLanes|n))!==0?0:a}function Rs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ia(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Cs(){var e=W.p;return e!==0?e:(e=window.event,e===void 0?32:bg(e.type))}function ja(e,n){var a=W.p;try{return W.p=e,n()}finally{W.p=a}}var hi=Math.random().toString(36).slice(2),$t="__reactFiber$"+hi,Mn="__reactProps$"+hi,aa="__reactContainer$"+hi,Ds="__reactEvents$"+hi,C="__reactListeners$"+hi,Z="__reactHandles$"+hi,se="__reactResources$"+hi,oe="__reactMarker$"+hi;function ae(e){delete e[$t],delete e[Mn],delete e[Ds],delete e[C],delete e[Z]}function Ce(e){var n=e[$t];if(n)return n;for(var a=e.parentNode;a;){if(n=a[aa]||a[$t]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=og(e);e!==null;){if(a=e[$t])return a;e=og(e)}return n}e=a,a=e.parentNode}return null}function ze(e){if(e=e[$t]||e[aa]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Xe(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function Ye(e){var n=e[se];return n||(n=e[se]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ie(e){e[oe]=!0}var et=new Set,tt={};function wt(e,n){en(e,n),en(e+"Capture",n)}function en(e,n){for(tt[e]=n,e=0;e<n.length;e++)et.add(n[e])}var tn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ei={},It={};function lt(e){return N.call(It,e)?!0:N.call(ei,e)?!1:tn.test(e)?It[e]=!0:(ei[e]=!0,!1)}function ra(e,n,a){if(lt(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Pt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function gn(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+s)}}function wn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function sa(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ls(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function nn(e){if(!e._valueTracker){var n=sa(e)?"checked":"value";e._valueTracker=Ls(e,n,""+e[n])}}function bi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=sa(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}function oa(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Nn=/[\n"\\]/g;function bn(e){return e.replace(Nn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ns(e,n,a,s,u,f,_,E){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),n!=null?_==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+wn(n)):e.value!==""+wn(n)&&(e.value=""+wn(n)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),n!=null?Bc(e,_,wn(n)):a!=null?Bc(e,_,wn(a)):s!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.name=""+wn(E):e.removeAttribute("name")}function Us(e,n,a,s,u,f,_,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){nn(e);return}a=a!=null?""+wn(a):"",n=n!=null?""+wn(n):a,E||n===e.value||(e.value=n),e.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=E?e.checked:!!s,e.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),nn(e)}function Bc(e,n,a){n==="number"&&oa(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Mr(e,n,a,s){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&s&&(e[a].defaultSelected=!0)}else{for(a=""+wn(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,s&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Yd(e,n,a){if(n!=null&&(n=""+wn(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+wn(a):""}function Zd(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(ne(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=wn(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),nn(e)}function br(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var fv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Kd(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||fv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Qd(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&Kd(e,u,s)}else for(var f in n)n.hasOwnProperty(f)&&Kd(e,f,n[f])}function Ic(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),hv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Go(e){return hv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ci(){}var Fc=null;function Hc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Er=null,Tr=null;function Jd(e){var n=ze(e);if(n&&(e=n.stateNode)){var a=e[Mn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Ns(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var u=s[Mn]||null;if(!u)throw Error(r(90));Ns(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&bi(s)}break e;case"textarea":Yd(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Mr(e,!!a.multiple,n,!1)}}}var Gc=!1;function $d(e,n,a){if(Gc)return e(n,a);Gc=!0;try{var s=e(n);return s}finally{if(Gc=!1,(Er!==null||Tr!==null)&&(Rl(),Er&&(n=Er,e=Tr,Tr=Er=null,Jd(n),e)))for(n=0;n<e.length;n++)Jd(e[n])}}function Os(e,n){var a=e.stateNode;if(a===null)return null;var s=a[Mn]||null;if(s===null)return null;a=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Di=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kc=!1;if(Di)try{var zs={};Object.defineProperty(zs,"passive",{get:function(){kc=!0}}),window.addEventListener("test",zs,zs),window.removeEventListener("test",zs,zs)}catch{kc=!1}var la=null,Vc=null,ko=null;function eh(){if(ko)return ko;var e,n=Vc,a=n.length,s,u="value"in la?la.value:la.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var _=a-e;for(s=1;s<=_&&n[a-s]===u[f-s];s++);return ko=u.slice(e,1<s?1-s:void 0)}function Vo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function jo(){return!0}function th(){return!1}function Un(e){function n(a,s,u,f,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var E in e)e.hasOwnProperty(E)&&(a=e[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?jo:th,this.isPropagationStopped=th,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=jo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=jo)},persist:function(){},isPersistent:jo}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xo=Un(Xa),Ps=x({},Xa,{view:0,detail:0}),pv=Un(Ps),jc,Xc,Bs,Wo=x({},Ps,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Bs&&(Bs&&e.type==="mousemove"?(jc=e.screenX-Bs.screenX,Xc=e.screenY-Bs.screenY):Xc=jc=0,Bs=e),jc)},movementY:function(e){return"movementY"in e?e.movementY:Xc}}),nh=Un(Wo),mv=x({},Wo,{dataTransfer:0}),gv=Un(mv),_v=x({},Ps,{relatedTarget:0}),Wc=Un(_v),vv=x({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),xv=Un(vv),yv=x({},Xa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Sv=Un(yv),Mv=x({},Xa,{data:0}),ih=Un(Mv),bv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ev={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Tv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Av(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Tv[e])?!!n[e]:!1}function qc(){return Av}var wv=x({},Ps,{key:function(e){if(e.key){var n=bv[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Vo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ev[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qc,charCode:function(e){return e.type==="keypress"?Vo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Vo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Rv=Un(wv),Cv=x({},Wo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ah=Un(Cv),Dv=x({},Ps,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qc}),Lv=Un(Dv),Nv=x({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Uv=Un(Nv),Ov=x({},Wo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zv=Un(Ov),Pv=x({},Xa,{newState:0,oldState:0}),Bv=Un(Pv),Iv=[9,13,27,32],Yc=Di&&"CompositionEvent"in window,Is=null;Di&&"documentMode"in document&&(Is=document.documentMode);var Fv=Di&&"TextEvent"in window&&!Is,rh=Di&&(!Yc||Is&&8<Is&&11>=Is),sh=" ",oh=!1;function lh(e,n){switch(e){case"keyup":return Iv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ch(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ar=!1;function Hv(e,n){switch(e){case"compositionend":return ch(n);case"keypress":return n.which!==32?null:(oh=!0,sh);case"textInput":return e=n.data,e===sh&&oh?null:e;default:return null}}function Gv(e,n){if(Ar)return e==="compositionend"||!Yc&&lh(e,n)?(e=eh(),ko=Vc=la=null,Ar=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return rh&&n.locale!=="ko"?null:n.data;default:return null}}var kv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function uh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!kv[e.type]:n==="textarea"}function fh(e,n,a,s){Er?Tr?Tr.push(s):Tr=[s]:Er=s,n=zl(n,"onChange"),0<n.length&&(a=new Xo("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var Fs=null,Hs=null;function Vv(e){qm(e,0)}function qo(e){var n=Xe(e);if(bi(n))return e}function dh(e,n){if(e==="change")return n}var hh=!1;if(Di){var Zc;if(Di){var Kc="oninput"in document;if(!Kc){var ph=document.createElement("div");ph.setAttribute("oninput","return;"),Kc=typeof ph.oninput=="function"}Zc=Kc}else Zc=!1;hh=Zc&&(!document.documentMode||9<document.documentMode)}function mh(){Fs&&(Fs.detachEvent("onpropertychange",gh),Hs=Fs=null)}function gh(e){if(e.propertyName==="value"&&qo(Hs)){var n=[];fh(n,Hs,e,Hc(e)),$d(Vv,n)}}function jv(e,n,a){e==="focusin"?(mh(),Fs=n,Hs=a,Fs.attachEvent("onpropertychange",gh)):e==="focusout"&&mh()}function Xv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return qo(Hs)}function Wv(e,n){if(e==="click")return qo(n)}function qv(e,n){if(e==="input"||e==="change")return qo(n)}function Yv(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Vn=typeof Object.is=="function"?Object.is:Yv;function Gs(e,n){if(Vn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!N.call(n,u)||!Vn(e[u],n[u]))return!1}return!0}function _h(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vh(e,n){var a=_h(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=_h(a)}}function xh(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?xh(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function yh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=oa(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=oa(e.document)}return n}function Qc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Zv=Di&&"documentMode"in document&&11>=document.documentMode,wr=null,Jc=null,ks=null,$c=!1;function Sh(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$c||wr==null||wr!==oa(s)||(s=wr,"selectionStart"in s&&Qc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),ks&&Gs(ks,s)||(ks=s,s=zl(Jc,"onSelect"),0<s.length&&(n=new Xo("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=wr)))}function Wa(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Rr={animationend:Wa("Animation","AnimationEnd"),animationiteration:Wa("Animation","AnimationIteration"),animationstart:Wa("Animation","AnimationStart"),transitionrun:Wa("Transition","TransitionRun"),transitionstart:Wa("Transition","TransitionStart"),transitioncancel:Wa("Transition","TransitionCancel"),transitionend:Wa("Transition","TransitionEnd")},eu={},Mh={};Di&&(Mh=document.createElement("div").style,"AnimationEvent"in window||(delete Rr.animationend.animation,delete Rr.animationiteration.animation,delete Rr.animationstart.animation),"TransitionEvent"in window||delete Rr.transitionend.transition);function qa(e){if(eu[e])return eu[e];if(!Rr[e])return e;var n=Rr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Mh)return eu[e]=n[a];return e}var bh=qa("animationend"),Eh=qa("animationiteration"),Th=qa("animationstart"),Kv=qa("transitionrun"),Qv=qa("transitionstart"),Jv=qa("transitioncancel"),Ah=qa("transitionend"),wh=new Map,tu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");tu.push("scrollEnd");function pi(e,n){wh.set(e,n),wt(n,[e])}var Yo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ti=[],Cr=0,nu=0;function Zo(){for(var e=Cr,n=nu=Cr=0;n<e;){var a=ti[n];ti[n++]=null;var s=ti[n];ti[n++]=null;var u=ti[n];ti[n++]=null;var f=ti[n];if(ti[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}f!==0&&Rh(a,u,f)}}function Ko(e,n,a,s){ti[Cr++]=e,ti[Cr++]=n,ti[Cr++]=a,ti[Cr++]=s,nu|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function iu(e,n,a,s){return Ko(e,n,a,s),Qo(e)}function Ya(e,n){return Ko(e,null,null,n),Qo(e)}function Rh(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-je(a),e=f.hiddenUpdates,s=e[u],s===null?e[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function Qo(e){if(50<uo)throw uo=0,hf=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Dr={};function $v(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(e,n,a,s){return new $v(e,n,a,s)}function au(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Li(e,n){var a=e.alternate;return a===null?(a=jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Ch(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Jo(e,n,a,s,u,f){var _=0;if(s=e,typeof e=="function")au(e)&&(_=1);else if(typeof e=="string")_=ay(e,a,Y.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case D:return e=jn(31,a,n,u),e.elementType=D,e.lanes=f,e;case T:return Za(a.children,u,f,n);case M:_=8,u|=24;break;case v:return e=jn(12,a,n,u|2),e.elementType=v,e.lanes=f,e;case q:return e=jn(13,a,n,u),e.elementType=q,e.lanes=f,e;case V:return e=jn(19,a,n,u),e.elementType=V,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case R:_=10;break e;case P:_=9;break e;case z:_=11;break e;case B:_=14;break e;case ge:_=16,s=null;break e}_=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=jn(_,a,n,u),n.elementType=e,n.type=s,n.lanes=f,n}function Za(e,n,a,s){return e=jn(7,e,s,n),e.lanes=a,e}function ru(e,n,a){return e=jn(6,e,null,n),e.lanes=a,e}function Dh(e){var n=jn(18,null,null,0);return n.stateNode=e,n}function su(e,n,a){return n=jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Lh=new WeakMap;function ni(e,n){if(typeof e=="object"&&e!==null){var a=Lh.get(e);return a!==void 0?a:(n={value:e,source:n,stack:it(n)},Lh.set(e,n),n)}return{value:e,source:n,stack:it(n)}}var Lr=[],Nr=0,$o=null,Vs=0,ii=[],ai=0,ca=null,Ei=1,Ti="";function Ni(e,n){Lr[Nr++]=Vs,Lr[Nr++]=$o,$o=e,Vs=n}function Nh(e,n,a){ii[ai++]=Ei,ii[ai++]=Ti,ii[ai++]=ca,ca=e;var s=Ei;e=Ti;var u=32-je(s)-1;s&=~(1<<u),a+=1;var f=32-je(n)+u;if(30<f){var _=u-u%5;f=(s&(1<<_)-1).toString(32),s>>=_,u-=_,Ei=1<<32-je(n)+u|a<<u|s,Ti=f+e}else Ei=1<<f|a<<u|s,Ti=e}function ou(e){e.return!==null&&(Ni(e,1),Nh(e,1,0))}function lu(e){for(;e===$o;)$o=Lr[--Nr],Lr[Nr]=null,Vs=Lr[--Nr],Lr[Nr]=null;for(;e===ca;)ca=ii[--ai],ii[ai]=null,Ti=ii[--ai],ii[ai]=null,Ei=ii[--ai],ii[ai]=null}function Uh(e,n){ii[ai++]=Ei,ii[ai++]=Ti,ii[ai++]=ca,Ei=n.id,Ti=n.overflow,ca=e}var _n=null,Ht=null,vt=!1,ua=null,ri=!1,cu=Error(r(519));function fa(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw js(ni(n,e)),cu}function Oh(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[$t]=e,n[Mn]=s,a){case"dialog":pt("cancel",n),pt("close",n);break;case"iframe":case"object":case"embed":pt("load",n);break;case"video":case"audio":for(a=0;a<ho.length;a++)pt(ho[a],n);break;case"source":pt("error",n);break;case"img":case"image":case"link":pt("error",n),pt("load",n);break;case"details":pt("toggle",n);break;case"input":pt("invalid",n),Us(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":pt("invalid",n);break;case"textarea":pt("invalid",n),Zd(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Qm(n.textContent,a)?(s.popover!=null&&(pt("beforetoggle",n),pt("toggle",n)),s.onScroll!=null&&pt("scroll",n),s.onScrollEnd!=null&&pt("scrollend",n),s.onClick!=null&&(n.onclick=Ci),n=!0):n=!1,n||fa(e,!0)}function zh(e){for(_n=e.return;_n;)switch(_n.tag){case 5:case 31:case 13:ri=!1;return;case 27:case 3:ri=!0;return;default:_n=_n.return}}function Ur(e){if(e!==_n)return!1;if(!vt)return zh(e),vt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Rf(e.type,e.memoizedProps)),a=!a),a&&Ht&&fa(e),zh(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ht=sg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ht=sg(e)}else n===27?(n=Ht,Ta(e.type)?(e=Uf,Uf=null,Ht=e):Ht=n):Ht=_n?oi(e.stateNode.nextSibling):null;return!0}function Ka(){Ht=_n=null,vt=!1}function uu(){var e=ua;return e!==null&&(Bn===null?Bn=e:Bn.push.apply(Bn,e),ua=null),e}function js(e){ua===null?ua=[e]:ua.push(e)}var fu=L(null),Qa=null,Ui=null;function da(e,n,a){H(fu,n._currentValue),n._currentValue=a}function Oi(e){e._currentValue=fu.current,F(fu)}function du(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function hu(e,n,a,s){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;e:for(;f!==null;){var E=f;f=u;for(var I=0;I<n.length;I++)if(E.context===n[I]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),du(f.return,a,e),s||(_=null);break e}f=E.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),du(_,a,e),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===e){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Or(e,n,a,s){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var E=u.type;Vn(u.pendingProps.value,_.value)||(e!==null?e.push(E):e=[E])}}else if(u===be.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(vo):e=[vo])}u=u.return}e!==null&&hu(n,e,a,s),n.flags|=262144}function el(e){for(e=e.firstContext;e!==null;){if(!Vn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ja(e){Qa=e,Ui=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vn(e){return Ph(Qa,e)}function tl(e,n){return Qa===null&&Ja(e),Ph(e,n)}function Ph(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ui===null){if(e===null)throw Error(r(308));Ui=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ui=Ui.next=n;return a}var ex=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},tx=o.unstable_scheduleCallback,nx=o.unstable_NormalPriority,an={$$typeof:R,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pu(){return{controller:new ex,data:new Map,refCount:0}}function Xs(e){e.refCount--,e.refCount===0&&tx(nx,function(){e.controller.abort()})}var Ws=null,mu=0,zr=0,Pr=null;function ix(e,n){if(Ws===null){var a=Ws=[];mu=0,zr=xf(),Pr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return mu++,n.then(Bh,Bh),n}function Bh(){if(--mu===0&&Ws!==null){Pr!==null&&(Pr.status="fulfilled");var e=Ws;Ws=null,zr=0,Pr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ax(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Ih=O.S;O.S=function(e,n){Sm=_e(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ix(e,n),Ih!==null&&Ih(e,n)};var $a=L(null);function gu(){var e=$a.current;return e!==null?e:Bt.pooledCache}function nl(e,n){n===null?H($a,$a.current):H($a,n.pool)}function Fh(){var e=gu();return e===null?null:{parent:an._currentValue,pool:e}}var Br=Error(r(460)),_u=Error(r(474)),il=Error(r(542)),al={then:function(){}};function Hh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Gh(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Ci,Ci),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e;default:if(typeof n.status=="string")n.then(Ci,Ci);else{if(e=Bt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e}throw tr=n,Br}}function er(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(tr=a,Br):a}}var tr=null;function kh(){if(tr===null)throw Error(r(459));var e=tr;return tr=null,e}function Vh(e){if(e===Br||e===il)throw Error(r(483))}var Ir=null,qs=0;function rl(e){var n=qs;return qs+=1,Ir===null&&(Ir=[]),Gh(Ir,e,n)}function Ys(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function sl(e,n){throw n.$$typeof===S?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function jh(e){function n(X,k){if(e){var K=X.deletions;K===null?(X.deletions=[k],X.flags|=16):K.push(k)}}function a(X,k){if(!e)return null;for(;k!==null;)n(X,k),k=k.sibling;return null}function s(X){for(var k=new Map;X!==null;)X.key!==null?k.set(X.key,X):k.set(X.index,X),X=X.sibling;return k}function u(X,k){return X=Li(X,k),X.index=0,X.sibling=null,X}function f(X,k,K){return X.index=K,e?(K=X.alternate,K!==null?(K=K.index,K<k?(X.flags|=67108866,k):K):(X.flags|=67108866,k)):(X.flags|=1048576,k)}function _(X){return e&&X.alternate===null&&(X.flags|=67108866),X}function E(X,k,K,pe){return k===null||k.tag!==6?(k=ru(K,X.mode,pe),k.return=X,k):(k=u(k,K),k.return=X,k)}function I(X,k,K,pe){var Ve=K.type;return Ve===T?de(X,k,K.props.children,pe,K.key):k!==null&&(k.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===ge&&er(Ve)===k.type)?(k=u(k,K.props),Ys(k,K),k.return=X,k):(k=Jo(K.type,K.key,K.props,null,X.mode,pe),Ys(k,K),k.return=X,k)}function Q(X,k,K,pe){return k===null||k.tag!==4||k.stateNode.containerInfo!==K.containerInfo||k.stateNode.implementation!==K.implementation?(k=su(K,X.mode,pe),k.return=X,k):(k=u(k,K.children||[]),k.return=X,k)}function de(X,k,K,pe,Ve){return k===null||k.tag!==7?(k=Za(K,X.mode,pe,Ve),k.return=X,k):(k=u(k,K),k.return=X,k)}function me(X,k,K){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=ru(""+k,X.mode,K),k.return=X,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case b:return K=Jo(k.type,k.key,k.props,null,X.mode,K),Ys(K,k),K.return=X,K;case A:return k=su(k,X.mode,K),k.return=X,k;case ge:return k=er(k),me(X,k,K)}if(ne(k)||he(k))return k=Za(k,X.mode,K,null),k.return=X,k;if(typeof k.then=="function")return me(X,rl(k),K);if(k.$$typeof===R)return me(X,tl(X,k),K);sl(X,k)}return null}function te(X,k,K,pe){var Ve=k!==null?k.key:null;if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return Ve!==null?null:E(X,k,""+K,pe);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case b:return K.key===Ve?I(X,k,K,pe):null;case A:return K.key===Ve?Q(X,k,K,pe):null;case ge:return K=er(K),te(X,k,K,pe)}if(ne(K)||he(K))return Ve!==null?null:de(X,k,K,pe,null);if(typeof K.then=="function")return te(X,k,rl(K),pe);if(K.$$typeof===R)return te(X,k,tl(X,K),pe);sl(X,K)}return null}function le(X,k,K,pe,Ve){if(typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint")return X=X.get(K)||null,E(k,X,""+pe,Ve);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case b:return X=X.get(pe.key===null?K:pe.key)||null,I(k,X,pe,Ve);case A:return X=X.get(pe.key===null?K:pe.key)||null,Q(k,X,pe,Ve);case ge:return pe=er(pe),le(X,k,K,pe,Ve)}if(ne(pe)||he(pe))return X=X.get(K)||null,de(k,X,pe,Ve,null);if(typeof pe.then=="function")return le(X,k,K,rl(pe),Ve);if(pe.$$typeof===R)return le(X,k,K,tl(k,pe),Ve);sl(k,pe)}return null}function Ne(X,k,K,pe){for(var Ve=null,xt=null,Pe=k,st=k=0,gt=null;Pe!==null&&st<K.length;st++){Pe.index>st?(gt=Pe,Pe=null):gt=Pe.sibling;var yt=te(X,Pe,K[st],pe);if(yt===null){Pe===null&&(Pe=gt);break}e&&Pe&&yt.alternate===null&&n(X,Pe),k=f(yt,k,st),xt===null?Ve=yt:xt.sibling=yt,xt=yt,Pe=gt}if(st===K.length)return a(X,Pe),vt&&Ni(X,st),Ve;if(Pe===null){for(;st<K.length;st++)Pe=me(X,K[st],pe),Pe!==null&&(k=f(Pe,k,st),xt===null?Ve=Pe:xt.sibling=Pe,xt=Pe);return vt&&Ni(X,st),Ve}for(Pe=s(Pe);st<K.length;st++)gt=le(Pe,X,st,K[st],pe),gt!==null&&(e&&gt.alternate!==null&&Pe.delete(gt.key===null?st:gt.key),k=f(gt,k,st),xt===null?Ve=gt:xt.sibling=gt,xt=gt);return e&&Pe.forEach(function(Da){return n(X,Da)}),vt&&Ni(X,st),Ve}function Ke(X,k,K,pe){if(K==null)throw Error(r(151));for(var Ve=null,xt=null,Pe=k,st=k=0,gt=null,yt=K.next();Pe!==null&&!yt.done;st++,yt=K.next()){Pe.index>st?(gt=Pe,Pe=null):gt=Pe.sibling;var Da=te(X,Pe,yt.value,pe);if(Da===null){Pe===null&&(Pe=gt);break}e&&Pe&&Da.alternate===null&&n(X,Pe),k=f(Da,k,st),xt===null?Ve=Da:xt.sibling=Da,xt=Da,Pe=gt}if(yt.done)return a(X,Pe),vt&&Ni(X,st),Ve;if(Pe===null){for(;!yt.done;st++,yt=K.next())yt=me(X,yt.value,pe),yt!==null&&(k=f(yt,k,st),xt===null?Ve=yt:xt.sibling=yt,xt=yt);return vt&&Ni(X,st),Ve}for(Pe=s(Pe);!yt.done;st++,yt=K.next())yt=le(Pe,X,st,yt.value,pe),yt!==null&&(e&&yt.alternate!==null&&Pe.delete(yt.key===null?st:yt.key),k=f(yt,k,st),xt===null?Ve=yt:xt.sibling=yt,xt=yt);return e&&Pe.forEach(function(my){return n(X,my)}),vt&&Ni(X,st),Ve}function Ot(X,k,K,pe){if(typeof K=="object"&&K!==null&&K.type===T&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case b:e:{for(var Ve=K.key;k!==null;){if(k.key===Ve){if(Ve=K.type,Ve===T){if(k.tag===7){a(X,k.sibling),pe=u(k,K.props.children),pe.return=X,X=pe;break e}}else if(k.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===ge&&er(Ve)===k.type){a(X,k.sibling),pe=u(k,K.props),Ys(pe,K),pe.return=X,X=pe;break e}a(X,k);break}else n(X,k);k=k.sibling}K.type===T?(pe=Za(K.props.children,X.mode,pe,K.key),pe.return=X,X=pe):(pe=Jo(K.type,K.key,K.props,null,X.mode,pe),Ys(pe,K),pe.return=X,X=pe)}return _(X);case A:e:{for(Ve=K.key;k!==null;){if(k.key===Ve)if(k.tag===4&&k.stateNode.containerInfo===K.containerInfo&&k.stateNode.implementation===K.implementation){a(X,k.sibling),pe=u(k,K.children||[]),pe.return=X,X=pe;break e}else{a(X,k);break}else n(X,k);k=k.sibling}pe=su(K,X.mode,pe),pe.return=X,X=pe}return _(X);case ge:return K=er(K),Ot(X,k,K,pe)}if(ne(K))return Ne(X,k,K,pe);if(he(K)){if(Ve=he(K),typeof Ve!="function")throw Error(r(150));return K=Ve.call(K),Ke(X,k,K,pe)}if(typeof K.then=="function")return Ot(X,k,rl(K),pe);if(K.$$typeof===R)return Ot(X,k,tl(X,K),pe);sl(X,K)}return typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint"?(K=""+K,k!==null&&k.tag===6?(a(X,k.sibling),pe=u(k,K),pe.return=X,X=pe):(a(X,k),pe=ru(K,X.mode,pe),pe.return=X,X=pe),_(X)):a(X,k)}return function(X,k,K,pe){try{qs=0;var Ve=Ot(X,k,K,pe);return Ir=null,Ve}catch(Pe){if(Pe===Br||Pe===il)throw Pe;var xt=jn(29,Pe,null,X.mode);return xt.lanes=pe,xt.return=X,xt}}}var nr=jh(!0),Xh=jh(!1),ha=!1;function vu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ma(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Mt&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=Qo(e),Rh(e,null,a),n}return Ko(e,s,n,a),Qo(e)}function Zs(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,kn(e,a)}}function yu(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Su=!1;function Ks(){if(Su){var e=Pr;if(e!==null)throw e}}function Qs(e,n,a,s){Su=!1;var u=e.updateQueue;ha=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var I=E,Q=I.next;I.next=null,_===null?f=Q:_.next=Q,_=I;var de=e.alternate;de!==null&&(de=de.updateQueue,E=de.lastBaseUpdate,E!==_&&(E===null?de.firstBaseUpdate=Q:E.next=Q,de.lastBaseUpdate=I))}if(f!==null){var me=u.baseState;_=0,de=Q=I=null,E=f;do{var te=E.lane&-536870913,le=te!==E.lane;if(le?(mt&te)===te:(s&te)===te){te!==0&&te===zr&&(Su=!0),de!==null&&(de=de.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});e:{var Ne=e,Ke=E;te=n;var Ot=a;switch(Ke.tag){case 1:if(Ne=Ke.payload,typeof Ne=="function"){me=Ne.call(Ot,me,te);break e}me=Ne;break e;case 3:Ne.flags=Ne.flags&-65537|128;case 0:if(Ne=Ke.payload,te=typeof Ne=="function"?Ne.call(Ot,me,te):Ne,te==null)break e;me=x({},me,te);break e;case 2:ha=!0}}te=E.callback,te!==null&&(e.flags|=64,le&&(e.flags|=8192),le=u.callbacks,le===null?u.callbacks=[te]:le.push(te))}else le={lane:te,tag:E.tag,payload:E.payload,callback:E.callback,next:null},de===null?(Q=de=le,I=me):de=de.next=le,_|=te;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;le=E,E=le.next,le.next=null,u.lastBaseUpdate=le,u.shared.pending=null}}while(!0);de===null&&(I=me),u.baseState=I,u.firstBaseUpdate=Q,u.lastBaseUpdate=de,f===null&&(u.shared.lanes=0),ya|=_,e.lanes=_,e.memoizedState=me}}function Wh(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function qh(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Wh(a[e],n)}var Fr=L(null),ol=L(0);function Yh(e,n){e=Vi,H(ol,e),H(Fr,n),Vi=e|n.baseLanes}function Mu(){H(ol,Vi),H(Fr,Fr.current)}function bu(){Vi=ol.current,F(Fr),F(ol)}var Xn=L(null),si=null;function ga(e){var n=e.alternate;H(Kt,Kt.current&1),H(Xn,e),si===null&&(n===null||Fr.current!==null||n.memoizedState!==null)&&(si=e)}function Eu(e){H(Kt,Kt.current),H(Xn,e),si===null&&(si=e)}function Zh(e){e.tag===22?(H(Kt,Kt.current),H(Xn,e),si===null&&(si=e)):_a()}function _a(){H(Kt,Kt.current),H(Xn,Xn.current)}function Wn(e){F(Xn),si===e&&(si=null),F(Kt)}var Kt=L(0);function ll(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Lf(a)||Nf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var zi=0,at=null,Nt=null,rn=null,cl=!1,Hr=!1,ir=!1,ul=0,Js=0,Gr=null,rx=0;function qt(){throw Error(r(321))}function Tu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Vn(e[a],n[a]))return!1;return!0}function Au(e,n,a,s,u,f){return zi=f,at=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,O.H=e===null||e.memoizedState===null?Np:Gu,ir=!1,f=a(s,u),ir=!1,Hr&&(f=Qh(n,a,s,u)),Kh(e),f}function Kh(e){O.H=to;var n=Nt!==null&&Nt.next!==null;if(zi=0,rn=Nt=at=null,cl=!1,Js=0,Gr=null,n)throw Error(r(300));e===null||sn||(e=e.dependencies,e!==null&&el(e)&&(sn=!0))}function Qh(e,n,a,s){at=e;var u=0;do{if(Hr&&(Gr=null),Js=0,Hr=!1,25<=u)throw Error(r(301));if(u+=1,rn=Nt=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}O.H=Up,f=n(a,s)}while(Hr);return f}function sx(){var e=O.H,n=e.useState()[0];return n=typeof n.then=="function"?$s(n):n,e=e.useState()[0],(Nt!==null?Nt.memoizedState:null)!==e&&(at.flags|=1024),n}function wu(){var e=ul!==0;return ul=0,e}function Ru(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Cu(e){if(cl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}cl=!1}zi=0,rn=Nt=at=null,Hr=!1,Js=ul=0,Gr=null}function Rn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?at.memoizedState=rn=e:rn=rn.next=e,rn}function Qt(){if(Nt===null){var e=at.alternate;e=e!==null?e.memoizedState:null}else e=Nt.next;var n=rn===null?at.memoizedState:rn.next;if(n!==null)rn=n,Nt=e;else{if(e===null)throw at.alternate===null?Error(r(467)):Error(r(310));Nt=e,e={memoizedState:Nt.memoizedState,baseState:Nt.baseState,baseQueue:Nt.baseQueue,queue:Nt.queue,next:null},rn===null?at.memoizedState=rn=e:rn=rn.next=e}return rn}function fl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $s(e){var n=Js;return Js+=1,Gr===null&&(Gr=[]),e=Gh(Gr,e,n),n=at,(rn===null?n.memoizedState:rn.next)===null&&(n=n.alternate,O.H=n===null||n.memoizedState===null?Np:Gu),e}function dl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return $s(e);if(e.$$typeof===R)return vn(e)}throw Error(r(438,String(e)))}function Du(e){var n=null,a=at.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=at.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fl(),at.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=U;return n.index++,a}function Pi(e,n){return typeof n=="function"?n(e):n}function hl(e){var n=Qt();return Lu(n,Nt,e)}function Lu(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=e.baseQueue,f=s.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,s.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var E=_=null,I=null,Q=n,de=!1;do{var me=Q.lane&-536870913;if(me!==Q.lane?(mt&me)===me:(zi&me)===me){var te=Q.revertLane;if(te===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),me===zr&&(de=!0);else if((zi&te)===te){Q=Q.next,te===zr&&(de=!0);continue}else me={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=me,_=f):I=I.next=me,at.lanes|=te,ya|=te;me=Q.action,ir&&a(f,me),f=Q.hasEagerState?Q.eagerState:a(f,me)}else te={lane:me,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=te,_=f):I=I.next=te,at.lanes|=me,ya|=me;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?_=f:I.next=E,!Vn(f,e.memoizedState)&&(sn=!0,de&&(a=Pr,a!==null)))throw a;e.memoizedState=f,e.baseState=_,e.baseQueue=I,s.lastRenderedState=f}return u===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function Nu(e){var n=Qt(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=e(f,_.action),_=_.next;while(_!==u);Vn(f,n.memoizedState)||(sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Jh(e,n,a){var s=at,u=Qt(),f=vt;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!Vn((Nt||u).memoizedState,a);if(_&&(u.memoizedState=a,sn=!0),u=u.queue,zu(tp.bind(null,s,u,e),[e]),u.getSnapshot!==n||_||rn!==null&&rn.memoizedState.tag&1){if(s.flags|=2048,kr(9,{destroy:void 0},ep.bind(null,s,u,a,n),null),Bt===null)throw Error(r(349));f||(zi&127)!==0||$h(s,n,a)}return a}function $h(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=at.updateQueue,n===null?(n=fl(),at.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function ep(e,n,a,s){n.value=a,n.getSnapshot=s,np(n)&&ip(e)}function tp(e,n,a){return a(function(){np(n)&&ip(e)})}function np(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Vn(e,a)}catch{return!0}}function ip(e){var n=Ya(e,2);n!==null&&In(n,e,2)}function Uu(e){var n=Rn();if(typeof e=="function"){var a=e;if(e=a(),ir){De(!0);try{a()}finally{De(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:e},n}function ap(e,n,a,s){return e.baseState=a,Lu(e,Nt,typeof s=="function"?s:Pi)}function ox(e,n,a,s,u){if(gl(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};O.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,rp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function rp(e,n){var a=n.action,s=n.payload,u=e.state;if(n.isTransition){var f=O.T,_={};O.T=_;try{var E=a(u,s),I=O.S;I!==null&&I(_,E),sp(e,n,E)}catch(Q){Ou(e,n,Q)}finally{f!==null&&_.types!==null&&(f.types=_.types),O.T=f}}else try{f=a(u,s),sp(e,n,f)}catch(Q){Ou(e,n,Q)}}function sp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){op(e,n,s)},function(s){return Ou(e,n,s)}):op(e,n,a)}function op(e,n,a){n.status="fulfilled",n.value=a,lp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,rp(e,a)))}function Ou(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,lp(n),n=n.next;while(n!==s)}e.action=null}function lp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function cp(e,n){return n}function up(e,n){if(vt){var a=Bt.formState;if(a!==null){e:{var s=at;if(vt){if(Ht){t:{for(var u=Ht,f=ri;u.nodeType!==8;){if(!f){u=null;break t}if(u=oi(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ht=oi(u.nextSibling),s=u.data==="F!";break e}}fa(s)}s=!1}s&&(n=a[0])}}return a=Rn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cp,lastRenderedState:n},a.queue=s,a=Cp.bind(null,at,s),s.dispatch=a,s=Uu(!1),f=Hu.bind(null,at,!1,s.queue),s=Rn(),u={state:n,dispatch:null,action:e,pending:null},s.queue=u,a=ox.bind(null,at,u,f,a),u.dispatch=a,s.memoizedState=e,[n,a,!1]}function fp(e){var n=Qt();return dp(n,Nt,e)}function dp(e,n,a){if(n=Lu(e,n,cp)[0],e=hl(Pi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=$s(n)}catch(_){throw _===Br?il:_}else s=n;n=Qt();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(at.flags|=2048,kr(9,{destroy:void 0},lx.bind(null,u,a),null)),[s,f,e]}function lx(e,n){e.action=n}function hp(e){var n=Qt(),a=Nt;if(a!==null)return dp(n,a,e);Qt(),n=n.memoizedState,a=Qt();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function kr(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=at.updateQueue,n===null&&(n=fl(),at.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function pp(){return Qt().memoizedState}function pl(e,n,a,s){var u=Rn();at.flags|=e,u.memoizedState=kr(1|n,{destroy:void 0},a,s===void 0?null:s)}function ml(e,n,a,s){var u=Qt();s=s===void 0?null:s;var f=u.memoizedState.inst;Nt!==null&&s!==null&&Tu(s,Nt.memoizedState.deps)?u.memoizedState=kr(n,f,a,s):(at.flags|=e,u.memoizedState=kr(1|n,f,a,s))}function mp(e,n){pl(8390656,8,e,n)}function zu(e,n){ml(2048,8,e,n)}function cx(e){at.flags|=4;var n=at.updateQueue;if(n===null)n=fl(),at.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function gp(e){var n=Qt().memoizedState;return cx({ref:n,nextImpl:e}),function(){if((Mt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function _p(e,n){return ml(4,2,e,n)}function vp(e,n){return ml(4,4,e,n)}function xp(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function yp(e,n,a){a=a!=null?a.concat([e]):null,ml(4,4,xp.bind(null,n,e),a)}function Pu(){}function Sp(e,n){var a=Qt();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Tu(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function Mp(e,n){var a=Qt();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Tu(n,s[1]))return s[0];if(s=e(),ir){De(!0);try{e()}finally{De(!1)}}return a.memoizedState=[s,n],s}function Bu(e,n,a){return a===void 0||(zi&1073741824)!==0&&(mt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=bm(),at.lanes|=e,ya|=e,a)}function bp(e,n,a,s){return Vn(a,n)?a:Fr.current!==null?(e=Bu(e,a,s),Vn(e,n)||(sn=!0),e):(zi&42)===0||(zi&1073741824)!==0&&(mt&261930)===0?(sn=!0,e.memoizedState=a):(e=bm(),at.lanes|=e,ya|=e,n)}function Ep(e,n,a,s,u){var f=W.p;W.p=f!==0&&8>f?f:8;var _=O.T,E={};O.T=E,Hu(e,!1,n,a);try{var I=u(),Q=O.S;if(Q!==null&&Q(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var de=ax(I,s);eo(e,n,de,Zn(e))}else eo(e,n,s,Zn(e))}catch(me){eo(e,n,{then:function(){},status:"rejected",reason:me},Zn())}finally{W.p=f,_!==null&&E.types!==null&&(_.types=E.types),O.T=_}}function ux(){}function Iu(e,n,a,s){if(e.tag!==5)throw Error(r(476));var u=Tp(e).queue;Ep(e,u,n,J,a===null?ux:function(){return Ap(e),a(s)})}function Tp(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:J,baseState:J,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:J},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Ap(e){var n=Tp(e);n.next===null&&(n=e.alternate.memoizedState),eo(e,n.next.queue,{},Zn())}function Fu(){return vn(vo)}function wp(){return Qt().memoizedState}function Rp(){return Qt().memoizedState}function fx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Zn();e=pa(a);var s=ma(n,e,a);s!==null&&(In(s,n,a),Zs(s,n,a)),n={cache:pu()},e.payload=n;return}n=n.return}}function dx(e,n,a){var s=Zn();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gl(e)?Dp(n,a):(a=iu(e,n,a,s),a!==null&&(In(a,e,s),Lp(a,n,s)))}function Cp(e,n,a){var s=Zn();eo(e,n,a,s)}function eo(e,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gl(e))Dp(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,E=f(_,a);if(u.hasEagerState=!0,u.eagerState=E,Vn(E,_))return Ko(e,n,u,0),Bt===null&&Zo(),!1}catch{}if(a=iu(e,n,u,s),a!==null)return In(a,e,s),Lp(a,n,s),!0}return!1}function Hu(e,n,a,s){if(s={lane:2,revertLane:xf(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},gl(e)){if(n)throw Error(r(479))}else n=iu(e,a,s,2),n!==null&&In(n,e,2)}function gl(e){var n=e.alternate;return e===at||n!==null&&n===at}function Dp(e,n){Hr=cl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Lp(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,kn(e,a)}}var to={readContext:vn,use:dl,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useLayoutEffect:qt,useInsertionEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useSyncExternalStore:qt,useId:qt,useHostTransitionStatus:qt,useFormState:qt,useActionState:qt,useOptimistic:qt,useMemoCache:qt,useCacheRefresh:qt};to.useEffectEvent=qt;var Np={readContext:vn,use:dl,useCallback:function(e,n){return Rn().memoizedState=[e,n===void 0?null:n],e},useContext:vn,useEffect:mp,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,pl(4194308,4,xp.bind(null,n,e),a)},useLayoutEffect:function(e,n){return pl(4194308,4,e,n)},useInsertionEffect:function(e,n){pl(4,2,e,n)},useMemo:function(e,n){var a=Rn();n=n===void 0?null:n;var s=e();if(ir){De(!0);try{e()}finally{De(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=Rn();if(a!==void 0){var u=a(n);if(ir){De(!0);try{a(n)}finally{De(!1)}}}else u=n;return s.memoizedState=s.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},s.queue=e,e=e.dispatch=dx.bind(null,at,e),[s.memoizedState,e]},useRef:function(e){var n=Rn();return e={current:e},n.memoizedState=e},useState:function(e){e=Uu(e);var n=e.queue,a=Cp.bind(null,at,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Pu,useDeferredValue:function(e,n){var a=Rn();return Bu(a,e,n)},useTransition:function(){var e=Uu(!1);return e=Ep.bind(null,at,e.queue,!0,!1),Rn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=at,u=Rn();if(vt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Bt===null)throw Error(r(349));(mt&127)!==0||$h(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,mp(tp.bind(null,s,f,e),[e]),s.flags|=2048,kr(9,{destroy:void 0},ep.bind(null,s,f,a,n),null),a},useId:function(){var e=Rn(),n=Bt.identifierPrefix;if(vt){var a=Ti,s=Ei;a=(s&~(1<<32-je(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ul++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=rx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Fu,useFormState:up,useActionState:up,useOptimistic:function(e){var n=Rn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Hu.bind(null,at,!0,a),a.dispatch=n,[e,n]},useMemoCache:Du,useCacheRefresh:function(){return Rn().memoizedState=fx.bind(null,at)},useEffectEvent:function(e){var n=Rn(),a={impl:e};return n.memoizedState=a,function(){if((Mt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Gu={readContext:vn,use:dl,useCallback:Sp,useContext:vn,useEffect:zu,useImperativeHandle:yp,useInsertionEffect:_p,useLayoutEffect:vp,useMemo:Mp,useReducer:hl,useRef:pp,useState:function(){return hl(Pi)},useDebugValue:Pu,useDeferredValue:function(e,n){var a=Qt();return bp(a,Nt.memoizedState,e,n)},useTransition:function(){var e=hl(Pi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:$s(e),n]},useSyncExternalStore:Jh,useId:wp,useHostTransitionStatus:Fu,useFormState:fp,useActionState:fp,useOptimistic:function(e,n){var a=Qt();return ap(a,Nt,e,n)},useMemoCache:Du,useCacheRefresh:Rp};Gu.useEffectEvent=gp;var Up={readContext:vn,use:dl,useCallback:Sp,useContext:vn,useEffect:zu,useImperativeHandle:yp,useInsertionEffect:_p,useLayoutEffect:vp,useMemo:Mp,useReducer:Nu,useRef:pp,useState:function(){return Nu(Pi)},useDebugValue:Pu,useDeferredValue:function(e,n){var a=Qt();return Nt===null?Bu(a,e,n):bp(a,Nt.memoizedState,e,n)},useTransition:function(){var e=Nu(Pi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:$s(e),n]},useSyncExternalStore:Jh,useId:wp,useHostTransitionStatus:Fu,useFormState:hp,useActionState:hp,useOptimistic:function(e,n){var a=Qt();return Nt!==null?ap(a,Nt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Du,useCacheRefresh:Rp};Up.useEffectEvent=gp;function ku(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:x({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Vu={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=Zn(),u=pa(s);u.payload=n,a!=null&&(u.callback=a),n=ma(e,u,s),n!==null&&(In(n,e,s),Zs(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=Zn(),u=pa(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ma(e,u,s),n!==null&&(In(n,e,s),Zs(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Zn(),s=pa(a);s.tag=2,n!=null&&(s.callback=n),n=ma(e,s,a),n!==null&&(In(n,e,a),Zs(n,e,a))}};function Op(e,n,a,s,u,f,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,f,_):n.prototype&&n.prototype.isPureReactComponent?!Gs(a,s)||!Gs(u,f):!0}function zp(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&Vu.enqueueReplaceState(n,n.state,null)}function ar(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=x({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Pp(e){Yo(e)}function Bp(e){console.error(e)}function Ip(e){Yo(e)}function _l(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Fp(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ju(e,n,a){return a=pa(a),a.tag=3,a.payload={element:null},a.callback=function(){_l(e,n)},a}function Hp(e){return e=pa(e),e.tag=3,e}function Gp(e,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;e.payload=function(){return u(f)},e.callback=function(){Fp(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){Fp(n,a,s),typeof u!="function"&&(Sa===null?Sa=new Set([this]):Sa.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function hx(e,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Or(n,a,u,!0),a=Xn.current,a!==null){switch(a.tag){case 31:case 13:return si===null?Cl():a.alternate===null&&Yt===0&&(Yt=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===al?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),gf(e,s,u)),!1;case 22:return a.flags|=65536,s===al?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),gf(e,s,u)),!1}throw Error(r(435,a.tag))}return gf(e,s,u),Cl(),!1}if(vt)return n=Xn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==cu&&(e=Error(r(422),{cause:s}),js(ni(e,a)))):(s!==cu&&(n=Error(r(423),{cause:s}),js(ni(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,s=ni(s,a),u=ju(e.stateNode,s,u),yu(e,u),Yt!==4&&(Yt=2)),!1;var f=Error(r(520),{cause:s});if(f=ni(f,a),co===null?co=[f]:co.push(f),Yt!==4&&(Yt=2),n===null)return!0;s=ni(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=ju(a.stateNode,s,e),yu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Sa===null||!Sa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Hp(u),Gp(u,e,a,s),yu(a,u),!1}a=a.return}while(a!==null);return!1}var Xu=Error(r(461)),sn=!1;function xn(e,n,a,s){n.child=e===null?Xh(n,null,a,s):nr(n,e.child,a,s)}function kp(e,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var _={};for(var E in s)E!=="ref"&&(_[E]=s[E])}else _=s;return Ja(n),s=Au(e,n,a,_,f,u),E=wu(),e!==null&&!sn?(Ru(e,n,u),Bi(e,n,u)):(vt&&E&&ou(n),n.flags|=1,xn(e,n,s,u),n.child)}function Vp(e,n,a,s,u){if(e===null){var f=a.type;return typeof f=="function"&&!au(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,jp(e,n,f,s,u)):(e=Jo(a.type,null,s,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!$u(e,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Gs,a(_,s)&&e.ref===n.ref)return Bi(e,n,u)}return n.flags|=1,e=Li(f,s),e.ref=n.ref,e.return=n,n.child=e}function jp(e,n,a,s,u){if(e!==null){var f=e.memoizedProps;if(Gs(f,s)&&e.ref===n.ref)if(sn=!1,n.pendingProps=s=f,$u(e,u))(e.flags&131072)!==0&&(sn=!0);else return n.lanes=e.lanes,Bi(e,n,u)}return Wu(e,n,a,s,u)}function Xp(e,n,a,s){var u=s.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(s=n.child=e.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return Wp(e,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&nl(n,f!==null?f.cachePool:null),f!==null?Yh(n,f):Mu(),Zh(n);else return s=n.lanes=536870912,Wp(e,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(nl(n,f.cachePool),Yh(n,f),_a(),n.memoizedState=null):(e!==null&&nl(n,null),Mu(),_a());return xn(e,n,u,a),n.child}function no(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Wp(e,n,a,s,u){var f=gu();return f=f===null?null:{parent:an._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&nl(n,null),Mu(),Zh(n),e!==null&&Or(e,n,s,!0),n.childLanes=u,null}function vl(e,n){return n=yl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function qp(e,n,a){return nr(n,e.child,null,a),e=vl(n,n.pendingProps),e.flags|=2,Wn(n),n.memoizedState=null,e}function px(e,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(vt){if(s.mode==="hidden")return e=vl(n,s),n.lanes=536870912,no(null,e);if(Eu(n),(e=Ht)?(e=rg(e,ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ca!==null?{id:Ei,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=Dh(e),a.return=n,n.child=a,_n=n,Ht=null)):e=null,e===null)throw fa(n);return n.lanes=536870912,null}return vl(n,s)}var f=e.memoizedState;if(f!==null){var _=f.dehydrated;if(Eu(n),u)if(n.flags&256)n.flags&=-257,n=qp(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(sn||Or(e,n,a,!1),u=(a&e.childLanes)!==0,sn||u){if(s=Bt,s!==null&&(_=ws(s,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ya(e,_),In(s,e,_),Xu;Cl(),n=qp(e,n,a)}else e=f.treeContext,Ht=oi(_.nextSibling),_n=n,vt=!0,ua=null,ri=!1,e!==null&&Uh(n,e),n=vl(n,s),n.flags|=4096;return n}return e=Li(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function xl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Wu(e,n,a,s,u){return Ja(n),a=Au(e,n,a,s,void 0,u),s=wu(),e!==null&&!sn?(Ru(e,n,u),Bi(e,n,u)):(vt&&s&&ou(n),n.flags|=1,xn(e,n,a,u),n.child)}function Yp(e,n,a,s,u,f){return Ja(n),n.updateQueue=null,a=Qh(n,s,a,u),Kh(e),s=wu(),e!==null&&!sn?(Ru(e,n,f),Bi(e,n,f)):(vt&&s&&ou(n),n.flags|=1,xn(e,n,a,f),n.child)}function Zp(e,n,a,s,u){if(Ja(n),n.stateNode===null){var f=Dr,_=a.contextType;typeof _=="object"&&_!==null&&(f=vn(_)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Vu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},vu(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?vn(_):Dr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(ku(n,a,_,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Vu.enqueueReplaceState(f,f.state,null),Qs(n,s,f,u),Ks(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){f=n.stateNode;var E=n.memoizedProps,I=ar(a,E);f.props=I;var Q=f.context,de=a.contextType;_=Dr,typeof de=="object"&&de!==null&&(_=vn(de));var me=a.getDerivedStateFromProps;de=typeof me=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,de||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||Q!==_)&&zp(n,f,s,_),ha=!1;var te=n.memoizedState;f.state=te,Qs(n,s,f,u),Ks(),Q=n.memoizedState,E||te!==Q||ha?(typeof me=="function"&&(ku(n,a,me,s),Q=n.memoizedState),(I=ha||Op(n,a,I,s,te,Q,_))?(de||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),f.props=s,f.state=Q,f.context=_,s=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,xu(e,n),_=n.memoizedProps,de=ar(a,_),f.props=de,me=n.pendingProps,te=f.context,Q=a.contextType,I=Dr,typeof Q=="object"&&Q!==null&&(I=vn(Q)),E=a.getDerivedStateFromProps,(Q=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==me||te!==I)&&zp(n,f,s,I),ha=!1,te=n.memoizedState,f.state=te,Qs(n,s,f,u),Ks();var le=n.memoizedState;_!==me||te!==le||ha||e!==null&&e.dependencies!==null&&el(e.dependencies)?(typeof E=="function"&&(ku(n,a,E,s),le=n.memoizedState),(de=ha||Op(n,a,de,s,te,le,I)||e!==null&&e.dependencies!==null&&el(e.dependencies))?(Q||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,le,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,le,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=le),f.props=s,f.state=le,f.context=I,s=de):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),s=!1)}return f=s,xl(e,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&s?(n.child=nr(n,e.child,null,u),n.child=nr(n,null,a,u)):xn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Bi(e,n,u),e}function Kp(e,n,a,s){return Ka(),n.flags|=256,xn(e,n,a,s),n.child}var qu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yu(e){return{baseLanes:e,cachePool:Fh()}}function Zu(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Yn),e}function Qp(e,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=e!==null&&e.memoizedState===null?!1:(Kt.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,e===null){if(vt){if(u?ga(n):_a(),(e=Ht)?(e=rg(e,ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ca!==null?{id:Ei,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=Dh(e),a.return=n,n.child=a,_n=n,Ht=null)):e=null,e===null)throw fa(n);return Nf(e)?n.lanes=32:n.lanes=536870912,null}var E=s.children;return s=s.fallback,u?(_a(),u=n.mode,E=yl({mode:"hidden",children:E},u),s=Za(s,u,a,null),E.return=n,s.return=n,E.sibling=s,n.child=E,s=n.child,s.memoizedState=Yu(a),s.childLanes=Zu(e,_,a),n.memoizedState=qu,no(null,s)):(ga(n),Ku(n,E))}var I=e.memoizedState;if(I!==null&&(E=I.dehydrated,E!==null)){if(f)n.flags&256?(ga(n),n.flags&=-257,n=Qu(e,n,a)):n.memoizedState!==null?(_a(),n.child=e.child,n.flags|=128,n=null):(_a(),E=s.fallback,u=n.mode,s=yl({mode:"visible",children:s.children},u),E=Za(E,u,a,null),E.flags|=2,s.return=n,E.return=n,s.sibling=E,n.child=s,nr(n,e.child,null,a),s=n.child,s.memoizedState=Yu(a),s.childLanes=Zu(e,_,a),n.memoizedState=qu,n=no(null,s));else if(ga(n),Nf(E)){if(_=E.nextSibling&&E.nextSibling.dataset,_)var Q=_.dgst;_=Q,s=Error(r(419)),s.stack="",s.digest=_,js({value:s,source:null,stack:null}),n=Qu(e,n,a)}else if(sn||Or(e,n,a,!1),_=(a&e.childLanes)!==0,sn||_){if(_=Bt,_!==null&&(s=ws(_,a),s!==0&&s!==I.retryLane))throw I.retryLane=s,Ya(e,s),In(_,e,s),Xu;Lf(E)||Cl(),n=Qu(e,n,a)}else Lf(E)?(n.flags|=192,n.child=e.child,n=null):(e=I.treeContext,Ht=oi(E.nextSibling),_n=n,vt=!0,ua=null,ri=!1,e!==null&&Uh(n,e),n=Ku(n,s.children),n.flags|=4096);return n}return u?(_a(),E=s.fallback,u=n.mode,I=e.child,Q=I.sibling,s=Li(I,{mode:"hidden",children:s.children}),s.subtreeFlags=I.subtreeFlags&65011712,Q!==null?E=Li(Q,E):(E=Za(E,u,a,null),E.flags|=2),E.return=n,s.return=n,s.sibling=E,n.child=s,no(null,s),s=n.child,E=e.child.memoizedState,E===null?E=Yu(a):(u=E.cachePool,u!==null?(I=an._currentValue,u=u.parent!==I?{parent:I,pool:I}:u):u=Fh(),E={baseLanes:E.baseLanes|a,cachePool:u}),s.memoizedState=E,s.childLanes=Zu(e,_,a),n.memoizedState=qu,no(e.child,s)):(ga(n),a=e.child,e=a.sibling,a=Li(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(_=n.deletions,_===null?(n.deletions=[e],n.flags|=16):_.push(e)),n.child=a,n.memoizedState=null,a)}function Ku(e,n){return n=yl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function yl(e,n){return e=jn(22,e,null,n),e.lanes=0,e}function Qu(e,n,a){return nr(n,e.child,null,a),e=Ku(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Jp(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),du(e.return,n,a)}function Ju(e,n,a,s,u,f){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function $p(e,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var _=Kt.current,E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,H(Kt,_),xn(e,n,s,a),s=vt?Vs:0,!E&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Jp(e,a,n);else if(e.tag===19)Jp(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&ll(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Ju(n,!1,u,a,f,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&ll(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Ju(n,!0,a,null,f,s);break;case"together":Ju(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function Bi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ya|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Or(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=Li(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Li(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function $u(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&el(e)))}function mx(e,n,a){switch(n.tag){case 3:Fe(n,n.stateNode.containerInfo),da(n,an,e.memoizedState.cache),Ka();break;case 27:case 5:We(n);break;case 4:Fe(n,n.stateNode.containerInfo);break;case 10:da(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Eu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(ga(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Qp(e,n,a):(ga(n),e=Bi(e,n,a),e!==null?e.sibling:null);ga(n);break;case 19:var u=(e.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(Or(e,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return $p(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),H(Kt,Kt.current),s)break;return null;case 22:return n.lanes=0,Xp(e,n,a,n.pendingProps);case 24:da(n,an,e.memoizedState.cache)}return Bi(e,n,a)}function em(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)sn=!0;else{if(!$u(e,a)&&(n.flags&128)===0)return sn=!1,mx(e,n,a);sn=(e.flags&131072)!==0}else sn=!1,vt&&(n.flags&1048576)!==0&&Nh(n,Vs,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=er(n.elementType),n.type=e,typeof e=="function")au(e)?(s=ar(e,s),n.tag=1,n=Zp(null,n,e,s,a)):(n.tag=0,n=Wu(null,n,e,s,a));else{if(e!=null){var u=e.$$typeof;if(u===z){n.tag=11,n=kp(null,n,e,s,a);break e}else if(u===B){n.tag=14,n=Vp(null,n,e,s,a);break e}}throw n=j(e)||e,Error(r(306,n,""))}}return n;case 0:return Wu(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=ar(s,n.pendingProps),Zp(e,n,s,u,a);case 3:e:{if(Fe(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,xu(e,n),Qs(n,s,null,a);var _=n.memoizedState;if(s=_.cache,da(n,an,s),s!==f.cache&&hu(n,[an],a,!0),Ks(),s=_.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Kp(e,n,s,a);break e}else if(s!==u){u=ni(Error(r(424)),n),js(u),n=Kp(e,n,s,a);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ht=oi(e.firstChild),_n=n,vt=!0,ua=null,ri=!0,a=Xh(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ka(),s===u){n=Bi(e,n,a);break e}xn(e,n,s,a)}n=n.child}return n;case 26:return xl(e,n),e===null?(a=fg(n.type,null,n.pendingProps,null))?n.memoizedState=a:vt||(a=n.type,e=n.pendingProps,s=Pl(Se.current).createElement(a),s[$t]=n,s[Mn]=e,yn(s,a,e),Ie(s),n.stateNode=s):n.memoizedState=fg(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return We(n),e===null&&vt&&(s=n.stateNode=lg(n.type,n.pendingProps,Se.current),_n=n,ri=!0,u=Ht,Ta(n.type)?(Uf=u,Ht=oi(s.firstChild)):Ht=u),xn(e,n,n.pendingProps.children,a),xl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&vt&&((u=s=Ht)&&(s=Xx(s,n.type,n.pendingProps,ri),s!==null?(n.stateNode=s,_n=n,Ht=oi(s.firstChild),ri=!1,u=!0):u=!1),u||fa(n)),We(n),u=n.type,f=n.pendingProps,_=e!==null?e.memoizedProps:null,s=f.children,Rf(u,f)?s=null:_!==null&&Rf(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Au(e,n,sx,null,null,a),vo._currentValue=u),xl(e,n),xn(e,n,s,a),n.child;case 6:return e===null&&vt&&((e=a=Ht)&&(a=Wx(a,n.pendingProps,ri),a!==null?(n.stateNode=a,_n=n,Ht=null,e=!0):e=!1),e||fa(n)),null;case 13:return Qp(e,n,a);case 4:return Fe(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=nr(n,null,s,a):xn(e,n,s,a),n.child;case 11:return kp(e,n,n.type,n.pendingProps,a);case 7:return xn(e,n,n.pendingProps,a),n.child;case 8:return xn(e,n,n.pendingProps.children,a),n.child;case 12:return xn(e,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,da(n,n.type,s.value),xn(e,n,s.children,a),n.child;case 9:return u=n.type._context,s=n.pendingProps.children,Ja(n),u=vn(u),s=s(u),n.flags|=1,xn(e,n,s,a),n.child;case 14:return Vp(e,n,n.type,n.pendingProps,a);case 15:return jp(e,n,n.type,n.pendingProps,a);case 19:return $p(e,n,a);case 31:return px(e,n,a);case 22:return Xp(e,n,a,n.pendingProps);case 24:return Ja(n),s=vn(an),e===null?(u=gu(),u===null&&(u=Bt,f=pu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},vu(n),da(n,an,u)):((e.lanes&a)!==0&&(xu(e,n),Qs(n,null,null,a),Ks()),u=e.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),da(n,an,s)):(s=f.cache,da(n,an,s),s!==u.cache&&hu(n,[an],a,!0))),xn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ii(e){e.flags|=4}function ef(e,n,a,s,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(wm())e.flags|=8192;else throw tr=al,_u}else e.flags&=-16777217}function tm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!gg(n))if(wm())e.flags|=8192;else throw tr=al,_u}function Sl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?At():536870912,e.lanes|=n,Wr|=n)}function io(e,n){if(!vt)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Gt(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&65011712,s|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function gx(e,n,a){var s=n.pendingProps;switch(lu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gt(n),null;case 1:return Gt(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Oi(an),Oe(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ur(n)?Ii(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,uu())),Gt(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ii(n),f!==null?(Gt(n),tm(n,f)):(Gt(n),ef(n,u,null,s,a))):f?f!==e.memoizedState?(Ii(n),Gt(n),tm(n,f)):(Gt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&Ii(n),Gt(n),ef(n,u,e,s,a)),null;case 27:if(ft(n),a=Se.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ii(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Gt(n),null}e=Y.current,Ur(n)?Oh(n):(e=lg(u,s,a),n.stateNode=e,Ii(n))}return Gt(n),null;case 5:if(ft(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ii(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Gt(n),null}if(f=Y.current,Ur(n))Oh(n);else{var _=Pl(Se.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}f[$t]=n,f[Mn]=s;e:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break e;for(;_.sibling===null;){if(_.return===null||_.return===n)break e;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;e:switch(yn(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Ii(n)}}return Gt(n),ef(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&Ii(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=Se.current,Ur(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,u=_n,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}e[$t]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Qm(e.nodeValue,a)),e||fa(n,!0)}else e=Pl(e).createTextNode(s),e[$t]=n,n.stateNode=e}return Gt(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=Ur(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[$t]=n}else Ka(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Gt(n),e=!1}else a=uu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Wn(n),n):(Wn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Gt(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Ur(n),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[$t]=n}else Ka(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Gt(n),u=!1}else u=uu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Wn(n),n):(Wn(n),null)}return Wn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Sl(n,n.updateQueue),Gt(n),null);case 4:return Oe(),e===null&&bf(n.stateNode.containerInfo),Gt(n),null;case 10:return Oi(n.type),Gt(n),null;case 19:if(F(Kt),s=n.memoizedState,s===null)return Gt(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)io(s,!1);else{if(Yt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=ll(e),f!==null){for(n.flags|=128,io(s,!1),e=f.updateQueue,n.updateQueue=e,Sl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Ch(a,e),a=a.sibling;return H(Kt,Kt.current&1|2),vt&&Ni(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&_e()>Al&&(n.flags|=128,u=!0,io(s,!1),n.lanes=4194304)}else{if(!u)if(e=ll(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Sl(n,e),io(s,!0),s.tail===null&&s.tailMode==="hidden"&&!f.alternate&&!vt)return Gt(n),null}else 2*_e()-s.renderingStartTime>Al&&a!==536870912&&(n.flags|=128,u=!0,io(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(e=s.last,e!==null?e.sibling=f:n.child=f,s.last=f)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=_e(),e.sibling=null,a=Kt.current,H(Kt,u?a&1|2:a&1),vt&&Ni(n,s.treeForkCount),e):(Gt(n),null);case 22:case 23:return Wn(n),bu(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Gt(n),n.subtreeFlags&6&&(n.flags|=8192)):Gt(n),a=n.updateQueue,a!==null&&Sl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&F($a),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Oi(an),Gt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function _x(e,n){switch(lu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Oi(an),Oe(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return ft(n),null;case 31:if(n.memoizedState!==null){if(Wn(n),n.alternate===null)throw Error(r(340));Ka()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Wn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ka()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return F(Kt),null;case 4:return Oe(),null;case 10:return Oi(n.type),null;case 22:case 23:return Wn(n),bu(),e!==null&&F($a),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Oi(an),null;case 25:return null;default:return null}}function nm(e,n){switch(lu(n),n.tag){case 3:Oi(an),Oe();break;case 26:case 27:case 5:ft(n);break;case 4:Oe();break;case 31:n.memoizedState!==null&&Wn(n);break;case 13:Wn(n);break;case 19:F(Kt);break;case 10:Oi(n.type);break;case 22:case 23:Wn(n),bu(),e!==null&&F($a);break;case 24:Oi(an)}}function ao(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&e)===e){s=void 0;var f=a.create,_=a.inst;s=f(),_.destroy=s}a=a.next}while(a!==u)}}catch(E){Ct(n,n.return,E)}}function va(e,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&e)===e){var _=s.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,u=n;var I=a,Q=E;try{Q()}catch(de){Ct(u,I,de)}}}s=s.next}while(s!==f)}}catch(de){Ct(n,n.return,de)}}function im(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{qh(n,a)}catch(s){Ct(e,e.return,s)}}}function am(e,n,a){a.props=ar(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){Ct(e,n,s)}}function ro(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(u){Ct(e,n,u)}}function Ai(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Ct(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ct(e,n,u)}else a.current=null}function rm(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break e;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Ct(e,e.return,u)}}function tf(e,n,a){try{var s=e.stateNode;Fx(s,e.type,a,n),s[Mn]=n}catch(u){Ct(e,e.return,u)}}function sm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ta(e.type)||e.tag===4}function nf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||sm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ta(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function af(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ci));else if(s!==4&&(s===27&&Ta(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(af(e,n,a),e=e.sibling;e!==null;)af(e,n,a),e=e.sibling}function Ml(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(s!==4&&(s===27&&Ta(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Ml(e,n,a),e=e.sibling;e!==null;)Ml(e,n,a),e=e.sibling}function om(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);yn(n,s,a),n[$t]=e,n[Mn]=a}catch(f){Ct(e,e.return,f)}}var Fi=!1,on=!1,rf=!1,lm=typeof WeakSet=="function"?WeakSet:Set,pn=null;function vx(e,n){if(e=e.containerInfo,Af=Vl,e=yh(e),Qc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var u=s.anchorOffset,f=s.focusNode;s=s.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var _=0,E=-1,I=-1,Q=0,de=0,me=e,te=null;t:for(;;){for(var le;me!==a||u!==0&&me.nodeType!==3||(E=_+u),me!==f||s!==0&&me.nodeType!==3||(I=_+s),me.nodeType===3&&(_+=me.nodeValue.length),(le=me.firstChild)!==null;)te=me,me=le;for(;;){if(me===e)break t;if(te===a&&++Q===u&&(E=_),te===f&&++de===s&&(I=_),(le=me.nextSibling)!==null)break;me=te,te=me.parentNode}me=le}a=E===-1||I===-1?null:{start:E,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(wf={focusedElem:e,selectionRange:a},Vl=!1,pn=n;pn!==null;)if(n=pn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,pn=e;else for(;pn!==null;){switch(n=pn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,s=a.stateNode;try{var Ne=ar(a.type,u);e=s.getSnapshotBeforeUpdate(Ne,f),s.__reactInternalSnapshotBeforeUpdate=e}catch(Ke){Ct(a,a.return,Ke)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Df(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Df(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,pn=e;break}pn=n.return}}function cm(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Gi(e,a),s&4&&ao(5,a);break;case 1:if(Gi(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(_){Ct(a,a.return,_)}else{var u=ar(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(_){Ct(a,a.return,_)}}s&64&&im(a),s&512&&ro(a,a.return);break;case 3:if(Gi(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{qh(e,n)}catch(_){Ct(a,a.return,_)}}break;case 27:n===null&&s&4&&om(a);case 26:case 5:Gi(e,a),n===null&&s&4&&rm(a),s&512&&ro(a,a.return);break;case 12:Gi(e,a);break;case 31:Gi(e,a),s&4&&dm(e,a);break;case 13:Gi(e,a),s&4&&hm(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=wx.bind(null,a),qx(e,a))));break;case 22:if(s=a.memoizedState!==null||Fi,!s){n=n!==null&&n.memoizedState!==null||on,u=Fi;var f=on;Fi=s,(on=n)&&!f?ki(e,a,(a.subtreeFlags&8772)!==0):Gi(e,a),Fi=u,on=f}break;case 30:break;default:Gi(e,a)}}function um(e){var n=e.alternate;n!==null&&(e.alternate=null,um(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ae(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var jt=null,On=!1;function Hi(e,n,a){for(a=a.child;a!==null;)fm(e,n,a),a=a.sibling}function fm(e,n,a){if(Le&&typeof Le.onCommitFiberUnmount=="function")try{Le.onCommitFiberUnmount(Qe,a)}catch{}switch(a.tag){case 26:on||Ai(a,n),Hi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:on||Ai(a,n);var s=jt,u=On;Ta(a.type)&&(jt=a.stateNode,On=!1),Hi(e,n,a),mo(a.stateNode),jt=s,On=u;break;case 5:on||Ai(a,n);case 6:if(s=jt,u=On,jt=null,Hi(e,n,a),jt=s,On=u,jt!==null)if(On)try{(jt.nodeType===9?jt.body:jt.nodeName==="HTML"?jt.ownerDocument.body:jt).removeChild(a.stateNode)}catch(f){Ct(a,n,f)}else try{jt.removeChild(a.stateNode)}catch(f){Ct(a,n,f)}break;case 18:jt!==null&&(On?(e=jt,ig(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),es(e)):ig(jt,a.stateNode));break;case 4:s=jt,u=On,jt=a.stateNode.containerInfo,On=!0,Hi(e,n,a),jt=s,On=u;break;case 0:case 11:case 14:case 15:va(2,a,n),on||va(4,a,n),Hi(e,n,a);break;case 1:on||(Ai(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&am(a,n,s)),Hi(e,n,a);break;case 21:Hi(e,n,a);break;case 22:on=(s=on)||a.memoizedState!==null,Hi(e,n,a),on=s;break;default:Hi(e,n,a)}}function dm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{es(e)}catch(a){Ct(n,n.return,a)}}}function hm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{es(e)}catch(a){Ct(n,n.return,a)}}function xx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new lm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new lm),n;default:throw Error(r(435,e.tag))}}function bl(e,n){var a=xx(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=Rx.bind(null,e,s);s.then(u,u)}})}function zn(e,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s],f=e,_=n,E=_;e:for(;E!==null;){switch(E.tag){case 27:if(Ta(E.type)){jt=E.stateNode,On=!1;break e}break;case 5:jt=E.stateNode,On=!1;break e;case 3:case 4:jt=E.stateNode.containerInfo,On=!0;break e}E=E.return}if(jt===null)throw Error(r(160));fm(f,_,u),jt=null,On=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)pm(n,e),n=n.sibling}var mi=null;function pm(e,n){var a=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:zn(n,e),Pn(e),s&4&&(va(3,e,e.return),ao(3,e),va(5,e,e.return));break;case 1:zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),s&64&&Fi&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var u=mi;if(zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),s&4){var f=a!==null?a.memoizedState:null;if(s=e.memoizedState,a===null)if(s===null)if(e.stateNode===null){e:{s=e.type,a=e.memoizedProps,u=u.ownerDocument||u;t:switch(s){case"title":f=u.getElementsByTagName("title")[0],(!f||f[oe]||f[$t]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(s),u.head.insertBefore(f,u.querySelector("head > title"))),yn(f,s,a),f[$t]=e,Ie(f),s=f;break e;case"link":var _=pg("link","href",u).get(s+(a.href||""));if(_){for(var E=0;E<_.length;E++)if(f=_[E],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(E,1);break t}}f=u.createElement(s),yn(f,s,a),u.head.appendChild(f);break;case"meta":if(_=pg("meta","content",u).get(s+(a.content||""))){for(E=0;E<_.length;E++)if(f=_[E],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(E,1);break t}}f=u.createElement(s),yn(f,s,a),u.head.appendChild(f);break;default:throw Error(r(468,s))}f[$t]=e,Ie(f),s=f}e.stateNode=s}else mg(u,e.type,e.stateNode);else e.stateNode=hg(u,s,e.memoizedProps);else f!==s?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,s===null?mg(u,e.type,e.stateNode):hg(u,s,e.memoizedProps)):s===null&&e.stateNode!==null&&tf(e,e.memoizedProps,a.memoizedProps)}break;case 27:zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),a!==null&&s&4&&tf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),e.flags&32){u=e.stateNode;try{br(u,"")}catch(Ne){Ct(e,e.return,Ne)}}s&4&&e.stateNode!=null&&(u=e.memoizedProps,tf(e,u,a!==null?a.memoizedProps:u)),s&1024&&(rf=!0);break;case 6:if(zn(n,e),Pn(e),s&4){if(e.stateNode===null)throw Error(r(162));s=e.memoizedProps,a=e.stateNode;try{a.nodeValue=s}catch(Ne){Ct(e,e.return,Ne)}}break;case 3:if(Fl=null,u=mi,mi=Bl(n.containerInfo),zn(n,e),mi=u,Pn(e),s&4&&a!==null&&a.memoizedState.isDehydrated)try{es(n.containerInfo)}catch(Ne){Ct(e,e.return,Ne)}rf&&(rf=!1,mm(e));break;case 4:s=mi,mi=Bl(e.stateNode.containerInfo),zn(n,e),Pn(e),mi=s;break;case 12:zn(n,e),Pn(e);break;case 31:zn(n,e),Pn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,bl(e,s)));break;case 13:zn(n,e),Pn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Tl=_e()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,bl(e,s)));break;case 22:u=e.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,Q=Fi,de=on;if(Fi=Q||u,on=de||I,zn(n,e),on=de,Fi=Q,Pn(e),s&8192)e:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||I||Fi||on||rr(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(f=I.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{E=I.stateNode;var me=I.memoizedProps.style,te=me!=null&&me.hasOwnProperty("display")?me.display:null;E.style.display=te==null||typeof te=="boolean"?"":(""+te).trim()}}catch(Ne){Ct(I,I.return,Ne)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=u?"":I.memoizedProps}catch(Ne){Ct(I,I.return,Ne)}}}else if(n.tag===18){if(a===null){I=n;try{var le=I.stateNode;u?ag(le,!0):ag(I.stateNode,!1)}catch(Ne){Ct(I,I.return,Ne)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=e.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,bl(e,a))));break;case 19:zn(n,e),Pn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,bl(e,s)));break;case 30:break;case 21:break;default:zn(n,e),Pn(e)}}function Pn(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(sm(s)){a=s;break}s=s.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=nf(e);Ml(e,f,u);break;case 5:var _=a.stateNode;a.flags&32&&(br(_,""),a.flags&=-33);var E=nf(e);Ml(e,E,_);break;case 3:case 4:var I=a.stateNode.containerInfo,Q=nf(e);af(e,Q,I);break;default:throw Error(r(161))}}catch(de){Ct(e,e.return,de)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function mm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;mm(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Gi(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)cm(e,n.alternate,n),n=n.sibling}function rr(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:va(4,n,n.return),rr(n);break;case 1:Ai(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&am(n,n.return,a),rr(n);break;case 27:mo(n.stateNode);case 26:case 5:Ai(n,n.return),rr(n);break;case 22:n.memoizedState===null&&rr(n);break;case 30:rr(n);break;default:rr(n)}e=e.sibling}}function ki(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,u=e,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:ki(u,f,a),ao(4,f);break;case 1:if(ki(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(Q){Ct(s,s.return,Q)}if(s=f,u=s.updateQueue,u!==null){var E=s.stateNode;try{var I=u.shared.hiddenCallbacks;if(I!==null)for(u.shared.hiddenCallbacks=null,u=0;u<I.length;u++)Wh(I[u],E)}catch(Q){Ct(s,s.return,Q)}}a&&_&64&&im(f),ro(f,f.return);break;case 27:om(f);case 26:case 5:ki(u,f,a),a&&s===null&&_&4&&rm(f),ro(f,f.return);break;case 12:ki(u,f,a);break;case 31:ki(u,f,a),a&&_&4&&dm(u,f);break;case 13:ki(u,f,a),a&&_&4&&hm(u,f);break;case 22:f.memoizedState===null&&ki(u,f,a),ro(f,f.return);break;case 30:break;default:ki(u,f,a)}n=n.sibling}}function sf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Xs(a))}function of(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xs(e))}function gi(e,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)gm(e,n,a,s),n=n.sibling}function gm(e,n,a,s){var u=n.flags;switch(n.tag){case 0:case 11:case 15:gi(e,n,a,s),u&2048&&ao(9,n);break;case 1:gi(e,n,a,s);break;case 3:gi(e,n,a,s),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xs(e)));break;case 12:if(u&2048){gi(e,n,a,s),e=n.stateNode;try{var f=n.memoizedProps,_=f.id,E=f.onPostCommit;typeof E=="function"&&E(_,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(I){Ct(n,n.return,I)}}else gi(e,n,a,s);break;case 31:gi(e,n,a,s);break;case 13:gi(e,n,a,s);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?gi(e,n,a,s):so(e,n):f._visibility&2?gi(e,n,a,s):(f._visibility|=2,Vr(e,n,a,s,(n.subtreeFlags&10256)!==0||!1)),u&2048&&sf(_,n);break;case 24:gi(e,n,a,s),u&2048&&of(n.alternate,n);break;default:gi(e,n,a,s)}}function Vr(e,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,_=n,E=a,I=s,Q=_.flags;switch(_.tag){case 0:case 11:case 15:Vr(f,_,E,I,u),ao(8,_);break;case 23:break;case 22:var de=_.stateNode;_.memoizedState!==null?de._visibility&2?Vr(f,_,E,I,u):so(f,_):(de._visibility|=2,Vr(f,_,E,I,u)),u&&Q&2048&&sf(_.alternate,_);break;case 24:Vr(f,_,E,I,u),u&&Q&2048&&of(_.alternate,_);break;default:Vr(f,_,E,I,u)}n=n.sibling}}function so(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,u=s.flags;switch(s.tag){case 22:so(a,s),u&2048&&sf(s.alternate,s);break;case 24:so(a,s),u&2048&&of(s.alternate,s);break;default:so(a,s)}n=n.sibling}}var oo=8192;function jr(e,n,a){if(e.subtreeFlags&oo)for(e=e.child;e!==null;)_m(e,n,a),e=e.sibling}function _m(e,n,a){switch(e.tag){case 26:jr(e,n,a),e.flags&oo&&e.memoizedState!==null&&ry(a,mi,e.memoizedState,e.memoizedProps);break;case 5:jr(e,n,a);break;case 3:case 4:var s=mi;mi=Bl(e.stateNode.containerInfo),jr(e,n,a),mi=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=oo,oo=16777216,jr(e,n,a),oo=s):jr(e,n,a));break;default:jr(e,n,a)}}function vm(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function lo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];pn=s,ym(s,e)}vm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xm(e),e=e.sibling}function xm(e){switch(e.tag){case 0:case 11:case 15:lo(e),e.flags&2048&&va(9,e,e.return);break;case 3:lo(e);break;case 12:lo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,El(e)):lo(e);break;default:lo(e)}}function El(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];pn=s,ym(s,e)}vm(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:va(8,n,n.return),El(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,El(n));break;default:El(n)}e=e.sibling}}function ym(e,n){for(;pn!==null;){var a=pn;switch(a.tag){case 0:case 11:case 15:va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Xs(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,pn=s;else e:for(a=e;pn!==null;){s=pn;var u=s.sibling,f=s.return;if(um(s),s===a){pn=null;break e}if(u!==null){u.return=f,pn=u;break e}pn=f}}}var yx={getCacheForType:function(e){var n=vn(an),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return vn(an).controller.signal}},Sx=typeof WeakMap=="function"?WeakMap:Map,Mt=0,Bt=null,ht=null,mt=0,Rt=0,qn=null,xa=!1,Xr=!1,lf=!1,Vi=0,Yt=0,ya=0,sr=0,cf=0,Yn=0,Wr=0,co=null,Bn=null,uf=!1,Tl=0,Sm=0,Al=1/0,wl=null,Sa=null,cn=0,Ma=null,qr=null,ji=0,ff=0,df=null,Mm=null,uo=0,hf=null;function Zn(){return(Mt&2)!==0&&mt!==0?mt&-mt:O.T!==null?xf():Cs()}function bm(){if(Yn===0)if((mt&536870912)===0||vt){var e=G;G<<=1,(G&3932160)===0&&(G=262144),Yn=e}else Yn=536870912;return e=Xn.current,e!==null&&(e.flags|=32),Yn}function In(e,n,a){(e===Bt&&(Rt===2||Rt===9)||e.cancelPendingCommit!==null)&&(Yr(e,0),ba(e,mt,Yn,!1)),Zt(e,a),((Mt&2)===0||e!==Bt)&&(e===Bt&&((Mt&2)===0&&(sr|=a),Yt===4&&ba(e,mt,Yn,!1)),wi(e))}function Em(e,n,a){if((Mt&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||ke(e,n),u=s?Ex(e,n):mf(e,n,!0),f=s;do{if(u===0){Xr&&!s&&ba(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Mx(a)){u=mf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;e:{var E=e;u=co;var I=E.current.memoizedState.isDehydrated;if(I&&(Yr(E,_).flags|=256),_=mf(E,_,!1),_!==2){if(lf&&!I){E.errorRecoveryDisabledLanes|=f,sr|=f,u=4;break e}f=Bn,Bn=u,f!==null&&(Bn===null?Bn=f:Bn.push.apply(Bn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Yr(e,0),ba(e,n,0,!0);break}e:{switch(s=e,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:ba(s,n,Yn,!xa);break e;case 2:Bn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Tl+300-_e(),10<u)){if(ba(s,n,Yn,!xa),Ze(s,0,!0)!==0)break e;ji=n,s.timeoutHandle=tg(Tm.bind(null,s,a,Bn,wl,uf,n,Yn,sr,Wr,xa,f,"Throttled",-0,0),u);break e}Tm(s,a,Bn,wl,uf,n,Yn,sr,Wr,xa,f,null,-0,0)}}break}while(!0);wi(e)}function Tm(e,n,a,s,u,f,_,E,I,Q,de,me,te,le){if(e.timeoutHandle=-1,me=n.subtreeFlags,me&8192||(me&16785408)===16785408){me={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ci},_m(n,f,me);var Ne=(f&62914560)===f?Tl-_e():(f&4194048)===f?Sm-_e():0;if(Ne=sy(me,Ne),Ne!==null){ji=f,e.cancelPendingCommit=Ne(Um.bind(null,e,n,f,a,s,u,_,E,I,de,me,null,te,le)),ba(e,f,_,!Q);return}}Um(e,n,f,a,s,u,_,E,I)}function Mx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!Vn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ba(e,n,a,s){n&=~cf,n&=~sr,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var u=n;0<u;){var f=31-je(u),_=1<<f;s[f]=-1,u&=~_}a!==0&&hn(e,a,n)}function Rl(){return(Mt&6)===0?(fo(0),!1):!0}function pf(){if(ht!==null){if(Rt===0)var e=ht.return;else e=ht,Ui=Qa=null,Cu(e),Ir=null,qs=0,e=ht;for(;e!==null;)nm(e.alternate,e),e=e.return;ht=null}}function Yr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,kx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ji=0,pf(),Bt=e,ht=a=Li(e.current,null),mt=n,Rt=0,qn=null,xa=!1,Xr=ke(e,n),lf=!1,Wr=Yn=cf=sr=ya=Yt=0,Bn=co=null,uf=!1,(n&8)!==0&&(n|=n&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=n;0<s;){var u=31-je(s),f=1<<u;n|=e[u],s&=~f}return Vi=n,Zo(),a}function Am(e,n){at=null,O.H=to,n===Br||n===il?(n=kh(),Rt=3):n===_u?(n=kh(),Rt=4):Rt=n===Xu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,qn=n,ht===null&&(Yt=1,_l(e,ni(n,e.current)))}function wm(){var e=Xn.current;return e===null?!0:(mt&4194048)===mt?si===null:(mt&62914560)===mt||(mt&536870912)!==0?e===si:!1}function Rm(){var e=O.H;return O.H=to,e===null?to:e}function Cm(){var e=O.A;return O.A=yx,e}function Cl(){Yt=4,xa||(mt&4194048)!==mt&&Xn.current!==null||(Xr=!0),(ya&134217727)===0&&(sr&134217727)===0||Bt===null||ba(Bt,mt,Yn,!1)}function mf(e,n,a){var s=Mt;Mt|=2;var u=Rm(),f=Cm();(Bt!==e||mt!==n)&&(wl=null,Yr(e,n)),n=!1;var _=Yt;e:do try{if(Rt!==0&&ht!==null){var E=ht,I=qn;switch(Rt){case 8:pf(),_=6;break e;case 3:case 2:case 9:case 6:Xn.current===null&&(n=!0);var Q=Rt;if(Rt=0,qn=null,Zr(e,E,I,Q),a&&Xr){_=0;break e}break;default:Q=Rt,Rt=0,qn=null,Zr(e,E,I,Q)}}bx(),_=Yt;break}catch(de){Am(e,de)}while(!0);return n&&e.shellSuspendCounter++,Ui=Qa=null,Mt=s,O.H=u,O.A=f,ht===null&&(Bt=null,mt=0,Zo()),_}function bx(){for(;ht!==null;)Dm(ht)}function Ex(e,n){var a=Mt;Mt|=2;var s=Rm(),u=Cm();Bt!==e||mt!==n?(wl=null,Al=_e()+500,Yr(e,n)):Xr=ke(e,n);e:do try{if(Rt!==0&&ht!==null){n=ht;var f=qn;t:switch(Rt){case 1:Rt=0,qn=null,Zr(e,n,f,1);break;case 2:case 9:if(Hh(f)){Rt=0,qn=null,Lm(n);break}n=function(){Rt!==2&&Rt!==9||Bt!==e||(Rt=7),wi(e)},f.then(n,n);break e;case 3:Rt=7;break e;case 4:Rt=5;break e;case 7:Hh(f)?(Rt=0,qn=null,Lm(n)):(Rt=0,qn=null,Zr(e,n,f,7));break;case 5:var _=null;switch(ht.tag){case 26:_=ht.memoizedState;case 5:case 27:var E=ht;if(_?gg(_):E.stateNode.complete){Rt=0,qn=null;var I=E.sibling;if(I!==null)ht=I;else{var Q=E.return;Q!==null?(ht=Q,Dl(Q)):ht=null}break t}}Rt=0,qn=null,Zr(e,n,f,5);break;case 6:Rt=0,qn=null,Zr(e,n,f,6);break;case 8:pf(),Yt=6;break e;default:throw Error(r(462))}}Tx();break}catch(de){Am(e,de)}while(!0);return Ui=Qa=null,O.H=s,O.A=u,Mt=a,ht!==null?0:(Bt=null,mt=0,Zo(),Yt)}function Tx(){for(;ht!==null&&!ye();)Dm(ht)}function Dm(e){var n=em(e.alternate,e,Vi);e.memoizedProps=e.pendingProps,n===null?Dl(e):ht=n}function Lm(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Yp(a,n,n.pendingProps,n.type,void 0,mt);break;case 11:n=Yp(a,n,n.pendingProps,n.type.render,n.ref,mt);break;case 5:Cu(n);default:nm(a,n),n=ht=Ch(n,Vi),n=em(a,n,Vi)}e.memoizedProps=e.pendingProps,n===null?Dl(e):ht=n}function Zr(e,n,a,s){Ui=Qa=null,Cu(n),Ir=null,qs=0;var u=n.return;try{if(hx(e,u,n,a,mt)){Yt=1,_l(e,ni(a,e.current)),ht=null;return}}catch(f){if(u!==null)throw ht=u,f;Yt=1,_l(e,ni(a,e.current)),ht=null;return}n.flags&32768?(vt||s===1?e=!0:Xr||(mt&536870912)!==0?e=!1:(xa=e=!0,(s===2||s===9||s===3||s===6)&&(s=Xn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Nm(n,e)):Dl(n)}function Dl(e){var n=e;do{if((n.flags&32768)!==0){Nm(n,xa);return}e=n.return;var a=gx(n.alternate,n,Vi);if(a!==null){ht=a;return}if(n=n.sibling,n!==null){ht=n;return}ht=n=e}while(n!==null);Yt===0&&(Yt=5)}function Nm(e,n){do{var a=_x(e.alternate,e);if(a!==null){a.flags&=32767,ht=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){ht=e;return}ht=e=a}while(e!==null);Yt=6,ht=null}function Um(e,n,a,s,u,f,_,E,I){e.cancelPendingCommit=null;do Ll();while(cn!==0);if((Mt&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=nu,Lt(e,a,f,_,E,I),e===Bt&&(ht=Bt=null,mt=0),qr=n,Ma=e,ji=a,ff=f,df=u,Mm=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Cx(qe,function(){return Im(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=O.T,O.T=null,u=W.p,W.p=2,_=Mt,Mt|=4;try{vx(e,n,a)}finally{Mt=_,W.p=u,O.T=s}}cn=1,Om(),zm(),Pm()}}function Om(){if(cn===1){cn=0;var e=Ma,n=qr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var s=W.p;W.p=2;var u=Mt;Mt|=4;try{pm(n,e);var f=wf,_=yh(e.containerInfo),E=f.focusedElem,I=f.selectionRange;if(_!==E&&E&&E.ownerDocument&&xh(E.ownerDocument.documentElement,E)){if(I!==null&&Qc(E)){var Q=I.start,de=I.end;if(de===void 0&&(de=Q),"selectionStart"in E)E.selectionStart=Q,E.selectionEnd=Math.min(de,E.value.length);else{var me=E.ownerDocument||document,te=me&&me.defaultView||window;if(te.getSelection){var le=te.getSelection(),Ne=E.textContent.length,Ke=Math.min(I.start,Ne),Ot=I.end===void 0?Ke:Math.min(I.end,Ne);!le.extend&&Ke>Ot&&(_=Ot,Ot=Ke,Ke=_);var X=vh(E,Ke),k=vh(E,Ot);if(X&&k&&(le.rangeCount!==1||le.anchorNode!==X.node||le.anchorOffset!==X.offset||le.focusNode!==k.node||le.focusOffset!==k.offset)){var K=me.createRange();K.setStart(X.node,X.offset),le.removeAllRanges(),Ke>Ot?(le.addRange(K),le.extend(k.node,k.offset)):(K.setEnd(k.node,k.offset),le.addRange(K))}}}}for(me=[],le=E;le=le.parentNode;)le.nodeType===1&&me.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<me.length;E++){var pe=me[E];pe.element.scrollLeft=pe.left,pe.element.scrollTop=pe.top}}Vl=!!Af,wf=Af=null}finally{Mt=u,W.p=s,O.T=a}}e.current=n,cn=2}}function zm(){if(cn===2){cn=0;var e=Ma,n=qr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var s=W.p;W.p=2;var u=Mt;Mt|=4;try{cm(e,n.alternate,n)}finally{Mt=u,W.p=s,O.T=a}}cn=3}}function Pm(){if(cn===4||cn===3){cn=0,xe();var e=Ma,n=qr,a=ji,s=Mm;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?cn=5:(cn=0,qr=Ma=null,Bm(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Sa=null),ia(a),n=n.stateNode,Le&&typeof Le.onCommitFiberRoot=="function")try{Le.onCommitFiberRoot(Qe,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=O.T,u=W.p,W.p=2,O.T=null;try{for(var f=e.onRecoverableError,_=0;_<s.length;_++){var E=s[_];f(E.value,{componentStack:E.stack})}}finally{O.T=n,W.p=u}}(ji&3)!==0&&Ll(),wi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===hf?uo++:(uo=0,hf=e):uo=0,fo(0)}}function Bm(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Xs(n)))}function Ll(){return Om(),zm(),Pm(),Im()}function Im(){if(cn!==5)return!1;var e=Ma,n=ff;ff=0;var a=ia(ji),s=O.T,u=W.p;try{W.p=32>a?32:a,O.T=null,a=df,df=null;var f=Ma,_=ji;if(cn=0,qr=Ma=null,ji=0,(Mt&6)!==0)throw Error(r(331));var E=Mt;if(Mt|=4,xm(f.current),gm(f,f.current,_,a),Mt=E,fo(0,!1),Le&&typeof Le.onPostCommitFiberRoot=="function")try{Le.onPostCommitFiberRoot(Qe,f)}catch{}return!0}finally{W.p=u,O.T=s,Bm(e,n)}}function Fm(e,n,a){n=ni(a,n),n=ju(e.stateNode,n,2),e=ma(e,n,2),e!==null&&(Zt(e,2),wi(e))}function Ct(e,n,a){if(e.tag===3)Fm(e,e,a);else for(;n!==null;){if(n.tag===3){Fm(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Sa===null||!Sa.has(s))){e=ni(a,e),a=Hp(2),s=ma(n,a,2),s!==null&&(Gp(a,s,n,e),Zt(s,2),wi(s));break}}n=n.return}}function gf(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new Sx;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(lf=!0,u.add(a),e=Ax.bind(null,e,n,a),n.then(e,e))}function Ax(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Bt===e&&(mt&a)===a&&(Yt===4||Yt===3&&(mt&62914560)===mt&&300>_e()-Tl?(Mt&2)===0&&Yr(e,0):cf|=a,Wr===mt&&(Wr=0)),wi(e)}function Hm(e,n){n===0&&(n=At()),e=Ya(e,n),e!==null&&(Zt(e,n),wi(e))}function wx(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Hm(e,a)}function Rx(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Hm(e,a)}function Cx(e,n){return w(e,n)}var Nl=null,Kr=null,_f=!1,Ul=!1,vf=!1,Ea=0;function wi(e){e!==Kr&&e.next===null&&(Kr===null?Nl=Kr=e:Kr=Kr.next=e),Ul=!0,_f||(_f=!0,Lx())}function fo(e,n){if(!vf&&Ul){vf=!0;do for(var a=!1,s=Nl;s!==null;){if(e!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var _=s.suspendedLanes,E=s.pingedLanes;f=(1<<31-je(42|e)+1)-1,f&=u&~(_&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,jm(s,f))}else f=mt,f=Ze(s,s===Bt?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||ke(s,f)||(a=!0,jm(s,f));s=s.next}while(a);vf=!1}}function Dx(){Gm()}function Gm(){Ul=_f=!1;var e=0;Ea!==0&&Gx()&&(e=Ea);for(var n=_e(),a=null,s=Nl;s!==null;){var u=s.next,f=km(s,n);f===0?(s.next=null,a===null?Nl=u:a.next=u,u===null&&(Kr=a)):(a=s,(e!==0||(f&3)!==0)&&(Ul=!0)),s=u}cn!==0&&cn!==5||fo(e),Ea!==0&&(Ea=0)}function km(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var _=31-je(f),E=1<<_,I=u[_];I===-1?((E&a)===0||(E&s)!==0)&&(u[_]=Dt(E,n)):I<=n&&(e.expiredLanes|=E),f&=~E}if(n=Bt,a=mt,a=Ze(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(Rt===2||Rt===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&re(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||ke(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&re(s),ia(a)){case 2:case 8:a=Ue;break;case 32:a=qe;break;case 268435456:a=ve;break;default:a=qe}return s=Vm.bind(null,e),a=w(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&re(s),e.callbackPriority=2,e.callbackNode=null,2}function Vm(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Ll()&&e.callbackNode!==a)return null;var s=mt;return s=Ze(e,e===Bt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(Em(e,s,n),km(e,_e()),e.callbackNode!=null&&e.callbackNode===a?Vm.bind(null,e):null)}function jm(e,n){if(Ll())return null;Em(e,n,!0)}function Lx(){Vx(function(){(Mt&6)!==0?w(Re,Dx):Gm()})}function xf(){if(Ea===0){var e=zr;e===0&&(e=Ee,Ee<<=1,(Ee&261888)===0&&(Ee=256)),Ea=e}return Ea}function Xm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Go(""+e)}function Wm(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Nx(e,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=Xm((u[Mn]||null).action),_=s.submitter;_&&(n=(n=_[Mn]||null)?Xm(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var E=new Xo("action","action",null,s,u);e.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ea!==0){var I=_?Wm(u,_):new FormData(u);Iu(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(E.preventDefault(),I=_?Wm(u,_):new FormData(u),Iu(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var yf=0;yf<tu.length;yf++){var Sf=tu[yf],Ux=Sf.toLowerCase(),Ox=Sf[0].toUpperCase()+Sf.slice(1);pi(Ux,"on"+Ox)}pi(bh,"onAnimationEnd"),pi(Eh,"onAnimationIteration"),pi(Th,"onAnimationStart"),pi("dblclick","onDoubleClick"),pi("focusin","onFocus"),pi("focusout","onBlur"),pi(Kv,"onTransitionRun"),pi(Qv,"onTransitionStart"),pi(Jv,"onTransitionCancel"),pi(Ah,"onTransitionEnd"),en("onMouseEnter",["mouseout","mouseover"]),en("onMouseLeave",["mouseout","mouseover"]),en("onPointerEnter",["pointerout","pointerover"]),en("onPointerLeave",["pointerout","pointerover"]),wt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wt("onBeforeInput",["compositionend","keypress","textInput","paste"]),wt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ho));function qm(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],u=s.event;s=s.listeners;e:{var f=void 0;if(n)for(var _=s.length-1;0<=_;_--){var E=s[_],I=E.instance,Q=E.currentTarget;if(E=E.listener,I!==f&&u.isPropagationStopped())break e;f=E,u.currentTarget=Q;try{f(u)}catch(de){Yo(de)}u.currentTarget=null,f=I}else for(_=0;_<s.length;_++){if(E=s[_],I=E.instance,Q=E.currentTarget,E=E.listener,I!==f&&u.isPropagationStopped())break e;f=E,u.currentTarget=Q;try{f(u)}catch(de){Yo(de)}u.currentTarget=null,f=I}}}}function pt(e,n){var a=n[Ds];a===void 0&&(a=n[Ds]=new Set);var s=e+"__bubble";a.has(s)||(Ym(n,e,2,!1),a.add(s))}function Mf(e,n,a){var s=0;n&&(s|=4),Ym(a,e,s,n)}var Ol="_reactListening"+Math.random().toString(36).slice(2);function bf(e){if(!e[Ol]){e[Ol]=!0,et.forEach(function(a){a!=="selectionchange"&&(zx.has(a)||Mf(a,!1,e),Mf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ol]||(n[Ol]=!0,Mf("selectionchange",!1,n))}}function Ym(e,n,a,s){switch(bg(n)){case 2:var u=cy;break;case 8:u=uy;break;default:u=If}a=u.bind(null,n,a,e),u=void 0,!kc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Ef(e,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var E=s.stateNode.containerInfo;if(E===u)break;if(_===4)for(_=s.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;E!==null;){if(_=Ce(E),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){s=f=_;continue e}E=E.parentNode}}s=s.return}$d(function(){var Q=f,de=Hc(a),me=[];e:{var te=wh.get(e);if(te!==void 0){var le=Xo,Ne=e;switch(e){case"keypress":if(Vo(a)===0)break e;case"keydown":case"keyup":le=Rv;break;case"focusin":Ne="focus",le=Wc;break;case"focusout":Ne="blur",le=Wc;break;case"beforeblur":case"afterblur":le=Wc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=nh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=gv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=Lv;break;case bh:case Eh:case Th:le=xv;break;case Ah:le=Uv;break;case"scroll":case"scrollend":le=pv;break;case"wheel":le=zv;break;case"copy":case"cut":case"paste":le=Sv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=ah;break;case"toggle":case"beforetoggle":le=Bv}var Ke=(n&4)!==0,Ot=!Ke&&(e==="scroll"||e==="scrollend"),X=Ke?te!==null?te+"Capture":null:te;Ke=[];for(var k=Q,K;k!==null;){var pe=k;if(K=pe.stateNode,pe=pe.tag,pe!==5&&pe!==26&&pe!==27||K===null||X===null||(pe=Os(k,X),pe!=null&&Ke.push(po(k,pe,K))),Ot)break;k=k.return}0<Ke.length&&(te=new le(te,Ne,null,a,de),me.push({event:te,listeners:Ke}))}}if((n&7)===0){e:{if(te=e==="mouseover"||e==="pointerover",le=e==="mouseout"||e==="pointerout",te&&a!==Fc&&(Ne=a.relatedTarget||a.fromElement)&&(Ce(Ne)||Ne[aa]))break e;if((le||te)&&(te=de.window===de?de:(te=de.ownerDocument)?te.defaultView||te.parentWindow:window,le?(Ne=a.relatedTarget||a.toElement,le=Q,Ne=Ne?Ce(Ne):null,Ne!==null&&(Ot=c(Ne),Ke=Ne.tag,Ne!==Ot||Ke!==5&&Ke!==27&&Ke!==6)&&(Ne=null)):(le=null,Ne=Q),le!==Ne)){if(Ke=nh,pe="onMouseLeave",X="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(Ke=ah,pe="onPointerLeave",X="onPointerEnter",k="pointer"),Ot=le==null?te:Xe(le),K=Ne==null?te:Xe(Ne),te=new Ke(pe,k+"leave",le,a,de),te.target=Ot,te.relatedTarget=K,pe=null,Ce(de)===Q&&(Ke=new Ke(X,k+"enter",Ne,a,de),Ke.target=K,Ke.relatedTarget=Ot,pe=Ke),Ot=pe,le&&Ne)t:{for(Ke=Px,X=le,k=Ne,K=0,pe=X;pe;pe=Ke(pe))K++;pe=0;for(var Ve=k;Ve;Ve=Ke(Ve))pe++;for(;0<K-pe;)X=Ke(X),K--;for(;0<pe-K;)k=Ke(k),pe--;for(;K--;){if(X===k||k!==null&&X===k.alternate){Ke=X;break t}X=Ke(X),k=Ke(k)}Ke=null}else Ke=null;le!==null&&Zm(me,te,le,Ke,!1),Ne!==null&&Ot!==null&&Zm(me,Ot,Ne,Ke,!0)}}e:{if(te=Q?Xe(Q):window,le=te.nodeName&&te.nodeName.toLowerCase(),le==="select"||le==="input"&&te.type==="file")var xt=dh;else if(uh(te))if(hh)xt=qv;else{xt=Xv;var Pe=jv}else le=te.nodeName,!le||le.toLowerCase()!=="input"||te.type!=="checkbox"&&te.type!=="radio"?Q&&Ic(Q.elementType)&&(xt=dh):xt=Wv;if(xt&&(xt=xt(e,Q))){fh(me,xt,a,de);break e}Pe&&Pe(e,te,Q),e==="focusout"&&Q&&te.type==="number"&&Q.memoizedProps.value!=null&&Bc(te,"number",te.value)}switch(Pe=Q?Xe(Q):window,e){case"focusin":(uh(Pe)||Pe.contentEditable==="true")&&(wr=Pe,Jc=Q,ks=null);break;case"focusout":ks=Jc=wr=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,Sh(me,a,de);break;case"selectionchange":if(Zv)break;case"keydown":case"keyup":Sh(me,a,de)}var st;if(Yc)e:{switch(e){case"compositionstart":var gt="onCompositionStart";break e;case"compositionend":gt="onCompositionEnd";break e;case"compositionupdate":gt="onCompositionUpdate";break e}gt=void 0}else Ar?lh(e,a)&&(gt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(gt="onCompositionStart");gt&&(rh&&a.locale!=="ko"&&(Ar||gt!=="onCompositionStart"?gt==="onCompositionEnd"&&Ar&&(st=eh()):(la=de,Vc="value"in la?la.value:la.textContent,Ar=!0)),Pe=zl(Q,gt),0<Pe.length&&(gt=new ih(gt,e,null,a,de),me.push({event:gt,listeners:Pe}),st?gt.data=st:(st=ch(a),st!==null&&(gt.data=st)))),(st=Fv?Hv(e,a):Gv(e,a))&&(gt=zl(Q,"onBeforeInput"),0<gt.length&&(Pe=new ih("onBeforeInput","beforeinput",null,a,de),me.push({event:Pe,listeners:gt}),Pe.data=st)),Nx(me,e,Q,a,de)}qm(me,n)})}function po(e,n,a){return{instance:e,listener:n,currentTarget:a}}function zl(e,n){for(var a=n+"Capture",s=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Os(e,a),u!=null&&s.unshift(po(e,u,f)),u=Os(e,n),u!=null&&s.push(po(e,u,f))),e.tag===3)return s;e=e.return}return[]}function Px(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zm(e,n,a,s,u){for(var f=n._reactName,_=[];a!==null&&a!==s;){var E=a,I=E.alternate,Q=E.stateNode;if(E=E.tag,I!==null&&I===s)break;E!==5&&E!==26&&E!==27||Q===null||(I=Q,u?(Q=Os(a,f),Q!=null&&_.unshift(po(a,Q,I))):u||(Q=Os(a,f),Q!=null&&_.push(po(a,Q,I)))),a=a.return}_.length!==0&&e.push({event:n,listeners:_})}var Bx=/\r\n?/g,Ix=/\u0000|\uFFFD/g;function Km(e){return(typeof e=="string"?e:""+e).replace(Bx,`
`).replace(Ix,"")}function Qm(e,n){return n=Km(n),Km(e)===n}function Ut(e,n,a,s,u,f){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||br(e,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&br(e,""+s);break;case"className":Pt(e,"class",s);break;case"tabIndex":Pt(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Pt(e,a,s);break;case"style":Qd(e,s,f);break;case"data":if(n!=="object"){Pt(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Go(""+s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ut(e,n,"name",u.name,u,null),Ut(e,n,"formEncType",u.formEncType,u,null),Ut(e,n,"formMethod",u.formMethod,u,null),Ut(e,n,"formTarget",u.formTarget,u,null)):(Ut(e,n,"encType",u.encType,u,null),Ut(e,n,"method",u.method,u,null),Ut(e,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Go(""+s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=Ci);break;case"onScroll":s!=null&&pt("scroll",e);break;case"onScrollEnd":s!=null&&pt("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=Go(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""+s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":pt("beforetoggle",e),pt("toggle",e),ra(e,"popover",s);break;case"xlinkActuate":gn(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":gn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":gn(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":gn(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":gn(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":gn(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":gn(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":gn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":gn(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ra(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=dv.get(a)||a,ra(e,a,s))}}function Tf(e,n,a,s,u,f){switch(a){case"style":Qd(e,s,f);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"children":typeof s=="string"?br(e,s):(typeof s=="number"||typeof s=="bigint")&&br(e,""+s);break;case"onScroll":s!=null&&pt("scroll",e);break;case"onScrollEnd":s!=null&&pt("scrollend",e);break;case"onClick":s!=null&&(e.onclick=Ci);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!tt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[Mn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof s=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,s,u);break e}a in e?e[a]=s:s===!0?e.setAttribute(a,""):ra(e,a,s)}}}function yn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pt("error",e),pt("load",e);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ut(e,n,f,_,a,null)}}u&&Ut(e,n,"srcSet",a.srcSet,a,null),s&&Ut(e,n,"src",a.src,a,null);return;case"input":pt("invalid",e);var E=f=_=u=null,I=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var de=a[s];if(de!=null)switch(s){case"name":u=de;break;case"type":_=de;break;case"checked":I=de;break;case"defaultChecked":Q=de;break;case"value":f=de;break;case"defaultValue":E=de;break;case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(r(137,n));break;default:Ut(e,n,s,de,a,null)}}Us(e,f,E,I,Q,_,u,!1);return;case"select":pt("invalid",e),s=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":_=E;break;case"multiple":s=E;default:Ut(e,n,u,E,a,null)}n=f,a=_,e.multiple=!!s,n!=null?Mr(e,!!s,n,!1):a!=null&&Mr(e,!!s,a,!0);return;case"textarea":pt("invalid",e),f=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":s=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Ut(e,n,_,E,a,null)}Zd(e,s,u,f);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?e.selected=s&&typeof s!="function"&&typeof s!="symbol":Ut(e,n,I,s,a,null));return;case"dialog":pt("beforetoggle",e),pt("toggle",e),pt("cancel",e),pt("close",e);break;case"iframe":case"object":pt("load",e);break;case"video":case"audio":for(s=0;s<ho.length;s++)pt(ho[s],e);break;case"image":pt("error",e),pt("load",e);break;case"details":pt("toggle",e);break;case"embed":case"source":case"link":pt("error",e),pt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ut(e,n,Q,s,a,null)}return;default:if(Ic(n)){for(de in a)a.hasOwnProperty(de)&&(s=a[de],s!==void 0&&Tf(e,n,de,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Ut(e,n,E,s,a,null))}function Fx(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,E=null,I=null,Q=null,de=null;for(le in a){var me=a[le];if(a.hasOwnProperty(le)&&me!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":I=me;default:s.hasOwnProperty(le)||Ut(e,n,le,null,s,me)}}for(var te in s){var le=s[te];if(me=a[te],s.hasOwnProperty(te)&&(le!=null||me!=null))switch(te){case"type":f=le;break;case"name":u=le;break;case"checked":Q=le;break;case"defaultChecked":de=le;break;case"value":_=le;break;case"defaultValue":E=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(r(137,n));break;default:le!==me&&Ut(e,n,te,le,s,me)}}Ns(e,_,E,I,Q,de,f,u);return;case"select":le=_=E=te=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":le=I;default:s.hasOwnProperty(f)||Ut(e,n,f,null,s,I)}for(u in s)if(f=s[u],I=a[u],s.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":te=f;break;case"defaultValue":E=f;break;case"multiple":_=f;default:f!==I&&Ut(e,n,u,f,s,I)}n=E,a=_,s=le,te!=null?Mr(e,!!a,te,!1):!!s!=!!a&&(n!=null?Mr(e,!!a,n,!0):Mr(e,!!a,a?[]:"",!1));return;case"textarea":le=te=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ut(e,n,E,null,s,u)}for(_ in s)if(u=s[_],f=a[_],s.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":te=u;break;case"defaultValue":le=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Ut(e,n,_,u,s,f)}Yd(e,te,le);return;case"option":for(var Ne in a)te=a[Ne],a.hasOwnProperty(Ne)&&te!=null&&!s.hasOwnProperty(Ne)&&(Ne==="selected"?e.selected=!1:Ut(e,n,Ne,null,s,te));for(I in s)te=s[I],le=a[I],s.hasOwnProperty(I)&&te!==le&&(te!=null||le!=null)&&(I==="selected"?e.selected=te&&typeof te!="function"&&typeof te!="symbol":Ut(e,n,I,te,s,le));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ke in a)te=a[Ke],a.hasOwnProperty(Ke)&&te!=null&&!s.hasOwnProperty(Ke)&&Ut(e,n,Ke,null,s,te);for(Q in s)if(te=s[Q],le=a[Q],s.hasOwnProperty(Q)&&te!==le&&(te!=null||le!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(te!=null)throw Error(r(137,n));break;default:Ut(e,n,Q,te,s,le)}return;default:if(Ic(n)){for(var Ot in a)te=a[Ot],a.hasOwnProperty(Ot)&&te!==void 0&&!s.hasOwnProperty(Ot)&&Tf(e,n,Ot,void 0,s,te);for(de in s)te=s[de],le=a[de],!s.hasOwnProperty(de)||te===le||te===void 0&&le===void 0||Tf(e,n,de,te,s,le);return}}for(var X in a)te=a[X],a.hasOwnProperty(X)&&te!=null&&!s.hasOwnProperty(X)&&Ut(e,n,X,null,s,te);for(me in s)te=s[me],le=a[me],!s.hasOwnProperty(me)||te===le||te==null&&le==null||Ut(e,n,me,te,s,le)}function Jm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Hx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,_=u.initiatorType,E=u.duration;if(f&&E&&Jm(_)){for(_=0,E=u.responseEnd,s+=1;s<a.length;s++){var I=a[s],Q=I.startTime;if(Q>E)break;var de=I.transferSize,me=I.initiatorType;de&&Jm(me)&&(I=I.responseEnd,_+=de*(I<E?1:(E-Q)/(I-Q)))}if(--s,n+=8*(f+_)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Af=null,wf=null;function Pl(e){return e.nodeType===9?e:e.ownerDocument}function $m(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function eg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Rf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Cf=null;function Gx(){var e=window.event;return e&&e.type==="popstate"?e===Cf?!1:(Cf=e,!0):(Cf=null,!1)}var tg=typeof setTimeout=="function"?setTimeout:void 0,kx=typeof clearTimeout=="function"?clearTimeout:void 0,ng=typeof Promise=="function"?Promise:void 0,Vx=typeof queueMicrotask=="function"?queueMicrotask:typeof ng<"u"?function(e){return ng.resolve(null).then(e).catch(jx)}:tg;function jx(e){setTimeout(function(){throw e})}function Ta(e){return e==="head"}function ig(e,n){var a=n,s=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(u),es(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")mo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,mo(a);for(var f=a.firstChild;f;){var _=f.nextSibling,E=f.nodeName;f[oe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&mo(e.ownerDocument.body);a=u}while(a);es(n)}function ag(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function Df(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Df(a),ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Xx(e,n,a,s){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[oe])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=oi(e.nextSibling),e===null)break}return null}function Wx(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=oi(e.nextSibling),e===null))return null;return e}function rg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=oi(e.nextSibling),e===null))return null;return e}function Lf(e){return e.data==="$?"||e.data==="$~"}function Nf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function qx(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function oi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Uf=null;function sg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return oi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function og(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function lg(e,n,a){switch(n=Pl(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function mo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ae(e)}var li=new Map,cg=new Set;function Bl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Xi=W.d;W.d={f:Yx,r:Zx,D:Kx,C:Qx,L:Jx,m:$x,X:ty,S:ey,M:ny};function Yx(){var e=Xi.f(),n=Rl();return e||n}function Zx(e){var n=ze(e);n!==null&&n.tag===5&&n.type==="form"?Ap(n):Xi.r(e)}var Qr=typeof document>"u"?null:document;function ug(e,n,a){var s=Qr;if(s&&typeof n=="string"&&n){var u=bn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),cg.has(u)||(cg.add(u),e={rel:e,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),yn(n,"link",e),Ie(n),s.head.appendChild(n)))}}function Kx(e){Xi.D(e),ug("dns-prefetch",e,null)}function Qx(e,n){Xi.C(e,n),ug("preconnect",e,n)}function Jx(e,n,a){Xi.L(e,n,a);var s=Qr;if(s&&e&&n){var u='link[rel="preload"][as="'+bn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+bn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+bn(a.imageSizes)+'"]')):u+='[href="'+bn(e)+'"]';var f=u;switch(n){case"style":f=Jr(e);break;case"script":f=$r(e)}li.has(f)||(e=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),li.set(f,e),s.querySelector(u)!==null||n==="style"&&s.querySelector(go(f))||n==="script"&&s.querySelector(_o(f))||(n=s.createElement("link"),yn(n,"link",e),Ie(n),s.head.appendChild(n)))}}function $x(e,n){Xi.m(e,n);var a=Qr;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+bn(s)+'"][href="'+bn(e)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=$r(e)}if(!li.has(f)&&(e=x({rel:"modulepreload",href:e},n),li.set(f,e),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(_o(f)))return}s=a.createElement("link"),yn(s,"link",e),Ie(s),a.head.appendChild(s)}}}function ey(e,n,a){Xi.S(e,n,a);var s=Qr;if(s&&e){var u=Ye(s).hoistableStyles,f=Jr(e);n=n||"default";var _=u.get(f);if(!_){var E={loading:0,preload:null};if(_=s.querySelector(go(f)))E.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":n},a),(a=li.get(f))&&Of(e,a);var I=_=s.createElement("link");Ie(I),yn(I,"link",e),I._p=new Promise(function(Q,de){I.onload=Q,I.onerror=de}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Il(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:E},u.set(f,_)}}}function ty(e,n){Xi.X(e,n);var a=Qr;if(a&&e){var s=Ye(a).hoistableScripts,u=$r(e),f=s.get(u);f||(f=a.querySelector(_o(u)),f||(e=x({src:e,async:!0},n),(n=li.get(u))&&zf(e,n),f=a.createElement("script"),Ie(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function ny(e,n){Xi.M(e,n);var a=Qr;if(a&&e){var s=Ye(a).hoistableScripts,u=$r(e),f=s.get(u);f||(f=a.querySelector(_o(u)),f||(e=x({src:e,async:!0,type:"module"},n),(n=li.get(u))&&zf(e,n),f=a.createElement("script"),Ie(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function fg(e,n,a,s){var u=(u=Se.current)?Bl(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Jr(a.href),a=Ye(u).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Jr(a.href);var f=Ye(u).hoistableStyles,_=f.get(e);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,_),(f=u.querySelector(go(e)))&&!f._p&&(_.instance=f,_.state.loading=5),li.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},li.set(e,a),f||iy(u,e,a,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=$r(a),a=Ye(u).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Jr(e){return'href="'+bn(e)+'"'}function go(e){return'link[rel="stylesheet"]['+e+"]"}function dg(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function iy(e,n,a,s){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=e.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),yn(n,"link",a),Ie(n),e.head.appendChild(n))}function $r(e){return'[src="'+bn(e)+'"]'}function _o(e){return"script[async]"+e}function hg(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+bn(a.href)+'"]');if(s)return n.instance=s,Ie(s),s;var u=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Ie(s),yn(s,"style",u),Il(s,a.precedence,e),n.instance=s;case"stylesheet":u=Jr(a.href);var f=e.querySelector(go(u));if(f)return n.state.loading|=4,n.instance=f,Ie(f),f;s=dg(a),(u=li.get(u))&&Of(s,u),f=(e.ownerDocument||e).createElement("link"),Ie(f);var _=f;return _._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),yn(f,"link",s),n.state.loading|=4,Il(f,a.precedence,e),n.instance=f;case"script":return f=$r(a.src),(u=e.querySelector(_o(f)))?(n.instance=u,Ie(u),u):(s=a,(u=li.get(f))&&(s=x({},a),zf(s,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ie(u),yn(u,"link",s),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Il(s,a.precedence,e));return n.instance}function Il(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,_=0;_<s.length;_++){var E=s[_];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Of(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function zf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Fl=null;function pg(e,n,a){if(Fl===null){var s=new Map,u=Fl=new Map;u.set(a,s)}else u=Fl,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[oe]||f[$t]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=e+_;var E=s.get(_);E?E.push(f):s.set(_,[f])}}return s}function mg(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function ay(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function gg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ry(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Jr(s.href),f=n.querySelector(go(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Hl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Ie(f);return}f=n.ownerDocument||n,s=dg(s),(u=li.get(u))&&Of(s,u),f=f.createElement("link"),Ie(f);var _=f;_._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),yn(f,"link",s),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Hl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Pf=0;function sy(e,n){return e.stylesheets&&e.count===0&&kl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&kl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Pf===0&&(Pf=62500*Hx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&kl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Pf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function Hl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)kl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Gl=null;function kl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gl=new Map,n.forEach(oy,e),Gl=null,Hl.call(e))}function oy(e,n){if(!(n.state.loading&4)){var a=Gl.get(e);if(a)var s=a.get(null);else{a=new Map,Gl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||s,f===s&&a.set(null,u),a.set(_,u),this.count++,s=Hl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var vo={$$typeof:R,Provider:null,Consumer:null,_currentValue:J,_currentValue2:J,_threadCount:0};function ly(e,n,a,s,u,f,_,E,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Wt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wt(0),this.hiddenUpdates=Wt(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function _g(e,n,a,s,u,f,_,E,I,Q,de,me){return e=new ly(e,n,a,_,I,Q,de,me,E),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),e.current=f,f.stateNode=e,n=pu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},vu(f),e}function vg(e){return e?(e=Dr,e):Dr}function xg(e,n,a,s,u,f){u=vg(u),s.context===null?s.context=u:s.pendingContext=u,s=pa(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=ma(e,s,n),a!==null&&(In(a,e,n),Zs(a,e,n))}function yg(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Bf(e,n){yg(e,n),(e=e.alternate)&&yg(e,n)}function Sg(e){if(e.tag===13||e.tag===31){var n=Ya(e,67108864);n!==null&&In(n,e,67108864),Bf(e,67108864)}}function Mg(e){if(e.tag===13||e.tag===31){var n=Zn();n=Rs(n);var a=Ya(e,n);a!==null&&In(a,e,n),Bf(e,n)}}var Vl=!0;function cy(e,n,a,s){var u=O.T;O.T=null;var f=W.p;try{W.p=2,If(e,n,a,s)}finally{W.p=f,O.T=u}}function uy(e,n,a,s){var u=O.T;O.T=null;var f=W.p;try{W.p=8,If(e,n,a,s)}finally{W.p=f,O.T=u}}function If(e,n,a,s){if(Vl){var u=Ff(s);if(u===null)Ef(e,n,s,jl,a),Eg(e,s);else if(dy(u,e,n,a,s))s.stopPropagation();else if(Eg(e,s),n&4&&-1<fy.indexOf(e)){for(;u!==null;){var f=ze(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Te(f.pendingLanes);if(_!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var I=1<<31-je(_);E.entanglements[1]|=I,_&=~I}wi(f),(Mt&6)===0&&(Al=_e()+500,fo(0))}}break;case 31:case 13:E=Ya(f,2),E!==null&&In(E,f,2),Rl(),Bf(f,2)}if(f=Ff(s),f===null&&Ef(e,n,s,jl,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else Ef(e,n,s,null,a)}}function Ff(e){return e=Hc(e),Hf(e)}var jl=null;function Hf(e){if(jl=null,e=Ce(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return jl=e,null}function bg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ge()){case Re:return 2;case Ue:return 8;case qe:case rt:return 32;case ve:return 268435456;default:return 32}default:return 32}}var Gf=!1,Aa=null,wa=null,Ra=null,xo=new Map,yo=new Map,Ca=[],fy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Eg(e,n){switch(e){case"focusin":case"focusout":Aa=null;break;case"dragenter":case"dragleave":wa=null;break;case"mouseover":case"mouseout":Ra=null;break;case"pointerover":case"pointerout":xo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":yo.delete(n.pointerId)}}function So(e,n,a,s,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ze(n),n!==null&&Sg(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function dy(e,n,a,s,u){switch(n){case"focusin":return Aa=So(Aa,e,n,a,s,u),!0;case"dragenter":return wa=So(wa,e,n,a,s,u),!0;case"mouseover":return Ra=So(Ra,e,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return xo.set(f,So(xo.get(f)||null,e,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,yo.set(f,So(yo.get(f)||null,e,n,a,s,u)),!0}return!1}function Tg(e){var n=Ce(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,ja(e.priority,function(){Mg(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,ja(e.priority,function(){Mg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Ff(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);Fc=s,a.target.dispatchEvent(s),Fc=null}else return n=ze(a),n!==null&&Sg(n),e.blockedOn=a,!1;n.shift()}return!0}function Ag(e,n,a){Xl(e)&&a.delete(n)}function hy(){Gf=!1,Aa!==null&&Xl(Aa)&&(Aa=null),wa!==null&&Xl(wa)&&(wa=null),Ra!==null&&Xl(Ra)&&(Ra=null),xo.forEach(Ag),yo.forEach(Ag)}function Wl(e,n){e.blockedOn===n&&(e.blockedOn=null,Gf||(Gf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,hy)))}var ql=null;function wg(e){ql!==e&&(ql=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ql===e&&(ql=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],u=e[n+2];if(typeof s!="function"){if(Hf(s||a)===null)continue;break}var f=ze(a);f!==null&&(e.splice(n,3),n-=3,Iu(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function es(e){function n(I){return Wl(I,e)}Aa!==null&&Wl(Aa,e),wa!==null&&Wl(wa,e),Ra!==null&&Wl(Ra,e),xo.forEach(n),yo.forEach(n);for(var a=0;a<Ca.length;a++){var s=Ca[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<Ca.length&&(a=Ca[0],a.blockedOn===null);)Tg(a),a.blockedOn===null&&Ca.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],_=u[Mn]||null;if(typeof f=="function")_||wg(a);else if(_){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Mn]||null)E=_.formAction;else if(Hf(u)!==null)continue}else E=_.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),wg(a)}}}function Rg(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function kf(e){this._internalRoot=e}Yl.prototype.render=kf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=Zn();xg(a,s,e,n,null,null)},Yl.prototype.unmount=kf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;xg(e.current,2,null,e,null,null),Rl(),n[aa]=null}};function Yl(e){this._internalRoot=e}Yl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Cs();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Ca.length&&n!==0&&n<Ca[a].priority;a++);Ca.splice(a,0,e),a===0&&Tg(e)}};var Cg=t.version;if(Cg!=="19.2.4")throw Error(r(527,Cg,"19.2.4"));W.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var py={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zl.isDisabled&&Zl.supportsFiber)try{Qe=Zl.inject(py),Le=Zl}catch{}}return bo.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,s="",u=Pp,f=Bp,_=Ip;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=_g(e,1,!1,null,null,a,s,null,u,f,_,Rg),e[aa]=n.current,bf(e),new kf(n)},bo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var s=!1,u="",f=Pp,_=Bp,E=Ip,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=_g(e,1,!0,n,a??null,s,u,I,f,_,E,Rg),n.context=vg(null),a=n.current,s=Zn(),s=Rs(s),u=pa(s),u.callback=null,ma(a,u,s),a=s,n.current.lanes=a,Zt(n,a),wi(n),e[aa]=n.current,bf(e),new Yl(n)},bo.version="19.2.4",bo}var Fg;function Ey(){if(Fg)return Xf.exports;Fg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Xf.exports=by(),Xf.exports}var Ty=Ey();const Ay=__(Ty),Va=()=>{const o=Je.useCallback(r=>{window.history.pushState({},"",r==="home"?"/":`/${r}`),window.dispatchEvent(new PopStateEvent("popstate")),window.scrollTo(0,0)},[]),t=Je.useCallback(r=>{setTimeout(()=>{document.getElementById(r)?.scrollIntoView({behavior:"smooth"})},100)},[]),i=Je.useCallback(()=>{const r=window.location.pathname;return r==="/about"?"about":r==="/work"?"work":r==="/sponsorship"?"sponsorship":r==="/resources"?"resources":r==="/atom"?"atom":"home"},[]);return{navigateTo:o,scrollToSection:t,getInitialView:i}},Do=({size:o=24,className:t=""})=>y.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,fill:"currentColor",viewBox:"0 0 16 16",className:t,children:y.jsx("path",{d:"M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"})}),wy=({size:o=24,className:t=""})=>y.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,fill:"currentColor",viewBox:"0 0 24 24",className:t,children:y.jsx("path",{d:"M12 10.8c-1.6-3.6-5.3-5.4-8.4-5.4-1 0-1.8.1-2.3.3-.6.2-1 .8-.9 1.5.1 1.4 1.1 5.1 4.8 8.8-3.4 1.3-6.1 4.2-5.1 8.3.1.4.5.7.9.7h.1c3.5 0 7.3-3.3 10.9-9.1 3.6 5.8 7.4 9.1 10.9 9.1h.1c.4 0 .8-.3.9-.7 1-4.1-1.7-7-5.1-8.3 3.7-3.7 4.7-7.4 4.8-8.8.1-.7-.3-1.3-.9-1.5-.5-.2-1.3-.3-2.3-.3-3.1 0-6.8 1.8-8.4 5.4z"})}),Ry=({size:o=24,className:t=""})=>y.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,viewBox:"0 0 24 24",fill:"none",className:t,stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[y.jsx("defs",{children:y.jsx("clipPath",{id:"siren-eye-opening",children:y.jsx("path",{d:"M2 15.6C7 15.2 10.3 10 14.7 8.7c2.9-.8 5.4-.6 7.1-.1-1.1 1.8-3.6 4.9-5.6 6.7C12.1 17.4 6.7 17.8 2 15.6Z"})})}),y.jsxs("g",{clipPath:"url(#siren-eye-opening)",stroke:"none",children:[y.jsx("ellipse",{cx:"13.5",cy:"12.8",rx:"2.6",ry:"3.1",transform:"rotate(32 13.5 12.8)",fill:"currentColor"}),y.jsx("circle",{cx:"13.9",cy:"12.6",r:"1.1",fill:"#241c19"})]}),y.jsx("path",{d:"M3.4 7.5c4.6.4 8.9-.5 12.6-1.8 2.4-.9 4.3-2.1 6.1-3.5",strokeWidth:"1.5"}),y.jsx("path",{d:"M2 15.6C7 15.2 10.3 10 14.7 8.7c2.9-.8 5.4-.6 7.1-.1L23.6 4.8c-.1 3.9-1.8 6.8-4.5 8.7",strokeWidth:"1.55"}),y.jsx("path",{d:"M2 15.6c4.7 2.2 10.1 1.8 14.2-.3 1.1-.6 2.1-1.2 2.9-1.8",strokeWidth:"1.2"})]});const Cy=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Dy=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,r)=>r?r.toUpperCase():i.toLowerCase()),Hg=o=>{const t=Dy(o);return t.charAt(0).toUpperCase()+t.slice(1)},x_=(...o)=>o.filter((t,i,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===i).join(" ").trim(),Ly=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};var Ny={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Uy=Je.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:h,...d},p)=>Je.createElement("svg",{ref:p,...Ny,width:t,height:t,stroke:o,strokeWidth:r?Number(i)*24/Number(t):i,className:x_("lucide",l),...!c&&!Ly(d)&&{"aria-hidden":"true"},...d},[...h.map(([m,g])=>Je.createElement(m,g)),...Array.isArray(c)?c:[c]]));const _t=(o,t)=>{const i=Je.forwardRef(({className:r,...l},c)=>Je.createElement(Uy,{ref:c,iconNode:t,className:x_(`lucide-${Cy(Hg(o))}`,`lucide-${o}`,r),...l}));return i.displayName=Hg(o),i};const Oy=[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]],zy=_t("arrow-down-right",Oy);const Py=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],By=_t("arrow-down-to-line",Py);const Iy=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Lc=_t("arrow-left",Iy);const Fy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Gg=_t("arrow-right",Fy);const Hy=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],ea=_t("arrow-up-right",Hy);const Gy=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],ky=_t("bike",Gy);const Vy=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],y_=_t("book-open",Vy);const jy=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Xy=_t("calendar",jy);const Wy=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],qy=_t("camera",Wy);const Yy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Zy=_t("check",Yy);const Ky=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]],Qy=_t("chef-hat",Ky);const Jy=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],$y=_t("chevron-left",Jy);const eS=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],S_=_t("chevron-right",eS);const tS=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],nS=_t("clock",tS);const iS=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],M_=_t("code-xml",iS);const aS=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],rS=_t("copy",aS);const sS=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Hd=_t("download",sS);const oS=[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z",key:"9m4mmf"}],["path",{d:"m2.5 21.5 1.4-1.4",key:"17g3f0"}],["path",{d:"m20.1 3.9 1.4-1.4",key:"1qn309"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z",key:"1t2c92"}],["path",{d:"m9.6 14.4 4.8-4.8",key:"6umqxw"}]],lS=_t("dumbbell",oS);const cS=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Gd=_t("external-link",cS);const uS=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],fS=_t("gamepad-2",uS);const dS=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],b_=_t("github",dS);const hS=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],pS=_t("instagram",hS);const mS=[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]],gS=_t("languages",mS);const _S=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],vS=_t("linkedin",_S);const xS=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Oo=_t("mail",xS);const yS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],SS=_t("map-pin",yS);const MS=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],bS=_t("menu",MS);const ES=[["path",{d:"m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12",key:"80a601"}],["path",{d:"M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5",key:"j0ngtp"}],["circle",{cx:"16",cy:"7",r:"5",key:"d08jfb"}]],TS=_t("mic-vocal",ES);const AS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],wS=_t("pause",AS);const RS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],CS=_t("play",RS);const DS=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],LS=_t("tag",DS);const NS=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],US=_t("twitter",NS);const OS=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],zS=_t("user",OS);const PS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],E_=_t("volume-2",PS);const BS=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],zo=_t("x",BS);const IS=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],T_=_t("youtube",IS),FS=({currentView:o,onOpenResume:t})=>{const{navigateTo:i}=Va(),[r,l]=Je.useState(!1);v_.useEffect(()=>{const h=()=>{l(!1)};if(r)return window.addEventListener("scroll",h),()=>window.removeEventListener("scroll",h)},[r]);const c=h=>{h(),l(!1)};return y.jsxs("nav",{className:"site-nav site-nav--editorial",children:[y.jsxs("div",{className:"site-nav__inner",children:[y.jsxs("a",{href:"/",onClick:h=>{h.preventDefault(),i("home")},className:"site-nav__brand",children:[y.jsx(Ry,{size:27,className:"site-nav__mark"}),y.jsx("span",{children:"ajenaration"})]}),y.jsxs("div",{className:"site-nav__links",children:[y.jsx("button",{onClick:()=>i("home"),className:`site-nav__link ${o==="home"?"is-active":""}`,children:"Home"}),y.jsx("button",{onClick:()=>i("about"),className:`site-nav__link ${o==="about"?"is-active":""}`,children:"About"}),y.jsx("button",{onClick:()=>i("work"),className:`site-nav__link ${o==="work"?"is-active":""}`,children:"Work"}),y.jsx("button",{onClick:()=>i("resources"),className:`site-nav__link ${o==="resources"?"is-active":""}`,children:"Resources"}),y.jsx("button",{onClick:()=>i("sponsorship"),className:`site-nav__link ${o==="sponsorship"?"is-active":""}`,children:"Sponsorship"}),y.jsx("button",{onClick:t,className:"site-nav__hire",children:"Hire Me"})]}),y.jsx("button",{className:"site-nav__menu-toggle",onClick:()=>l(!r),"aria-label":r?"Close navigation menu":"Open navigation menu","aria-expanded":r,"aria-controls":"mobile-navigation",children:r?y.jsx(zo,{size:24}):y.jsx(bS,{size:24})})]}),r&&y.jsx("div",{id:"mobile-navigation",className:"site-nav__mobile",children:y.jsxs("div",{className:"site-nav__mobile-inner",children:[y.jsx("button",{onClick:()=>c(()=>i("home")),className:`site-nav__mobile-link ${o==="home"?"is-active":""}`,children:"Home"}),y.jsx("button",{onClick:()=>c(()=>i("about")),className:`site-nav__mobile-link ${o==="about"?"is-active":""}`,children:"About"}),y.jsx("button",{onClick:()=>c(()=>i("work")),className:`site-nav__mobile-link ${o==="work"?"is-active":""}`,children:"Work"}),y.jsx("button",{onClick:()=>c(()=>i("resources")),className:`site-nav__mobile-link ${o==="resources"?"is-active":""}`,children:"Resources"}),y.jsx("button",{onClick:()=>c(()=>i("sponsorship")),className:`site-nav__mobile-link ${o==="sponsorship"?"is-active":""}`,children:"Sponsorship"}),y.jsx("button",{onClick:()=>{c(t)},className:"site-nav__hire site-nav__hire--mobile",children:"Hire Me"})]})})]})},HS=()=>y.jsx("footer",{className:"py-10 border-t border-white/10 text-center text-gray-500 text-sm",children:y.jsxs("p",{children:["© 2026 ",y.jsx("span",{className:"font-accent",children:"ajenaration"}),"."]})}),or={github:"https://github.com/ajenaration",twitter:"https://twitter.com/ajenaration",instagram:"https://instagram.com/ajenaration",tiktok:"https://tiktok.com/@ajenaration",youtube:"https://youtube.com/@ajenaration",bluesky:"https://bsky.app/profile/ajenaration.bsky.social",linkedin:"https://linkedin.com/in/ayana-n/"},Mc=["TECHGEAR","ROGERS","FIDO","A&CO","LOGIC","MLH","TAIT"],GS=[{id:"smash-bros",title:"PC/Switch Gamer",story:"Super Smash Bros. Ultimate is my fave, but I also play Marvel Rivals, Valorant, Hex Puzzle Adventure, and The Legend of Zelda: Tears of the Kingdom.",icon:fS,position:"top-left"},{id:"strength-training",title:"Strength training since 15",story:"My dad enrolled me and I’ve been hooked.",icon:lS,position:"top-right"},{id:"languages",title:"15 dialects",story:"I can probably say a sentence in your language.",icon:gS,position:"middle-left"},{id:"honey-jerk-salmon",title:"Cheffin’",story:"You’ll love my honey jerk salmon.",icon:Qy,position:"middle-right"},{id:"egmond-ride",title:"Fixed gear",story:"I biked 50 km to the closest McDonald’s in Egmond aan Zee.",icon:ky,position:"bottom-left"},{id:"freestyle",title:"Freestyling",story:"I’ll win a freestyle against you.",icon:TS,position:"bottom-center"},{id:"model-campaigns",title:"Moggin’ n Modelling",story:"I’ve campaigned in Asia.",icon:qy,position:"bottom-right"}],kS=()=>{const[o,t]=Je.useState(null),[i,r]=Je.useState(null),[l,c]=Je.useState(null),[h,d]=Je.useState(!1),[p,m]=Je.useState(!1);Je.useEffect(()=>{const b=window.matchMedia("(prefers-reduced-motion: reduce)"),A=()=>m(b.matches);return A(),b.addEventListener("change",A),()=>b.removeEventListener("change",A)},[]);const g=h||p,x=p?"Motion reduced by system preference":h?"Resume floating icons":"Pause floating icons",S=i??l??o;return y.jsxs("div",{className:`home-stickers${g?" is-paused":""}`,role:"group","aria-label":"Off the clock",children:[y.jsx("button",{type:"button",className:"home-stickers__motion-control",onClick:()=>d(b=>!b),"aria-label":x,"aria-pressed":g,disabled:p,children:g?y.jsx(CS,{size:14,"aria-hidden":"true"}):y.jsx(wS,{size:14,"aria-hidden":"true"})}),GS.map(({id:b,title:A,story:T,icon:M,position:v},P)=>{const R=S===b,z=`home-sticker-story-${b}`;return y.jsxs("button",{type:"button",className:`home-sticker home-sticker--${v}${R?" is-visible":""}`,onClick:()=>t(o===b?null:b),onPointerEnter:q=>{q.pointerType==="mouse"&&r(b)},onPointerLeave:()=>r(q=>q===b?null:q),onFocus:()=>c(b),onBlur:()=>c(q=>q===b?null:q),"aria-label":A,"aria-expanded":R,"aria-controls":z,"aria-describedby":z,style:{animationDelay:`${P*-.45}s`},children:[y.jsx(M,{size:20,"aria-hidden":"true"}),y.jsxs("span",{id:z,className:"home-sticker__story",children:[y.jsx("strong",{children:A}),y.jsx("span",{children:T})]})]},b)})]})},VS=({onOpenAboutModal:o})=>y.jsx("section",{id:"home",className:"home-hero",children:y.jsxs("div",{className:"home-hero__inner",children:[y.jsxs("div",{className:"home-hero__copy",children:[y.jsxs("button",{type:"button",onClick:o,className:"home-hero__availability",children:[y.jsx("span",{className:"home-hero__availability-dot","aria-hidden":"true"}),y.jsx("span",{children:"Available for Developer Advocate and Backend roles"}),y.jsx(ea,{size:16,"aria-hidden":"true"})]}),y.jsx("p",{className:"home-hero__name",children:"Ayana “ajena” Nithey"}),y.jsxs("p",{className:"home-hero__eyebrow",children:["Backend engineer ",y.jsx("span",{"aria-hidden":"true",children:"/"})," Developer advocate"]}),y.jsx("h1",{className:"home-hero__title",children:"I build backend systems and help developers get the most out of them."}),y.jsx("p",{className:"home-hero__description",children:"Engineering, practical education, and technical storytelling. Grounded in the work and the people behind it."}),y.jsxs("div",{className:"home-hero__actions",children:[y.jsxs("a",{href:"#work",className:"editorial-button editorial-button--primary",children:["Explore my work ",y.jsx(zy,{size:17,"aria-hidden":"true"})]}),y.jsxs("a",{href:"/ayana-n-resume.pdf",download:!0,className:"editorial-button editorial-button--text",children:["Download résumé ",y.jsx(Hd,{size:16,"aria-hidden":"true"})]})]}),y.jsxs("div",{className:"home-hero__socials","aria-label":"Social profiles",children:[y.jsx("a",{href:or.linkedin,target:"_blank",rel:"noopener noreferrer","aria-label":"LinkedIn",children:y.jsx(vS,{size:18})}),y.jsx("a",{href:or.github,target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",children:y.jsx(b_,{size:18})}),y.jsx("a",{href:or.twitter,target:"_blank",rel:"noopener noreferrer","aria-label":"Twitter",children:y.jsx(US,{size:18})}),y.jsx("a",{href:or.instagram,target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:y.jsx(pS,{size:18})}),y.jsx("a",{href:or.youtube,target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",children:y.jsx(T_,{size:18})}),y.jsx("a",{href:or.tiktok,target:"_blank",rel:"noopener noreferrer","aria-label":"TikTok",children:y.jsx(Do,{size:18})}),y.jsx("a",{href:or.bluesky,target:"_blank",rel:"noopener noreferrer","aria-label":"Bluesky",children:y.jsx(wy,{size:18})})]})]}),y.jsxs("figure",{className:"home-hero__portrait",children:[y.jsx("img",{src:"/images/ayana-hero.png",alt:"Portrait of Ayana with a white cutout outline"}),y.jsx(kS,{}),y.jsx("figcaption",{children:y.jsxs("span",{children:[y.jsx(SS,{size:14,"aria-hidden":"true"})," Toronto & New York"]})})]})]})}),jS=[{id:1,title:"Atom: Generative Particle Study",description:"A creative-coding experiment built while learning Claude: procedural Three.js particles morph through six forms, with Claude generating short reflections on the visuals.",tags:["Three.js","React","TypeScript","Claude API","Generative Art"],image:"/images/atom-particles.svg",link:"",demoUrl:"/atom"},{id:2,title:"Pokéview",description:"Built a community data platform for Pokémon trainers with collection analytics, trainer profiles, and searchable in-game data.",tags:["PHP","AWS","MySQL","JavaScript"],image:"/images/pv-01.gif",link:"https://github.com/ajenaration/pokeview"},{id:3,title:"Mobile/Web Inventory Upgrade @ Rogers/Fido",description:"Contributed to a Rogers/Fido inventory upgrade focused on dependable tracking, reconciliation, and order processing across web and mobile workflows.",tags:["React","Node.js","Supply Chain","Full Stack","Enterprise Systems"],image:"/images/r-01.gif",link:""}],XS=[{id:13,title:"Think Like a Lead Engineer: System Design for Beginners",excerpt:"Demystifying system design through three mental models refined from 100+ production engineering interviews. Learn the Sprocky Checklist, think about what others miss, and apply the Grandma Test to solve any system design problem with confidence.",date:"January 18, 2026",readTime:"15 min read",platform:"Medium",url:"#"},{id:1,title:"AI Tools & Workflows: Building Your Development Stack in 2025",excerpt:"Explore essential AI tools and workflows that are transforming development. From code generation to automation, discover how to integrate these tools into your development process.",date:"January 18, 2026",readTime:"13 min read",platform:"Medium",url:"#"},{id:2,title:"Documenting AI: Best Practices for AI Tool Integration",excerpt:"Learn how to document and standardize AI tool usage across your team. Create workflows that maximize efficiency while maintaining code quality and team collaboration.",date:"January 16, 2026",readTime:"11 min read",platform:"Dev.to",url:"#"}],A_=({project:o,onClick:t,variant:i="default"})=>y.jsxs("button",{type:"button",onClick:t,className:`project-card group ${i==="editorial"?"project-card--editorial":"relative w-full text-left bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all cursor-pointer"}`,children:[y.jsxs("div",{className:i==="editorial"?"project-card__image":"h-48 overflow-hidden",children:[i==="default"&&y.jsx("div",{className:"absolute inset-0 bg-cyan-500/10 group-hover:bg-cyan-500/0 transition-colors z-10"}),y.jsx("img",{src:o.image,alt:o.title,className:"w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"})]}),y.jsxs("div",{className:i==="editorial"?"project-card__content":"p-6",children:[y.jsx("div",{className:i==="editorial"?"project-card__tags":"flex flex-wrap gap-2 mb-4",children:o.tags.map(r=>y.jsx("span",{className:i==="editorial"?"project-card__tag":"text-xs font-bold px-2 py-1 bg-white/5 rounded text-cyan-400",children:r},r))}),y.jsxs("h3",{className:i==="editorial"?"project-card__title":"text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors flex items-center gap-2",children:[o.title," ",y.jsx(Gd,{size:16,className:"opacity-0 group-hover:opacity-100 transition-opacity"})]}),y.jsx("p",{className:i==="editorial"?"project-card__description":"text-gray-400 text-sm leading-relaxed",children:o.description})]})]}),w_=({post:o,onClick:t,variant:i="default"})=>y.jsxs("button",{type:"button",onClick:t,className:`blog-card group ${i==="editorial"?"blog-card--editorial":"block w-full text-left p-6 bg-[#1a1a1a] border border-white/10 rounded-2xl hover:border-cyan-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all cursor-pointer"}`,children:[y.jsxs("div",{className:i==="editorial"?"blog-card__meta":"flex justify-between items-start mb-4",children:[y.jsx("span",{className:i==="editorial"?"blog-card__platform":"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:o.platform}),y.jsxs("span",{className:i==="editorial"?"blog-card__date":"text-xs text-gray-500",children:[o.date," • ",o.readTime]})]}),y.jsx("h3",{className:i==="editorial"?"blog-card__title":"text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors",children:o.title}),y.jsx("p",{className:i==="editorial"?"blog-card__excerpt":"text-gray-400 text-sm mb-4",children:o.excerpt}),y.jsxs("div",{className:i==="editorial"?"blog-card__link":"flex items-center gap-2 text-sm font-bold text-white group-hover:text-cyan-400 transition-colors",children:["Read Article ",y.jsx(S_,{size:16,"aria-hidden":"true"})]})]}),WS=({onOpenProjectDetail:o,onOpenBlogDetail:t})=>{const{navigateTo:i}=Va(),[r,l]=Je.useState("projects");return y.jsx("section",{id:"work",className:"home-section",children:y.jsxs("div",{className:"home-section__inner",children:[y.jsxs("div",{className:"home-section__heading",children:[y.jsxs("div",{children:[y.jsx("p",{className:"home-section__eyebrow",children:"Selected work"}),y.jsx("h2",{className:"home-section__title",children:"Things I’ve made & shared"})]}),y.jsxs("div",{role:"tablist","aria-label":"Featured content",className:"home-tabs",children:[y.jsxs("button",{role:"tab",id:"projects-tab","aria-controls":"projects-panel","aria-selected":r==="projects",onClick:()=>l("projects"),className:`home-tabs__tab ${r==="projects"?"is-active":""}`,children:[y.jsx(M_,{size:18})," Projects"]}),y.jsxs("button",{role:"tab",id:"blog-tab","aria-controls":"blog-panel","aria-selected":r==="blog",onClick:()=>l("blog"),className:`home-tabs__tab ${r==="blog"?"is-active":""}`,children:[y.jsx(y_,{size:18})," Blog Posts"]})]})]}),r==="projects"?y.jsxs("div",{role:"tabpanel",id:"projects-panel","aria-labelledby":"projects-tab",children:[y.jsx("div",{className:"home-project-grid",children:jS.map(c=>y.jsx(A_,{project:c,variant:"editorial",onClick:()=>o(c)},c.id))}),y.jsx("div",{className:"home-section__more",children:y.jsxs("button",{onClick:()=>i("work"),className:"editorial-button editorial-button--text",children:["View All Projects ",y.jsx(Gg,{size:20})]})})]}):y.jsxs("div",{role:"tabpanel",id:"blog-panel","aria-labelledby":"blog-tab",children:[y.jsx("div",{className:"home-blog-list",children:XS.map(c=>y.jsx(w_,{post:c,variant:"editorial",onClick:()=>t(c)},c.id))}),y.jsx("div",{className:"home-section__more",children:y.jsxs("button",{onClick:()=>i("work"),className:"editorial-button editorial-button--text",children:["View All Articles ",y.jsx(Gg,{size:20})]})})]})]})})},qS=()=>{const{navigateTo:o}=Va();return y.jsx("section",{id:"sponsorship",className:"partner-strip",children:y.jsxs("div",{className:"partner-strip__inner",children:[y.jsxs("div",{className:"partner-strip__intro",children:[y.jsx("p",{className:"partner-strip__eyebrow",children:"Past collaborators"}),y.jsx("p",{className:"partner-strip__copy",children:"Technical stories, hardware, and developer tools."}),y.jsxs("button",{type:"button",onClick:()=>o("sponsorship"),className:"partner-strip__link",children:["Partnership details ",y.jsx(ea,{size:15,"aria-hidden":"true"})]})]}),y.jsx("div",{className:"partner-strip__marquee marquee-mask","aria-label":`Previous partners: ${Mc.join(", ")}`,children:y.jsx("div",{className:"partner-strip__track animate-scroll","aria-hidden":"true",children:[...Mc,...Mc].map((t,i)=>y.jsx("span",{children:t},`${t}-${i}`))})})]})})},Kl=(o,t,i)=>`mailto:${o}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(i)}`,Ec={partnership:Kl("collab@ajenaration.com","Partnership idea",`Hi Ayana,

I’d like to explore a partnership.

Company or brand:
Product, tool, or setup:
Who we want to reach:
The story or idea we have in mind:
Timing:
What success would look like:

Thanks,
[Your name]`),opportunity:Kl("work@ajenaration.com","Developer Advocate or Backend role",`Hi Ayana,

I’m reaching out about a role.

Company or team:
Role and job link:
What makes this opportunity a fit:
Timing:

Thanks,
[Your name]`),other:Kl("collab@ajenaration.com","A note for Ayana",`Hi Ayana,

I’d like to get in touch about:

A little context:
Timing:
What would be a helpful next step?

Thanks,
[Your name]`),technicalStory:Kl("collab@ajenaration.com","Technical story idea",`Hi Ayana,

I came across your Technical Story Brief and would like to talk about:

The idea or question:
Who it could help:
Timing:

Thanks,
[Your name]`)},YS=()=>{const{navigateTo:o}=Va(),[t,i]=Je.useState("partnership");return y.jsx("section",{className:"contact-cta",children:y.jsxs("div",{className:"contact-cta__panel",children:[y.jsx("p",{className:"contact-cta__eyebrow",children:"Next chapter"}),y.jsx("h2",{children:"Let’s make good technology easier to understand."}),y.jsx("p",{children:"I’m looking for a full-time Developer Advocate role and thoughtful partnerships around developer tools and computer setups."}),y.jsxs("div",{className:"contact-cta__email-start",children:[y.jsx("label",{htmlFor:"contact-inquiry-type",children:"What would you like to discuss?"}),y.jsxs("select",{id:"contact-inquiry-type",value:t,onChange:r=>i(r.target.value),children:[y.jsx("option",{value:"partnership",children:"A brand or sponsorship partnership"}),y.jsx("option",{value:"opportunity",children:"A Developer Advocate or Backend role"}),y.jsx("option",{value:"other",children:"Something else"})]}),y.jsxs("a",{href:Ec[t],className:"editorial-button editorial-button--light",children:[y.jsx(Oo,{size:17,"aria-hidden":"true"})," Draft an email"]}),y.jsx("p",{children:"Opens a draft in your email app. Review it and send when you’re ready."})]}),y.jsx("div",{className:"contact-cta__actions",children:y.jsxs("button",{type:"button",onClick:()=>o("sponsorship"),className:"contact-cta__link",children:["Sponsorships & collaborations ",y.jsx(ea,{size:16,"aria-hidden":"true"})]})})]})})},ZS=({onOpenAboutModal:o,onOpenProjectDetail:t,onOpenBlogDetail:i})=>{const{navigateTo:r}=Va();return y.jsxs(y.Fragment,{children:[y.jsx(VS,{onOpenAboutModal:o}),y.jsx(qS,{}),y.jsx(WS,{onOpenProjectDetail:t,onOpenBlogDetail:i}),y.jsx("section",{className:"home-resource",children:y.jsxs("div",{className:"home-resource__inner",children:[y.jsxs("div",{children:[y.jsx("p",{className:"editorial-eyebrow",children:"Free resource"}),y.jsx("h2",{children:"A practical brief for your next technical story."}),y.jsx("p",{children:"Plan a tutorial, video, or product walkthrough with an open, no-signup template."})]}),y.jsxs("button",{type:"button",onClick:()=>r("resources"),className:"editorial-button editorial-button--text",children:["Explore the template ",y.jsx(ea,{size:16,"aria-hidden":"true"})]})]})}),y.jsx(YS,{})]})},R_={"Languages & Frameworks":["Python","C#",".NET","Swift","Bash","Java","AngularJS","PHP","Spring Boot"],"Cloud & DevOps":["AWS","Azure","Docker","Kubernetes","GitHub Actions","Terraform"],Databases:["MySQL","PostgreSQL","MongoDB","ELK Stack","Oracle SQL"],"Tools & Observability":["Git","Postman","Linux","Dynatrace","JIRA","Grafana","Datadog","Splunk"],Security:["VPN","PKI","SSL","Vault","Incident Management"],"AI & ML":["TensorFlow","PyTorch","Scikit-learn","MLOps","Predictive Analytics"]},C_="/assets/fullname-DrKbOSlP.mp3",KS=({onNavigate:o})=>{const t=()=>{new Audio(C_).play()};return y.jsx("main",{className:"about-page",children:y.jsxs("div",{className:"about-page__inner",children:[y.jsxs("div",{className:"about-page__topline",children:[y.jsx("p",{className:"editorial-eyebrow",children:"A little about me"}),y.jsxs("button",{type:"button",onClick:()=>o("home"),className:"editorial-back-link",children:[y.jsx(Lc,{size:16,"aria-hidden":"true"})," Back home"]})]}),y.jsxs("section",{className:"about-page__intro",children:[y.jsx("h1",{children:"I’m ajena."}),y.jsxs("p",{className:"about-page__pronunciation",children:[y.jsx("span",{children:"Backend engineer and developer advocate, based at the intersection of hardware and software."}),y.jsx("button",{type:"button",onClick:t,"aria-label":"Hear how to pronounce ajena",children:y.jsx(E_,{size:17,"aria-hidden":"true"})})]}),y.jsx("p",{className:"about-page__copy",children:"My work focuses on making complex technology accessible through storytelling and interactive media. I care about building meaningful connections and helping developer communities learn by doing."})]}),y.jsxs("section",{className:"about-page__tech","aria-labelledby":"about-tech-heading",children:[y.jsxs("div",{className:"about-page__section-heading",children:[y.jsx("p",{className:"editorial-eyebrow",children:"Tools of the trade"}),y.jsx("h2",{id:"about-tech-heading",children:"Technology I work with"})]}),y.jsx("div",{className:"about-page__tech-grid",children:Object.entries(R_).map(([i,r])=>y.jsxs("div",{className:"about-page__tech-group",children:[y.jsx("h3",{children:i}),y.jsx("div",{className:"about-page__tech-list",children:r.map(l=>y.jsx("span",{children:l},l))})]},i))})]}),y.jsxs("section",{className:"about-page__partnerships",children:[y.jsxs("div",{children:[y.jsx("p",{className:"editorial-eyebrow",children:"For teams & brands"}),y.jsx("h2",{children:"Developer advocacy, technical stories, and thoughtful partnerships."}),y.jsx("p",{children:"I’m interested in full-time Developer Advocate roles and collaborations with developer-tool and computer-hardware brands. I create practical technical content that helps people understand what they’re building with and what they’re building on."})]}),y.jsxs("div",{className:"about-page__actions",children:[y.jsxs("a",{href:"mailto:collab@ajenaration.com?subject=Media%20Kit%20Request&body=Hi%20Ayana%2C%0A%0AI%27d%20like%20to%20request%20your%20media%20kit!%0A%0AThank%20you%2C",className:"editorial-button editorial-button--primary",children:["Request media kit ",y.jsx(ea,{size:16,"aria-hidden":"true"})]}),y.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"editorial-button editorial-button--text",children:[y.jsx(Oo,{size:16,"aria-hidden":"true"})," Email me"]})]})]})]})})},QS=[{platform:"YouTube",icon:y.jsx(T_,{size:20}),url:"https://www.youtube.com/watch?v=8m58xF2bnI8",views:"12.5K",title:"FlixList Project Walkthrough",image:"https://img.youtube.com/vi/8m58xF2bnI8/maxresdefault.jpg"},{platform:"TikTok",icon:y.jsx(Do,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7563638573807766814",views:"45.2K",title:"What I Do When us-east-1 is Down",image:"/images/r-01.gif"},{platform:"TikTok",icon:y.jsx(Do,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7563720367739505951",views:"82.1K",title:"Day in the Life ft. PagerDuty",image:"/images/r-02.gif"},{platform:"TikTok",icon:y.jsx(Do,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7574134173900885279",views:"28.4K",title:"Working Hard When Cloudflare is Down",image:"/images/r-03.png"},{platform:"TikTok",icon:y.jsx(Do,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7574331979953474846",views:"156K",title:"Work vs Personal: Another Cloudflare Outage",image:"/images/hello-2.jpg"}],JS=({onNavigate:o})=>y.jsxs("main",{className:"sponsorship-page",children:[y.jsx("section",{className:"sponsorship-page__hero",children:y.jsxs("div",{className:"sponsorship-page__hero-inner",children:[y.jsxs("div",{className:"sponsorship-page__hero-top",children:[y.jsx("p",{className:"editorial-eyebrow",children:"Partnerships"}),y.jsxs("button",{type:"button",onClick:()=>o("home"),className:"editorial-back-link",children:[y.jsx(Lc,{size:16,"aria-hidden":"true"})," Back home"]})]}),y.jsx("h1",{children:"Good tools deserve good stories."}),y.jsx("p",{children:"I’m interested in partnerships with developer-tool and computer-hardware brands. My focus is hands-on technical content that helps people understand what they’re building with and what they’re building on."}),y.jsxs("a",{href:Ec.partnership,className:"editorial-button editorial-button--primary",children:[y.jsx(Oo,{size:16,"aria-hidden":"true"})," Start a conversation"]})]})}),y.jsx("section",{className:"sponsorship-page__partners","aria-label":"Previous partners",children:y.jsxs("div",{className:"sponsorship-page__partners-inner",children:[y.jsx("p",{className:"editorial-eyebrow",children:"Past collaborators"}),y.jsx("div",{className:"sponsorship-page__partner-list",children:Mc.map(t=>y.jsx("span",{children:t},t))})]})}),y.jsxs("section",{className:"sponsorship-page__content",children:[y.jsxs("div",{className:"sponsorship-page__section-heading",children:[y.jsxs("div",{children:[y.jsx("p",{className:"editorial-eyebrow",children:"Selected campaigns"}),y.jsx("h2",{children:"Content showcase"})]}),y.jsx("p",{children:"Technical explainers, product stories, and behind-the-scenes moments."})]}),y.jsx("div",{className:"sponsorship-page__grid",children:QS.map(t=>y.jsxs("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:"sponsorship-content-card",children:[y.jsxs("div",{className:"sponsorship-content-card__image",children:[y.jsx("img",{src:t.image,alt:t.title}),y.jsx("span",{className:"sponsorship-content-card__play","aria-hidden":"true",children:t.icon})]}),y.jsxs("div",{className:"sponsorship-content-card__meta",children:[y.jsx("span",{children:t.platform}),y.jsxs("span",{children:[t.views," views"]})]}),y.jsxs("h3",{children:[t.title,y.jsx(ea,{size:16,"aria-hidden":"true"})]})]},t.title))})]}),y.jsx("section",{className:"sponsorship-page__cta",children:y.jsxs("div",{className:"sponsorship-page__cta-inner",children:[y.jsx("p",{className:"editorial-eyebrow",children:"Hardware, software, community"}),y.jsx("h2",{children:"Have a setup or a story in mind?"}),y.jsx("p",{children:"I’m open to sponsorships involving computer setups, hardware, and developer tools. Tell me what you’re making and who you want to reach."}),y.jsxs("a",{href:Ec.partnership,className:"editorial-button editorial-button--light",children:["Pitch a partnership ",y.jsx(ea,{size:16,"aria-hidden":"true"})]}),y.jsx("p",{className:"sponsorship-page__email-note",children:"Opens an email draft with a few prompts to help start the conversation."})]})})]}),kg=({children:o,title:t,className:i=""})=>{const r=Je.useRef(null),[l,c]=Je.useState(!1),[h,d]=Je.useState(!1),[p,m]=Je.useState(0),[g,x]=Je.useState(0),S=M=>{d(!0),m(M.pageX-(r.current?.offsetLeft||0)),x(r.current?.scrollLeft||0)},b=()=>d(!1),A=M=>{if(!h||!r.current)return;M.preventDefault();const v=M.pageX-r.current.offsetLeft;r.current.scrollLeft=g-(v-p)*2},T=M=>{r.current?.scrollBy({left:M==="left"?-400:400,behavior:"smooth"})};return y.jsx("section",{className:`editorial-carousel ${i}`,children:y.jsxs("div",{className:"editorial-carousel__inner",children:[y.jsxs("header",{className:"editorial-carousel__header",children:[y.jsxs("div",{children:[y.jsx("p",{className:"editorial-eyebrow",children:"Browse the collection"}),y.jsx("h2",{children:t})]}),y.jsx("p",{className:"editorial-carousel__hint",children:h?"Release to stop":"Drag or use arrows to explore"})]}),y.jsxs("div",{className:"editorial-carousel__frame",onMouseEnter:()=>c(!0),onMouseLeave:()=>{c(!1),d(!1)},children:[y.jsx("div",{ref:r,onMouseDown:S,onMouseUp:b,onMouseMove:A,className:`editorial-carousel__track ${h?"is-dragging":""}`,style:{userSelect:"none"},children:o}),l&&y.jsxs("div",{className:"editorial-carousel__controls",children:[y.jsx("button",{type:"button",onClick:()=>T("left"),"aria-label":"Scroll left",children:y.jsx($y,{size:18})}),y.jsx("button",{type:"button",onClick:()=>T("right"),"aria-label":"Scroll right",children:y.jsx(S_,{size:18})})]})]}),y.jsx("p",{className:"editorial-carousel__mobile-hint",children:"Swipe to explore"})]})})},Vg=[{id:1,title:"Atom: Generative Particle Study",description:"A creative-coding experiment built while learning Claude. Three.js positions and morphs particles through an atom, a fixed-gear bicycle, a deadlift, coffee, code, and a heart. Claude generates short reflections; the particle geometry itself is calculated in the app.",tags:["Three.js","React","TypeScript","Claude API","Generative Art","Mathematical Visualization"],image:"/images/atom-particles.svg",link:"",demoUrl:"/atom"},{id:2,title:"Pokéview",description:"Built a community data platform for Pokémon trainers with collection analytics, trainer profiles, and searchable in-game data.",tags:["PHP","AWS","MySQL","JavaScript","Data Analytics"],image:"/images/pv-01.gif",link:"https://github.com/ajenaration/pokeview"},{id:3,title:"Mobile/Web Inventory Upgrade @ Rogers/Fido",description:"Contributed to a Rogers/Fido inventory upgrade focused on dependable tracking, reconciliation, and order processing across web and mobile workflows.",tags:["React","Node.js","Supply Chain","Full Stack","Enterprise Systems"],image:"/images/r-01.gif",link:""},{id:4,title:"Processing @ Brain",description:"Created generative visuals that combine Processing, sound reactivity, and interactive motion for immersive art and music experiences.",tags:["Processing","Generative Art","Creative Coding","Sound Reactivity"],image:"/images/fl-01.gif",link:"https://github.com/ajenaration/visuals"},{id:5,title:"WarZone",description:"Built a Python and Jupyter model for exploring the likelihood of conflict between countries, pairing analytical methods with clear visualizations.",tags:["Python","Jupyter Notebooks","Data Science"],image:"/images/r-03.png",link:"https://github.com/ajenaration/warzone"},{id:6,title:"OverTheLuna",description:"Built a Shopify storefront for handmade products with AJAX-powered browsing and a responsive purchase experience.",tags:["Shopify","AJAX","jQuery","JavaScript","PowerBI"],image:"/images/otl-01.gif",link:"https://github.com/ajenaration/overtheluna"},{id:7,title:"Learn2Code",description:"A hackathon project designed to help learners develop technical, empathetic, and mental well-being skills through multimedia.",tags:["Python","Flask","HTML","JavaScript","Angular"],image:"/images/ltc-01.gif",link:"https://github.com/ajenaration/hackTheMountain"},{id:8,title:"5G Network Integration @ Rogers",description:"Contributed to seamless 5G network infrastructure integration with focus on optimization, reliability, and security. Developed automation scripts for deployment and monitoring.",tags:["5G","Network Engineering","Automation","DevOps","Infrastructure"],image:"/images/r-02.gif",link:""},{id:9,title:"FlixList",description:"A robust media tracking platform built at MLH hackathon with Python, Flask, Docker, and monitoring with Prometheus & Grafana.",tags:["Python","Flask","Docker","AWS","PostgreSQL"],image:"/images/fl-02.jpg",link:"https://github.com/ajenaration/flixlist"},{id:10,title:"YouTubify",description:"A Python app that leverages YouTube and Spotify APIs to create curated playlists using NLP and recommendation algorithms.",tags:["Python","ML/AI","YouTube API","Spotify API"],image:"/images/mr-01.gif",link:"https://github.com/ajenaration/youtubify"},{id:11,title:"Daily Report",description:"A Python automation script that sends daily email reports using SMTP, demonstrating mail automation and scheduled tasks.",tags:["Python","SMTP","HTML","Automation"],image:"/images/hello-2.jpg",link:"https://github.com/ajenaration/daily-report"},{id:12,title:"The Detailed Friend",description:"A personal diary application that helps users keep track of life's important moments with Django and React.",tags:["Python","Django","JavaScript","React"],image:"/images/fl-03.png",link:"https://github.com/ajenaration/the-detailed-friend"},{id:13,title:"Eater",description:"A fun collaborative app that helps friends decide what to eat together using React.",tags:["JavaScript","React"],image:"/images/otl-04.png",link:"https://github.com/ajenaration/eater"},{id:14,title:"BirthYay!",description:"An automated birthday reminder system using Google Sheets and App Scripts with email notifications.",tags:["Google Sheets","App Scripts","Automation"],image:"/images/hello.jpg",link:"https://github.com/ajenaration/birthyay"},{id:15,title:"Multiplication & Me",description:"An educational app built with Elm to help grade 2 students learn multiplication through design thinking.",tags:["Elm","Functional Programming","Design Thinking"],image:"/images/ltc-02.png",link:"https://github.com/ajenaration/mult-and-me"},{id:16,title:"Portfolio for Derya",description:"A professional portfolio website showcasing skills and work experience, built at MLH hackathon.",tags:["Python","HTML","CSS","JavaScript"],image:"/images/f-03.png",link:"https://github.com/ajenaration/Portfolio"},{id:17,title:"Meal Randomizer Mobile App",description:"A fun and intuitive mobile application that helps users discover new meal ideas with customizable dietary filters and ingredient preferences.",tags:["Mobile Development","React Native","API Integration","UX Design"],image:"/images/mr-02.png",link:""}],jg=[{id:13,title:"Think Like a Lead Engineer: System Design for Beginners",excerpt:"Demystifying system design through three mental models refined from 100+ production engineering interviews. Learn the Sprocky Checklist, think about what others miss, and apply the Grandma Test to solve any system design problem with confidence.",date:"January 18, 2026",readTime:"15 min read",platform:"Medium",url:"#"},{id:1,title:"AI Tools & Workflows: Building Your Development Stack in 2025",excerpt:"Explore essential AI tools and workflows that are transforming development. From code generation to automation, discover how to integrate these tools into your development process.",date:"January 18, 2026",readTime:"13 min read",platform:"Medium",url:"#"},{id:2,title:"Documenting AI: Best Practices for AI Tool Integration",excerpt:"Learn how to document and standardize AI tool usage across your team. Create workflows that maximize efficiency while maintaining code quality and team collaboration.",date:"January 16, 2026",readTime:"11 min read",platform:"Dev.to",url:"#"},{id:3,title:"AI in Everyday Life: How Algorithms Shape Our World",excerpt:"Artificial Intelligence isn't just a futuristic concept confined to sci-fi movies. It's an integral part of our daily lives, shaping our experiences from morning routines to work productivity.",date:"July 18, 2025",readTime:"10 min read",platform:"Medium",url:"#"},{id:4,title:"Beyond Frameworks: The Power of Vanilla JavaScript",excerpt:"While modern frameworks are powerful, there's incredible strength in understanding vanilla JavaScript fundamentals. Explore why going framework-less can be liberating and efficient.",date:"July 10, 2025",readTime:"9 min read",platform:"Dev.to",url:"#"},{id:5,title:"Ethical AI: Building Responsible Technology",excerpt:"As AI becomes more prevalent, the importance of building ethical AI systems cannot be overstated. This article explores responsibility in technology development.",date:"June 28, 2025",readTime:"11 min read",platform:"Medium",url:"#"},{id:6,title:"Demystifying Cloud Computing: A Beginner's Guide",excerpt:"Cloud computing has revolutionized how we deploy and scale applications. A comprehensive guide to understanding the cloud and its various models.",date:"June 15, 2025",readTime:"8 min read",platform:"Dev.to",url:"#"},{id:7,title:"The Art of Debugging: A Developer's Essential Skill",excerpt:"Debugging isn't just about fixing bugs. It's about understanding your code deeply. Learn strategies and techniques that make you a more effective developer.",date:"May 30, 2025",readTime:"12 min read",platform:"Medium",url:"#"},{id:8,title:"Beyond Aesthetics: Designing for User Experience",excerpt:"Good design goes beyond beauty. Discover how UX design principles can create products that are both beautiful and functional.",date:"May 12, 2025",readTime:"7 min read",platform:"Dev.to",url:"#"},{id:9,title:"Mastering Markdown for Developers and Documentarians",excerpt:"Markdown is a powerful tool for documentation and communication. Learn how to write clear, professional documentation using Markdown.",date:"April 25, 2025",readTime:"6 min read",platform:"Medium",url:"#"},{id:10,title:"The Evolution of Dark Mode: More Than Just a Trend",excerpt:"Dark mode has evolved from a niche feature to a standard expectation. Explore its history, benefits, and implementation best practices.",date:"April 10, 2025",readTime:"8 min read",platform:"Dev.to",url:"#"},{id:11,title:"Navigating Burnout: Strategies for Sustainable Development",excerpt:"Developer burnout is real. Learn practical strategies to maintain a sustainable pace and keep your passion for coding alive.",date:"March 28, 2025",readTime:"10 min read",platform:"Medium",url:"#"},{id:12,title:"Cultivating Creativity in a Tech-Driven World",excerpt:"In a world of algorithms and data, how do we maintain our creative edge? Explore the intersection of technology and creativity.",date:"March 15, 2025",readTime:"9 min read",platform:"Dev.to",url:"#"}],$S=({onOpenProjectDetail:o,onOpenBlogDetail:t})=>{const{navigateTo:i}=Va();return y.jsxs("main",{className:"work-page",children:[y.jsx("section",{className:"work-page__hero",children:y.jsxs("div",{className:"work-page__hero-inner",children:[y.jsx("p",{className:"editorial-eyebrow",children:"Selected work"}),y.jsx("h1",{children:"Projects, systems & stories."}),y.jsx("p",{className:"work-page__intro",children:"A collection of things I’ve built, explored, and written about, spanning backend systems, creative technology, and developer education."}),y.jsxs("div",{className:"work-page__counts","aria-label":"Portfolio totals",children:[y.jsxs("span",{children:[y.jsx(M_,{size:16,"aria-hidden":"true"})," ",Vg.length," projects"]}),y.jsxs("span",{children:[y.jsx(y_,{size:16,"aria-hidden":"true"})," ",jg.length," articles"]})]})]})}),y.jsx(kg,{title:"Selected projects",className:"work-page__carousel",children:Vg.map(r=>y.jsx("div",{className:"editorial-carousel__item editorial-carousel__item--project",children:y.jsx(A_,{project:r,variant:"editorial",onClick:()=>o(r)})},r.id))}),y.jsx(kg,{title:"Writing & technical stories",className:"work-page__carousel",children:jg.map(r=>y.jsx("div",{className:"editorial-carousel__item editorial-carousel__item--article",children:y.jsx(w_,{post:r,variant:"editorial",onClick:()=>t(r)})},r.id))}),y.jsx("section",{className:"work-page__cta",children:y.jsxs("div",{className:"work-page__cta-inner",children:[y.jsx("p",{className:"editorial-eyebrow",children:"Let’s work together"}),y.jsx("h2",{children:"Engineering for developers. Stories for everyone."}),y.jsx("p",{children:"I’m open to full-time Developer Advocate roles and thoughtful technical partnerships across developer tools and computer hardware."}),y.jsxs("div",{className:"work-page__cta-actions",children:[y.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"editorial-button editorial-button--primary",children:[y.jsx(Oo,{size:16,"aria-hidden":"true"})," Get in touch"]}),y.jsxs("button",{type:"button",onClick:()=>i("sponsorship"),className:"editorial-button editorial-button--light",children:["Sponsorship details ",y.jsx(ea,{size:16,"aria-hidden":"true"})]})]})]})})]})},eM=["Who the story is for and what they should take away","The real problem, workflow, or question behind it","A clear outline for the explanation and demo","Technical checks, caveats, and sponsorship disclosure","A useful next step and a way to learn what resonated"],tM=()=>{const{navigateTo:o}=Va();return y.jsxs("main",{className:"resources-page",children:[y.jsx("section",{className:"resources-page__hero",children:y.jsxs("div",{className:"resources-page__hero-inner",children:[y.jsxs("div",{className:"resources-page__topline",children:[y.jsx("p",{className:"editorial-eyebrow",children:"Resources"}),y.jsxs("button",{type:"button",onClick:()=>o("home"),className:"editorial-back-link",children:[y.jsx(Lc,{size:16,"aria-hidden":"true"})," Back home"]})]}),y.jsx("h1",{children:"Make technical ideas easier to share."}),y.jsx("p",{children:"Practical tools for planning clear tutorials, thoughtful product stories, and useful developer education."})]})}),y.jsxs("section",{className:"resources-page__collection","aria-labelledby":"technical-story-brief-title",children:[y.jsxs("article",{className:"resources-page__resource",children:[y.jsxs("div",{className:"resources-page__resource-copy",children:[y.jsx("p",{className:"editorial-eyebrow",children:"Free template · No signup"}),y.jsx("h2",{id:"technical-story-brief-title",children:"Technical story brief"}),y.jsx("p",{children:"A reusable planning sheet for turning an engineering idea, tool, or workflow into a clear story people can follow."}),y.jsxs("a",{href:"/resources/technical-story-brief.md",download:!0,className:"editorial-button editorial-button--primary",children:[y.jsx(By,{size:17,"aria-hidden":"true"})," Download the template"]}),y.jsx("span",{className:"resources-page__file-note",children:"Markdown file. Open it in any text editor or copy it into your notes app."})]}),y.jsxs("div",{className:"resources-page__preview",children:[y.jsx("p",{className:"resources-page__preview-label",children:"Inside the brief"}),y.jsx("ol",{children:eM.map((t,i)=>y.jsxs("li",{children:[y.jsx("span",{children:String(i+1).padStart(2,"0")}),t]},t))})]})]}),y.jsx("p",{className:"resources-page__note",children:"Use it for your own work, adapt it to your voice, and keep the claims grounded in what you can show."})]}),y.jsxs("section",{className:"resources-page__contact",children:[y.jsx("p",{className:"editorial-eyebrow",children:"Have a story in mind?"}),y.jsx("h2",{children:"Let’s make it useful to the people you want to reach."}),y.jsxs("a",{href:Ec.technicalStory,className:"editorial-button editorial-button--text",children:["Start a conversation ",y.jsx(ea,{size:16,"aria-hidden":"true"})]})]})]})};const kd="160",nM=0,Xg=1,iM=2,D_=1,aM=2,Qi=3,ka=0,Gn=1,Ji=2,Fa=0,xs=1,Wg=2,qg=3,Yg=4,rM=5,pr=100,sM=101,oM=102,Zg=103,Kg=104,lM=200,cM=201,uM=202,fM=203,Rd=204,Cd=205,dM=206,hM=207,pM=208,mM=209,gM=210,_M=211,vM=212,xM=213,yM=214,SM=0,MM=1,bM=2,Tc=3,EM=4,TM=5,AM=6,wM=7,L_=0,RM=1,CM=2,Ha=0,DM=1,LM=2,NM=3,UM=4,OM=5,zM=6,N_=300,Ss=301,Ms=302,Dd=303,Ld=304,Nc=306,Nd=1e3,Si=1001,Ud=1002,Dn=1003,Qg=1004,Zf=1005,ui=1006,PM=1007,No=1008,Ga=1009,BM=1010,IM=1011,Vd=1012,U_=1013,Pa=1014,Ba=1015,Uo=1016,O_=1017,z_=1018,gr=1020,FM=1021,Mi=1023,HM=1024,GM=1025,_r=1026,bs=1027,kM=1028,P_=1029,VM=1030,B_=1031,I_=1033,Kf=33776,Qf=33777,Jf=33778,$f=33779,Jg=35840,$g=35841,e0=35842,t0=35843,F_=36196,n0=37492,i0=37496,a0=37808,r0=37809,s0=37810,o0=37811,l0=37812,c0=37813,u0=37814,f0=37815,d0=37816,h0=37817,p0=37818,m0=37819,g0=37820,_0=37821,ed=36492,v0=36494,x0=36495,jM=36283,y0=36284,S0=36285,M0=36286,H_=3e3,vr=3001,XM=3200,WM=3201,qM=0,YM=1,fi="",Sn="srgb",ta="srgb-linear",jd="display-p3",Uc="display-p3-linear",Ac="linear",kt="srgb",wc="rec709",Rc="p3",ts=7680,b0=519,ZM=512,KM=513,QM=514,G_=515,JM=516,$M=517,eb=518,tb=519,E0=35044,T0="300 es",Od=1035,$i=2e3,Cc=2001;class Ts{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const r=this._listeners[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=Math.PI/180,zd=180/Math.PI;function Po(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Tn[o&255]+Tn[o>>8&255]+Tn[o>>16&255]+Tn[o>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[i&63|128]+Tn[i>>8&255]+"-"+Tn[i>>16&255]+Tn[i>>24&255]+Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]).toLowerCase()}function Hn(o,t,i){return Math.max(t,Math.min(i,o))}function nb(o,t){return(o%t+t)%t}function nd(o,t,i){return(1-i)*o+i*t}function A0(o){return(o&o-1)===0&&o!==0}function Pd(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Eo(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Fn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Et{constructor(t=0,i=0){Et.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Hn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*r-h*l+t.x,this.y=c*l+h*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(t,i,r,l,c,h,d,p,m){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,h,d,p,m)}set(t,i,r,l,c,h,d,p,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=d,g[3]=i,g[4]=c,g[5]=p,g[6]=r,g[7]=h,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],p=r[6],m=r[1],g=r[4],x=r[7],S=r[2],b=r[5],A=r[8],T=l[0],M=l[3],v=l[6],P=l[1],R=l[4],z=l[7],q=l[2],V=l[5],B=l[8];return c[0]=h*T+d*P+p*q,c[3]=h*M+d*R+p*V,c[6]=h*v+d*z+p*B,c[1]=m*T+g*P+x*q,c[4]=m*M+g*R+x*V,c[7]=m*v+g*z+x*B,c[2]=S*T+b*P+A*q,c[5]=S*M+b*R+A*V,c[8]=S*v+b*z+A*B,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8];return i*h*g-i*d*m-r*c*g+r*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8],x=g*h-d*m,S=d*p-g*c,b=m*c-h*p,A=i*x+r*S+l*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=x*T,t[1]=(l*m-g*r)*T,t[2]=(d*r-l*h)*T,t[3]=S*T,t[4]=(g*i-l*p)*T,t[5]=(l*c-d*i)*T,t[6]=b*T,t[7]=(r*p-m*i)*T,t[8]=(h*i-r*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(id.makeScale(t,i)),this}rotate(t){return this.premultiply(id.makeRotation(-t)),this}translate(t,i){return this.premultiply(id.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const id=new dt;function k_(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Dc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ib(){const o=Dc("canvas");return o.style.display="block",o}const w0={};function Lo(o){o in w0||(w0[o]=!0,console.warn(o))}const R0=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),C0=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ql={[ta]:{transfer:Ac,primaries:wc,toReference:o=>o,fromReference:o=>o},[Sn]:{transfer:kt,primaries:wc,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[Uc]:{transfer:Ac,primaries:Rc,toReference:o=>o.applyMatrix3(C0),fromReference:o=>o.applyMatrix3(R0)},[jd]:{transfer:kt,primaries:Rc,toReference:o=>o.convertSRGBToLinear().applyMatrix3(C0),fromReference:o=>o.applyMatrix3(R0).convertLinearToSRGB()}},ab=new Set([ta,Uc]),zt={enabled:!0,_workingColorSpace:ta,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!ab.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,t,i){if(this.enabled===!1||t===i||!t||!i)return o;const r=Ql[t].toReference,l=Ql[i].fromReference;return l(r(o))},fromWorkingColorSpace:function(o,t){return this.convert(o,this._workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this._workingColorSpace)},getPrimaries:function(o){return Ql[o].primaries},getTransfer:function(o){return o===fi?Ac:Ql[o].transfer}};function ys(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ad(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ns;class V_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ns===void 0&&(ns=Dc("canvas")),ns.width=t.width,ns.height=t.height;const r=ns.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ns}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Dc("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=ys(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(ys(i[r]/255)*255):i[r]=ys(i[r]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rb=0;class j_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=Po(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(rd(l[h].image)):c.push(rd(l[h]))}else c=rd(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function rd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?V_.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sb=0;class $n extends Ts{constructor(t=$n.DEFAULT_IMAGE,i=$n.DEFAULT_MAPPING,r=Si,l=Si,c=ui,h=No,d=Mi,p=Ga,m=$n.DEFAULT_ANISOTROPY,g=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Po(),this.name="",this.source=new j_(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof g=="string"?this.colorSpace=g:(Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=g===vr?Sn:fi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==N_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nd:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Ud:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nd:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Ud:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Sn?vr:H_}set encoding(t){Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===vr?Sn:fi}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=N_;$n.DEFAULT_ANISOTROPY=1;class Xt{constructor(t=0,i=0,r=0,l=1){Xt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const p=t.elements,m=p[0],g=p[4],x=p[8],S=p[1],b=p[5],A=p[9],T=p[2],M=p[6],v=p[10];if(Math.abs(g-S)<.01&&Math.abs(x-T)<.01&&Math.abs(A-M)<.01){if(Math.abs(g+S)<.1&&Math.abs(x+T)<.1&&Math.abs(A+M)<.1&&Math.abs(m+b+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const R=(m+1)/2,z=(b+1)/2,q=(v+1)/2,V=(g+S)/4,B=(x+T)/4,ge=(A+M)/4;return R>z&&R>q?R<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(R),l=V/r,c=B/r):z>q?z<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(z),r=V/l,c=ge/l):q<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(q),r=B/c,l=ge/c),this.set(r,l,c,i),this}let P=Math.sqrt((M-A)*(M-A)+(x-T)*(x-T)+(S-g)*(S-g));return Math.abs(P)<.001&&(P=1),this.x=(M-A)/P,this.y=(x-T)/P,this.z=(S-g)/P,this.w=Math.acos((m+b+v-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ob extends Ts{constructor(t=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Xt(0,0,t,i),this.scissorTest=!1,this.viewport=new Xt(0,0,t,i);const l={width:t,height:i,depth:1};r.encoding!==void 0&&(Lo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===vr?Sn:fi),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new $n(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(t,i,r=1){(this.width!==t||this.height!==i||this.depth!==r)&&(this.width=t,this.height=i,this.depth=r,this.texture.image.width=t,this.texture.image.height=i,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new j_(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yr extends ob{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class X_ extends $n{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lb extends $n{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bo{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,h,d){let p=r[l+0],m=r[l+1],g=r[l+2],x=r[l+3];const S=c[h+0],b=c[h+1],A=c[h+2],T=c[h+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=g,t[i+3]=x;return}if(d===1){t[i+0]=S,t[i+1]=b,t[i+2]=A,t[i+3]=T;return}if(x!==T||p!==S||m!==b||g!==A){let M=1-d;const v=p*S+m*b+g*A+x*T,P=v>=0?1:-1,R=1-v*v;if(R>Number.EPSILON){const q=Math.sqrt(R),V=Math.atan2(q,v*P);M=Math.sin(M*V)/q,d=Math.sin(d*V)/q}const z=d*P;if(p=p*M+S*z,m=m*M+b*z,g=g*M+A*z,x=x*M+T*z,M===1-d){const q=1/Math.sqrt(p*p+m*m+g*g+x*x);p*=q,m*=q,g*=q,x*=q}}t[i]=p,t[i+1]=m,t[i+2]=g,t[i+3]=x}static multiplyQuaternionsFlat(t,i,r,l,c,h){const d=r[l],p=r[l+1],m=r[l+2],g=r[l+3],x=c[h],S=c[h+1],b=c[h+2],A=c[h+3];return t[i]=d*A+g*x+p*b-m*S,t[i+1]=p*A+g*S+m*x-d*b,t[i+2]=m*A+g*b+d*S-p*x,t[i+3]=g*A-d*x-p*S-m*b,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(r/2),g=d(l/2),x=d(c/2),S=p(r/2),b=p(l/2),A=p(c/2);switch(h){case"XYZ":this._x=S*g*x+m*b*A,this._y=m*b*x-S*g*A,this._z=m*g*A+S*b*x,this._w=m*g*x-S*b*A;break;case"YXZ":this._x=S*g*x+m*b*A,this._y=m*b*x-S*g*A,this._z=m*g*A-S*b*x,this._w=m*g*x+S*b*A;break;case"ZXY":this._x=S*g*x-m*b*A,this._y=m*b*x+S*g*A,this._z=m*g*A+S*b*x,this._w=m*g*x-S*b*A;break;case"ZYX":this._x=S*g*x-m*b*A,this._y=m*b*x+S*g*A,this._z=m*g*A-S*b*x,this._w=m*g*x+S*b*A;break;case"YZX":this._x=S*g*x+m*b*A,this._y=m*b*x+S*g*A,this._z=m*g*A-S*b*x,this._w=m*g*x-S*b*A;break;case"XZY":this._x=S*g*x-m*b*A,this._y=m*b*x-S*g*A,this._z=m*g*A+S*b*x,this._w=m*g*x+S*b*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],g=i[6],x=i[10],S=r+d+x;if(S>0){const b=.5/Math.sqrt(S+1);this._w=.25/b,this._x=(g-p)*b,this._y=(c-m)*b,this._z=(h-l)*b}else if(r>d&&r>x){const b=2*Math.sqrt(1+r-d-x);this._w=(g-p)/b,this._x=.25*b,this._y=(l+h)/b,this._z=(c+m)/b}else if(d>x){const b=2*Math.sqrt(1+d-r-x);this._w=(c-m)/b,this._x=(l+h)/b,this._y=.25*b,this._z=(p+g)/b}else{const b=2*Math.sqrt(1+x-r-d);this._w=(h-l)/b,this._x=(c+m)/b,this._y=(p+g)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,g=i._w;return this._x=r*g+h*d+l*m-c*p,this._y=l*g+h*p+c*d-r*m,this._z=c*g+h*m+r*p-l*d,this._w=h*g-r*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+r*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const b=1-i;return this._w=b*h+i*this._w,this._x=b*r+i*this._x,this._y=b*l+i*this._y,this._z=b*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,d),x=Math.sin((1-i)*g)/m,S=Math.sin(i*g)/m;return this._w=h*x+this._w*S,this._x=r*x+this._x*S,this._y=l*x+this._y*S,this._z=c*x+this._z*S,this._onChangeCallback(),this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=Math.random(),i=Math.sqrt(1-t),r=Math.sqrt(t),l=2*Math.PI*Math.random(),c=2*Math.PI*Math.random();return this.set(i*Math.cos(l),r*Math.sin(c),r*Math.cos(c),i*Math.sin(l))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(t=0,i=0,r=0){ee.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(D0.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(D0.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*r),g=2*(d*i-c*l),x=2*(c*r-h*i);return this.x=i+p*m+h*x-d*g,this.y=r+p*g+d*m-c*x,this.z=l+p*x+c*g-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-r*p,this.z=r*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return sd.copy(this).projectOnVector(t),this.sub(sd)}reflect(t){return this.sub(sd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Hn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,r=Math.sqrt(1-t**2);return this.x=r*Math.cos(i),this.y=r*Math.sin(i),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sd=new ee,D0=new Bo;class Io{constructor(t=new ee(1/0,1/0,1/0),i=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(_i.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(_i.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=_i.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,_i):_i.fromBufferAttribute(c,h),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jl.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Jl.copy(r.boundingBox)),Jl.applyMatrix4(t.matrixWorld),this.union(Jl)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),$l.subVectors(this.max,To),is.subVectors(t.a,To),as.subVectors(t.b,To),rs.subVectors(t.c,To),La.subVectors(as,is),Na.subVectors(rs,as),lr.subVectors(is,rs);let i=[0,-La.z,La.y,0,-Na.z,Na.y,0,-lr.z,lr.y,La.z,0,-La.x,Na.z,0,-Na.x,lr.z,0,-lr.x,-La.y,La.x,0,-Na.y,Na.x,0,-lr.y,lr.x,0];return!od(i,is,as,rs,$l)||(i=[1,0,0,0,1,0,0,0,1],!od(i,is,as,rs,$l))?!1:(ec.crossVectors(La,Na),i=[ec.x,ec.y,ec.z],od(i,is,as,rs,$l))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],_i=new ee,Jl=new Io,is=new ee,as=new ee,rs=new ee,La=new ee,Na=new ee,lr=new ee,To=new ee,$l=new ee,ec=new ee,cr=new ee;function od(o,t,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){cr.fromArray(o,c);const d=l.x*Math.abs(cr.x)+l.y*Math.abs(cr.y)+l.z*Math.abs(cr.z),p=t.dot(cr),m=i.dot(cr),g=r.dot(cr);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const cb=new Io,Ao=new ee,ld=new ee;class Oc{constructor(t=new ee,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):cb.setFromPoints(t).getCenter(r);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);const i=Ao.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Ao,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ld.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(ld)),this.expandByPoint(Ao.copy(t.center).sub(ld))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new ee,cd=new ee,tc=new ee,Ua=new ee,ud=new ee,nc=new ee,fd=new ee;class W_{constructor(t=new ee,i=new ee(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=qi.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,i),qi.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){cd.copy(t).add(i).multiplyScalar(.5),tc.copy(i).sub(t).normalize(),Ua.copy(this.origin).sub(cd);const c=t.distanceTo(i)*.5,h=-this.direction.dot(tc),d=Ua.dot(this.direction),p=-Ua.dot(tc),m=Ua.lengthSq(),g=Math.abs(1-h*h);let x,S,b,A;if(g>0)if(x=h*p-d,S=h*d-p,A=c*g,x>=0)if(S>=-A)if(S<=A){const T=1/g;x*=T,S*=T,b=x*(x+h*S+2*d)+S*(h*x+S+2*p)+m}else S=c,x=Math.max(0,-(h*S+d)),b=-x*x+S*(S+2*p)+m;else S=-c,x=Math.max(0,-(h*S+d)),b=-x*x+S*(S+2*p)+m;else S<=-A?(x=Math.max(0,-(-h*c+d)),S=x>0?-c:Math.min(Math.max(-c,-p),c),b=-x*x+S*(S+2*p)+m):S<=A?(x=0,S=Math.min(Math.max(-c,-p),c),b=S*(S+2*p)+m):(x=Math.max(0,-(h*c+d)),S=x>0?c:Math.min(Math.max(-c,-p),c),b=-x*x+S*(S+2*p)+m);else S=h>0?-c:c,x=Math.max(0,-(h*S+d)),b=-x*x+S*(S+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,x),l&&l.copy(cd).addScaledVector(tc,S),b}intersectSphere(t,i){qi.subVectors(t.center,this.origin);const r=qi.dot(this.direction),l=qi.dot(qi)-r*r,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,h,d,p;const m=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,S=this.origin;return m>=0?(r=(t.min.x-S.x)*m,l=(t.max.x-S.x)*m):(r=(t.max.x-S.x)*m,l=(t.min.x-S.x)*m),g>=0?(c=(t.min.y-S.y)*g,h=(t.max.y-S.y)*g):(c=(t.max.y-S.y)*g,h=(t.min.y-S.y)*g),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),x>=0?(d=(t.min.z-S.z)*x,p=(t.max.z-S.z)*x):(d=(t.max.z-S.z)*x,p=(t.min.z-S.z)*x),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,i,r,l,c){ud.subVectors(i,t),nc.subVectors(r,t),fd.crossVectors(ud,nc);let h=this.direction.dot(fd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Ua.subVectors(this.origin,t);const p=d*this.direction.dot(nc.crossVectors(Ua,nc));if(p<0)return null;const m=d*this.direction.dot(ud.cross(Ua));if(m<0||p+m>h)return null;const g=-d*Ua.dot(fd);return g<0?null:this.at(g/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,i,r,l,c,h,d,p,m,g,x,S,b,A,T,M){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,h,d,p,m,g,x,S,b,A,T,M)}set(t,i,r,l,c,h,d,p,m,g,x,S,b,A,T,M){const v=this.elements;return v[0]=t,v[4]=i,v[8]=r,v[12]=l,v[1]=c,v[5]=h,v[9]=d,v[13]=p,v[2]=m,v[6]=g,v[10]=x,v[14]=S,v[3]=b,v[7]=A,v[11]=T,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,r=t.elements,l=1/ss.setFromMatrixColumn(t,0).length(),c=1/ss.setFromMatrixColumn(t,1).length(),h=1/ss.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),x=Math.sin(c);if(t.order==="XYZ"){const S=h*g,b=h*x,A=d*g,T=d*x;i[0]=p*g,i[4]=-p*x,i[8]=m,i[1]=b+A*m,i[5]=S-T*m,i[9]=-d*p,i[2]=T-S*m,i[6]=A+b*m,i[10]=h*p}else if(t.order==="YXZ"){const S=p*g,b=p*x,A=m*g,T=m*x;i[0]=S+T*d,i[4]=A*d-b,i[8]=h*m,i[1]=h*x,i[5]=h*g,i[9]=-d,i[2]=b*d-A,i[6]=T+S*d,i[10]=h*p}else if(t.order==="ZXY"){const S=p*g,b=p*x,A=m*g,T=m*x;i[0]=S-T*d,i[4]=-h*x,i[8]=A+b*d,i[1]=b+A*d,i[5]=h*g,i[9]=T-S*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const S=h*g,b=h*x,A=d*g,T=d*x;i[0]=p*g,i[4]=A*m-b,i[8]=S*m+T,i[1]=p*x,i[5]=T*m+S,i[9]=b*m-A,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const S=h*p,b=h*m,A=d*p,T=d*m;i[0]=p*g,i[4]=T-S*x,i[8]=A*x+b,i[1]=x,i[5]=h*g,i[9]=-d*g,i[2]=-m*g,i[6]=b*x+A,i[10]=S-T*x}else if(t.order==="XZY"){const S=h*p,b=h*m,A=d*p,T=d*m;i[0]=p*g,i[4]=-x,i[8]=m*g,i[1]=S*x+T,i[5]=h*g,i[9]=b*x-A,i[2]=A*x-b,i[6]=d*g,i[10]=T*x+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ub,t,fb)}lookAt(t,i,r){const l=this.elements;return Kn.subVectors(t,i),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Oa.crossVectors(r,Kn),Oa.lengthSq()===0&&(Math.abs(r.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Oa.crossVectors(r,Kn)),Oa.normalize(),ic.crossVectors(Kn,Oa),l[0]=Oa.x,l[4]=ic.x,l[8]=Kn.x,l[1]=Oa.y,l[5]=ic.y,l[9]=Kn.y,l[2]=Oa.z,l[6]=ic.z,l[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],p=r[8],m=r[12],g=r[1],x=r[5],S=r[9],b=r[13],A=r[2],T=r[6],M=r[10],v=r[14],P=r[3],R=r[7],z=r[11],q=r[15],V=l[0],B=l[4],ge=l[8],D=l[12],U=l[1],fe=l[5],he=l[9],Me=l[13],j=l[2],ne=l[6],O=l[10],W=l[14],J=l[3],$=l[7],ce=l[11],L=l[15];return c[0]=h*V+d*U+p*j+m*J,c[4]=h*B+d*fe+p*ne+m*$,c[8]=h*ge+d*he+p*O+m*ce,c[12]=h*D+d*Me+p*W+m*L,c[1]=g*V+x*U+S*j+b*J,c[5]=g*B+x*fe+S*ne+b*$,c[9]=g*ge+x*he+S*O+b*ce,c[13]=g*D+x*Me+S*W+b*L,c[2]=A*V+T*U+M*j+v*J,c[6]=A*B+T*fe+M*ne+v*$,c[10]=A*ge+T*he+M*O+v*ce,c[14]=A*D+T*Me+M*W+v*L,c[3]=P*V+R*U+z*j+q*J,c[7]=P*B+R*fe+z*ne+q*$,c[11]=P*ge+R*he+z*O+q*ce,c[15]=P*D+R*Me+z*W+q*L,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],g=t[2],x=t[6],S=t[10],b=t[14],A=t[3],T=t[7],M=t[11],v=t[15];return A*(+c*p*x-l*m*x-c*d*S+r*m*S+l*d*b-r*p*b)+T*(+i*p*b-i*m*S+c*h*S-l*h*b+l*m*g-c*p*g)+M*(+i*m*x-i*d*b-c*h*x+r*h*b+c*d*g-r*m*g)+v*(-l*d*g-i*p*x+i*d*S+l*h*x-r*h*S+r*p*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8],x=t[9],S=t[10],b=t[11],A=t[12],T=t[13],M=t[14],v=t[15],P=x*M*m-T*S*m+T*p*b-d*M*b-x*p*v+d*S*v,R=A*S*m-g*M*m-A*p*b+h*M*b+g*p*v-h*S*v,z=g*T*m-A*x*m+A*d*b-h*T*b-g*d*v+h*x*v,q=A*x*p-g*T*p-A*d*S+h*T*S+g*d*M-h*x*M,V=i*P+r*R+l*z+c*q;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/V;return t[0]=P*B,t[1]=(T*S*c-x*M*c-T*l*b+r*M*b+x*l*v-r*S*v)*B,t[2]=(d*M*c-T*p*c+T*l*m-r*M*m-d*l*v+r*p*v)*B,t[3]=(x*p*c-d*S*c-x*l*m+r*S*m+d*l*b-r*p*b)*B,t[4]=R*B,t[5]=(g*M*c-A*S*c+A*l*b-i*M*b-g*l*v+i*S*v)*B,t[6]=(A*p*c-h*M*c-A*l*m+i*M*m+h*l*v-i*p*v)*B,t[7]=(h*S*c-g*p*c+g*l*m-i*S*m-h*l*b+i*p*b)*B,t[8]=z*B,t[9]=(A*x*c-g*T*c-A*r*b+i*T*b+g*r*v-i*x*v)*B,t[10]=(h*T*c-A*d*c+A*r*m-i*T*m-h*r*v+i*d*v)*B,t[11]=(g*d*c-h*x*c-g*r*m+i*x*m+h*r*b-i*d*b)*B,t[12]=q*B,t[13]=(g*T*l-A*x*l+A*r*S-i*T*S-g*r*M+i*x*M)*B,t[14]=(A*d*l-h*T*l-A*r*p+i*T*p+h*r*M-i*d*M)*B,t[15]=(h*x*l-g*d*l+g*r*p-i*x*p-h*r*S+i*d*S)*B,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=t.x,d=t.y,p=t.z,m=c*h,g=c*d;return this.set(m*h+r,m*d-l*p,m*p+l*d,0,m*d+l*p,g*d+r,g*p-l*h,0,m*p-l*d,g*p+l*h,c*p*p+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,h){return this.set(1,r,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,g=h+h,x=d+d,S=c*m,b=c*g,A=c*x,T=h*g,M=h*x,v=d*x,P=p*m,R=p*g,z=p*x,q=r.x,V=r.y,B=r.z;return l[0]=(1-(T+v))*q,l[1]=(b+z)*q,l[2]=(A-R)*q,l[3]=0,l[4]=(b-z)*V,l[5]=(1-(S+v))*V,l[6]=(M+P)*V,l[7]=0,l[8]=(A+R)*B,l[9]=(M-P)*B,l[10]=(1-(S+T))*B,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;let c=ss.set(l[0],l[1],l[2]).length();const h=ss.set(l[4],l[5],l[6]).length(),d=ss.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],vi.copy(this);const m=1/c,g=1/h,x=1/d;return vi.elements[0]*=m,vi.elements[1]*=m,vi.elements[2]*=m,vi.elements[4]*=g,vi.elements[5]*=g,vi.elements[6]*=g,vi.elements[8]*=x,vi.elements[9]*=x,vi.elements[10]*=x,i.setFromRotationMatrix(vi),r.x=c,r.y=h,r.z=d,this}makePerspective(t,i,r,l,c,h,d=$i){const p=this.elements,m=2*c/(i-t),g=2*c/(r-l),x=(i+t)/(i-t),S=(r+l)/(r-l);let b,A;if(d===$i)b=-(h+c)/(h-c),A=-2*h*c/(h-c);else if(d===Cc)b=-h/(h-c),A=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=g,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,r,l,c,h,d=$i){const p=this.elements,m=1/(i-t),g=1/(r-l),x=1/(h-c),S=(i+t)*m,b=(r+l)*g;let A,T;if(d===$i)A=(h+c)*x,T=-2*x;else if(d===Cc)A=c*x,T=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-b,p[2]=0,p[6]=0,p[10]=T,p[14]=-A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}}const ss=new ee,vi=new Jt,ub=new ee(0,0,0),fb=new ee(1,1,1),Oa=new ee,ic=new ee,Kn=new ee,L0=new Jt,N0=new Bo;class zc{constructor(t=0,i=0,r=0,l=zc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],g=l[9],x=l[2],S=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,b),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,b),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-x,c),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-x,b),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Hn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(S,b),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Hn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-x,c)):(this._x=0,this._y=Math.atan2(d,b));break;case"XZY":this._z=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-g,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return L0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(L0,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return N0.setFromEuler(this),this.setFromQuaternion(N0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zc.DEFAULT_ORDER="XYZ";class q_{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let db=0;const U0=new ee,os=new Bo,Yi=new Jt,ac=new ee,wo=new ee,hb=new ee,pb=new Bo,O0=new ee(1,0,0),z0=new ee(0,1,0),P0=new ee(0,0,1),mb={type:"added"},gb={type:"removed"};class Ln extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const t=new ee,i=new zc,r=new Bo,l=new ee(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Jt},normalMatrix:{value:new dt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new q_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return os.setFromAxisAngle(t,i),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,i){return os.setFromAxisAngle(t,i),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(O0,t)}rotateY(t){return this.rotateOnAxis(z0,t)}rotateZ(t){return this.rotateOnAxis(P0,t)}translateOnAxis(t,i){return U0.copy(t).applyQuaternion(this.quaternion),this.position.add(U0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(O0,t)}translateY(t){return this.translateOnAxis(z0,t)}translateZ(t){return this.translateOnAxis(P0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ac.copy(t):ac.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(wo,ac,this.up):Yi.lookAt(ac,wo,this.up),this.quaternion.setFromRotationMatrix(Yi),l&&(Yi.extractRotation(l.matrixWorld),os.setFromRotationMatrix(Yi),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(mb)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(gb)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,hb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,pb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++){const c=i[r];(c.matrixWorldAutoUpdate===!0||t===!0)&&c.updateMatrixWorld(t)}}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++){const d=l[c];d.matrixWorldAutoUpdate===!0&&d.updateWorldMatrix(!1,!0)}}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxGeometryCount=this._maxGeometryCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const x=p[m];c(t.shapes,x)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),g=h(t.images),x=h(t.shapes),S=h(t.skeletons),b=h(t.animations),A=h(t.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),x.length>0&&(r.shapes=x),S.length>0&&(r.skeletons=S),b.length>0&&(r.animations=b),A.length>0&&(r.nodes=A)}return r.object=l,r;function h(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}Ln.DEFAULT_UP=new ee(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new ee,Zi=new ee,dd=new ee,Ki=new ee,ls=new ee,cs=new ee,B0=new ee,hd=new ee,pd=new ee,md=new ee;let rc=!1;class yi{constructor(t=new ee,i=new ee,r=new ee){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),xi.subVectors(t,i),l.cross(xi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){xi.subVectors(l,i),Zi.subVectors(r,i),dd.subVectors(t,i);const h=xi.dot(xi),d=xi.dot(Zi),p=xi.dot(dd),m=Zi.dot(Zi),g=Zi.dot(dd),x=h*m-d*d;if(x===0)return c.set(0,0,0),null;const S=1/x,b=(m*p-d*g)*S,A=(h*g-d*p)*S;return c.set(1-b-A,A,b)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getUV(t,i,r,l,c,h,d,p){return rc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rc=!0),this.getInterpolation(t,i,r,l,c,h,d,p)}static getInterpolation(t,i,r,l,c,h,d,p){return this.getBarycoord(t,i,r,l,Ki)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Ki.x),p.addScaledVector(h,Ki.y),p.addScaledVector(d,Ki.z),p)}static isFrontFacing(t,i,r,l){return xi.subVectors(r,i),Zi.subVectors(t,i),xi.cross(Zi).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return yi.getBarycoord(t,this.a,this.b,this.c,i)}getUV(t,i,r,l,c){return rc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rc=!0),yi.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}getInterpolation(t,i,r,l,c){return yi.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let h,d;ls.subVectors(l,r),cs.subVectors(c,r),hd.subVectors(t,r);const p=ls.dot(hd),m=cs.dot(hd);if(p<=0&&m<=0)return i.copy(r);pd.subVectors(t,l);const g=ls.dot(pd),x=cs.dot(pd);if(g>=0&&x<=g)return i.copy(l);const S=p*x-g*m;if(S<=0&&p>=0&&g<=0)return h=p/(p-g),i.copy(r).addScaledVector(ls,h);md.subVectors(t,c);const b=ls.dot(md),A=cs.dot(md);if(A>=0&&b<=A)return i.copy(c);const T=b*m-p*A;if(T<=0&&m>=0&&A<=0)return d=m/(m-A),i.copy(r).addScaledVector(cs,d);const M=g*A-b*x;if(M<=0&&x-g>=0&&b-A>=0)return B0.subVectors(c,l),d=(x-g)/(x-g+(b-A)),i.copy(l).addScaledVector(B0,d);const v=1/(M+T+S);return h=T*v,d=S*v,i.copy(r).addScaledVector(ls,h).addScaledVector(cs,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Y_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},za={h:0,s:0,l:0},sc={h:0,s:0,l:0};function gd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class bt{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.toWorkingColorSpace(this,i),this}setRGB(t,i,r,l=zt.workingColorSpace){return this.r=t,this.g=i,this.b=r,zt.toWorkingColorSpace(this,l),this}setHSL(t,i,r,l=zt.workingColorSpace){if(t=nb(t,1),i=Hn(i,0,1),r=Hn(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=gd(h,c,t+1/3),this.g=gd(h,c,t),this.b=gd(h,c,t-1/3)}return zt.toWorkingColorSpace(this,l),this}setStyle(t,i=Sn){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Sn){const r=Y_[t.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=ad(t.r),this.g=ad(t.g),this.b=ad(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return zt.fromWorkingColorSpace(An.copy(this),t),Math.round(Hn(An.r*255,0,255))*65536+Math.round(Hn(An.g*255,0,255))*256+Math.round(Hn(An.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=zt.workingColorSpace){zt.fromWorkingColorSpace(An.copy(this),i);const r=An.r,l=An.g,c=An.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let p,m;const g=(d+h)/2;if(d===h)p=0,m=0;else{const x=h-d;switch(m=g<=.5?x/(h+d):x/(2-h-d),h){case r:p=(l-c)/x+(l<c?6:0);break;case l:p=(c-r)/x+2;break;case c:p=(r-l)/x+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,i=zt.workingColorSpace){return zt.fromWorkingColorSpace(An.copy(this),i),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Sn){zt.fromWorkingColorSpace(An.copy(this),t);const i=An.r,r=An.g,l=An.b;return t!==Sn?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(za),this.setHSL(za.h+t,za.s+i,za.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(za),t.getHSL(sc);const r=nd(za.h,sc.h,i),l=nd(za.s,sc.s,i),c=nd(za.l,sc.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new bt;bt.NAMES=Y_;let _b=0;class Fo extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=xs,this.side=ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Cd,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Tc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(r.blending=this.blending),this.side!==ka&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Rd&&(r.blendSrc=this.blendSrc),this.blendDst!==Cd&&(r.blendDst=this.blendDst),this.blendEquation!==pr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Tc&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==b0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Z_ extends Fo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=L_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ln=new ee,oc=new Et;class di{constructor(t,i,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=E0,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ba,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)oc.fromBufferAttribute(this,i),oc.applyMatrix3(t),this.setXY(i,oc.x,oc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix3(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix4(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyNormalMatrix(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.transformDirection(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=Eo(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Fn(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Eo(i,this.array)),i}setX(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Eo(i,this.array)),i}setY(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Eo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Eo(i,this.array)),i}setW(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),r=Fn(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),r=Fn(r,this.array),l=Fn(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),r=Fn(r,this.array),l=Fn(l,this.array),c=Fn(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==E0&&(t.usage=this.usage),t}}class K_ extends di{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Q_ extends di{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class xr extends di{constructor(t,i,r){super(new Float32Array(t),i,r)}}let vb=0;const ci=new Jt,_d=new Ln,us=new ee,Qn=new Io,Ro=new Io,mn=new ee;class na extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(k_(t)?Q_:K_)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new dt().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,i,r){return ci.makeTranslation(t,i,r),this.applyMatrix4(ci),this}scale(t,i,r){return ci.makeScale(t,i,r),this.applyMatrix4(ci),this}lookAt(t){return _d.lookAt(t),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const i=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];i.push(c.x,c.y,c.z||0)}return this.setAttribute("position",new xr(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Io);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];Qn.setFromBufferAttribute(c),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oc);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ee,1/0);return}if(t){const r=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Ro.setFromBufferAttribute(d),this.morphTargetsRelative?(mn.addVectors(Qn.min,Ro.min),Qn.expandByPoint(mn),mn.addVectors(Qn.max,Ro.max),Qn.expandByPoint(mn)):(Qn.expandByPoint(Ro.min),Qn.expandByPoint(Ro.max))}Qn.getCenter(r);let l=0;for(let c=0,h=t.count;c<h;c++)mn.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(mn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)mn.fromBufferAttribute(d,m),p&&(us.fromBufferAttribute(t,m),mn.add(us)),l=Math.max(l,r.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.array,l=i.position.array,c=i.normal.array,h=i.uv.array,d=l.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*d),4));const p=this.getAttribute("tangent").array,m=[],g=[];for(let U=0;U<d;U++)m[U]=new ee,g[U]=new ee;const x=new ee,S=new ee,b=new ee,A=new Et,T=new Et,M=new Et,v=new ee,P=new ee;function R(U,fe,he){x.fromArray(l,U*3),S.fromArray(l,fe*3),b.fromArray(l,he*3),A.fromArray(h,U*2),T.fromArray(h,fe*2),M.fromArray(h,he*2),S.sub(x),b.sub(x),T.sub(A),M.sub(A);const Me=1/(T.x*M.y-M.x*T.y);isFinite(Me)&&(v.copy(S).multiplyScalar(M.y).addScaledVector(b,-T.y).multiplyScalar(Me),P.copy(b).multiplyScalar(T.x).addScaledVector(S,-M.x).multiplyScalar(Me),m[U].add(v),m[fe].add(v),m[he].add(v),g[U].add(P),g[fe].add(P),g[he].add(P))}let z=this.groups;z.length===0&&(z=[{start:0,count:r.length}]);for(let U=0,fe=z.length;U<fe;++U){const he=z[U],Me=he.start,j=he.count;for(let ne=Me,O=Me+j;ne<O;ne+=3)R(r[ne+0],r[ne+1],r[ne+2])}const q=new ee,V=new ee,B=new ee,ge=new ee;function D(U){B.fromArray(c,U*3),ge.copy(B);const fe=m[U];q.copy(fe),q.sub(B.multiplyScalar(B.dot(fe))).normalize(),V.crossVectors(ge,fe);const Me=V.dot(g[U])<0?-1:1;p[U*4]=q.x,p[U*4+1]=q.y,p[U*4+2]=q.z,p[U*4+3]=Me}for(let U=0,fe=z.length;U<fe;++U){const he=z[U],Me=he.start,j=he.count;for(let ne=Me,O=Me+j;ne<O;ne+=3)D(r[ne+0]),D(r[ne+1]),D(r[ne+2])}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new di(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,b=r.count;S<b;S++)r.setXYZ(S,0,0,0);const l=new ee,c=new ee,h=new ee,d=new ee,p=new ee,m=new ee,g=new ee,x=new ee;if(t)for(let S=0,b=t.count;S<b;S+=3){const A=t.getX(S+0),T=t.getX(S+1),M=t.getX(S+2);l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),g.subVectors(h,c),x.subVectors(l,c),g.cross(x),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),m.fromBufferAttribute(r,M),d.add(g),p.add(g),m.add(g),r.setXYZ(A,d.x,d.y,d.z),r.setXYZ(T,p.x,p.y,p.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let S=0,b=i.count;S<b;S+=3)l.fromBufferAttribute(i,S+0),c.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),g.subVectors(h,c),x.subVectors(l,c),g.cross(x),r.setXYZ(S+0,g.x,g.y,g.z),r.setXYZ(S+1,g.x,g.y,g.z),r.setXYZ(S+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)mn.fromBufferAttribute(t,i),mn.normalize(),t.setXYZ(i,mn.x,mn.y,mn.z)}toNonIndexed(){function t(d,p){const m=d.array,g=d.itemSize,x=d.normalized,S=new m.constructor(p.length*g);let b=0,A=0;for(let T=0,M=p.length;T<M;T++){d.isInterleavedBufferAttribute?b=p[T]*d.data.stride+d.offset:b=p[T]*g;for(let v=0;v<g;v++)S[A++]=m[b++]}return new di(S,g,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new na,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,r);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let g=0,x=m.length;g<x;g++){const S=m[g],b=t(S,r);p.push(b)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let x=0,S=m.length;x<S;x++){const b=m[x];g.push(b.toJSON(t.data))}g.length>0&&(l[p]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(i));const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=t.morphAttributes;for(const m in c){const g=[],x=c[m];for(let S=0,b=x.length;S<b;S++)g.push(x[S].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,g=h.length;m<g;m++){const x=h[m];this.addGroup(x.start,x.count,x.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const I0=new Jt,ur=new W_,lc=new Oc,F0=new ee,fs=new ee,ds=new ee,hs=new ee,vd=new ee,cc=new ee,uc=new Et,fc=new Et,dc=new Et,H0=new ee,G0=new ee,k0=new ee,hc=new ee,pc=new ee;class Ia extends Ln{constructor(t=new na,i=new Z_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){cc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=d[p],x=c[p];g!==0&&(vd.fromBufferAttribute(x,t),h?cc.addScaledVector(vd,g):cc.addScaledVector(vd.sub(i),g))}i.add(cc)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),lc.copy(r.boundingSphere),lc.applyMatrix4(c),ur.copy(t.ray).recast(t.near),!(lc.containsPoint(ur.origin)===!1&&(ur.intersectSphere(lc,F0)===null||ur.origin.distanceToSquared(F0)>(t.far-t.near)**2))&&(I0.copy(c).invert(),ur.copy(t.ray).applyMatrix4(I0),!(r.boundingBox!==null&&ur.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,ur)))}_computeIntersections(t,i,r){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,x=c.attributes.normal,S=c.groups,b=c.drawRange;if(d!==null)if(Array.isArray(h))for(let A=0,T=S.length;A<T;A++){const M=S[A],v=h[M.materialIndex],P=Math.max(M.start,b.start),R=Math.min(d.count,Math.min(M.start+M.count,b.start+b.count));for(let z=P,q=R;z<q;z+=3){const V=d.getX(z),B=d.getX(z+1),ge=d.getX(z+2);l=mc(this,v,t,r,m,g,x,V,B,ge),l&&(l.faceIndex=Math.floor(z/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const A=Math.max(0,b.start),T=Math.min(d.count,b.start+b.count);for(let M=A,v=T;M<v;M+=3){const P=d.getX(M),R=d.getX(M+1),z=d.getX(M+2);l=mc(this,h,t,r,m,g,x,P,R,z),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let A=0,T=S.length;A<T;A++){const M=S[A],v=h[M.materialIndex],P=Math.max(M.start,b.start),R=Math.min(p.count,Math.min(M.start+M.count,b.start+b.count));for(let z=P,q=R;z<q;z+=3){const V=z,B=z+1,ge=z+2;l=mc(this,v,t,r,m,g,x,V,B,ge),l&&(l.faceIndex=Math.floor(z/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const A=Math.max(0,b.start),T=Math.min(p.count,b.start+b.count);for(let M=A,v=T;M<v;M+=3){const P=M,R=M+1,z=M+2;l=mc(this,h,t,r,m,g,x,P,R,z),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function xb(o,t,i,r,l,c,h,d){let p;if(t.side===Gn?p=r.intersectTriangle(h,c,l,!0,d):p=r.intersectTriangle(l,c,h,t.side===ka,d),p===null)return null;pc.copy(d),pc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(pc);return m<i.near||m>i.far?null:{distance:m,point:pc.clone(),object:o}}function mc(o,t,i,r,l,c,h,d,p,m){o.getVertexPosition(d,fs),o.getVertexPosition(p,ds),o.getVertexPosition(m,hs);const g=xb(o,t,i,r,fs,ds,hs,hc);if(g){l&&(uc.fromBufferAttribute(l,d),fc.fromBufferAttribute(l,p),dc.fromBufferAttribute(l,m),g.uv=yi.getInterpolation(hc,fs,ds,hs,uc,fc,dc,new Et)),c&&(uc.fromBufferAttribute(c,d),fc.fromBufferAttribute(c,p),dc.fromBufferAttribute(c,m),g.uv1=yi.getInterpolation(hc,fs,ds,hs,uc,fc,dc,new Et),g.uv2=g.uv1),h&&(H0.fromBufferAttribute(h,d),G0.fromBufferAttribute(h,p),k0.fromBufferAttribute(h,m),g.normal=yi.getInterpolation(hc,fs,ds,hs,H0,G0,k0,new ee),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new ee,materialIndex:0};yi.getNormal(fs,ds,hs,x.normal),g.face=x}return g}class Ho extends na{constructor(t=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],g=[],x=[];let S=0,b=0;A("z","y","x",-1,-1,r,i,t,h,c,0),A("z","y","x",1,-1,r,i,-t,h,c,1),A("x","z","y",1,1,t,r,i,l,h,2),A("x","z","y",1,-1,t,r,-i,l,h,3),A("x","y","z",1,-1,t,i,r,l,c,4),A("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new xr(m,3)),this.setAttribute("normal",new xr(g,3)),this.setAttribute("uv",new xr(x,2));function A(T,M,v,P,R,z,q,V,B,ge,D){const U=z/B,fe=q/ge,he=z/2,Me=q/2,j=V/2,ne=B+1,O=ge+1;let W=0,J=0;const $=new ee;for(let ce=0;ce<O;ce++){const L=ce*fe-Me;for(let F=0;F<ne;F++){const H=F*U-he;$[T]=H*P,$[M]=L*R,$[v]=j,m.push($.x,$.y,$.z),$[T]=0,$[M]=0,$[v]=V>0?1:-1,g.push($.x,$.y,$.z),x.push(F/B),x.push(1-ce/ge),W+=1}}for(let ce=0;ce<ge;ce++)for(let L=0;L<B;L++){const F=S+L+ne*ce,H=S+L+ne*(ce+1),Y=S+(L+1)+ne*(ce+1),ue=S+(L+1)+ne*ce;p.push(F,H,ue),p.push(H,Y,ue),J+=6}d.addGroup(b,J,D),b+=J,S+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone():Array.isArray(l)?t[i][r]=l.slice():t[i][r]=l}}return t}function Cn(o){const t={};for(let i=0;i<o.length;i++){const r=Es(o[i]);for(const l in r)t[l]=r[l]}return t}function yb(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function J_(o){return o.getRenderTarget()===null?o.outputColorSpace:zt.workingColorSpace}const Sb={clone:Es,merge:Cn};var Mb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sr extends Fo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mb,this.fragmentShader=bb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=yb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class $_ extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=$i}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Jn extends $_{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=zd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(td*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zd*2*Math.atan(Math.tan(td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,i,r,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(td*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*r/m,l*=h.width/p,r*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ps=-90,ms=1;class Eb extends Ln{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Jn(ps,ms,t,i);l.layers=this.layers,this.add(l);const c=new Jn(ps,ms,t,i);c.layers=this.layers,this.add(c);const h=new Jn(ps,ms,t,i);h.layers=this.layers,this.add(h);const d=new Jn(ps,ms,t,i);d.layers=this.layers,this.add(d);const p=new Jn(ps,ms,t,i);p.layers=this.layers,this.add(p);const m=new Jn(ps,ms,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===$i)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Cc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,g]=this.children,x=t.getRenderTarget(),S=t.getActiveCubeFace(),b=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,l),t.render(i,c),t.setRenderTarget(r,1,l),t.render(i,h),t.setRenderTarget(r,2,l),t.render(i,d),t.setRenderTarget(r,3,l),t.render(i,p),t.setRenderTarget(r,4,l),t.render(i,m),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,l),t.render(i,g),t.setRenderTarget(x,S,b),t.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class ev extends $n{constructor(t,i,r,l,c,h,d,p,m,g){t=t!==void 0?t:[],i=i!==void 0?i:Ss,super(t,i,r,l,c,h,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tb extends yr{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];i.encoding!==void 0&&(Lo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===vr?Sn:fi),this.texture=new ev(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ui}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ho(5,5,5),c=new Sr({name:"CubemapFromEquirect",uniforms:Es(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Gn,blending:Fa});c.uniforms.tEquirect.value=i;const h=new Ia(l,c),d=i.minFilter;return i.minFilter===No&&(i.minFilter=ui),new Eb(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,r,l){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,r,l);t.setRenderTarget(c)}}const xd=new ee,Ab=new ee,wb=new dt;class dr{constructor(t=new ee(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=xd.subVectors(r,i).cross(Ab.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const r=t.delta(xd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||wb.getNormalMatrix(t),l=this.coplanarPoint(xd).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fr=new Oc,gc=new ee;class Xd{constructor(t=new dr,i=new dr,r=new dr,l=new dr,c=new dr,h=new dr){this.planes=[t,i,r,l,c,h]}set(t,i,r,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=$i){const r=this.planes,l=t.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],g=l[5],x=l[6],S=l[7],b=l[8],A=l[9],T=l[10],M=l[11],v=l[12],P=l[13],R=l[14],z=l[15];if(r[0].setComponents(p-c,S-m,M-b,z-v).normalize(),r[1].setComponents(p+c,S+m,M+b,z+v).normalize(),r[2].setComponents(p+h,S+g,M+A,z+P).normalize(),r[3].setComponents(p-h,S-g,M-A,z-P).normalize(),r[4].setComponents(p-d,S-x,M-T,z-R).normalize(),i===$i)r[5].setComponents(p+d,S+x,M+T,z+R).normalize();else if(i===Cc)r[5].setComponents(d,x,T,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(gc.x=l.normal.x>0?t.max.x:t.min.x,gc.y=l.normal.y>0?t.max.y:t.min.y,gc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tv(){let o=null,t=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(r=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function Rb(o,t){const i=t.isWebGL2,r=new WeakMap;function l(m,g){const x=m.array,S=m.usage,b=x.byteLength,A=o.createBuffer();o.bindBuffer(g,A),o.bufferData(g,x,S),m.onUploadCallback();let T;if(x instanceof Float32Array)T=o.FLOAT;else if(x instanceof Uint16Array)if(m.isFloat16BufferAttribute)if(i)T=o.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else T=o.UNSIGNED_SHORT;else if(x instanceof Int16Array)T=o.SHORT;else if(x instanceof Uint32Array)T=o.UNSIGNED_INT;else if(x instanceof Int32Array)T=o.INT;else if(x instanceof Int8Array)T=o.BYTE;else if(x instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:A,type:T,bytesPerElement:x.BYTES_PER_ELEMENT,version:m.version,size:b}}function c(m,g,x){const S=g.array,b=g._updateRange,A=g.updateRanges;if(o.bindBuffer(x,m),b.count===-1&&A.length===0&&o.bufferSubData(x,0,S),A.length!==0){for(let T=0,M=A.length;T<M;T++){const v=A[T];i?o.bufferSubData(x,v.start*S.BYTES_PER_ELEMENT,S,v.start,v.count):o.bufferSubData(x,v.start*S.BYTES_PER_ELEMENT,S.subarray(v.start,v.start+v.count))}g.clearUpdateRanges()}b.count!==-1&&(i?o.bufferSubData(x,b.offset*S.BYTES_PER_ELEMENT,S,b.offset,b.count):o.bufferSubData(x,b.offset*S.BYTES_PER_ELEMENT,S.subarray(b.offset,b.offset+b.count)),b.count=-1),g.onUploadCallback()}function h(m){return m.isInterleavedBufferAttribute&&(m=m.data),r.get(m)}function d(m){m.isInterleavedBufferAttribute&&(m=m.data);const g=r.get(m);g&&(o.deleteBuffer(g.buffer),r.delete(m))}function p(m,g){if(m.isGLBufferAttribute){const S=r.get(m);(!S||S.version<m.version)&&r.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}m.isInterleavedBufferAttribute&&(m=m.data);const x=r.get(m);if(x===void 0)r.set(m,l(m,g));else if(x.version<m.version){if(x.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");c(x.buffer,m,g),x.version=m.version}}return{get:h,remove:d,update:p}}class Wd extends na{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(r),p=Math.floor(l),m=d+1,g=p+1,x=t/d,S=i/p,b=[],A=[],T=[],M=[];for(let v=0;v<g;v++){const P=v*S-h;for(let R=0;R<m;R++){const z=R*x-c;A.push(z,-P,0),T.push(0,0,1),M.push(R/d),M.push(1-v/p)}}for(let v=0;v<p;v++)for(let P=0;P<d;P++){const R=P+m*v,z=P+m*(v+1),q=P+1+m*(v+1),V=P+1+m*v;b.push(R,z,V),b.push(z,q,V)}this.setIndex(b),this.setAttribute("position",new xr(A,3)),this.setAttribute("normal",new xr(T,3)),this.setAttribute("uv",new xr(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wd(t.width,t.height,t.widthSegments,t.heightSegments)}}var Cb=`#ifdef USE_ALPHAHASH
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
#endif`,Nb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ub=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ob=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zb=`#ifdef USE_AOMAP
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
#endif`,Pb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bb=`#ifdef USE_BATCHING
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
#endif`,Ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kb=`#ifdef USE_IRIDESCENCE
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
#endif`,Vb=`#ifdef USE_BUMPMAP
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
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Qb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Jb=`#define PI 3.141592653589793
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
} // validated`,$b=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e1=`vec3 transformedNormal = objectNormal;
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
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",s1=`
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
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,_1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,v1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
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
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w1=`PhysicalMaterial material;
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
#endif`,R1=`struct PhysicalMaterial {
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
}`,C1=`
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
#endif`,N1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,z1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,P1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V1=`#ifdef USE_MORPHNORMALS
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
#endif`,j1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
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
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q1=`#ifdef USE_NORMALMAP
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
#endif`,J1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hE=`float getShadowMask() {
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
}`,pE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mE=`#ifdef USE_SKINNING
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
#endif`,gE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_E=`#ifdef USE_SKINNING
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
#endif`,vE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ME=`#ifdef USE_TRANSMISSION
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
#endif`,bE=`#ifdef USE_TRANSMISSION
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
#endif`,EE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CE=`uniform sampler2D t2D;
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
}`,NE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OE=`#include <common>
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
}`,zE=`#if DEPTH_PACKING == 3200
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
}`,PE=`#define DISTANCE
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
}`,BE=`#define DISTANCE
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
}`,IE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HE=`uniform float scale;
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
}`,GE=`uniform vec3 diffuse;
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
}`,VE=`uniform vec3 diffuse;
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
}`,jE=`#define LAMBERT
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
}`,XE=`#define LAMBERT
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
}`,WE=`#define MATCAP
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
}`,qE=`#define MATCAP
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
}`,YE=`#define NORMAL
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
}`,ZE=`#define NORMAL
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
}`,KE=`#define PHONG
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
}`,QE=`#define PHONG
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
}`,JE=`#define STANDARD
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
}`,eT=`#define TOON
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
}`,tT=`#define TOON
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
}`,nT=`uniform float size;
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
}`,iT=`uniform vec3 diffuse;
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
}`,aT=`#include <common>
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
}`,rT=`uniform vec3 color;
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
}`,sT=`uniform float rotation;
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
}`,oT=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Cb,alphahash_pars_fragment:Db,alphamap_fragment:Lb,alphamap_pars_fragment:Nb,alphatest_fragment:Ub,alphatest_pars_fragment:Ob,aomap_fragment:zb,aomap_pars_fragment:Pb,batching_pars_vertex:Bb,batching_vertex:Ib,begin_vertex:Fb,beginnormal_vertex:Hb,bsdfs:Gb,iridescence_fragment:kb,bumpmap_pars_fragment:Vb,clipping_planes_fragment:jb,clipping_planes_pars_fragment:Xb,clipping_planes_pars_vertex:Wb,clipping_planes_vertex:qb,color_fragment:Yb,color_pars_fragment:Zb,color_pars_vertex:Kb,color_vertex:Qb,common:Jb,cube_uv_reflection_fragment:$b,defaultnormal_vertex:e1,displacementmap_pars_vertex:t1,displacementmap_vertex:n1,emissivemap_fragment:i1,emissivemap_pars_fragment:a1,colorspace_fragment:r1,colorspace_pars_fragment:s1,envmap_fragment:o1,envmap_common_pars_fragment:l1,envmap_pars_fragment:c1,envmap_pars_vertex:u1,envmap_physical_pars_fragment:M1,envmap_vertex:f1,fog_vertex:d1,fog_pars_vertex:h1,fog_fragment:p1,fog_pars_fragment:m1,gradientmap_pars_fragment:g1,lightmap_fragment:_1,lightmap_pars_fragment:v1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:y1,lights_pars_begin:S1,lights_toon_fragment:b1,lights_toon_pars_fragment:E1,lights_phong_fragment:T1,lights_phong_pars_fragment:A1,lights_physical_fragment:w1,lights_physical_pars_fragment:R1,lights_fragment_begin:C1,lights_fragment_maps:D1,lights_fragment_end:L1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:U1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:z1,map_fragment:P1,map_pars_fragment:B1,map_particle_fragment:I1,map_particle_pars_fragment:F1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:G1,morphcolor_vertex:k1,morphnormal_vertex:V1,morphtarget_pars_vertex:j1,morphtarget_vertex:X1,normal_fragment_begin:W1,normal_fragment_maps:q1,normal_pars_fragment:Y1,normal_pars_vertex:Z1,normal_vertex:K1,normalmap_pars_fragment:Q1,clearcoat_normal_fragment_begin:J1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:eE,iridescence_pars_fragment:tE,opaque_fragment:nE,packing:iE,premultiplied_alpha_fragment:aE,project_vertex:rE,dithering_fragment:sE,dithering_pars_fragment:oE,roughnessmap_fragment:lE,roughnessmap_pars_fragment:cE,shadowmap_pars_fragment:uE,shadowmap_pars_vertex:fE,shadowmap_vertex:dE,shadowmask_pars_fragment:hE,skinbase_vertex:pE,skinning_pars_vertex:mE,skinning_vertex:gE,skinnormal_vertex:_E,specularmap_fragment:vE,specularmap_pars_fragment:xE,tonemapping_fragment:yE,tonemapping_pars_fragment:SE,transmission_fragment:ME,transmission_pars_fragment:bE,uv_pars_fragment:EE,uv_pars_vertex:TE,uv_vertex:AE,worldpos_vertex:wE,background_vert:RE,background_frag:CE,backgroundCube_vert:DE,backgroundCube_frag:LE,cube_vert:NE,cube_frag:UE,depth_vert:OE,depth_frag:zE,distanceRGBA_vert:PE,distanceRGBA_frag:BE,equirect_vert:IE,equirect_frag:FE,linedashed_vert:HE,linedashed_frag:GE,meshbasic_vert:kE,meshbasic_frag:VE,meshlambert_vert:jE,meshlambert_frag:XE,meshmatcap_vert:WE,meshmatcap_frag:qE,meshnormal_vert:YE,meshnormal_frag:ZE,meshphong_vert:KE,meshphong_frag:QE,meshphysical_vert:JE,meshphysical_frag:$E,meshtoon_vert:eT,meshtoon_frag:tT,points_vert:nT,points_frag:iT,shadow_vert:aT,shadow_frag:rT,sprite_vert:sT,sprite_frag:oT},Ae={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ri={basic:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new bt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new bt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Cn([Ae.points,Ae.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Cn([Ae.common,Ae.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Cn([Ae.sprite,Ae.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Cn([Ae.lights,Ae.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ri.physical={uniforms:Cn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const _c={r:0,b:0,g:0};function lT(o,t,i,r,l,c,h){const d=new bt(0);let p=c===!0?0:1,m,g,x=null,S=0,b=null;function A(M,v){let P=!1,R=v.isScene===!0?v.background:null;R&&R.isTexture&&(R=(v.backgroundBlurriness>0?i:t).get(R)),R===null?T(d,p):R&&R.isColor&&(T(R,1),P=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?r.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||P)&&o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil),R&&(R.isCubeTexture||R.mapping===Nc)?(g===void 0&&(g=new Ia(new Ho(1,1,1),new Sr({name:"BackgroundCubeMaterial",uniforms:Es(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(q,V,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),g.material.uniforms.envMap.value=R,g.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,g.material.toneMapped=zt.getTransfer(R.colorSpace)!==kt,(x!==R||S!==R.version||b!==o.toneMapping)&&(g.material.needsUpdate=!0,x=R,S=R.version,b=o.toneMapping),g.layers.enableAll(),M.unshift(g,g.geometry,g.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new Ia(new Wd(2,2),new Sr({name:"BackgroundMaterial",uniforms:Es(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:ka,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,m.material.toneMapped=zt.getTransfer(R.colorSpace)!==kt,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(x!==R||S!==R.version||b!==o.toneMapping)&&(m.material.needsUpdate=!0,x=R,S=R.version,b=o.toneMapping),m.layers.enableAll(),M.unshift(m,m.geometry,m.material,0,0,null))}function T(M,v){M.getRGB(_c,J_(o)),r.buffers.color.setClear(_c.r,_c.g,_c.b,v,h)}return{getClearColor:function(){return d},setClearColor:function(M,v=1){d.set(M),p=v,T(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(M){p=M,T(d,p)},render:A}}function cT(o,t,i,r){const l=o.getParameter(o.MAX_VERTEX_ATTRIBS),c=r.isWebGL2?null:t.get("OES_vertex_array_object"),h=r.isWebGL2||c!==null,d={},p=M(null);let m=p,g=!1;function x(j,ne,O,W,J){let $=!1;if(h){const ce=T(W,O,ne);m!==ce&&(m=ce,b(m.object)),$=v(j,W,O,J),$&&P(j,W,O,J)}else{const ce=ne.wireframe===!0;(m.geometry!==W.id||m.program!==O.id||m.wireframe!==ce)&&(m.geometry=W.id,m.program=O.id,m.wireframe=ce,$=!0)}J!==null&&i.update(J,o.ELEMENT_ARRAY_BUFFER),($||g)&&(g=!1,ge(j,ne,O,W),J!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,i.get(J).buffer))}function S(){return r.isWebGL2?o.createVertexArray():c.createVertexArrayOES()}function b(j){return r.isWebGL2?o.bindVertexArray(j):c.bindVertexArrayOES(j)}function A(j){return r.isWebGL2?o.deleteVertexArray(j):c.deleteVertexArrayOES(j)}function T(j,ne,O){const W=O.wireframe===!0;let J=d[j.id];J===void 0&&(J={},d[j.id]=J);let $=J[ne.id];$===void 0&&($={},J[ne.id]=$);let ce=$[W];return ce===void 0&&(ce=M(S()),$[W]=ce),ce}function M(j){const ne=[],O=[],W=[];for(let J=0;J<l;J++)ne[J]=0,O[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:O,attributeDivisors:W,object:j,attributes:{},index:null}}function v(j,ne,O,W){const J=m.attributes,$=ne.attributes;let ce=0;const L=O.getAttributes();for(const F in L)if(L[F].location>=0){const Y=J[F];let ue=$[F];if(ue===void 0&&(F==="instanceMatrix"&&j.instanceMatrix&&(ue=j.instanceMatrix),F==="instanceColor"&&j.instanceColor&&(ue=j.instanceColor)),Y===void 0||Y.attribute!==ue||ue&&Y.data!==ue.data)return!0;ce++}return m.attributesNum!==ce||m.index!==W}function P(j,ne,O,W){const J={},$=ne.attributes;let ce=0;const L=O.getAttributes();for(const F in L)if(L[F].location>=0){let Y=$[F];Y===void 0&&(F==="instanceMatrix"&&j.instanceMatrix&&(Y=j.instanceMatrix),F==="instanceColor"&&j.instanceColor&&(Y=j.instanceColor));const ue={};ue.attribute=Y,Y&&Y.data&&(ue.data=Y.data),J[F]=ue,ce++}m.attributes=J,m.attributesNum=ce,m.index=W}function R(){const j=m.newAttributes;for(let ne=0,O=j.length;ne<O;ne++)j[ne]=0}function z(j){q(j,0)}function q(j,ne){const O=m.newAttributes,W=m.enabledAttributes,J=m.attributeDivisors;O[j]=1,W[j]===0&&(o.enableVertexAttribArray(j),W[j]=1),J[j]!==ne&&((r.isWebGL2?o:t.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](j,ne),J[j]=ne)}function V(){const j=m.newAttributes,ne=m.enabledAttributes;for(let O=0,W=ne.length;O<W;O++)ne[O]!==j[O]&&(o.disableVertexAttribArray(O),ne[O]=0)}function B(j,ne,O,W,J,$,ce){ce===!0?o.vertexAttribIPointer(j,ne,O,J,$):o.vertexAttribPointer(j,ne,O,W,J,$)}function ge(j,ne,O,W){if(r.isWebGL2===!1&&(j.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;R();const J=W.attributes,$=O.getAttributes(),ce=ne.defaultAttributeValues;for(const L in $){const F=$[L];if(F.location>=0){let H=J[L];if(H===void 0&&(L==="instanceMatrix"&&j.instanceMatrix&&(H=j.instanceMatrix),L==="instanceColor"&&j.instanceColor&&(H=j.instanceColor)),H!==void 0){const Y=H.normalized,ue=H.itemSize,Se=i.get(H);if(Se===void 0)continue;const be=Se.buffer,Fe=Se.type,Oe=Se.bytesPerElement,We=r.isWebGL2===!0&&(Fe===o.INT||Fe===o.UNSIGNED_INT||H.gpuType===U_);if(H.isInterleavedBufferAttribute){const ft=H.data,ie=ft.stride,dn=H.offset;if(ft.isInstancedInterleavedBuffer){for(let He=0;He<F.locationSize;He++)q(F.location+He,ft.meshPerAttribute);j.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let He=0;He<F.locationSize;He++)z(F.location+He);o.bindBuffer(o.ARRAY_BUFFER,be);for(let He=0;He<F.locationSize;He++)B(F.location+He,ue/F.locationSize,Fe,Y,ie*Oe,(dn+ue/F.locationSize*He)*Oe,We)}else{if(H.isInstancedBufferAttribute){for(let ft=0;ft<F.locationSize;ft++)q(F.location+ft,H.meshPerAttribute);j.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ft=0;ft<F.locationSize;ft++)z(F.location+ft);o.bindBuffer(o.ARRAY_BUFFER,be);for(let ft=0;ft<F.locationSize;ft++)B(F.location+ft,ue/F.locationSize,Fe,Y,ue*Oe,ue/F.locationSize*ft*Oe,We)}}else if(ce!==void 0){const Y=ce[L];if(Y!==void 0)switch(Y.length){case 2:o.vertexAttrib2fv(F.location,Y);break;case 3:o.vertexAttrib3fv(F.location,Y);break;case 4:o.vertexAttrib4fv(F.location,Y);break;default:o.vertexAttrib1fv(F.location,Y)}}}}V()}function D(){he();for(const j in d){const ne=d[j];for(const O in ne){const W=ne[O];for(const J in W)A(W[J].object),delete W[J];delete ne[O]}delete d[j]}}function U(j){if(d[j.id]===void 0)return;const ne=d[j.id];for(const O in ne){const W=ne[O];for(const J in W)A(W[J].object),delete W[J];delete ne[O]}delete d[j.id]}function fe(j){for(const ne in d){const O=d[ne];if(O[j.id]===void 0)continue;const W=O[j.id];for(const J in W)A(W[J].object),delete W[J];delete O[j.id]}}function he(){Me(),g=!0,m!==p&&(m=p,b(m.object))}function Me(){p.geometry=null,p.program=null,p.wireframe=!1}return{setup:x,reset:he,resetDefaultState:Me,dispose:D,releaseStatesOfGeometry:U,releaseStatesOfProgram:fe,initAttributes:R,enableAttribute:z,disableUnusedAttributes:V}}function uT(o,t,i,r){const l=r.isWebGL2;let c;function h(g){c=g}function d(g,x){o.drawArrays(c,g,x),i.update(x,c,1)}function p(g,x,S){if(S===0)return;let b,A;if(l)b=o,A="drawArraysInstanced";else if(b=t.get("ANGLE_instanced_arrays"),A="drawArraysInstancedANGLE",b===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}b[A](c,g,x,S),i.update(x,c,S)}function m(g,x,S){if(S===0)return;const b=t.get("WEBGL_multi_draw");if(b===null)for(let A=0;A<S;A++)this.render(g[A],x[A]);else{b.multiDrawArraysWEBGL(c,g,0,x,0,S);let A=0;for(let T=0;T<S;T++)A+=x[T];i.update(A,c,1)}}this.setMode=h,this.render=d,this.renderInstances=p,this.renderMultiDraw=m}function fT(o,t,i){let r;function l(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");r=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function c(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const h=typeof WebGL2RenderingContext<"u"&&o.constructor.name==="WebGL2RenderingContext";let d=i.precision!==void 0?i.precision:"highp";const p=c(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const m=h||t.has("WEBGL_draw_buffers"),g=i.logarithmicDepthBuffer===!0,x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),S=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),A=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),T=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),v=o.getParameter(o.MAX_VARYING_VECTORS),P=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=S>0,z=h||t.has("OES_texture_float"),q=R&&z,V=h?o.getParameter(o.MAX_SAMPLES):0;return{isWebGL2:h,drawBuffers:m,getMaxAnisotropy:l,getMaxPrecision:c,precision:d,logarithmicDepthBuffer:g,maxTextures:x,maxVertexTextures:S,maxTextureSize:b,maxCubemapSize:A,maxAttributes:T,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:P,vertexTextures:R,floatFragmentTextures:z,floatVertexTextures:q,maxSamples:V}}function dT(o){const t=this;let i=null,r=0,l=!1,c=!1;const h=new dr,d=new dt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(x,S){const b=x.length!==0||S||r!==0||l;return l=S,r=x.length,b},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(x,S){i=g(x,S,0)},this.setState=function(x,S,b){const A=x.clippingPlanes,T=x.clipIntersection,M=x.clipShadows,v=o.get(x);if(!l||A===null||A.length===0||c&&!M)c?g(null):m();else{const P=c?0:r,R=P*4;let z=v.clippingState||null;p.value=z,z=g(A,S,R,b);for(let q=0;q!==R;++q)z[q]=i[q];v.clippingState=z,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=P}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function g(x,S,b,A){const T=x!==null?x.length:0;let M=null;if(T!==0){if(M=p.value,A!==!0||M===null){const v=b+T*4,P=S.matrixWorldInverse;d.getNormalMatrix(P),(M===null||M.length<v)&&(M=new Float32Array(v));for(let R=0,z=b;R!==T;++R,z+=4)h.copy(x[R]).applyMatrix4(P,d),h.normal.toArray(M,z),M[z+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function hT(o){let t=new WeakMap;function i(h,d){return d===Dd?h.mapping=Ss:d===Ld&&(h.mapping=Ms),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Dd||d===Ld)if(t.has(h)){const p=t.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new Tb(p.height/2);return m.fromEquirectangularTexture(o,h),t.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}class pT extends $_{constructor(t=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,h=r+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const _s=4,V0=[.125,.215,.35,.446,.526,.582],mr=20,yd=new pT,j0=new bt;let Sd=null,Md=0,bd=0;const hr=(1+Math.sqrt(5))/2,gs=1/hr,X0=[new ee(1,1,1),new ee(-1,1,1),new ee(1,1,-1),new ee(-1,1,-1),new ee(0,hr,gs),new ee(0,hr,-gs),new ee(gs,0,hr),new ee(-gs,0,hr),new ee(hr,gs,0),new ee(-hr,gs,0)];class W0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,r=.1,l=100){Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sd,Md,bd),t.scissorTest=!1,vc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Ss||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel();const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Uo,format:Mi,colorSpace:ta,depthBuffer:!1},l=q0(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=q0(t,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mT(c)),this._blurMaterial=gT(c,t,i)}return l}_compileMaterial(t){const i=new Ia(this._lodPlanes[0],t);this._renderer.compile(i,yd)}_sceneToCubeUV(t,i,r,l){const d=new Jn(90,1,i,r),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,S=g.toneMapping;g.getClearColor(j0),g.toneMapping=Ha,g.autoClear=!1;const b=new Z_({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),A=new Ia(new Ho,b);let T=!1;const M=t.background;M?M.isColor&&(b.color.copy(M),t.background=null,T=!0):(b.color.copy(j0),T=!0);for(let v=0;v<6;v++){const P=v%3;P===0?(d.up.set(0,p[v],0),d.lookAt(m[v],0,0)):P===1?(d.up.set(0,0,p[v]),d.lookAt(0,m[v],0)):(d.up.set(0,p[v],0),d.lookAt(0,0,m[v]));const R=this._cubeSize;vc(l,P*R,v>2?R:0,R,R),g.setRenderTarget(l),T&&g.render(A,d),g.render(t,d)}A.geometry.dispose(),A.material.dispose(),g.toneMapping=S,g.autoClear=x,t.background=M}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===Ss||t.mapping===Ms;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Y0());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Ia(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;vc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,yd)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;for(let l=1;l<this._lodPlanes.length;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=X0[(l-1)%X0.length];this._blur(t,l-1,l,c,h)}i.autoClear=r}_blur(t,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,r,l,"latitudinal",c),this._halfBlur(h,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,x=new Ia(this._lodPlanes[l],m),S=m.uniforms,b=this._sizeLods[r]-1,A=isFinite(c)?Math.PI/(2*b):2*Math.PI/(2*mr-1),T=c/A,M=isFinite(c)?1+Math.floor(g*T):mr;M>mr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${mr}`);const v=[];let P=0;for(let B=0;B<mr;++B){const ge=B/T,D=Math.exp(-ge*ge/2);v.push(D),B===0?P+=D:B<M&&(P+=2*D)}for(let B=0;B<v.length;B++)v[B]=v[B]/P;S.envMap.value=t.texture,S.samples.value=M,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:R}=this;S.dTheta.value=A,S.mipInt.value=R-r;const z=this._sizeLods[l],q=3*z*(l>R-_s?l-R+_s:0),V=4*(this._cubeSize-z);vc(i,q,V,3*z,2*z),p.setRenderTarget(i),p.render(x,yd)}}function mT(o){const t=[],i=[],r=[];let l=o;const c=o-_s+1+V0.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-_s?p=V0[h-o+_s-1]:h===0&&(p=0),r.push(p);const m=1/(d-2),g=-m,x=1+m,S=[g,g,x,g,x,x,g,g,x,x,g,x],b=6,A=6,T=3,M=2,v=1,P=new Float32Array(T*A*b),R=new Float32Array(M*A*b),z=new Float32Array(v*A*b);for(let V=0;V<b;V++){const B=V%3*2/3-1,ge=V>2?0:-1,D=[B,ge,0,B+2/3,ge,0,B+2/3,ge+1,0,B,ge,0,B+2/3,ge+1,0,B,ge+1,0];P.set(D,T*A*V),R.set(S,M*A*V);const U=[V,V,V,V,V,V];z.set(U,v*A*V)}const q=new na;q.setAttribute("position",new di(P,T)),q.setAttribute("uv",new di(R,M)),q.setAttribute("faceIndex",new di(z,v)),t.push(q),l>_s&&l--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function q0(o,t,i){const r=new yr(o,t,i);return r.texture.mapping=Nc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function vc(o,t,i,r,l){o.viewport.set(t,i,r,l),o.scissor.set(t,i,r,l)}function gT(o,t,i){const r=new Float32Array(mr),l=new ee(0,1,0);return new Sr({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:qd(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Y0(){return new Sr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qd(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Z0(){return new Sr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function qd(){return`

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
	`}function _T(o){let t=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,m=p===Dd||p===Ld,g=p===Ss||p===Ms;if(m||g)if(d.isRenderTargetTexture&&d.needsPMREMUpdate===!0){d.needsPMREMUpdate=!1;let x=t.get(d);return i===null&&(i=new W0(o)),x=m?i.fromEquirectangular(d,x):i.fromCubemap(d,x),t.set(d,x),x.texture}else{if(t.has(d))return t.get(d).texture;{const x=d.image;if(m&&x&&x.height>0||g&&x&&l(x)){i===null&&(i=new W0(o));const S=m?i.fromEquirectangular(d):i.fromCubemap(d);return t.set(d,S),d.addEventListener("dispose",c),S.texture}else return null}}}return d}function l(d){let p=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function vT(o){const t={};function i(r){if(t[r]!==void 0)return t[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){const l=i(r);return l===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function xT(o,t,i,r){const l={},c=new WeakMap;function h(x){const S=x.target;S.index!==null&&t.remove(S.index);for(const A in S.attributes)t.remove(S.attributes[A]);for(const A in S.morphAttributes){const T=S.morphAttributes[A];for(let M=0,v=T.length;M<v;M++)t.remove(T[M])}S.removeEventListener("dispose",h),delete l[S.id];const b=c.get(S);b&&(t.remove(b),c.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(x,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function p(x){const S=x.attributes;for(const A in S)t.update(S[A],o.ARRAY_BUFFER);const b=x.morphAttributes;for(const A in b){const T=b[A];for(let M=0,v=T.length;M<v;M++)t.update(T[M],o.ARRAY_BUFFER)}}function m(x){const S=[],b=x.index,A=x.attributes.position;let T=0;if(b!==null){const P=b.array;T=b.version;for(let R=0,z=P.length;R<z;R+=3){const q=P[R+0],V=P[R+1],B=P[R+2];S.push(q,V,V,B,B,q)}}else if(A!==void 0){const P=A.array;T=A.version;for(let R=0,z=P.length/3-1;R<z;R+=3){const q=R+0,V=R+1,B=R+2;S.push(q,V,V,B,B,q)}}else return;const M=new(k_(S)?Q_:K_)(S,1);M.version=T;const v=c.get(x);v&&t.remove(v),c.set(x,M)}function g(x){const S=c.get(x);if(S){const b=x.index;b!==null&&S.version<b.version&&m(x)}else m(x);return c.get(x)}return{get:d,update:p,getWireframeAttribute:g}}function yT(o,t,i,r){const l=r.isWebGL2;let c;function h(b){c=b}let d,p;function m(b){d=b.type,p=b.bytesPerElement}function g(b,A){o.drawElements(c,A,d,b*p),i.update(A,c,1)}function x(b,A,T){if(T===0)return;let M,v;if(l)M=o,v="drawElementsInstanced";else if(M=t.get("ANGLE_instanced_arrays"),v="drawElementsInstancedANGLE",M===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}M[v](c,A,d,b*p,T),i.update(A,c,T)}function S(b,A,T){if(T===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let v=0;v<T;v++)this.render(b[v]/p,A[v]);else{M.multiDrawElementsWEBGL(c,A,0,d,b,0,T);let v=0;for(let P=0;P<T;P++)v+=A[P];i.update(v,c,1)}}this.setMode=h,this.setIndex=m,this.render=g,this.renderInstances=x,this.renderMultiDraw=S}function ST(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function MT(o,t){return o[0]-t[0]}function bT(o,t){return Math.abs(t[1])-Math.abs(o[1])}function ET(o,t,i){const r={},l=new Float32Array(8),c=new WeakMap,h=new Xt,d=[];for(let m=0;m<8;m++)d[m]=[m,0];function p(m,g,x){const S=m.morphTargetInfluences;if(t.isWebGL2===!0){const A=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,T=A!==void 0?A.length:0;let M=c.get(g);if(M===void 0||M.count!==T){let ne=function(){Me.dispose(),c.delete(g),g.removeEventListener("dispose",ne)};var b=ne;M!==void 0&&M.texture.dispose();const R=g.morphAttributes.position!==void 0,z=g.morphAttributes.normal!==void 0,q=g.morphAttributes.color!==void 0,V=g.morphAttributes.position||[],B=g.morphAttributes.normal||[],ge=g.morphAttributes.color||[];let D=0;R===!0&&(D=1),z===!0&&(D=2),q===!0&&(D=3);let U=g.attributes.position.count*D,fe=1;U>t.maxTextureSize&&(fe=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const he=new Float32Array(U*fe*4*T),Me=new X_(he,U,fe,T);Me.type=Ba,Me.needsUpdate=!0;const j=D*4;for(let O=0;O<T;O++){const W=V[O],J=B[O],$=ge[O],ce=U*fe*4*O;for(let L=0;L<W.count;L++){const F=L*j;R===!0&&(h.fromBufferAttribute(W,L),he[ce+F+0]=h.x,he[ce+F+1]=h.y,he[ce+F+2]=h.z,he[ce+F+3]=0),z===!0&&(h.fromBufferAttribute(J,L),he[ce+F+4]=h.x,he[ce+F+5]=h.y,he[ce+F+6]=h.z,he[ce+F+7]=0),q===!0&&(h.fromBufferAttribute($,L),he[ce+F+8]=h.x,he[ce+F+9]=h.y,he[ce+F+10]=h.z,he[ce+F+11]=$.itemSize===4?h.w:1)}}M={count:T,texture:Me,size:new Et(U,fe)},c.set(g,M),g.addEventListener("dispose",ne)}let v=0;for(let R=0;R<S.length;R++)v+=S[R];const P=g.morphTargetsRelative?1:1-v;x.getUniforms().setValue(o,"morphTargetBaseInfluence",P),x.getUniforms().setValue(o,"morphTargetInfluences",S),x.getUniforms().setValue(o,"morphTargetsTexture",M.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",M.size)}else{const A=S===void 0?0:S.length;let T=r[g.id];if(T===void 0||T.length!==A){T=[];for(let z=0;z<A;z++)T[z]=[z,0];r[g.id]=T}for(let z=0;z<A;z++){const q=T[z];q[0]=z,q[1]=S[z]}T.sort(bT);for(let z=0;z<8;z++)z<A&&T[z][1]?(d[z][0]=T[z][0],d[z][1]=T[z][1]):(d[z][0]=Number.MAX_SAFE_INTEGER,d[z][1]=0);d.sort(MT);const M=g.morphAttributes.position,v=g.morphAttributes.normal;let P=0;for(let z=0;z<8;z++){const q=d[z],V=q[0],B=q[1];V!==Number.MAX_SAFE_INTEGER&&B?(M&&g.getAttribute("morphTarget"+z)!==M[V]&&g.setAttribute("morphTarget"+z,M[V]),v&&g.getAttribute("morphNormal"+z)!==v[V]&&g.setAttribute("morphNormal"+z,v[V]),l[z]=B,P+=B):(M&&g.hasAttribute("morphTarget"+z)===!0&&g.deleteAttribute("morphTarget"+z),v&&g.hasAttribute("morphNormal"+z)===!0&&g.deleteAttribute("morphNormal"+z),l[z]=0)}const R=g.morphTargetsRelative?1:1-P;x.getUniforms().setValue(o,"morphTargetBaseInfluence",R),x.getUniforms().setValue(o,"morphTargetInfluences",l)}}return{update:p}}function TT(o,t,i,r){let l=new WeakMap;function c(p){const m=r.render.frame,g=p.geometry,x=t.get(p,g);if(l.get(x)!==m&&(t.update(x),l.set(x,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==m&&(S.update(),l.set(S,m))}return x}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}class nv extends $n{constructor(t,i,r,l,c,h,d,p,m,g){if(g=g!==void 0?g:_r,g!==_r&&g!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===_r&&(r=Pa),r===void 0&&g===bs&&(r=gr),super(null,l,c,h,d,p,g,r,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Dn,this.minFilter=p!==void 0?p:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const iv=new $n,av=new nv(1,1);av.compareFunction=G_;const rv=new X_,sv=new lb,ov=new ev,K0=[],Q0=[],J0=new Float32Array(16),$0=new Float32Array(9),e_=new Float32Array(4);function As(o,t,i){const r=o[0];if(r<=0||r>0)return o;const l=t*i;let c=K0[l];if(c===void 0&&(c=new Float32Array(l),K0[l]=c),t!==0){r.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function un(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function fn(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function Pc(o,t){let i=Q0[t];i===void 0&&(i=new Int32Array(t),Q0[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function AT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function wT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2fv(this.addr,t),fn(i,t)}}function RT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(un(i,t))return;o.uniform3fv(this.addr,t),fn(i,t)}}function CT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4fv(this.addr,t),fn(i,t)}}function DT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;e_.set(r),o.uniformMatrix2fv(this.addr,!1,e_),fn(i,r)}}function LT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;$0.set(r),o.uniformMatrix3fv(this.addr,!1,$0),fn(i,r)}}function NT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;J0.set(r),o.uniformMatrix4fv(this.addr,!1,J0),fn(i,r)}}function UT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function OT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2iv(this.addr,t),fn(i,t)}}function zT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3iv(this.addr,t),fn(i,t)}}function PT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4iv(this.addr,t),fn(i,t)}}function BT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function IT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2uiv(this.addr,t),fn(i,t)}}function FT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3uiv(this.addr,t),fn(i,t)}}function HT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4uiv(this.addr,t),fn(i,t)}}function GT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);const c=this.type===o.SAMPLER_2D_SHADOW?av:iv;i.setTexture2D(t||c,l)}function kT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||sv,l)}function VT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||ov,l)}function jT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||rv,l)}function XT(o){switch(o){case 5126:return AT;case 35664:return wT;case 35665:return RT;case 35666:return CT;case 35674:return DT;case 35675:return LT;case 35676:return NT;case 5124:case 35670:return UT;case 35667:case 35671:return OT;case 35668:case 35672:return zT;case 35669:case 35673:return PT;case 5125:return BT;case 36294:return IT;case 36295:return FT;case 36296:return HT;case 35678:case 36198:case 36298:case 36306:case 35682:return GT;case 35679:case 36299:case 36307:return kT;case 35680:case 36300:case 36308:case 36293:return VT;case 36289:case 36303:case 36311:case 36292:return jT}}function WT(o,t){o.uniform1fv(this.addr,t)}function qT(o,t){const i=As(t,this.size,2);o.uniform2fv(this.addr,i)}function YT(o,t){const i=As(t,this.size,3);o.uniform3fv(this.addr,i)}function ZT(o,t){const i=As(t,this.size,4);o.uniform4fv(this.addr,i)}function KT(o,t){const i=As(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function QT(o,t){const i=As(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function JT(o,t){const i=As(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function $T(o,t){o.uniform1iv(this.addr,t)}function eA(o,t){o.uniform2iv(this.addr,t)}function tA(o,t){o.uniform3iv(this.addr,t)}function nA(o,t){o.uniform4iv(this.addr,t)}function iA(o,t){o.uniform1uiv(this.addr,t)}function aA(o,t){o.uniform2uiv(this.addr,t)}function rA(o,t){o.uniform3uiv(this.addr,t)}function sA(o,t){o.uniform4uiv(this.addr,t)}function oA(o,t,i){const r=this.cache,l=t.length,c=Pc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||iv,c[h])}function lA(o,t,i){const r=this.cache,l=t.length,c=Pc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||sv,c[h])}function cA(o,t,i){const r=this.cache,l=t.length,c=Pc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||ov,c[h])}function uA(o,t,i){const r=this.cache,l=t.length,c=Pc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||rv,c[h])}function fA(o){switch(o){case 5126:return WT;case 35664:return qT;case 35665:return YT;case 35666:return ZT;case 35674:return KT;case 35675:return QT;case 35676:return JT;case 5124:case 35670:return $T;case 35667:case 35671:return eA;case 35668:case 35672:return tA;case 35669:case 35673:return nA;case 5125:return iA;case 36294:return aA;case 36295:return rA;case 36296:return sA;case 35678:case 36198:case 36298:case 36306:case 35682:return oA;case 35679:case 36299:case 36307:return lA;case 35680:case 36300:case 36308:case 36293:return cA;case 36289:case 36303:case 36311:case 36292:return uA}}class dA{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=XT(i.type)}}class hA{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=fA(i.type)}}class pA{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],r)}}}const Ed=/(\w+)(\])?(\[|\.)?/g;function t_(o,t){o.seq.push(t),o.map[t.id]=t}function mA(o,t,i){const r=o.name,l=r.length;for(Ed.lastIndex=0;;){const c=Ed.exec(r),h=Ed.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){t_(i,m===void 0?new dA(d,o,t):new hA(d,o,t));break}else{let x=i.map[d];x===void 0&&(x=new pA(d),t_(i,x)),i=x}}}class bc{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);mA(c,h,this)}}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=r[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&r.push(h)}return r}}function n_(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const gA=37297;let _A=0;function vA(o,t){const i=o.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}function xA(o){const t=zt.getPrimaries(zt.workingColorSpace),i=zt.getPrimaries(o);let r;switch(t===i?r="":t===Rc&&i===wc?r="LinearDisplayP3ToLinearSRGB":t===wc&&i===Rc&&(r="LinearSRGBToLinearDisplayP3"),o){case ta:case Uc:return[r,"LinearTransferOETF"];case Sn:case jd:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[r,"LinearTransferOETF"]}}function i_(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+vA(o.getShaderSource(t),h)}else return l}function yA(o,t){const i=xA(t);return`vec4 ${o}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function SA(o,t){let i;switch(t){case DM:i="Linear";break;case LM:i="Reinhard";break;case NM:i="OptimizedCineon";break;case UM:i="ACESFilmic";break;case zM:i="AgX";break;case OM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function MA(o){return[o.extensionDerivatives||o.envMapCubeUVHeight||o.bumpMap||o.normalMapTangentSpace||o.clearcoatNormalMap||o.flatShading||o.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(o.extensionFragDepth||o.logarithmicDepthBuffer)&&o.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",o.extensionDrawBuffers&&o.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(o.extensionShaderTextureLOD||o.envMap||o.transmission)&&o.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vs).join(`
`)}function bA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vs).join(`
`)}function EA(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function TA(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function vs(o){return o!==""}function a_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function r_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const AA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(o){return o.replace(AA,RA)}const wA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function RA(o,t){let i=ct[t];if(i===void 0){const r=wA.get(t);if(r!==void 0)i=ct[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Bd(i)}const CA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s_(o){return o.replace(CA,DA)}function DA(o,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function o_(o){let t="precision "+o.precision+` float;
precision `+o.precision+" int;";return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function LA(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===D_?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===aM?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function NA(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ss:case Ms:t="ENVMAP_TYPE_CUBE";break;case Nc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function UA(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function OA(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case L_:t="ENVMAP_BLENDING_MULTIPLY";break;case RM:t="ENVMAP_BLENDING_MIX";break;case CM:t="ENVMAP_BLENDING_ADD";break}return t}function zA(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function PA(o,t,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=LA(i),m=NA(i),g=UA(i),x=OA(i),S=zA(i),b=i.isWebGL2?"":MA(i),A=bA(i),T=EA(c),M=l.createProgram();let v,P,R=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vs).join(`
`),v.length>0&&(v+=`
`),P=[b,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vs).join(`
`),P.length>0&&(P+=`
`)):(v=[o_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),P=[b,o_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+x:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ha?"#define TONE_MAPPING":"",i.toneMapping!==Ha?ct.tonemapping_pars_fragment:"",i.toneMapping!==Ha?SA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,yA("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vs).join(`
`)),h=Bd(h),h=a_(h,i),h=r_(h,i),d=Bd(d),d=a_(d,i),d=r_(d,i),h=s_(h),d=s_(d),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,v=[A,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,P=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===T0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===T0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+P);const z=R+v+h,q=R+P+d,V=n_(l,l.VERTEX_SHADER,z),B=n_(l,l.FRAGMENT_SHADER,q);l.attachShader(M,V),l.attachShader(M,B),i.index0AttributeName!==void 0?l.bindAttribLocation(M,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(M,0,"position"),l.linkProgram(M);function ge(he){if(o.debug.checkShaderErrors){const Me=l.getProgramInfoLog(M).trim(),j=l.getShaderInfoLog(V).trim(),ne=l.getShaderInfoLog(B).trim();let O=!0,W=!0;if(l.getProgramParameter(M,l.LINK_STATUS)===!1)if(O=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,M,V,B);else{const J=i_(l,V,"vertex"),$=i_(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(M,l.VALIDATE_STATUS)+`

Program Info Log: `+Me+`
`+J+`
`+$)}else Me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Me):(j===""||ne==="")&&(W=!1);W&&(he.diagnostics={runnable:O,programLog:Me,vertexShader:{log:j,prefix:v},fragmentShader:{log:ne,prefix:P}})}l.deleteShader(V),l.deleteShader(B),D=new bc(l,M),U=TA(l,M)}let D;this.getUniforms=function(){return D===void 0&&ge(this),D};let U;this.getAttributes=function(){return U===void 0&&ge(this),U};let fe=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return fe===!1&&(fe=l.getProgramParameter(M,gA)),fe},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(M),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=_A++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=V,this.fragmentShader=B,this}let BA=0;class IA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new FA(t),i.set(t,r)),r}}class FA{constructor(t){this.id=BA++,this.code=t,this.usedTimes=0}}function HA(o,t,i,r,l,c,h){const d=new q_,p=new IA,m=[],g=l.isWebGL2,x=l.logarithmicDepthBuffer,S=l.vertexTextures;let b=l.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(D){return D===0?"uv":`uv${D}`}function M(D,U,fe,he,Me){const j=he.fog,ne=Me.geometry,O=D.isMeshStandardMaterial?he.environment:null,W=(D.isMeshStandardMaterial?i:t).get(D.envMap||O),J=W&&W.mapping===Nc?W.image.height:null,$=A[D.type];D.precision!==null&&(b=l.getMaxPrecision(D.precision),b!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",b,"instead."));const ce=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,L=ce!==void 0?ce.length:0;let F=0;ne.morphAttributes.position!==void 0&&(F=1),ne.morphAttributes.normal!==void 0&&(F=2),ne.morphAttributes.color!==void 0&&(F=3);let H,Y,ue,Se;if($){const Zt=Ri[$];H=Zt.vertexShader,Y=Zt.fragmentShader}else H=D.vertexShader,Y=D.fragmentShader,p.update(D),ue=p.getVertexShaderID(D),Se=p.getFragmentShaderID(D);const be=o.getRenderTarget(),Fe=Me.isInstancedMesh===!0,Oe=Me.isBatchedMesh===!0,We=!!D.map,ft=!!D.matcap,ie=!!W,dn=!!D.aoMap,He=!!D.lightMap,$e=!!D.bumpMap,Be=!!D.normalMap,Ft=!!D.displacementMap,it=!!D.emissiveMap,N=!!D.metalnessMap,w=!!D.roughnessMap,re=D.anisotropy>0,ye=D.clearcoat>0,xe=D.iridescence>0,_e=D.sheen>0,Ge=D.transmission>0,Re=re&&!!D.anisotropyMap,Ue=ye&&!!D.clearcoatMap,qe=ye&&!!D.clearcoatNormalMap,rt=ye&&!!D.clearcoatRoughnessMap,ve=xe&&!!D.iridescenceMap,Tt=xe&&!!D.iridescenceThicknessMap,ut=_e&&!!D.sheenColorMap,Qe=_e&&!!D.sheenRoughnessMap,Le=!!D.specularMap,De=!!D.specularColorMap,je=!!D.specularIntensityMap,St=Ge&&!!D.transmissionMap,Vt=Ge&&!!D.thicknessMap,ot=!!D.gradientMap,Ee=!!D.alphaMap,G=D.alphaTest>0,we=!!D.alphaHash,Te=!!D.extensions,Ze=!!ne.attributes.uv1,ke=!!ne.attributes.uv2,Dt=!!ne.attributes.uv3;let At=Ha;return D.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(At=o.toneMapping),{isWebGL2:g,shaderID:$,shaderType:D.type,shaderName:D.name,vertexShader:H,fragmentShader:Y,defines:D.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:b,batching:Oe,instancing:Fe,instancingColor:Fe&&Me.instanceColor!==null,supportsVertexTextures:S,outputColorSpace:be===null?o.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ta,map:We,matcap:ft,envMap:ie,envMapMode:ie&&W.mapping,envMapCubeUVHeight:J,aoMap:dn,lightMap:He,bumpMap:$e,normalMap:Be,displacementMap:S&&Ft,emissiveMap:it,normalMapObjectSpace:Be&&D.normalMapType===YM,normalMapTangentSpace:Be&&D.normalMapType===qM,metalnessMap:N,roughnessMap:w,anisotropy:re,anisotropyMap:Re,clearcoat:ye,clearcoatMap:Ue,clearcoatNormalMap:qe,clearcoatRoughnessMap:rt,iridescence:xe,iridescenceMap:ve,iridescenceThicknessMap:Tt,sheen:_e,sheenColorMap:ut,sheenRoughnessMap:Qe,specularMap:Le,specularColorMap:De,specularIntensityMap:je,transmission:Ge,transmissionMap:St,thicknessMap:Vt,gradientMap:ot,opaque:D.transparent===!1&&D.blending===xs,alphaMap:Ee,alphaTest:G,alphaHash:we,combine:D.combine,mapUv:We&&T(D.map.channel),aoMapUv:dn&&T(D.aoMap.channel),lightMapUv:He&&T(D.lightMap.channel),bumpMapUv:$e&&T(D.bumpMap.channel),normalMapUv:Be&&T(D.normalMap.channel),displacementMapUv:Ft&&T(D.displacementMap.channel),emissiveMapUv:it&&T(D.emissiveMap.channel),metalnessMapUv:N&&T(D.metalnessMap.channel),roughnessMapUv:w&&T(D.roughnessMap.channel),anisotropyMapUv:Re&&T(D.anisotropyMap.channel),clearcoatMapUv:Ue&&T(D.clearcoatMap.channel),clearcoatNormalMapUv:qe&&T(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&T(D.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&T(D.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&T(D.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&T(D.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&T(D.sheenRoughnessMap.channel),specularMapUv:Le&&T(D.specularMap.channel),specularColorMapUv:De&&T(D.specularColorMap.channel),specularIntensityMapUv:je&&T(D.specularIntensityMap.channel),transmissionMapUv:St&&T(D.transmissionMap.channel),thicknessMapUv:Vt&&T(D.thicknessMap.channel),alphaMapUv:Ee&&T(D.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Be||re),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,vertexUv1s:Ze,vertexUv2s:ke,vertexUv3s:Dt,pointsUvs:Me.isPoints===!0&&!!ne.attributes.uv&&(We||Ee),fog:!!j,useFog:D.fog===!0,fogExp2:j&&j.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:x,skinning:Me.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:F,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&fe.length>0,shadowMapType:o.shadowMap.type,toneMapping:At,useLegacyLights:o._useLegacyLights,decodeVideoTexture:We&&D.map.isVideoTexture===!0&&zt.getTransfer(D.map.colorSpace)===kt,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ji,flipSided:D.side===Gn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionDerivatives:Te&&D.extensions.derivatives===!0,extensionFragDepth:Te&&D.extensions.fragDepth===!0,extensionDrawBuffers:Te&&D.extensions.drawBuffers===!0,extensionShaderTextureLOD:Te&&D.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Te&&D.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:g||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:g||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:g||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()}}function v(D){const U=[];if(D.shaderID?U.push(D.shaderID):(U.push(D.customVertexShaderID),U.push(D.customFragmentShaderID)),D.defines!==void 0)for(const fe in D.defines)U.push(fe),U.push(D.defines[fe]);return D.isRawShaderMaterial===!1&&(P(U,D),R(U,D),U.push(o.outputColorSpace)),U.push(D.customProgramCacheKey),U.join()}function P(D,U){D.push(U.precision),D.push(U.outputColorSpace),D.push(U.envMapMode),D.push(U.envMapCubeUVHeight),D.push(U.mapUv),D.push(U.alphaMapUv),D.push(U.lightMapUv),D.push(U.aoMapUv),D.push(U.bumpMapUv),D.push(U.normalMapUv),D.push(U.displacementMapUv),D.push(U.emissiveMapUv),D.push(U.metalnessMapUv),D.push(U.roughnessMapUv),D.push(U.anisotropyMapUv),D.push(U.clearcoatMapUv),D.push(U.clearcoatNormalMapUv),D.push(U.clearcoatRoughnessMapUv),D.push(U.iridescenceMapUv),D.push(U.iridescenceThicknessMapUv),D.push(U.sheenColorMapUv),D.push(U.sheenRoughnessMapUv),D.push(U.specularMapUv),D.push(U.specularColorMapUv),D.push(U.specularIntensityMapUv),D.push(U.transmissionMapUv),D.push(U.thicknessMapUv),D.push(U.combine),D.push(U.fogExp2),D.push(U.sizeAttenuation),D.push(U.morphTargetsCount),D.push(U.morphAttributeCount),D.push(U.numDirLights),D.push(U.numPointLights),D.push(U.numSpotLights),D.push(U.numSpotLightMaps),D.push(U.numHemiLights),D.push(U.numRectAreaLights),D.push(U.numDirLightShadows),D.push(U.numPointLightShadows),D.push(U.numSpotLightShadows),D.push(U.numSpotLightShadowsWithMaps),D.push(U.numLightProbes),D.push(U.shadowMapType),D.push(U.toneMapping),D.push(U.numClippingPlanes),D.push(U.numClipIntersection),D.push(U.depthPacking)}function R(D,U){d.disableAll(),U.isWebGL2&&d.enable(0),U.supportsVertexTextures&&d.enable(1),U.instancing&&d.enable(2),U.instancingColor&&d.enable(3),U.matcap&&d.enable(4),U.envMap&&d.enable(5),U.normalMapObjectSpace&&d.enable(6),U.normalMapTangentSpace&&d.enable(7),U.clearcoat&&d.enable(8),U.iridescence&&d.enable(9),U.alphaTest&&d.enable(10),U.vertexColors&&d.enable(11),U.vertexAlphas&&d.enable(12),U.vertexUv1s&&d.enable(13),U.vertexUv2s&&d.enable(14),U.vertexUv3s&&d.enable(15),U.vertexTangents&&d.enable(16),U.anisotropy&&d.enable(17),U.alphaHash&&d.enable(18),U.batching&&d.enable(19),D.push(d.mask),d.disableAll(),U.fog&&d.enable(0),U.useFog&&d.enable(1),U.flatShading&&d.enable(2),U.logarithmicDepthBuffer&&d.enable(3),U.skinning&&d.enable(4),U.morphTargets&&d.enable(5),U.morphNormals&&d.enable(6),U.morphColors&&d.enable(7),U.premultipliedAlpha&&d.enable(8),U.shadowMapEnabled&&d.enable(9),U.useLegacyLights&&d.enable(10),U.doubleSided&&d.enable(11),U.flipSided&&d.enable(12),U.useDepthPacking&&d.enable(13),U.dithering&&d.enable(14),U.transmission&&d.enable(15),U.sheen&&d.enable(16),U.opaque&&d.enable(17),U.pointsUvs&&d.enable(18),U.decodeVideoTexture&&d.enable(19),D.push(d.mask)}function z(D){const U=A[D.type];let fe;if(U){const he=Ri[U];fe=Sb.clone(he.uniforms)}else fe=D.uniforms;return fe}function q(D,U){let fe;for(let he=0,Me=m.length;he<Me;he++){const j=m[he];if(j.cacheKey===U){fe=j,++fe.usedTimes;break}}return fe===void 0&&(fe=new PA(o,U,D,c),m.push(fe)),fe}function V(D){if(--D.usedTimes===0){const U=m.indexOf(D);m[U]=m[m.length-1],m.pop(),D.destroy()}}function B(D){p.remove(D)}function ge(){p.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:z,acquireProgram:q,releaseProgram:V,releaseShaderCache:B,programs:m,dispose:ge}}function GA(){let o=new WeakMap;function t(c){let h=o.get(c);return h===void 0&&(h={},o.set(c,h)),h}function i(c){o.delete(c)}function r(c,h,d){o.get(c)[h]=d}function l(){o=new WeakMap}return{get:t,remove:i,update:r,dispose:l}}function kA(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function l_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function c_(){const o=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function h(x,S,b,A,T,M){let v=o[t];return v===void 0?(v={id:x.id,object:x,geometry:S,material:b,groupOrder:A,renderOrder:x.renderOrder,z:T,group:M},o[t]=v):(v.id=x.id,v.object=x,v.geometry=S,v.material=b,v.groupOrder=A,v.renderOrder=x.renderOrder,v.z=T,v.group=M),t++,v}function d(x,S,b,A,T,M){const v=h(x,S,b,A,T,M);b.transmission>0?r.push(v):b.transparent===!0?l.push(v):i.push(v)}function p(x,S,b,A,T,M){const v=h(x,S,b,A,T,M);b.transmission>0?r.unshift(v):b.transparent===!0?l.unshift(v):i.unshift(v)}function m(x,S){i.length>1&&i.sort(x||kA),r.length>1&&r.sort(S||l_),l.length>1&&l.sort(S||l_)}function g(){for(let x=t,S=o.length;x<S;x++){const b=o[x];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:p,finish:g,sort:m}}function VA(){let o=new WeakMap;function t(r,l){const c=o.get(r);let h;return c===void 0?(h=new c_,o.set(r,[h])):l>=c.length?(h=new c_,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function jA(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new ee,color:new bt};break;case"SpotLight":i={position:new ee,direction:new ee,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ee,color:new bt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ee,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":i={color:new bt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return o[t.id]=i,i}}}function XA(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let WA=0;function qA(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function YA(o,t){const i=new jA,r=XA(),l={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)l.probe.push(new ee);const c=new ee,h=new Jt,d=new Jt;function p(g,x){let S=0,b=0,A=0;for(let he=0;he<9;he++)l.probe[he].set(0,0,0);let T=0,M=0,v=0,P=0,R=0,z=0,q=0,V=0,B=0,ge=0,D=0;g.sort(qA);const U=x===!0?Math.PI:1;for(let he=0,Me=g.length;he<Me;he++){const j=g[he],ne=j.color,O=j.intensity,W=j.distance,J=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)S+=ne.r*O*U,b+=ne.g*O*U,A+=ne.b*O*U;else if(j.isLightProbe){for(let $=0;$<9;$++)l.probe[$].addScaledVector(j.sh.coefficients[$],O);D++}else if(j.isDirectionalLight){const $=i.get(j);if($.color.copy(j.color).multiplyScalar(j.intensity*U),j.castShadow){const ce=j.shadow,L=r.get(j);L.shadowBias=ce.bias,L.shadowNormalBias=ce.normalBias,L.shadowRadius=ce.radius,L.shadowMapSize=ce.mapSize,l.directionalShadow[T]=L,l.directionalShadowMap[T]=J,l.directionalShadowMatrix[T]=j.shadow.matrix,z++}l.directional[T]=$,T++}else if(j.isSpotLight){const $=i.get(j);$.position.setFromMatrixPosition(j.matrixWorld),$.color.copy(ne).multiplyScalar(O*U),$.distance=W,$.coneCos=Math.cos(j.angle),$.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),$.decay=j.decay,l.spot[v]=$;const ce=j.shadow;if(j.map&&(l.spotLightMap[B]=j.map,B++,ce.updateMatrices(j),j.castShadow&&ge++),l.spotLightMatrix[v]=ce.matrix,j.castShadow){const L=r.get(j);L.shadowBias=ce.bias,L.shadowNormalBias=ce.normalBias,L.shadowRadius=ce.radius,L.shadowMapSize=ce.mapSize,l.spotShadow[v]=L,l.spotShadowMap[v]=J,V++}v++}else if(j.isRectAreaLight){const $=i.get(j);$.color.copy(ne).multiplyScalar(O),$.halfWidth.set(j.width*.5,0,0),$.halfHeight.set(0,j.height*.5,0),l.rectArea[P]=$,P++}else if(j.isPointLight){const $=i.get(j);if($.color.copy(j.color).multiplyScalar(j.intensity*U),$.distance=j.distance,$.decay=j.decay,j.castShadow){const ce=j.shadow,L=r.get(j);L.shadowBias=ce.bias,L.shadowNormalBias=ce.normalBias,L.shadowRadius=ce.radius,L.shadowMapSize=ce.mapSize,L.shadowCameraNear=ce.camera.near,L.shadowCameraFar=ce.camera.far,l.pointShadow[M]=L,l.pointShadowMap[M]=J,l.pointShadowMatrix[M]=j.shadow.matrix,q++}l.point[M]=$,M++}else if(j.isHemisphereLight){const $=i.get(j);$.skyColor.copy(j.color).multiplyScalar(O*U),$.groundColor.copy(j.groundColor).multiplyScalar(O*U),l.hemi[R]=$,R++}}P>0&&(t.isWebGL2?o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_FLOAT_1,l.rectAreaLTC2=Ae.LTC_FLOAT_2):(l.rectAreaLTC1=Ae.LTC_HALF_1,l.rectAreaLTC2=Ae.LTC_HALF_2):o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_FLOAT_1,l.rectAreaLTC2=Ae.LTC_FLOAT_2):o.has("OES_texture_half_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_HALF_1,l.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),l.ambient[0]=S,l.ambient[1]=b,l.ambient[2]=A;const fe=l.hash;(fe.directionalLength!==T||fe.pointLength!==M||fe.spotLength!==v||fe.rectAreaLength!==P||fe.hemiLength!==R||fe.numDirectionalShadows!==z||fe.numPointShadows!==q||fe.numSpotShadows!==V||fe.numSpotMaps!==B||fe.numLightProbes!==D)&&(l.directional.length=T,l.spot.length=v,l.rectArea.length=P,l.point.length=M,l.hemi.length=R,l.directionalShadow.length=z,l.directionalShadowMap.length=z,l.pointShadow.length=q,l.pointShadowMap.length=q,l.spotShadow.length=V,l.spotShadowMap.length=V,l.directionalShadowMatrix.length=z,l.pointShadowMatrix.length=q,l.spotLightMatrix.length=V+B-ge,l.spotLightMap.length=B,l.numSpotLightShadowsWithMaps=ge,l.numLightProbes=D,fe.directionalLength=T,fe.pointLength=M,fe.spotLength=v,fe.rectAreaLength=P,fe.hemiLength=R,fe.numDirectionalShadows=z,fe.numPointShadows=q,fe.numSpotShadows=V,fe.numSpotMaps=B,fe.numLightProbes=D,l.version=WA++)}function m(g,x){let S=0,b=0,A=0,T=0,M=0;const v=x.matrixWorldInverse;for(let P=0,R=g.length;P<R;P++){const z=g[P];if(z.isDirectionalLight){const q=l.directional[S];q.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),q.direction.sub(c),q.direction.transformDirection(v),S++}else if(z.isSpotLight){const q=l.spot[A];q.position.setFromMatrixPosition(z.matrixWorld),q.position.applyMatrix4(v),q.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),q.direction.sub(c),q.direction.transformDirection(v),A++}else if(z.isRectAreaLight){const q=l.rectArea[T];q.position.setFromMatrixPosition(z.matrixWorld),q.position.applyMatrix4(v),d.identity(),h.copy(z.matrixWorld),h.premultiply(v),d.extractRotation(h),q.halfWidth.set(z.width*.5,0,0),q.halfHeight.set(0,z.height*.5,0),q.halfWidth.applyMatrix4(d),q.halfHeight.applyMatrix4(d),T++}else if(z.isPointLight){const q=l.point[b];q.position.setFromMatrixPosition(z.matrixWorld),q.position.applyMatrix4(v),b++}else if(z.isHemisphereLight){const q=l.hemi[M];q.direction.setFromMatrixPosition(z.matrixWorld),q.direction.transformDirection(v),M++}}}return{setup:p,setupView:m,state:l}}function u_(o,t){const i=new YA(o,t),r=[],l=[];function c(){r.length=0,l.length=0}function h(x){r.push(x)}function d(x){l.push(x)}function p(x){i.setup(r,x)}function m(x){i.setupView(r,x)}return{init:c,state:{lightsArray:r,shadowsArray:l,lights:i},setupLights:p,setupLightsView:m,pushLight:h,pushShadow:d}}function ZA(o,t){let i=new WeakMap;function r(c,h=0){const d=i.get(c);let p;return d===void 0?(p=new u_(o,t),i.set(c,[p])):h>=d.length?(p=new u_(o,t),d.push(p)):p=d[h],p}function l(){i=new WeakMap}return{get:r,dispose:l}}class KA extends Fo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=XM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class QA extends Fo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const JA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$A=`uniform sampler2D shadow_pass;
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
}`;function e2(o,t,i){let r=new Xd;const l=new Et,c=new Et,h=new Xt,d=new KA({depthPacking:WM}),p=new QA,m={},g=i.maxTextureSize,x={[ka]:Gn,[Gn]:ka,[Ji]:Ji},S=new Sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:JA,fragmentShader:$A}),b=S.clone();b.defines.HORIZONTAL_PASS=1;const A=new na;A.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Ia(A,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=D_;let v=this.type;this.render=function(V,B,ge){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||V.length===0)return;const D=o.getRenderTarget(),U=o.getActiveCubeFace(),fe=o.getActiveMipmapLevel(),he=o.state;he.setBlending(Fa),he.buffers.color.setClear(1,1,1,1),he.buffers.depth.setTest(!0),he.setScissorTest(!1);const Me=v!==Qi&&this.type===Qi,j=v===Qi&&this.type!==Qi;for(let ne=0,O=V.length;ne<O;ne++){const W=V[ne],J=W.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;l.copy(J.mapSize);const $=J.getFrameExtents();if(l.multiply($),c.copy(J.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/$.x),l.x=c.x*$.x,J.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/$.y),l.y=c.y*$.y,J.mapSize.y=c.y)),J.map===null||Me===!0||j===!0){const L=this.type!==Qi?{minFilter:Dn,magFilter:Dn}:{};J.map!==null&&J.map.dispose(),J.map=new yr(l.x,l.y,L),J.map.texture.name=W.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const ce=J.getViewportCount();for(let L=0;L<ce;L++){const F=J.getViewport(L);h.set(c.x*F.x,c.y*F.y,c.x*F.z,c.y*F.w),he.viewport(h),J.updateMatrices(W,L),r=J.getFrustum(),z(B,ge,J.camera,W,this.type)}J.isPointLightShadow!==!0&&this.type===Qi&&P(J,ge),J.needsUpdate=!1}v=this.type,M.needsUpdate=!1,o.setRenderTarget(D,U,fe)};function P(V,B){const ge=t.update(T);S.defines.VSM_SAMPLES!==V.blurSamples&&(S.defines.VSM_SAMPLES=V.blurSamples,b.defines.VSM_SAMPLES=V.blurSamples,S.needsUpdate=!0,b.needsUpdate=!0),V.mapPass===null&&(V.mapPass=new yr(l.x,l.y)),S.uniforms.shadow_pass.value=V.map.texture,S.uniforms.resolution.value=V.mapSize,S.uniforms.radius.value=V.radius,o.setRenderTarget(V.mapPass),o.clear(),o.renderBufferDirect(B,null,ge,S,T,null),b.uniforms.shadow_pass.value=V.mapPass.texture,b.uniforms.resolution.value=V.mapSize,b.uniforms.radius.value=V.radius,o.setRenderTarget(V.map),o.clear(),o.renderBufferDirect(B,null,ge,b,T,null)}function R(V,B,ge,D){let U=null;const fe=ge.isPointLight===!0?V.customDistanceMaterial:V.customDepthMaterial;if(fe!==void 0)U=fe;else if(U=ge.isPointLight===!0?p:d,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const he=U.uuid,Me=B.uuid;let j=m[he];j===void 0&&(j={},m[he]=j);let ne=j[Me];ne===void 0&&(ne=U.clone(),j[Me]=ne,B.addEventListener("dispose",q)),U=ne}if(U.visible=B.visible,U.wireframe=B.wireframe,D===Qi?U.side=B.shadowSide!==null?B.shadowSide:B.side:U.side=B.shadowSide!==null?B.shadowSide:x[B.side],U.alphaMap=B.alphaMap,U.alphaTest=B.alphaTest,U.map=B.map,U.clipShadows=B.clipShadows,U.clippingPlanes=B.clippingPlanes,U.clipIntersection=B.clipIntersection,U.displacementMap=B.displacementMap,U.displacementScale=B.displacementScale,U.displacementBias=B.displacementBias,U.wireframeLinewidth=B.wireframeLinewidth,U.linewidth=B.linewidth,ge.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const he=o.properties.get(U);he.light=ge}return U}function z(V,B,ge,D,U){if(V.visible===!1)return;if(V.layers.test(B.layers)&&(V.isMesh||V.isLine||V.isPoints)&&(V.castShadow||V.receiveShadow&&U===Qi)&&(!V.frustumCulled||r.intersectsObject(V))){V.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,V.matrixWorld);const Me=t.update(V),j=V.material;if(Array.isArray(j)){const ne=Me.groups;for(let O=0,W=ne.length;O<W;O++){const J=ne[O],$=j[J.materialIndex];if($&&$.visible){const ce=R(V,$,D,U);V.onBeforeShadow(o,V,B,ge,Me,ce,J),o.renderBufferDirect(ge,null,Me,ce,V,J),V.onAfterShadow(o,V,B,ge,Me,ce,J)}}}else if(j.visible){const ne=R(V,j,D,U);V.onBeforeShadow(o,V,B,ge,Me,ne,null),o.renderBufferDirect(ge,null,Me,ne,V,null),V.onAfterShadow(o,V,B,ge,Me,ne,null)}}const he=V.children;for(let Me=0,j=he.length;Me<j;Me++)z(he[Me],B,ge,D,U)}function q(V){V.target.removeEventListener("dispose",q);for(const ge in m){const D=m[ge],U=V.target.uuid;U in D&&(D[U].dispose(),delete D[U])}}}function t2(o,t,i){const r=i.isWebGL2;function l(){let G=!1;const we=new Xt;let Te=null;const Ze=new Xt(0,0,0,0);return{setMask:function(ke){Te!==ke&&!G&&(o.colorMask(ke,ke,ke,ke),Te=ke)},setLocked:function(ke){G=ke},setClear:function(ke,Dt,At,Wt,Zt){Zt===!0&&(ke*=Wt,Dt*=Wt,At*=Wt),we.set(ke,Dt,At,Wt),Ze.equals(we)===!1&&(o.clearColor(ke,Dt,At,Wt),Ze.copy(we))},reset:function(){G=!1,Te=null,Ze.set(-1,0,0,0)}}}function c(){let G=!1,we=null,Te=null,Ze=null;return{setTest:function(ke){ke?Oe(o.DEPTH_TEST):We(o.DEPTH_TEST)},setMask:function(ke){we!==ke&&!G&&(o.depthMask(ke),we=ke)},setFunc:function(ke){if(Te!==ke){switch(ke){case SM:o.depthFunc(o.NEVER);break;case MM:o.depthFunc(o.ALWAYS);break;case bM:o.depthFunc(o.LESS);break;case Tc:o.depthFunc(o.LEQUAL);break;case EM:o.depthFunc(o.EQUAL);break;case TM:o.depthFunc(o.GEQUAL);break;case AM:o.depthFunc(o.GREATER);break;case wM:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Te=ke}},setLocked:function(ke){G=ke},setClear:function(ke){Ze!==ke&&(o.clearDepth(ke),Ze=ke)},reset:function(){G=!1,we=null,Te=null,Ze=null}}}function h(){let G=!1,we=null,Te=null,Ze=null,ke=null,Dt=null,At=null,Wt=null,Zt=null;return{setTest:function(Lt){G||(Lt?Oe(o.STENCIL_TEST):We(o.STENCIL_TEST))},setMask:function(Lt){we!==Lt&&!G&&(o.stencilMask(Lt),we=Lt)},setFunc:function(Lt,hn,kn){(Te!==Lt||Ze!==hn||ke!==kn)&&(o.stencilFunc(Lt,hn,kn),Te=Lt,Ze=hn,ke=kn)},setOp:function(Lt,hn,kn){(Dt!==Lt||At!==hn||Wt!==kn)&&(o.stencilOp(Lt,hn,kn),Dt=Lt,At=hn,Wt=kn)},setLocked:function(Lt){G=Lt},setClear:function(Lt){Zt!==Lt&&(o.clearStencil(Lt),Zt=Lt)},reset:function(){G=!1,we=null,Te=null,Ze=null,ke=null,Dt=null,At=null,Wt=null,Zt=null}}}const d=new l,p=new c,m=new h,g=new WeakMap,x=new WeakMap;let S={},b={},A=new WeakMap,T=[],M=null,v=!1,P=null,R=null,z=null,q=null,V=null,B=null,ge=null,D=new bt(0,0,0),U=0,fe=!1,he=null,Me=null,j=null,ne=null,O=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,$=0;const ce=o.getParameter(o.VERSION);ce.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(ce)[1]),J=$>=1):ce.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),J=$>=2);let L=null,F={};const H=o.getParameter(o.SCISSOR_BOX),Y=o.getParameter(o.VIEWPORT),ue=new Xt().fromArray(H),Se=new Xt().fromArray(Y);function be(G,we,Te,Ze){const ke=new Uint8Array(4),Dt=o.createTexture();o.bindTexture(G,Dt),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let At=0;At<Te;At++)r&&(G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY)?o.texImage3D(we,0,o.RGBA,1,1,Ze,0,o.RGBA,o.UNSIGNED_BYTE,ke):o.texImage2D(we+At,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,ke);return Dt}const Fe={};Fe[o.TEXTURE_2D]=be(o.TEXTURE_2D,o.TEXTURE_2D,1),Fe[o.TEXTURE_CUBE_MAP]=be(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Fe[o.TEXTURE_2D_ARRAY]=be(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Fe[o.TEXTURE_3D]=be(o.TEXTURE_3D,o.TEXTURE_3D,1,1)),d.setClear(0,0,0,1),p.setClear(1),m.setClear(0),Oe(o.DEPTH_TEST),p.setFunc(Tc),it(!1),N(Xg),Oe(o.CULL_FACE),Be(Fa);function Oe(G){S[G]!==!0&&(o.enable(G),S[G]=!0)}function We(G){S[G]!==!1&&(o.disable(G),S[G]=!1)}function ft(G,we){return b[G]!==we?(o.bindFramebuffer(G,we),b[G]=we,r&&(G===o.DRAW_FRAMEBUFFER&&(b[o.FRAMEBUFFER]=we),G===o.FRAMEBUFFER&&(b[o.DRAW_FRAMEBUFFER]=we)),!0):!1}function ie(G,we){let Te=T,Ze=!1;if(G)if(Te=A.get(we),Te===void 0&&(Te=[],A.set(we,Te)),G.isWebGLMultipleRenderTargets){const ke=G.texture;if(Te.length!==ke.length||Te[0]!==o.COLOR_ATTACHMENT0){for(let Dt=0,At=ke.length;Dt<At;Dt++)Te[Dt]=o.COLOR_ATTACHMENT0+Dt;Te.length=ke.length,Ze=!0}}else Te[0]!==o.COLOR_ATTACHMENT0&&(Te[0]=o.COLOR_ATTACHMENT0,Ze=!0);else Te[0]!==o.BACK&&(Te[0]=o.BACK,Ze=!0);Ze&&(i.isWebGL2?o.drawBuffers(Te):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Te))}function dn(G){return M!==G?(o.useProgram(G),M=G,!0):!1}const He={[pr]:o.FUNC_ADD,[sM]:o.FUNC_SUBTRACT,[oM]:o.FUNC_REVERSE_SUBTRACT};if(r)He[Zg]=o.MIN,He[Kg]=o.MAX;else{const G=t.get("EXT_blend_minmax");G!==null&&(He[Zg]=G.MIN_EXT,He[Kg]=G.MAX_EXT)}const $e={[lM]:o.ZERO,[cM]:o.ONE,[uM]:o.SRC_COLOR,[Rd]:o.SRC_ALPHA,[gM]:o.SRC_ALPHA_SATURATE,[pM]:o.DST_COLOR,[dM]:o.DST_ALPHA,[fM]:o.ONE_MINUS_SRC_COLOR,[Cd]:o.ONE_MINUS_SRC_ALPHA,[mM]:o.ONE_MINUS_DST_COLOR,[hM]:o.ONE_MINUS_DST_ALPHA,[_M]:o.CONSTANT_COLOR,[vM]:o.ONE_MINUS_CONSTANT_COLOR,[xM]:o.CONSTANT_ALPHA,[yM]:o.ONE_MINUS_CONSTANT_ALPHA};function Be(G,we,Te,Ze,ke,Dt,At,Wt,Zt,Lt){if(G===Fa){v===!0&&(We(o.BLEND),v=!1);return}if(v===!1&&(Oe(o.BLEND),v=!0),G!==rM){if(G!==P||Lt!==fe){if((R!==pr||V!==pr)&&(o.blendEquation(o.FUNC_ADD),R=pr,V=pr),Lt)switch(G){case xs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wg:o.blendFunc(o.ONE,o.ONE);break;case qg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Yg:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case xs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wg:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case qg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Yg:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}z=null,q=null,B=null,ge=null,D.set(0,0,0),U=0,P=G,fe=Lt}return}ke=ke||we,Dt=Dt||Te,At=At||Ze,(we!==R||ke!==V)&&(o.blendEquationSeparate(He[we],He[ke]),R=we,V=ke),(Te!==z||Ze!==q||Dt!==B||At!==ge)&&(o.blendFuncSeparate($e[Te],$e[Ze],$e[Dt],$e[At]),z=Te,q=Ze,B=Dt,ge=At),(Wt.equals(D)===!1||Zt!==U)&&(o.blendColor(Wt.r,Wt.g,Wt.b,Zt),D.copy(Wt),U=Zt),P=G,fe=!1}function Ft(G,we){G.side===Ji?We(o.CULL_FACE):Oe(o.CULL_FACE);let Te=G.side===Gn;we&&(Te=!Te),it(Te),G.blending===xs&&G.transparent===!1?Be(Fa):Be(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),p.setFunc(G.depthFunc),p.setTest(G.depthTest),p.setMask(G.depthWrite),d.setMask(G.colorWrite);const Ze=G.stencilWrite;m.setTest(Ze),Ze&&(m.setMask(G.stencilWriteMask),m.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),m.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),re(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Oe(o.SAMPLE_ALPHA_TO_COVERAGE):We(o.SAMPLE_ALPHA_TO_COVERAGE)}function it(G){he!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),he=G)}function N(G){G!==nM?(Oe(o.CULL_FACE),G!==Me&&(G===Xg?o.cullFace(o.BACK):G===iM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):We(o.CULL_FACE),Me=G}function w(G){G!==j&&(J&&o.lineWidth(G),j=G)}function re(G,we,Te){G?(Oe(o.POLYGON_OFFSET_FILL),(ne!==we||O!==Te)&&(o.polygonOffset(we,Te),ne=we,O=Te)):We(o.POLYGON_OFFSET_FILL)}function ye(G){G?Oe(o.SCISSOR_TEST):We(o.SCISSOR_TEST)}function xe(G){G===void 0&&(G=o.TEXTURE0+W-1),L!==G&&(o.activeTexture(G),L=G)}function _e(G,we,Te){Te===void 0&&(L===null?Te=o.TEXTURE0+W-1:Te=L);let Ze=F[Te];Ze===void 0&&(Ze={type:void 0,texture:void 0},F[Te]=Ze),(Ze.type!==G||Ze.texture!==we)&&(L!==Te&&(o.activeTexture(Te),L=Te),o.bindTexture(G,we||Fe[G]),Ze.type=G,Ze.texture=we)}function Ge(){const G=F[L];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Re(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qe(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function je(G){ue.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),ue.copy(G))}function St(G){Se.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),Se.copy(G))}function Vt(G,we){let Te=x.get(we);Te===void 0&&(Te=new WeakMap,x.set(we,Te));let Ze=Te.get(G);Ze===void 0&&(Ze=o.getUniformBlockIndex(we,G.name),Te.set(G,Ze))}function ot(G,we){const Ze=x.get(we).get(G);g.get(we)!==Ze&&(o.uniformBlockBinding(we,Ze,G.__bindingPointIndex),g.set(we,Ze))}function Ee(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),r===!0&&(o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null)),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),S={},L=null,F={},b={},A=new WeakMap,T=[],M=null,v=!1,P=null,R=null,z=null,q=null,V=null,B=null,ge=null,D=new bt(0,0,0),U=0,fe=!1,he=null,Me=null,j=null,ne=null,O=null,ue.set(0,0,o.canvas.width,o.canvas.height),Se.set(0,0,o.canvas.width,o.canvas.height),d.reset(),p.reset(),m.reset()}return{buffers:{color:d,depth:p,stencil:m},enable:Oe,disable:We,bindFramebuffer:ft,drawBuffers:ie,useProgram:dn,setBlending:Be,setMaterial:Ft,setFlipSided:it,setCullFace:N,setLineWidth:w,setPolygonOffset:re,setScissorTest:ye,activeTexture:xe,bindTexture:_e,unbindTexture:Ge,compressedTexImage2D:Re,compressedTexImage3D:Ue,texImage2D:Le,texImage3D:De,updateUBOMapping:Vt,uniformBlockBinding:ot,texStorage2D:ut,texStorage3D:Qe,texSubImage2D:qe,texSubImage3D:rt,compressedTexSubImage2D:ve,compressedTexSubImage3D:Tt,scissor:je,viewport:St,reset:Ee}}function n2(o,t,i,r,l,c,h){const d=l.isWebGL2,p=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let x;const S=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(N,w){return b?new OffscreenCanvas(N,w):Dc("canvas")}function T(N,w,re,ye){let xe=1;if((N.width>ye||N.height>ye)&&(xe=ye/Math.max(N.width,N.height)),xe<1||w===!0)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){const _e=w?Pd:Math.floor,Ge=_e(xe*N.width),Re=_e(xe*N.height);x===void 0&&(x=A(Ge,Re));const Ue=re?A(Ge,Re):x;return Ue.width=Ge,Ue.height=Re,Ue.getContext("2d").drawImage(N,0,0,Ge,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+Ge+"x"+Re+")."),Ue}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N;return N}function M(N){return A0(N.width)&&A0(N.height)}function v(N){return d?!1:N.wrapS!==Si||N.wrapT!==Si||N.minFilter!==Dn&&N.minFilter!==ui}function P(N,w){return N.generateMipmaps&&w&&N.minFilter!==Dn&&N.minFilter!==ui}function R(N){o.generateMipmap(N)}function z(N,w,re,ye,xe=!1){if(d===!1)return w;if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _e=w;if(w===o.RED&&(re===o.FLOAT&&(_e=o.R32F),re===o.HALF_FLOAT&&(_e=o.R16F),re===o.UNSIGNED_BYTE&&(_e=o.R8)),w===o.RED_INTEGER&&(re===o.UNSIGNED_BYTE&&(_e=o.R8UI),re===o.UNSIGNED_SHORT&&(_e=o.R16UI),re===o.UNSIGNED_INT&&(_e=o.R32UI),re===o.BYTE&&(_e=o.R8I),re===o.SHORT&&(_e=o.R16I),re===o.INT&&(_e=o.R32I)),w===o.RG&&(re===o.FLOAT&&(_e=o.RG32F),re===o.HALF_FLOAT&&(_e=o.RG16F),re===o.UNSIGNED_BYTE&&(_e=o.RG8)),w===o.RGBA){const Ge=xe?Ac:zt.getTransfer(ye);re===o.FLOAT&&(_e=o.RGBA32F),re===o.HALF_FLOAT&&(_e=o.RGBA16F),re===o.UNSIGNED_BYTE&&(_e=Ge===kt?o.SRGB8_ALPHA8:o.RGBA8),re===o.UNSIGNED_SHORT_4_4_4_4&&(_e=o.RGBA4),re===o.UNSIGNED_SHORT_5_5_5_1&&(_e=o.RGB5_A1)}return(_e===o.R16F||_e===o.R32F||_e===o.RG16F||_e===o.RG32F||_e===o.RGBA16F||_e===o.RGBA32F)&&t.get("EXT_color_buffer_float"),_e}function q(N,w,re){return P(N,re)===!0||N.isFramebufferTexture&&N.minFilter!==Dn&&N.minFilter!==ui?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function V(N){return N===Dn||N===Qg||N===Zf?o.NEAREST:o.LINEAR}function B(N){const w=N.target;w.removeEventListener("dispose",B),D(w),w.isVideoTexture&&g.delete(w)}function ge(N){const w=N.target;w.removeEventListener("dispose",ge),fe(w)}function D(N){const w=r.get(N);if(w.__webglInit===void 0)return;const re=N.source,ye=S.get(re);if(ye){const xe=ye[w.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&U(N),Object.keys(ye).length===0&&S.delete(re)}r.remove(N)}function U(N){const w=r.get(N);o.deleteTexture(w.__webglTexture);const re=N.source,ye=S.get(re);delete ye[w.__cacheKey],h.memory.textures--}function fe(N){const w=N.texture,re=r.get(N),ye=r.get(w);if(ye.__webglTexture!==void 0&&(o.deleteTexture(ye.__webglTexture),h.memory.textures--),N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(re.__webglFramebuffer[xe]))for(let _e=0;_e<re.__webglFramebuffer[xe].length;_e++)o.deleteFramebuffer(re.__webglFramebuffer[xe][_e]);else o.deleteFramebuffer(re.__webglFramebuffer[xe]);re.__webglDepthbuffer&&o.deleteRenderbuffer(re.__webglDepthbuffer[xe])}else{if(Array.isArray(re.__webglFramebuffer))for(let xe=0;xe<re.__webglFramebuffer.length;xe++)o.deleteFramebuffer(re.__webglFramebuffer[xe]);else o.deleteFramebuffer(re.__webglFramebuffer);if(re.__webglDepthbuffer&&o.deleteRenderbuffer(re.__webglDepthbuffer),re.__webglMultisampledFramebuffer&&o.deleteFramebuffer(re.__webglMultisampledFramebuffer),re.__webglColorRenderbuffer)for(let xe=0;xe<re.__webglColorRenderbuffer.length;xe++)re.__webglColorRenderbuffer[xe]&&o.deleteRenderbuffer(re.__webglColorRenderbuffer[xe]);re.__webglDepthRenderbuffer&&o.deleteRenderbuffer(re.__webglDepthRenderbuffer)}if(N.isWebGLMultipleRenderTargets)for(let xe=0,_e=w.length;xe<_e;xe++){const Ge=r.get(w[xe]);Ge.__webglTexture&&(o.deleteTexture(Ge.__webglTexture),h.memory.textures--),r.remove(w[xe])}r.remove(w),r.remove(N)}let he=0;function Me(){he=0}function j(){const N=he;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),he+=1,N}function ne(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function O(N,w){const re=r.get(N);if(N.isVideoTexture&&Ft(N),N.isRenderTargetTexture===!1&&N.version>0&&re.__version!==N.version){const ye=N.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(re,N,w);return}}i.bindTexture(o.TEXTURE_2D,re.__webglTexture,o.TEXTURE0+w)}function W(N,w){const re=r.get(N);if(N.version>0&&re.__version!==N.version){ue(re,N,w);return}i.bindTexture(o.TEXTURE_2D_ARRAY,re.__webglTexture,o.TEXTURE0+w)}function J(N,w){const re=r.get(N);if(N.version>0&&re.__version!==N.version){ue(re,N,w);return}i.bindTexture(o.TEXTURE_3D,re.__webglTexture,o.TEXTURE0+w)}function $(N,w){const re=r.get(N);if(N.version>0&&re.__version!==N.version){Se(re,N,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,re.__webglTexture,o.TEXTURE0+w)}const ce={[Nd]:o.REPEAT,[Si]:o.CLAMP_TO_EDGE,[Ud]:o.MIRRORED_REPEAT},L={[Dn]:o.NEAREST,[Qg]:o.NEAREST_MIPMAP_NEAREST,[Zf]:o.NEAREST_MIPMAP_LINEAR,[ui]:o.LINEAR,[PM]:o.LINEAR_MIPMAP_NEAREST,[No]:o.LINEAR_MIPMAP_LINEAR},F={[ZM]:o.NEVER,[tb]:o.ALWAYS,[KM]:o.LESS,[G_]:o.LEQUAL,[QM]:o.EQUAL,[eb]:o.GEQUAL,[JM]:o.GREATER,[$M]:o.NOTEQUAL};function H(N,w,re){if(re?(o.texParameteri(N,o.TEXTURE_WRAP_S,ce[w.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,ce[w.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,ce[w.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,L[w.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,L[w.minFilter])):(o.texParameteri(N,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(N,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,o.CLAMP_TO_EDGE),(w.wrapS!==Si||w.wrapT!==Si)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),o.texParameteri(N,o.TEXTURE_MAG_FILTER,V(w.magFilter)),o.texParameteri(N,o.TEXTURE_MIN_FILTER,V(w.minFilter)),w.minFilter!==Dn&&w.minFilter!==ui&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ye=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===Dn||w.minFilter!==Zf&&w.minFilter!==No||w.type===Ba&&t.has("OES_texture_float_linear")===!1||d===!1&&w.type===Uo&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||r.get(w).__currentAnisotropy)&&(o.texParameterf(N,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy)}}function Y(N,w){let re=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",B));const ye=w.source;let xe=S.get(ye);xe===void 0&&(xe={},S.set(ye,xe));const _e=ne(w);if(_e!==N.__cacheKey){xe[_e]===void 0&&(xe[_e]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,re=!0),xe[_e].usedTimes++;const Ge=xe[N.__cacheKey];Ge!==void 0&&(xe[N.__cacheKey].usedTimes--,Ge.usedTimes===0&&U(w)),N.__cacheKey=_e,N.__webglTexture=xe[_e].texture}return re}function ue(N,w,re){let ye=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ye=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ye=o.TEXTURE_3D);const xe=Y(N,w),_e=w.source;i.bindTexture(ye,N.__webglTexture,o.TEXTURE0+re);const Ge=r.get(_e);if(_e.version!==Ge.__version||xe===!0){i.activeTexture(o.TEXTURE0+re);const Re=zt.getPrimaries(zt.workingColorSpace),Ue=w.colorSpace===fi?null:zt.getPrimaries(w.colorSpace),qe=w.colorSpace===fi||Re===Ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);const rt=v(w)&&M(w.image)===!1;let ve=T(w.image,rt,!1,l.maxTextureSize);ve=it(w,ve);const Tt=M(ve)||d,ut=c.convert(w.format,w.colorSpace);let Qe=c.convert(w.type),Le=z(w.internalFormat,ut,Qe,w.colorSpace,w.isVideoTexture);H(ye,w,Tt);let De;const je=w.mipmaps,St=d&&w.isVideoTexture!==!0&&Le!==F_,Vt=Ge.__version===void 0||xe===!0,ot=q(w,ve,Tt);if(w.isDepthTexture)Le=o.DEPTH_COMPONENT,d?w.type===Ba?Le=o.DEPTH_COMPONENT32F:w.type===Pa?Le=o.DEPTH_COMPONENT24:w.type===gr?Le=o.DEPTH24_STENCIL8:Le=o.DEPTH_COMPONENT16:w.type===Ba&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===_r&&Le===o.DEPTH_COMPONENT&&w.type!==Vd&&w.type!==Pa&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Pa,Qe=c.convert(w.type)),w.format===bs&&Le===o.DEPTH_COMPONENT&&(Le=o.DEPTH_STENCIL,w.type!==gr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=gr,Qe=c.convert(w.type))),Vt&&(St?i.texStorage2D(o.TEXTURE_2D,1,Le,ve.width,ve.height):i.texImage2D(o.TEXTURE_2D,0,Le,ve.width,ve.height,0,ut,Qe,null));else if(w.isDataTexture)if(je.length>0&&Tt){St&&Vt&&i.texStorage2D(o.TEXTURE_2D,ot,Le,je[0].width,je[0].height);for(let Ee=0,G=je.length;Ee<G;Ee++)De=je[Ee],St?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,De.width,De.height,ut,Qe,De.data):i.texImage2D(o.TEXTURE_2D,Ee,Le,De.width,De.height,0,ut,Qe,De.data);w.generateMipmaps=!1}else St?(Vt&&i.texStorage2D(o.TEXTURE_2D,ot,Le,ve.width,ve.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,ve.width,ve.height,ut,Qe,ve.data)):i.texImage2D(o.TEXTURE_2D,0,Le,ve.width,ve.height,0,ut,Qe,ve.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){St&&Vt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ot,Le,je[0].width,je[0].height,ve.depth);for(let Ee=0,G=je.length;Ee<G;Ee++)De=je[Ee],w.format!==Mi?ut!==null?St?i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,De.width,De.height,ve.depth,ut,De.data,0,0):i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ee,Le,De.width,De.height,ve.depth,0,De.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,De.width,De.height,ve.depth,ut,Qe,De.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ee,Le,De.width,De.height,ve.depth,0,ut,Qe,De.data)}else{St&&Vt&&i.texStorage2D(o.TEXTURE_2D,ot,Le,je[0].width,je[0].height);for(let Ee=0,G=je.length;Ee<G;Ee++)De=je[Ee],w.format!==Mi?ut!==null?St?i.compressedTexSubImage2D(o.TEXTURE_2D,Ee,0,0,De.width,De.height,ut,De.data):i.compressedTexImage2D(o.TEXTURE_2D,Ee,Le,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,De.width,De.height,ut,Qe,De.data):i.texImage2D(o.TEXTURE_2D,Ee,Le,De.width,De.height,0,ut,Qe,De.data)}else if(w.isDataArrayTexture)St?(Vt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ot,Le,ve.width,ve.height,ve.depth),i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,ut,Qe,ve.data)):i.texImage3D(o.TEXTURE_2D_ARRAY,0,Le,ve.width,ve.height,ve.depth,0,ut,Qe,ve.data);else if(w.isData3DTexture)St?(Vt&&i.texStorage3D(o.TEXTURE_3D,ot,Le,ve.width,ve.height,ve.depth),i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,ut,Qe,ve.data)):i.texImage3D(o.TEXTURE_3D,0,Le,ve.width,ve.height,ve.depth,0,ut,Qe,ve.data);else if(w.isFramebufferTexture){if(Vt)if(St)i.texStorage2D(o.TEXTURE_2D,ot,Le,ve.width,ve.height);else{let Ee=ve.width,G=ve.height;for(let we=0;we<ot;we++)i.texImage2D(o.TEXTURE_2D,we,Le,Ee,G,0,ut,Qe,null),Ee>>=1,G>>=1}}else if(je.length>0&&Tt){St&&Vt&&i.texStorage2D(o.TEXTURE_2D,ot,Le,je[0].width,je[0].height);for(let Ee=0,G=je.length;Ee<G;Ee++)De=je[Ee],St?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,ut,Qe,De):i.texImage2D(o.TEXTURE_2D,Ee,Le,ut,Qe,De);w.generateMipmaps=!1}else St?(Vt&&i.texStorage2D(o.TEXTURE_2D,ot,Le,ve.width,ve.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,ut,Qe,ve)):i.texImage2D(o.TEXTURE_2D,0,Le,ut,Qe,ve);P(w,Tt)&&R(ye),Ge.__version=_e.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Se(N,w,re){if(w.image.length!==6)return;const ye=Y(N,w),xe=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+re);const _e=r.get(xe);if(xe.version!==_e.__version||ye===!0){i.activeTexture(o.TEXTURE0+re);const Ge=zt.getPrimaries(zt.workingColorSpace),Re=w.colorSpace===fi?null:zt.getPrimaries(w.colorSpace),Ue=w.colorSpace===fi||Ge===Re?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const qe=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let Ee=0;Ee<6;Ee++)!qe&&!rt?ve[Ee]=T(w.image[Ee],!1,!0,l.maxCubemapSize):ve[Ee]=rt?w.image[Ee].image:w.image[Ee],ve[Ee]=it(w,ve[Ee]);const Tt=ve[0],ut=M(Tt)||d,Qe=c.convert(w.format,w.colorSpace),Le=c.convert(w.type),De=z(w.internalFormat,Qe,Le,w.colorSpace),je=d&&w.isVideoTexture!==!0,St=_e.__version===void 0||ye===!0;let Vt=q(w,Tt,ut);H(o.TEXTURE_CUBE_MAP,w,ut);let ot;if(qe){je&&St&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,De,Tt.width,Tt.height);for(let Ee=0;Ee<6;Ee++){ot=ve[Ee].mipmaps;for(let G=0;G<ot.length;G++){const we=ot[G];w.format!==Mi?Qe!==null?je?i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G,0,0,we.width,we.height,Qe,we.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G,De,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G,0,0,we.width,we.height,Qe,Le,we.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G,De,we.width,we.height,0,Qe,Le,we.data)}}}else{ot=w.mipmaps,je&&St&&(ot.length>0&&Vt++,i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,De,ve[0].width,ve[0].height));for(let Ee=0;Ee<6;Ee++)if(rt){je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ve[Ee].width,ve[Ee].height,Qe,Le,ve[Ee].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,De,ve[Ee].width,ve[Ee].height,0,Qe,Le,ve[Ee].data);for(let G=0;G<ot.length;G++){const Te=ot[G].image[Ee].image;je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G+1,0,0,Te.width,Te.height,Qe,Le,Te.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G+1,De,Te.width,Te.height,0,Qe,Le,Te.data)}}else{je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Qe,Le,ve[Ee]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,De,Qe,Le,ve[Ee]);for(let G=0;G<ot.length;G++){const we=ot[G];je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G+1,0,0,Qe,Le,we.image[Ee]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G+1,De,Qe,Le,we.image[Ee])}}}P(w,ut)&&R(o.TEXTURE_CUBE_MAP),_e.__version=xe.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function be(N,w,re,ye,xe,_e){const Ge=c.convert(re.format,re.colorSpace),Re=c.convert(re.type),Ue=z(re.internalFormat,Ge,Re,re.colorSpace);if(!r.get(w).__hasExternalTextures){const rt=Math.max(1,w.width>>_e),ve=Math.max(1,w.height>>_e);xe===o.TEXTURE_3D||xe===o.TEXTURE_2D_ARRAY?i.texImage3D(xe,_e,Ue,rt,ve,w.depth,0,Ge,Re,null):i.texImage2D(xe,_e,Ue,rt,ve,0,Ge,Re,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Be(w)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ye,xe,r.get(re).__webglTexture,0,$e(w)):(xe===o.TEXTURE_2D||xe>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ye,xe,r.get(re).__webglTexture,_e),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Fe(N,w,re){if(o.bindRenderbuffer(o.RENDERBUFFER,N),w.depthBuffer&&!w.stencilBuffer){let ye=d===!0?o.DEPTH_COMPONENT24:o.DEPTH_COMPONENT16;if(re||Be(w)){const xe=w.depthTexture;xe&&xe.isDepthTexture&&(xe.type===Ba?ye=o.DEPTH_COMPONENT32F:xe.type===Pa&&(ye=o.DEPTH_COMPONENT24));const _e=$e(w);Be(w)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,_e,ye,w.width,w.height):o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,ye,w.width,w.height)}else o.renderbufferStorage(o.RENDERBUFFER,ye,w.width,w.height);o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,N)}else if(w.depthBuffer&&w.stencilBuffer){const ye=$e(w);re&&Be(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ye,o.DEPTH24_STENCIL8,w.width,w.height):Be(w)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ye,o.DEPTH24_STENCIL8,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_STENCIL,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.RENDERBUFFER,N)}else{const ye=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let xe=0;xe<ye.length;xe++){const _e=ye[xe],Ge=c.convert(_e.format,_e.colorSpace),Re=c.convert(_e.type),Ue=z(_e.internalFormat,Ge,Re,_e.colorSpace),qe=$e(w);re&&Be(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,qe,Ue,w.width,w.height):Be(w)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,qe,Ue,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Ue,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Oe(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);const ye=r.get(w.depthTexture).__webglTexture,xe=$e(w);if(w.depthTexture.format===_r)Be(w)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0);else if(w.depthTexture.format===bs)Be(w)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function We(N){const w=r.get(N),re=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");Oe(w.__webglFramebuffer,N)}else if(re){w.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[ye]),w.__webglDepthbuffer[ye]=o.createRenderbuffer(),Fe(w.__webglDepthbuffer[ye],N,!1)}else i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=o.createRenderbuffer(),Fe(w.__webglDepthbuffer,N,!1);i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(N,w,re){const ye=r.get(N);w!==void 0&&be(ye.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),re!==void 0&&We(N)}function ie(N){const w=N.texture,re=r.get(N),ye=r.get(w);N.addEventListener("dispose",ge),N.isWebGLMultipleRenderTargets!==!0&&(ye.__webglTexture===void 0&&(ye.__webglTexture=o.createTexture()),ye.__version=w.version,h.memory.textures++);const xe=N.isWebGLCubeRenderTarget===!0,_e=N.isWebGLMultipleRenderTargets===!0,Ge=M(N)||d;if(xe){re.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(d&&w.mipmaps&&w.mipmaps.length>0){re.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)re.__webglFramebuffer[Re][Ue]=o.createFramebuffer()}else re.__webglFramebuffer[Re]=o.createFramebuffer()}else{if(d&&w.mipmaps&&w.mipmaps.length>0){re.__webglFramebuffer=[];for(let Re=0;Re<w.mipmaps.length;Re++)re.__webglFramebuffer[Re]=o.createFramebuffer()}else re.__webglFramebuffer=o.createFramebuffer();if(_e)if(l.drawBuffers){const Re=N.texture;for(let Ue=0,qe=Re.length;Ue<qe;Ue++){const rt=r.get(Re[Ue]);rt.__webglTexture===void 0&&(rt.__webglTexture=o.createTexture(),h.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(d&&N.samples>0&&Be(N)===!1){const Re=_e?w:[w];re.__webglMultisampledFramebuffer=o.createFramebuffer(),re.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Re.length;Ue++){const qe=Re[Ue];re.__webglColorRenderbuffer[Ue]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,re.__webglColorRenderbuffer[Ue]);const rt=c.convert(qe.format,qe.colorSpace),ve=c.convert(qe.type),Tt=z(qe.internalFormat,rt,ve,qe.colorSpace,N.isXRRenderTarget===!0),ut=$e(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,ut,Tt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.RENDERBUFFER,re.__webglColorRenderbuffer[Ue])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(re.__webglDepthRenderbuffer=o.createRenderbuffer(),Fe(re.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(xe){i.bindTexture(o.TEXTURE_CUBE_MAP,ye.__webglTexture),H(o.TEXTURE_CUBE_MAP,w,Ge);for(let Re=0;Re<6;Re++)if(d&&w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)be(re.__webglFramebuffer[Re][Ue],N,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else be(re.__webglFramebuffer[Re],N,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);P(w,Ge)&&R(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(_e){const Re=N.texture;for(let Ue=0,qe=Re.length;Ue<qe;Ue++){const rt=Re[Ue],ve=r.get(rt);i.bindTexture(o.TEXTURE_2D,ve.__webglTexture),H(o.TEXTURE_2D,rt,Ge),be(re.__webglFramebuffer,N,rt,o.COLOR_ATTACHMENT0+Ue,o.TEXTURE_2D,0),P(rt,Ge)&&R(o.TEXTURE_2D)}i.unbindTexture()}else{let Re=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(d?Re=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(Re,ye.__webglTexture),H(Re,w,Ge),d&&w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)be(re.__webglFramebuffer[Ue],N,w,o.COLOR_ATTACHMENT0,Re,Ue);else be(re.__webglFramebuffer,N,w,o.COLOR_ATTACHMENT0,Re,0);P(w,Ge)&&R(Re),i.unbindTexture()}N.depthBuffer&&We(N)}function dn(N){const w=M(N)||d,re=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let ye=0,xe=re.length;ye<xe;ye++){const _e=re[ye];if(P(_e,w)){const Ge=N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,Re=r.get(_e).__webglTexture;i.bindTexture(Ge,Re),R(Ge),i.unbindTexture()}}}function He(N){if(d&&N.samples>0&&Be(N)===!1){const w=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],re=N.width,ye=N.height;let xe=o.COLOR_BUFFER_BIT;const _e=[],Ge=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=r.get(N),Ue=N.isWebGLMultipleRenderTargets===!0;if(Ue)for(let qe=0;qe<w.length;qe++)i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let qe=0;qe<w.length;qe++){_e.push(o.COLOR_ATTACHMENT0+qe),N.depthBuffer&&_e.push(Ge);const rt=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(rt===!1&&(N.depthBuffer&&(xe|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&(xe|=o.STENCIL_BUFFER_BIT)),Ue&&o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Re.__webglColorRenderbuffer[qe]),rt===!0&&(o.invalidateFramebuffer(o.READ_FRAMEBUFFER,[Ge]),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[Ge])),Ue){const ve=r.get(w[qe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ve,0)}o.blitFramebuffer(0,0,re,ye,0,0,re,ye,xe,o.NEAREST),m&&o.invalidateFramebuffer(o.READ_FRAMEBUFFER,_e)}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ue)for(let qe=0;qe<w.length;qe++){i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.RENDERBUFFER,Re.__webglColorRenderbuffer[qe]);const rt=r.get(w[qe]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.TEXTURE_2D,rt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function $e(N){return Math.min(l.maxSamples,N.samples)}function Be(N){const w=r.get(N);return d&&N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ft(N){const w=h.render.frame;g.get(N)!==w&&(g.set(N,w),N.update())}function it(N,w){const re=N.colorSpace,ye=N.format,xe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===Od||re!==ta&&re!==fi&&(zt.getTransfer(re)===kt?d===!1?t.has("EXT_sRGB")===!0&&ye===Mi?(N.format=Od,N.minFilter=ui,N.generateMipmaps=!1):w=V_.sRGBToLinear(w):(ye!==Mi||xe!==Ga)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),w}this.allocateTextureUnit=j,this.resetTextureUnits=Me,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=$,this.rebindTextures=ft,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=dn,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Be}function i2(o,t,i){const r=i.isWebGL2;function l(c,h=fi){let d;const p=zt.getTransfer(h);if(c===Ga)return o.UNSIGNED_BYTE;if(c===O_)return o.UNSIGNED_SHORT_4_4_4_4;if(c===z_)return o.UNSIGNED_SHORT_5_5_5_1;if(c===BM)return o.BYTE;if(c===IM)return o.SHORT;if(c===Vd)return o.UNSIGNED_SHORT;if(c===U_)return o.INT;if(c===Pa)return o.UNSIGNED_INT;if(c===Ba)return o.FLOAT;if(c===Uo)return r?o.HALF_FLOAT:(d=t.get("OES_texture_half_float"),d!==null?d.HALF_FLOAT_OES:null);if(c===FM)return o.ALPHA;if(c===Mi)return o.RGBA;if(c===HM)return o.LUMINANCE;if(c===GM)return o.LUMINANCE_ALPHA;if(c===_r)return o.DEPTH_COMPONENT;if(c===bs)return o.DEPTH_STENCIL;if(c===Od)return d=t.get("EXT_sRGB"),d!==null?d.SRGB_ALPHA_EXT:null;if(c===kM)return o.RED;if(c===P_)return o.RED_INTEGER;if(c===VM)return o.RG;if(c===B_)return o.RG_INTEGER;if(c===I_)return o.RGBA_INTEGER;if(c===Kf||c===Qf||c===Jf||c===$f)if(p===kt)if(d=t.get("WEBGL_compressed_texture_s3tc_srgb"),d!==null){if(c===Kf)return d.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===Qf)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===Jf)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===$f)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(d=t.get("WEBGL_compressed_texture_s3tc"),d!==null){if(c===Kf)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===Qf)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===Jf)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===$f)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===Jg||c===$g||c===e0||c===t0)if(d=t.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(c===Jg)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===$g)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===e0)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===t0)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===F_)return d=t.get("WEBGL_compressed_texture_etc1"),d!==null?d.COMPRESSED_RGB_ETC1_WEBGL:null;if(c===n0||c===i0)if(d=t.get("WEBGL_compressed_texture_etc"),d!==null){if(c===n0)return p===kt?d.COMPRESSED_SRGB8_ETC2:d.COMPRESSED_RGB8_ETC2;if(c===i0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:d.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(c===a0||c===r0||c===s0||c===o0||c===l0||c===c0||c===u0||c===f0||c===d0||c===h0||c===p0||c===m0||c===g0||c===_0)if(d=t.get("WEBGL_compressed_texture_astc"),d!==null){if(c===a0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:d.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===r0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:d.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===s0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:d.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===o0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:d.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===l0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:d.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===c0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:d.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===u0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:d.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===f0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:d.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===d0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:d.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===h0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:d.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===p0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:d.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===m0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:d.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===g0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:d.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===_0)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:d.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===ed||c===v0||c===x0)if(d=t.get("EXT_texture_compression_bptc"),d!==null){if(c===ed)return p===kt?d.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:d.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===v0)return d.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===x0)return d.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===jM||c===y0||c===S0||c===M0)if(d=t.get("EXT_texture_compression_rgtc"),d!==null){if(c===ed)return d.COMPRESSED_RED_RGTC1_EXT;if(c===y0)return d.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===S0)return d.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===M0)return d.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return c===gr?r?o.UNSIGNED_INT_24_8:(d=t.get("WEBGL_depth_texture"),d!==null?d.UNSIGNED_INT_24_8_WEBGL:null):o[c]!==void 0?o[c]:null}return{convert:l}}class a2 extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class xc extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const r2={type:"move"};class Td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const T of t.hand.values()){const M=i.getJointPose(T,r),v=this._getHandJoint(m,T);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}const g=m.joints["index-finger-tip"],x=m.joints["thumb-tip"],S=g.position.distanceTo(x.position),b=.02,A=.005;m.inputState.pinching&&S>b+A?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&S<=b-A&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(r2)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new xc;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}class s2 extends Ts{constructor(t,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,g=null,x=null,S=null,b=null,A=null;const T=i.getContextAttributes();let M=null,v=null;const P=[],R=[],z=new Et;let q=null;const V=new Jn;V.layers.enable(1),V.viewport=new Xt;const B=new Jn;B.layers.enable(2),B.viewport=new Xt;const ge=[V,B],D=new a2;D.layers.enable(1),D.layers.enable(2);let U=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=P[H];return Y===void 0&&(Y=new Td,P[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=P[H];return Y===void 0&&(Y=new Td,P[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=P[H];return Y===void 0&&(Y=new Td,P[H]=Y),Y.getHandSpace()};function he(H){const Y=R.indexOf(H.inputSource);if(Y===-1)return;const ue=P[Y];ue!==void 0&&(ue.update(H.inputSource,H.frame,m||h),ue.dispatchEvent({type:H.type,data:H.inputSource}))}function Me(){l.removeEventListener("select",he),l.removeEventListener("selectstart",he),l.removeEventListener("selectend",he),l.removeEventListener("squeeze",he),l.removeEventListener("squeezestart",he),l.removeEventListener("squeezeend",he),l.removeEventListener("end",Me),l.removeEventListener("inputsourceschange",j);for(let H=0;H<P.length;H++){const Y=R[H];Y!==null&&(R[H]=null,P[H].disconnect(Y))}U=null,fe=null,t.setRenderTarget(M),b=null,S=null,x=null,l=null,v=null,F.stop(),r.isPresenting=!1,t.setPixelRatio(q),t.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){c=H,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){d=H,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(H){m=H},this.getBaseLayer=function(){return S!==null?S:b},this.getBinding=function(){return x},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(H){if(l=H,l!==null){if(M=t.getRenderTarget(),l.addEventListener("select",he),l.addEventListener("selectstart",he),l.addEventListener("selectend",he),l.addEventListener("squeeze",he),l.addEventListener("squeezestart",he),l.addEventListener("squeezeend",he),l.addEventListener("end",Me),l.addEventListener("inputsourceschange",j),T.xrCompatible!==!0&&await i.makeXRCompatible(),q=t.getPixelRatio(),t.getSize(z),l.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const Y={antialias:l.renderState.layers===void 0?T.antialias:!0,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(l,i,Y),l.updateRenderState({baseLayer:b}),t.setPixelRatio(1),t.setSize(b.framebufferWidth,b.framebufferHeight,!1),v=new yr(b.framebufferWidth,b.framebufferHeight,{format:Mi,type:Ga,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil})}else{let Y=null,ue=null,Se=null;T.depth&&(Se=T.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Y=T.stencil?bs:_r,ue=T.stencil?gr:Pa);const be={colorFormat:i.RGBA8,depthFormat:Se,scaleFactor:c};x=new XRWebGLBinding(l,i),S=x.createProjectionLayer(be),l.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),v=new yr(S.textureWidth,S.textureHeight,{format:Mi,type:Ga,depthTexture:new nv(S.textureWidth,S.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0});const Fe=t.properties.get(v);Fe.__ignoreDepthValues=S.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),F.setContext(l),F.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode};function j(H){for(let Y=0;Y<H.removed.length;Y++){const ue=H.removed[Y],Se=R.indexOf(ue);Se>=0&&(R[Se]=null,P[Se].disconnect(ue))}for(let Y=0;Y<H.added.length;Y++){const ue=H.added[Y];let Se=R.indexOf(ue);if(Se===-1){for(let Fe=0;Fe<P.length;Fe++)if(Fe>=R.length){R.push(ue),Se=Fe;break}else if(R[Fe]===null){R[Fe]=ue,Se=Fe;break}if(Se===-1)break}const be=P[Se];be&&be.connect(ue)}}const ne=new ee,O=new ee;function W(H,Y,ue){ne.setFromMatrixPosition(Y.matrixWorld),O.setFromMatrixPosition(ue.matrixWorld);const Se=ne.distanceTo(O),be=Y.projectionMatrix.elements,Fe=ue.projectionMatrix.elements,Oe=be[14]/(be[10]-1),We=be[14]/(be[10]+1),ft=(be[9]+1)/be[5],ie=(be[9]-1)/be[5],dn=(be[8]-1)/be[0],He=(Fe[8]+1)/Fe[0],$e=Oe*dn,Be=Oe*He,Ft=Se/(-dn+He),it=Ft*-dn;Y.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(it),H.translateZ(Ft),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();const N=Oe+Ft,w=We+Ft,re=$e-it,ye=Be+(Se-it),xe=ft*We/w*N,_e=ie*We/w*N;H.projectionMatrix.makePerspective(re,ye,xe,_e,N,w),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function J(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(l===null)return;D.near=B.near=V.near=H.near,D.far=B.far=V.far=H.far,(U!==D.near||fe!==D.far)&&(l.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,fe=D.far);const Y=H.parent,ue=D.cameras;J(D,Y);for(let Se=0;Se<ue.length;Se++)J(ue[Se],Y);ue.length===2?W(D,V,B):D.projectionMatrix.copy(V.projectionMatrix),$(H,D,Y)};function $(H,Y,ue){ue===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(ue.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=zd*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(S===null&&b===null))return p},this.setFoveation=function(H){p=H,S!==null&&(S.fixedFoveation=H),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=H)};let ce=null;function L(H,Y){if(g=Y.getViewerPose(m||h),A=Y,g!==null){const ue=g.views;b!==null&&(t.setRenderTargetFramebuffer(v,b.framebuffer),t.setRenderTarget(v));let Se=!1;ue.length!==D.cameras.length&&(D.cameras.length=0,Se=!0);for(let be=0;be<ue.length;be++){const Fe=ue[be];let Oe=null;if(b!==null)Oe=b.getViewport(Fe);else{const ft=x.getViewSubImage(S,Fe);Oe=ft.viewport,be===0&&(t.setRenderTargetTextures(v,ft.colorTexture,S.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(v))}let We=ge[be];We===void 0&&(We=new Jn,We.layers.enable(be),We.viewport=new Xt,ge[be]=We),We.matrix.fromArray(Fe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Fe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),be===0&&(D.matrix.copy(We.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Se===!0&&D.cameras.push(We)}}for(let ue=0;ue<P.length;ue++){const Se=R[ue],be=P[ue];Se!==null&&be!==void 0&&be.update(Se,Y,m||h)}ce&&ce(H,Y),Y.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Y}),A=null}const F=new tv;F.setAnimationLoop(L),this.setAnimationLoop=function(H){ce=H},this.dispose=function(){}}}function o2(o,t){function i(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function r(M,v){v.color.getRGB(M.fogColor.value,J_(o)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function l(M,v,P,R,z){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(M,v):v.isMeshToonMaterial?(c(M,v),x(M,v)):v.isMeshPhongMaterial?(c(M,v),g(M,v)):v.isMeshStandardMaterial?(c(M,v),S(M,v),v.isMeshPhysicalMaterial&&b(M,v,z)):v.isMeshMatcapMaterial?(c(M,v),A(M,v)):v.isMeshDepthMaterial?c(M,v):v.isMeshDistanceMaterial?(c(M,v),T(M,v)):v.isMeshNormalMaterial?c(M,v):v.isLineBasicMaterial?(h(M,v),v.isLineDashedMaterial&&d(M,v)):v.isPointsMaterial?p(M,v,P,R):v.isSpriteMaterial?m(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,i(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===Gn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,i(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===Gn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,i(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,i(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);const P=t.get(v).envMap;if(P&&(M.envMap.value=P,M.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap){M.lightMap.value=v.lightMap;const R=o._useLegacyLights===!0?Math.PI:1;M.lightMapIntensity.value=v.lightMapIntensity*R,i(v.lightMap,M.lightMapTransform)}v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,M.aoMapTransform))}function h(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform))}function d(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function p(M,v,P,R){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*P,M.scale.value=R*.5,v.map&&(M.map.value=v.map,i(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function m(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function g(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function x(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function S(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,M.roughnessMapTransform)),t.get(v).envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function b(M,v,P){M.ior.value=v.ior,v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Gn&&M.clearcoatNormalScale.value.negate())),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=P.texture,M.transmissionSamplerSize.value.set(P.width,P.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,M.specularIntensityMapTransform))}function A(M,v){v.matcap&&(M.matcap.value=v.matcap)}function T(M,v){const P=t.get(v).light;M.referencePosition.value.setFromMatrixPosition(P.matrixWorld),M.nearDistance.value=P.shadow.camera.near,M.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function l2(o,t,i,r){let l={},c={},h=[];const d=i.isWebGL2?o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS):0;function p(P,R){const z=R.program;r.uniformBlockBinding(P,z)}function m(P,R){let z=l[P.id];z===void 0&&(A(P),z=g(P),l[P.id]=z,P.addEventListener("dispose",M));const q=R.program;r.updateUBOMapping(P,q);const V=t.render.frame;c[P.id]!==V&&(S(P),c[P.id]=V)}function g(P){const R=x();P.__bindingPointIndex=R;const z=o.createBuffer(),q=P.__size,V=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,q,V),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,R,z),z}function x(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(P){const R=l[P.id],z=P.uniforms,q=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,R);for(let V=0,B=z.length;V<B;V++){const ge=Array.isArray(z[V])?z[V]:[z[V]];for(let D=0,U=ge.length;D<U;D++){const fe=ge[D];if(b(fe,V,D,q)===!0){const he=fe.__offset,Me=Array.isArray(fe.value)?fe.value:[fe.value];let j=0;for(let ne=0;ne<Me.length;ne++){const O=Me[ne],W=T(O);typeof O=="number"||typeof O=="boolean"?(fe.__data[0]=O,o.bufferSubData(o.UNIFORM_BUFFER,he+j,fe.__data)):O.isMatrix3?(fe.__data[0]=O.elements[0],fe.__data[1]=O.elements[1],fe.__data[2]=O.elements[2],fe.__data[3]=0,fe.__data[4]=O.elements[3],fe.__data[5]=O.elements[4],fe.__data[6]=O.elements[5],fe.__data[7]=0,fe.__data[8]=O.elements[6],fe.__data[9]=O.elements[7],fe.__data[10]=O.elements[8],fe.__data[11]=0):(O.toArray(fe.__data,j),j+=W.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,he,fe.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(P,R,z,q){const V=P.value,B=R+"_"+z;if(q[B]===void 0)return typeof V=="number"||typeof V=="boolean"?q[B]=V:q[B]=V.clone(),!0;{const ge=q[B];if(typeof V=="number"||typeof V=="boolean"){if(ge!==V)return q[B]=V,!0}else if(ge.equals(V)===!1)return ge.copy(V),!0}return!1}function A(P){const R=P.uniforms;let z=0;const q=16;for(let B=0,ge=R.length;B<ge;B++){const D=Array.isArray(R[B])?R[B]:[R[B]];for(let U=0,fe=D.length;U<fe;U++){const he=D[U],Me=Array.isArray(he.value)?he.value:[he.value];for(let j=0,ne=Me.length;j<ne;j++){const O=Me[j],W=T(O),J=z%q;J!==0&&q-J<W.boundary&&(z+=q-J),he.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),he.__offset=z,z+=W.storage}}}const V=z%q;return V>0&&(z+=q-V),P.__size=z,P.__cache={},this}function T(P){const R={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(R.boundary=4,R.storage=4):P.isVector2?(R.boundary=8,R.storage=8):P.isVector3||P.isColor?(R.boundary=16,R.storage=12):P.isVector4?(R.boundary=16,R.storage=16):P.isMatrix3?(R.boundary=48,R.storage=48):P.isMatrix4?(R.boundary=64,R.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),R}function M(P){const R=P.target;R.removeEventListener("dispose",M);const z=h.indexOf(R.__bindingPointIndex);h.splice(z,1),o.deleteBuffer(l[R.id]),delete l[R.id],delete c[R.id]}function v(){for(const P in l)o.deleteBuffer(l[P]);h=[],l={},c={}}return{bind:p,update:m,dispose:v}}class lv{constructor(t={}){const{canvas:i=ib(),context:r=null,depth:l=!0,stencil:c=!0,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:x=!1}=t;this.isWebGLRenderer=!0;let S;r!==null?S=r.getContextAttributes().alpha:S=h;const b=new Uint32Array(4),A=new Int32Array(4);let T=null,M=null;const v=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this._useLegacyLights=!1,this.toneMapping=Ha,this.toneMappingExposure=1;const R=this;let z=!1,q=0,V=0,B=null,ge=-1,D=null;const U=new Xt,fe=new Xt;let he=null;const Me=new bt(0);let j=0,ne=i.width,O=i.height,W=1,J=null,$=null;const ce=new Xt(0,0,ne,O),L=new Xt(0,0,ne,O);let F=!1;const H=new Xd;let Y=!1,ue=!1,Se=null;const be=new Jt,Fe=new Et,Oe=new ee,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ft(){return B===null?W:1}let ie=r;function dn(C,Z){for(let se=0;se<C.length;se++){const oe=C[se],ae=i.getContext(oe,Z);if(ae!==null)return ae}return null}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${kd}`),i.addEventListener("webglcontextlost",Ee,!1),i.addEventListener("webglcontextrestored",G,!1),i.addEventListener("webglcontextcreationerror",we,!1),ie===null){const Z=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&Z.shift(),ie=dn(Z,C),ie===null)throw dn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ie instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ie.getShaderPrecisionFormat===void 0&&(ie.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let He,$e,Be,Ft,it,N,w,re,ye,xe,_e,Ge,Re,Ue,qe,rt,ve,Tt,ut,Qe,Le,De,je,St;function Vt(){He=new vT(ie),$e=new fT(ie,He,t),He.init($e),De=new i2(ie,He,$e),Be=new t2(ie,He,$e),Ft=new ST(ie),it=new GA,N=new n2(ie,He,Be,it,$e,De,Ft),w=new hT(R),re=new _T(R),ye=new Rb(ie,$e),je=new cT(ie,He,ye,$e),xe=new xT(ie,ye,Ft,je),_e=new TT(ie,xe,ye,Ft),ut=new ET(ie,$e,N),rt=new dT(it),Ge=new HA(R,w,re,He,$e,je,rt),Re=new o2(R,it),Ue=new VA,qe=new ZA(He,$e),Tt=new lT(R,w,re,Be,_e,S,p),ve=new e2(R,_e,$e),St=new l2(ie,Ft,$e,Be),Qe=new uT(ie,He,Ft,$e),Le=new yT(ie,He,Ft,$e),Ft.programs=Ge.programs,R.capabilities=$e,R.extensions=He,R.properties=it,R.renderLists=Ue,R.shadowMap=ve,R.state=Be,R.info=Ft}Vt();const ot=new s2(R,ie);this.xr=ot,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){const C=He.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=He.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(ne,O,!1))},this.getSize=function(C){return C.set(ne,O)},this.setSize=function(C,Z,se=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=C,O=Z,i.width=Math.floor(C*W),i.height=Math.floor(Z*W),se===!0&&(i.style.width=C+"px",i.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(ne*W,O*W).floor()},this.setDrawingBufferSize=function(C,Z,se){ne=C,O=Z,W=se,i.width=Math.floor(C*se),i.height=Math.floor(Z*se),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(ce)},this.setViewport=function(C,Z,se,oe){C.isVector4?ce.set(C.x,C.y,C.z,C.w):ce.set(C,Z,se,oe),Be.viewport(U.copy(ce).multiplyScalar(W).floor())},this.getScissor=function(C){return C.copy(L)},this.setScissor=function(C,Z,se,oe){C.isVector4?L.set(C.x,C.y,C.z,C.w):L.set(C,Z,se,oe),Be.scissor(fe.copy(L).multiplyScalar(W).floor())},this.getScissorTest=function(){return F},this.setScissorTest=function(C){Be.setScissorTest(F=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){$=C},this.getClearColor=function(C){return C.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(C=!0,Z=!0,se=!0){let oe=0;if(C){let ae=!1;if(B!==null){const Ce=B.texture.format;ae=Ce===I_||Ce===B_||Ce===P_}if(ae){const Ce=B.texture.type,ze=Ce===Ga||Ce===Pa||Ce===Vd||Ce===gr||Ce===O_||Ce===z_,Xe=Tt.getClearColor(),Ye=Tt.getClearAlpha(),Ie=Xe.r,et=Xe.g,tt=Xe.b;ze?(b[0]=Ie,b[1]=et,b[2]=tt,b[3]=Ye,ie.clearBufferuiv(ie.COLOR,0,b)):(A[0]=Ie,A[1]=et,A[2]=tt,A[3]=Ye,ie.clearBufferiv(ie.COLOR,0,A))}else oe|=ie.COLOR_BUFFER_BIT}Z&&(oe|=ie.DEPTH_BUFFER_BIT),se&&(oe|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ee,!1),i.removeEventListener("webglcontextrestored",G,!1),i.removeEventListener("webglcontextcreationerror",we,!1),Ue.dispose(),qe.dispose(),it.dispose(),w.dispose(),re.dispose(),_e.dispose(),je.dispose(),St.dispose(),Ge.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Zt),ot.removeEventListener("sessionend",Lt),Se&&(Se.dispose(),Se=null),hn.stop()};function Ee(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const C=Ft.autoReset,Z=ve.enabled,se=ve.autoUpdate,oe=ve.needsUpdate,ae=ve.type;Vt(),Ft.autoReset=C,ve.enabled=Z,ve.autoUpdate=se,ve.needsUpdate=oe,ve.type=ae}function we(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Te(C){const Z=C.target;Z.removeEventListener("dispose",Te),Ze(Z)}function Ze(C){ke(C),it.remove(C)}function ke(C){const Z=it.get(C).programs;Z!==void 0&&(Z.forEach(function(se){Ge.releaseProgram(se)}),C.isShaderMaterial&&Ge.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,se,oe,ae,Ce){Z===null&&(Z=We);const ze=ae.isMesh&&ae.matrixWorld.determinant()<0,Xe=Mn(C,Z,se,oe,ae);Be.setMaterial(oe,ze);let Ye=se.index,Ie=1;if(oe.wireframe===!0){if(Ye=xe.getWireframeAttribute(se),Ye===void 0)return;Ie=2}const et=se.drawRange,tt=se.attributes.position;let wt=et.start*Ie,en=(et.start+et.count)*Ie;Ce!==null&&(wt=Math.max(wt,Ce.start*Ie),en=Math.min(en,(Ce.start+Ce.count)*Ie)),Ye!==null?(wt=Math.max(wt,0),en=Math.min(en,Ye.count)):tt!=null&&(wt=Math.max(wt,0),en=Math.min(en,tt.count));const tn=en-wt;if(tn<0||tn===1/0)return;je.setup(ae,oe,Xe,se,Ye);let ei,It=Qe;if(Ye!==null&&(ei=ye.get(Ye),It=Le,It.setIndex(ei)),ae.isMesh)oe.wireframe===!0?(Be.setLineWidth(oe.wireframeLinewidth*ft()),It.setMode(ie.LINES)):It.setMode(ie.TRIANGLES);else if(ae.isLine){let lt=oe.linewidth;lt===void 0&&(lt=1),Be.setLineWidth(lt*ft()),ae.isLineSegments?It.setMode(ie.LINES):ae.isLineLoop?It.setMode(ie.LINE_LOOP):It.setMode(ie.LINE_STRIP)}else ae.isPoints?It.setMode(ie.POINTS):ae.isSprite&&It.setMode(ie.TRIANGLES);if(ae.isBatchedMesh)It.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)It.renderInstances(wt,tn,ae.count);else if(se.isInstancedBufferGeometry){const lt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ra=Math.min(se.instanceCount,lt);It.renderInstances(wt,tn,ra)}else It.render(wt,tn)};function Dt(C,Z,se){C.transparent===!0&&C.side===Ji&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,ja(C,Z,se),C.side=ka,C.needsUpdate=!0,ja(C,Z,se),C.side=Ji):ja(C,Z,se)}this.compile=function(C,Z,se=null){se===null&&(se=C),M=qe.get(se),M.init(),P.push(M),se.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),C!==se&&C.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),M.setupLights(R._useLegacyLights);const oe=new Set;return C.traverse(function(ae){const Ce=ae.material;if(Ce)if(Array.isArray(Ce))for(let ze=0;ze<Ce.length;ze++){const Xe=Ce[ze];Dt(Xe,se,ae),oe.add(Xe)}else Dt(Ce,se,ae),oe.add(Ce)}),P.pop(),M=null,oe},this.compileAsync=function(C,Z,se=null){const oe=this.compile(C,Z,se);return new Promise(ae=>{function Ce(){if(oe.forEach(function(ze){it.get(ze).currentProgram.isReady()&&oe.delete(ze)}),oe.size===0){ae(C);return}setTimeout(Ce,10)}He.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let At=null;function Wt(C){At&&At(C)}function Zt(){hn.stop()}function Lt(){hn.start()}const hn=new tv;hn.setAnimationLoop(Wt),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(C){At=C,ot.setAnimationLoop(C),C===null?hn.stop():hn.start()},ot.addEventListener("sessionstart",Zt),ot.addEventListener("sessionend",Lt),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(Z),Z=ot.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,Z,B),M=qe.get(C,P.length),M.init(),P.push(M),be.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H.setFromProjectionMatrix(be),ue=this.localClippingEnabled,Y=rt.init(this.clippingPlanes,ue),T=Ue.get(C,v.length),T.init(),v.push(T),kn(C,Z,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort(J,$),this.info.render.frame++,Y===!0&&rt.beginShadows();const se=M.state.shadowsArray;if(ve.render(se,C,Z),Y===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Tt.render(T,C),M.setupLights(R._useLegacyLights),Z.isArrayCamera){const oe=Z.cameras;for(let ae=0,Ce=oe.length;ae<Ce;ae++){const ze=oe[ae];ws(T,C,ze,ze.viewport)}}else ws(T,C,Z);B!==null&&(N.updateMultisampleRenderTarget(B),N.updateRenderTargetMipmap(B)),C.isScene===!0&&C.onAfterRender(R,C,Z),je.resetDefaultState(),ge=-1,D=null,P.pop(),P.length>0?M=P[P.length-1]:M=null,v.pop(),v.length>0?T=v[v.length-1]:T=null};function kn(C,Z,se,oe){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){oe&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(be);const ze=_e.update(C),Xe=C.material;Xe.visible&&T.push(C,ze,Xe,se,Oe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){const ze=_e.update(C),Xe=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Oe.copy(ze.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4(be)),Array.isArray(Xe)){const Ye=ze.groups;for(let Ie=0,et=Ye.length;Ie<et;Ie++){const tt=Ye[Ie],wt=Xe[tt.materialIndex];wt&&wt.visible&&T.push(C,ze,wt,se,Oe.z,tt)}}else Xe.visible&&T.push(C,ze,Xe,se,Oe.z,null)}}const Ce=C.children;for(let ze=0,Xe=Ce.length;ze<Xe;ze++)kn(Ce[ze],Z,se,oe)}function ws(C,Z,se,oe){const ae=C.opaque,Ce=C.transmissive,ze=C.transparent;M.setupLightsView(se),Y===!0&&rt.setGlobalState(R.clippingPlanes,se),Ce.length>0&&Rs(ae,Ce,Z,se),oe&&Be.viewport(U.copy(oe)),ae.length>0&&ia(ae,Z,se),Ce.length>0&&ia(Ce,Z,se),ze.length>0&&ia(ze,Z,se),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Rs(C,Z,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;const Ce=$e.isWebGL2;Se===null&&(Se=new yr(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")?Uo:Ga,minFilter:No,samples:Ce?4:0})),R.getDrawingBufferSize(Fe),Ce?Se.setSize(Fe.x,Fe.y):Se.setSize(Pd(Fe.x),Pd(Fe.y));const ze=R.getRenderTarget();R.setRenderTarget(Se),R.getClearColor(Me),j=R.getClearAlpha(),j<1&&R.setClearColor(16777215,.5),R.clear();const Xe=R.toneMapping;R.toneMapping=Ha,ia(C,se,oe),N.updateMultisampleRenderTarget(Se),N.updateRenderTargetMipmap(Se);let Ye=!1;for(let Ie=0,et=Z.length;Ie<et;Ie++){const tt=Z[Ie],wt=tt.object,en=tt.geometry,tn=tt.material,ei=tt.group;if(tn.side===Ji&&wt.layers.test(oe.layers)){const It=tn.side;tn.side=Gn,tn.needsUpdate=!0,Cs(wt,se,oe,en,tn,ei),tn.side=It,tn.needsUpdate=!0,Ye=!0}}Ye===!0&&(N.updateMultisampleRenderTarget(Se),N.updateRenderTargetMipmap(Se)),R.setRenderTarget(ze),R.setClearColor(Me,j),R.toneMapping=Xe}function ia(C,Z,se){const oe=Z.isScene===!0?Z.overrideMaterial:null;for(let ae=0,Ce=C.length;ae<Ce;ae++){const ze=C[ae],Xe=ze.object,Ye=ze.geometry,Ie=oe===null?ze.material:oe,et=ze.group;Xe.layers.test(se.layers)&&Cs(Xe,Z,se,Ye,Ie,et)}}function Cs(C,Z,se,oe,ae,Ce){C.onBeforeRender(R,Z,se,oe,ae,Ce),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ae.onBeforeRender(R,Z,se,oe,C,Ce),ae.transparent===!0&&ae.side===Ji&&ae.forceSinglePass===!1?(ae.side=Gn,ae.needsUpdate=!0,R.renderBufferDirect(se,Z,oe,ae,C,Ce),ae.side=ka,ae.needsUpdate=!0,R.renderBufferDirect(se,Z,oe,ae,C,Ce),ae.side=Ji):R.renderBufferDirect(se,Z,oe,ae,C,Ce),C.onAfterRender(R,Z,se,oe,ae,Ce)}function ja(C,Z,se){Z.isScene!==!0&&(Z=We);const oe=it.get(C),ae=M.state.lights,Ce=M.state.shadowsArray,ze=ae.state.version,Xe=Ge.getParameters(C,ae.state,Ce,Z,se),Ye=Ge.getProgramCacheKey(Xe);let Ie=oe.programs;oe.environment=C.isMeshStandardMaterial?Z.environment:null,oe.fog=Z.fog,oe.envMap=(C.isMeshStandardMaterial?re:w).get(C.envMap||oe.environment),Ie===void 0&&(C.addEventListener("dispose",Te),Ie=new Map,oe.programs=Ie);let et=Ie.get(Ye);if(et!==void 0){if(oe.currentProgram===et&&oe.lightsStateVersion===ze)return $t(C,Xe),et}else Xe.uniforms=Ge.getUniforms(C),C.onBuild(se,Xe,R),C.onBeforeCompile(Xe,R),et=Ge.acquireProgram(Xe,Ye),Ie.set(Ye,et),oe.uniforms=Xe.uniforms;const tt=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(tt.clippingPlanes=rt.uniform),$t(C,Xe),oe.needsLights=Ds(C),oe.lightsStateVersion=ze,oe.needsLights&&(tt.ambientLightColor.value=ae.state.ambient,tt.lightProbe.value=ae.state.probe,tt.directionalLights.value=ae.state.directional,tt.directionalLightShadows.value=ae.state.directionalShadow,tt.spotLights.value=ae.state.spot,tt.spotLightShadows.value=ae.state.spotShadow,tt.rectAreaLights.value=ae.state.rectArea,tt.ltc_1.value=ae.state.rectAreaLTC1,tt.ltc_2.value=ae.state.rectAreaLTC2,tt.pointLights.value=ae.state.point,tt.pointLightShadows.value=ae.state.pointShadow,tt.hemisphereLights.value=ae.state.hemi,tt.directionalShadowMap.value=ae.state.directionalShadowMap,tt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,tt.spotShadowMap.value=ae.state.spotShadowMap,tt.spotLightMatrix.value=ae.state.spotLightMatrix,tt.spotLightMap.value=ae.state.spotLightMap,tt.pointShadowMap.value=ae.state.pointShadowMap,tt.pointShadowMatrix.value=ae.state.pointShadowMatrix),oe.currentProgram=et,oe.uniformsList=null,et}function hi(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=bc.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function $t(C,Z){const se=it.get(C);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function Mn(C,Z,se,oe,ae){Z.isScene!==!0&&(Z=We),N.resetTextureUnits();const Ce=Z.fog,ze=oe.isMeshStandardMaterial?Z.environment:null,Xe=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ta,Ye=(oe.isMeshStandardMaterial?re:w).get(oe.envMap||ze),Ie=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,et=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),tt=!!se.morphAttributes.position,wt=!!se.morphAttributes.normal,en=!!se.morphAttributes.color;let tn=Ha;oe.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(tn=R.toneMapping);const ei=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,It=ei!==void 0?ei.length:0,lt=it.get(oe),ra=M.state.lights;if(Y===!0&&(ue===!0||C!==D)){const Nn=C===D&&oe.id===ge;rt.setState(oe,C,Nn)}let Pt=!1;oe.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==ra.state.version||lt.outputColorSpace!==Xe||ae.isBatchedMesh&&lt.batching===!1||!ae.isBatchedMesh&&lt.batching===!0||ae.isInstancedMesh&&lt.instancing===!1||!ae.isInstancedMesh&&lt.instancing===!0||ae.isSkinnedMesh&&lt.skinning===!1||!ae.isSkinnedMesh&&lt.skinning===!0||ae.isInstancedMesh&&lt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&lt.instancingColor===!1&&ae.instanceColor!==null||lt.envMap!==Ye||oe.fog===!0&&lt.fog!==Ce||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==rt.numPlanes||lt.numIntersection!==rt.numIntersection)||lt.vertexAlphas!==Ie||lt.vertexTangents!==et||lt.morphTargets!==tt||lt.morphNormals!==wt||lt.morphColors!==en||lt.toneMapping!==tn||$e.isWebGL2===!0&&lt.morphTargetsCount!==It)&&(Pt=!0):(Pt=!0,lt.__version=oe.version);let gn=lt.currentProgram;Pt===!0&&(gn=ja(oe,Z,ae));let wn=!1,sa=!1,Ls=!1;const nn=gn.getUniforms(),bi=lt.uniforms;if(Be.useProgram(gn.program)&&(wn=!0,sa=!0,Ls=!0),oe.id!==ge&&(ge=oe.id,sa=!0),wn||D!==C){nn.setValue(ie,"projectionMatrix",C.projectionMatrix),nn.setValue(ie,"viewMatrix",C.matrixWorldInverse);const Nn=nn.map.cameraPosition;Nn!==void 0&&Nn.setValue(ie,Oe.setFromMatrixPosition(C.matrixWorld)),$e.logarithmicDepthBuffer&&nn.setValue(ie,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&nn.setValue(ie,"isOrthographic",C.isOrthographicCamera===!0),D!==C&&(D=C,sa=!0,Ls=!0)}if(ae.isSkinnedMesh){nn.setOptional(ie,ae,"bindMatrix"),nn.setOptional(ie,ae,"bindMatrixInverse");const Nn=ae.skeleton;Nn&&($e.floatVertexTextures?(Nn.boneTexture===null&&Nn.computeBoneTexture(),nn.setValue(ie,"boneTexture",Nn.boneTexture,N)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ae.isBatchedMesh&&(nn.setOptional(ie,ae,"batchingTexture"),nn.setValue(ie,"batchingTexture",ae._matricesTexture,N));const oa=se.morphAttributes;if((oa.position!==void 0||oa.normal!==void 0||oa.color!==void 0&&$e.isWebGL2===!0)&&ut.update(ae,se,gn),(sa||lt.receiveShadow!==ae.receiveShadow)&&(lt.receiveShadow=ae.receiveShadow,nn.setValue(ie,"receiveShadow",ae.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(bi.envMap.value=Ye,bi.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),sa&&(nn.setValue(ie,"toneMappingExposure",R.toneMappingExposure),lt.needsLights&&aa(bi,Ls),Ce&&oe.fog===!0&&Re.refreshFogUniforms(bi,Ce),Re.refreshMaterialUniforms(bi,oe,W,O,Se),bc.upload(ie,hi(lt),bi,N)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(bc.upload(ie,hi(lt),bi,N),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&nn.setValue(ie,"center",ae.center),nn.setValue(ie,"modelViewMatrix",ae.modelViewMatrix),nn.setValue(ie,"normalMatrix",ae.normalMatrix),nn.setValue(ie,"modelMatrix",ae.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const Nn=oe.uniformsGroups;for(let bn=0,Ns=Nn.length;bn<Ns;bn++)if($e.isWebGL2){const Us=Nn[bn];St.update(Us,gn),St.bind(Us,gn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gn}function aa(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Ds(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(C,Z,se){it.get(C.texture).__webglTexture=Z,it.get(C.depthTexture).__webglTexture=se;const oe=it.get(C);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Z){const se=it.get(C);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,se=0){B=C,q=Z,V=se;let oe=!0,ae=null,Ce=!1,ze=!1;if(C){const Ye=it.get(C);Ye.__useDefaultFramebuffer!==void 0?(Be.bindFramebuffer(ie.FRAMEBUFFER,null),oe=!1):Ye.__webglFramebuffer===void 0?N.setupRenderTarget(C):Ye.__hasExternalTextures&&N.rebindTextures(C,it.get(C.texture).__webglTexture,it.get(C.depthTexture).__webglTexture);const Ie=C.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ze=!0);const et=it.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(et[Z])?ae=et[Z][se]:ae=et[Z],Ce=!0):$e.isWebGL2&&C.samples>0&&N.useMultisampledRTT(C)===!1?ae=it.get(C).__webglMultisampledFramebuffer:Array.isArray(et)?ae=et[se]:ae=et,U.copy(C.viewport),fe.copy(C.scissor),he=C.scissorTest}else U.copy(ce).multiplyScalar(W).floor(),fe.copy(L).multiplyScalar(W).floor(),he=F;if(Be.bindFramebuffer(ie.FRAMEBUFFER,ae)&&$e.drawBuffers&&oe&&Be.drawBuffers(C,ae),Be.viewport(U),Be.scissor(fe),Be.setScissorTest(he),Ce){const Ye=it.get(C.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ye.__webglTexture,se)}else if(ze){const Ye=it.get(C.texture),Ie=Z||0;ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Ye.__webglTexture,se||0,Ie)}ge=-1},this.readRenderTargetPixels=function(C,Z,se,oe,ae,Ce,ze){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=it.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Xe=Xe[ze]),Xe){Be.bindFramebuffer(ie.FRAMEBUFFER,Xe);try{const Ye=C.texture,Ie=Ye.format,et=Ye.type;if(Ie!==Mi&&De.convert(Ie)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const tt=et===Uo&&(He.has("EXT_color_buffer_half_float")||$e.isWebGL2&&He.has("EXT_color_buffer_float"));if(et!==Ga&&De.convert(et)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===Ba&&($e.isWebGL2||He.has("OES_texture_float")||He.has("WEBGL_color_buffer_float")))&&!tt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-oe&&se>=0&&se<=C.height-ae&&ie.readPixels(Z,se,oe,ae,De.convert(Ie),De.convert(et),Ce)}finally{const Ye=B!==null?it.get(B).__webglFramebuffer:null;Be.bindFramebuffer(ie.FRAMEBUFFER,Ye)}}},this.copyFramebufferToTexture=function(C,Z,se=0){const oe=Math.pow(2,-se),ae=Math.floor(Z.image.width*oe),Ce=Math.floor(Z.image.height*oe);N.setTexture2D(Z,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,se,0,0,C.x,C.y,ae,Ce),Be.unbindTexture()},this.copyTextureToTexture=function(C,Z,se,oe=0){const ae=Z.image.width,Ce=Z.image.height,ze=De.convert(se.format),Xe=De.convert(se.type);N.setTexture2D(se,0),ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,se.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,se.unpackAlignment),Z.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,oe,C.x,C.y,ae,Ce,ze,Xe,Z.image.data):Z.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,oe,C.x,C.y,Z.mipmaps[0].width,Z.mipmaps[0].height,ze,Z.mipmaps[0].data):ie.texSubImage2D(ie.TEXTURE_2D,oe,C.x,C.y,ze,Xe,Z.image),oe===0&&se.generateMipmaps&&ie.generateMipmap(ie.TEXTURE_2D),Be.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,se,oe,ae=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ce=C.max.x-C.min.x+1,ze=C.max.y-C.min.y+1,Xe=C.max.z-C.min.z+1,Ye=De.convert(oe.format),Ie=De.convert(oe.type);let et;if(oe.isData3DTexture)N.setTexture3D(oe,0),et=ie.TEXTURE_3D;else if(oe.isDataArrayTexture||oe.isCompressedArrayTexture)N.setTexture2DArray(oe,0),et=ie.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,oe.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,oe.unpackAlignment);const tt=ie.getParameter(ie.UNPACK_ROW_LENGTH),wt=ie.getParameter(ie.UNPACK_IMAGE_HEIGHT),en=ie.getParameter(ie.UNPACK_SKIP_PIXELS),tn=ie.getParameter(ie.UNPACK_SKIP_ROWS),ei=ie.getParameter(ie.UNPACK_SKIP_IMAGES),It=se.isCompressedTexture?se.mipmaps[ae]:se.image;ie.pixelStorei(ie.UNPACK_ROW_LENGTH,It.width),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,It.height),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,C.min.x),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,C.min.y),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,C.min.z),se.isDataTexture||se.isData3DTexture?ie.texSubImage3D(et,ae,Z.x,Z.y,Z.z,Ce,ze,Xe,Ye,Ie,It.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ie.compressedTexSubImage3D(et,ae,Z.x,Z.y,Z.z,Ce,ze,Xe,Ye,It.data)):ie.texSubImage3D(et,ae,Z.x,Z.y,Z.z,Ce,ze,Xe,Ye,Ie,It),ie.pixelStorei(ie.UNPACK_ROW_LENGTH,tt),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,wt),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,en),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,tn),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,ei),ae===0&&oe.generateMipmaps&&ie.generateMipmap(et),Be.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),Be.unbindTexture()},this.resetState=function(){q=0,V=0,B=null,Be.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=t===jd?"display-p3":"srgb",i.unpackColorSpace=zt.workingColorSpace===Uc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Sn?vr:H_}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===vr?Sn:ta}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class c2 extends lv{}c2.prototype.isWebGL1Renderer=!0;class u2 extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i}}class cv extends Fo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const f_=new Jt,Id=new W_,yc=new Oc,Sc=new ee;class f2 extends Ln{constructor(t=new na,i=new cv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),yc.copy(r.boundingSphere),yc.applyMatrix4(l),yc.radius+=c,t.ray.intersectsSphere(yc)===!1)return;f_.copy(l).invert(),Id.copy(t.ray).applyMatrix4(f_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=r.index,x=r.attributes.position;if(m!==null){const S=Math.max(0,h.start),b=Math.min(m.count,h.start+h.count);for(let A=S,T=b;A<T;A++){const M=m.getX(A);Sc.fromBufferAttribute(x,M),d_(Sc,M,p,l,t,i,this)}}else{const S=Math.max(0,h.start),b=Math.min(x.count,h.start+h.count);for(let A=S,T=b;A<T;A++)Sc.fromBufferAttribute(x,A),d_(Sc,A,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function d_(o,t,i,r,l,c,h){const d=Id.distanceSqToPoint(o);if(d<i){const p=new ee;Id.closestPointToPoint(o,p),p.applyMatrix4(r);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,object:h})}}class uv extends Ln{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),i}}const Ad=new Jt,h_=new ee,p_=new ee;class d2{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xd,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,r=this.matrix;h_.setFromMatrixPosition(t.matrixWorld),i.position.copy(h_),p_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(p_),i.updateMatrixWorld(),Ad.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Ad)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const m_=new Jt,Co=new ee,wd=new ee;class h2 extends d2{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Xt(2,1,1,1),new Xt(0,1,1,1),new Xt(3,1,1,1),new Xt(1,1,1,1),new Xt(3,0,1,1),new Xt(1,0,1,1)],this._cubeDirections=[new ee(1,0,0),new ee(-1,0,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,1,0),new ee(0,-1,0)],this._cubeUps=[new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,0,1),new ee(0,0,-1)]}updateMatrices(t,i=0){const r=this.camera,l=this.matrix,c=t.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),Co.setFromMatrixPosition(t.matrixWorld),r.position.copy(Co),wd.copy(r.position),wd.add(this._cubeDirections[i]),r.up.copy(this._cubeUps[i]),r.lookAt(wd),r.updateMatrixWorld(),l.makeTranslation(-Co.x,-Co.y,-Co.z),m_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(m_)}}class g_ extends uv{constructor(t,i,r=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=l,this.shadow=new h2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class p2 extends uv{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kd);const m2=()=>{Je.useEffect(()=>{const R=document.title;return document.title="Atom | Generative Particle Study",()=>{document.title=R}},[]);const o=Je.useRef(null),t=Je.useRef(null),i=Je.useRef(null),r=Je.useRef([]),l=Je.useRef(0),c=Je.useRef(!1),h=Je.useRef(0),d=Je.useRef(0),[p,m]=Je.useState("ATOM"),[g,x]=Je.useState(!1),[S,b]=Je.useState(null),[A,T]=Je.useState(null),M=Je.useRef();Je.useEffect(()=>{if(!o.current)return;const R=new u2;R.background=new bt(657930);const z=new Jn(60,window.innerWidth/window.innerHeight,.1,1e3);z.position.z=25,t.current=z;const q=new lv({antialias:!0});q.setSize(window.innerWidth,window.innerHeight),o.current.replaceChildren(q.domElement),i.current=q;const V=new p2(16777215,.5);R.add(V);const B=new g_(16777215,1);B.position.set(10,10,10),R.add(B);const ge=new g_(16737894,.5);ge.position.set(-10,-10,5),R.add(ge);const D=[_2(),v2(),x2(),y2(),S2(),M2()],U=Math.max(...D.map($=>$.length)),fe=D.map($=>{for(;$.length<U;)$.push({...$[0]});return $});r.current=fe;const he=new na,Me=new Float32Array(U*3),j=new Float32Array(U*3);for(let $=0;$<U;$++)Me[$*3]=fe[0][$].x,Me[$*3+1]=fe[0][$].y,Me[$*3+2]=fe[0][$].z,j[$*3]=1,j[$*3+1]=1,j[$*3+2]=1;he.setAttribute("position",new di(Me,3)),he.setAttribute("color",new di(j,3));const ne=new cv({size:.25,vertexColors:!0,transparent:!0,opacity:.95,sizeAttenuation:!0}),O=new f2(he,ne);O.scale.setScalar(Math.min(1,z.aspect/.8)),R.add(O);const W=()=>{M.current=requestAnimationFrame(W),d.current+=.01;const $=O.geometry.attributes.position.array,ce=O.geometry.attributes.color.array;if(c.current){h.current+=.015,h.current>=1&&(h.current=0,c.current=!1,l.current=(l.current+1)%r.current.length,v());const L=(l.current+1)%r.current.length,F=r.current[l.current],H=r.current[L],Y=g2(h.current);for(let ue=0;ue<F.length;ue++)$[ue*3]=F[ue].x+(H[ue].x-F[ue].x)*Y,$[ue*3+1]=F[ue].y+(H[ue].y-F[ue].y)*Y,$[ue*3+2]=F[ue].z+(H[ue].z-F[ue].z)*Y,L===r.current.length-1?(ce[ue*3]=1,ce[ue*3+1]=1-Y*.8,ce[ue*3+2]=1-Y*.8):l.current===r.current.length-1&&(ce[ue*3]=1,ce[ue*3+1]=.2+Y*.8,ce[ue*3+2]=.2+Y*.8);O.material.opacity=.95}else{const L=r.current[l.current];for(let F=0;F<L.length;F++){const H=Math.sin(d.current+F*.01)*.05;$[F*3]=L[F].x*(1+H),$[F*3+1]=L[F].y*(1+H),$[F*3+2]=L[F].z*(1+H)}}O.geometry.attributes.position.needsUpdate=!0,O.geometry.attributes.color.needsUpdate=!0,O.rotation.y+=.003,O.rotation.x=Math.sin(d.current*.3)*.1,q.render(R,z)};W();const J=()=>{!t.current||!i.current||(t.current.aspect=window.innerWidth/window.innerHeight,t.current.updateProjectionMatrix(),i.current.setSize(window.innerWidth,window.innerHeight),O.scale.setScalar(Math.min(1,t.current.aspect/.8)))};return window.addEventListener("resize",J),()=>{window.removeEventListener("resize",J),M.current&&cancelAnimationFrame(M.current),q.dispose(),he.dispose(),ne.dispose(),q.domElement.remove()}},[]);const v=()=>{m(["ATOM","FIXED GEAR","DEADLIFT","COFFEE","CODE","HEART"][l.current])},P=async()=>{if(!(c.current||g)){c.current=!0,h.current=0,T(null),x(!0);try{const R=await fetch("/api/generate-atom-insight?count=1");if(!R.ok)throw new Error(`Insight request failed with status ${R.status}`);const z=await R.json();if(z.success&&Array.isArray(z.insights)&&z.insights.length>0)b(z.insights[0]);else throw new Error("The insight service returned no content")}catch(R){console.error("Error generating Atom insight:",R),T("Could not generate an insight. Please try again.")}finally{x(!1)}}};return y.jsxs("div",{className:"w-full h-screen bg-[#0a0a0a] text-white overflow-hidden",children:[y.jsx("div",{ref:o,role:"img","aria-label":"Animated 3D particle forms",className:"absolute inset-0"}),y.jsxs("header",{className:"fixed top-0 left-0 right-0 z-10 flex items-start justify-between gap-4 px-6 py-5 sm:px-10",children:[y.jsxs("div",{children:[y.jsx("p",{className:"font-mono text-sm tracking-[0.3em] text-red-500",children:"ATOM / PARTICLE STUDY"}),y.jsx("p",{className:"mt-1 text-xs text-gray-400",children:"Procedural forms in Three.js · Claude-generated reflections"})]}),y.jsx("a",{href:"/",className:"shrink-0 rounded border border-white/20 px-3 py-2 text-sm text-gray-300 transition-colors hover:border-red-500 hover:text-white",children:"Portfolio"})]}),y.jsx("div",{className:"fixed bottom-40 sm:bottom-80 left-0 right-0 px-4 py-4 sm:px-10 sm:py-6 bg-black bg-opacity-92 border-t-2 border-b-2 border-red-600 z-10",style:{borderTopWidth:"3px",borderBottomWidth:"3px"},children:y.jsxs("div",{className:"flex justify-center items-center gap-5 sm:gap-10 flex-wrap",children:[y.jsxs("div",{"aria-live":"polite",className:"text-white text-lg font-bold tracking-widest",children:["Current: ",y.jsx("span",{className:"text-red-600",children:p})]}),y.jsx("button",{type:"button",onClick:P,disabled:g,className:"px-6 py-3 sm:px-10 sm:py-4 text-sm sm:text-lg font-bold uppercase tracking-widest bg-white text-black border-2 border-white rounded transition-all duration-300 hover:bg-red-600 hover:text-white hover:border-red-600 hover:shadow-lg disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed disabled:border-gray-600",style:{transition:"all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)"},onMouseEnter:R=>{g||(R.currentTarget.style.transform="scale(1.1)",R.currentTarget.style.boxShadow="0 0 30px rgba(255, 51, 51, 0.8), inset 0 0 20px rgba(255, 51, 51, 0.3)")},onMouseLeave:R=>{R.currentTarget.style.transform="scale(1)",R.currentTarget.style.boxShadow="none"},children:g?"GENERATING INSIGHT...":"MORPH + GENERATE INSIGHT"})]})}),y.jsx("div",{className:"fixed bottom-0 left-0 right-0 h-40 sm:h-80 px-4 py-4 sm:px-10 sm:py-8 bg-black bg-opacity-99 border-t-2 border-red-600 overflow-y-auto z-9",style:{borderTopWidth:"3px"},children:y.jsx("div",{className:"flex items-center justify-center h-full",children:g?y.jsx("div",{className:"text-red-600 text-center font-mono text-lg tracking-widest animate-pulse",children:"Generating insight..."}):A?y.jsx("div",{role:"status",className:"text-red-400 text-center font-mono text-sm tracking-wide",children:A}):S?y.jsxs("div",{className:"bg-gradient-to-br from-red-600 from-20% to-red-900 to-80% border-2 border-red-600 p-9 rounded text-center max-w-3xl",style:{animation:"slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",boxShadow:"0 0 20px rgba(255, 51, 51, 0.2), inset 0 0 10px rgba(255, 51, 51, 0.05)"},children:[y.jsxs("div",{className:"text-red-300 text-sm uppercase tracking-widest mb-4 font-bold opacity-95",children:["✦ ",S.category.replace(/_/g," ")," ✦"]}),y.jsxs("div",{className:"text-white text-xl italic font-light leading-relaxed",children:['"',S.text,'"']})]}):y.jsx("div",{className:"text-gray-500 text-center font-mono text-base tracking-wide",children:"Morph the particles to generate a Claude insight"})})}),y.jsx("style",{children:`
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
      `})]})};function g2(o){return o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2}function _2(){const o=[];for(let l=0;l<240;l++){const c=Math.cbrt(Math.random())*1.1,h=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1);o.push({x:c*Math.sin(d)*Math.cos(h),y:c*Math.sin(d)*Math.sin(h),z:c*Math.cos(d)})}const i=[4,7,10],r=[0,Math.PI/3,-Math.PI/3];return i.forEach((l,c)=>{const h=r[c];for(let d=0;d<420;d++){const p=d/420*Math.PI*2,m=(Math.random()-.5)*.12,g=Math.cos(p)*(l+m),x=Math.sin(p)*(l+m);o.push({x:g,y:x*Math.cos(h),z:x*Math.sin(h)})}}),o}function v2(){const o=[];for(let l=0;l<150;l++){const c=l/150*Math.PI*2;if(o.push({x:4+Math.cos(c)*3,y:-3+Math.sin(c)*3,z:(Math.random()-.5)*.5}),l%10===0)for(let h=0;h<15;h++){const d=h/15;o.push({x:4+Math.cos(c)*3*d,y:-3+Math.sin(c)*3*d,z:(Math.random()-.5)*.3})}}for(let l=0;l<150;l++){const c=l/150*Math.PI*2;if(o.push({x:-4+Math.cos(c)*3,y:-3+Math.sin(c)*3,z:(Math.random()-.5)*.5}),l%10===0)for(let h=0;h<15;h++){const d=h/15;o.push({x:-4+Math.cos(c)*3*d,y:-3+Math.sin(c)*3*d,z:(Math.random()-.5)*.3})}}[{x1:-4,y1:-3,x2:-2,y2:2},{x1:-2,y1:2,x2:4,y2:-3},{x1:-2,y1:2,x2:4,y2:2},{x1:4,y1:2,x2:4,y2:-3},{x1:-4,y1:-3,x2:0,y2:-3},{x1:0,y1:-3,x2:-2,y2:2}].forEach(l=>{for(let c=0;c<40;c++){const h=c/40;o.push({x:l.x1+(l.x2-l.x1)*h,y:l.y1+(l.y2-l.y1)*h,z:(Math.random()-.5)*.4})}});for(let l=0;l<30;l++){const c=l/30;o.push({x:4+(c-.5)*2,y:3,z:(Math.random()-.5)*.3})}for(let l=0;l<20;l++){const c=l/20;o.push({x:-2+(c-.5)*1,y:2.5,z:(Math.random()-.5)*.3})}return o}function x2(){const o=[];for(let i=0;i<80;i++){const r=i/80*Math.PI*2,l=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(r)*l,y:6+Math.sin(r)*l,z:(Math.random()-.5)*.6})}for(let i=0;i<30;i++){const r=i/30,c=(Math.random()-.5)*.8;o.push({x:c,y:5+r*.8,z:(Math.random()-.5)*.8})}for(let i=0;i<250;i++){const r=i/250,l=2+r*3.5;let c;r<.3?c=3.5:r<.6?c=3.2-(r-.3)*2:c=2.5;const h=(Math.random()-.5)*c,d=(Math.random()-.5)*1.8;o.push({x:h,y:l,z:d})}for(let i=0;i<50;i++){const l=(i<25?-1:1)*(.5+Math.random()*1.2);o.push({x:l,y:4.5+(Math.random()-.5)*.8,z:.5+Math.random()*.5})}for(let i=0;i<80;i++){const r=i/80,l=r<.5?.6+r*.8:.6,c=(Math.random()-.5)*l;o.push({x:-1.5-r*2.5+c*.5,y:5-r*2.5,z:c})}for(let i=0;i<80;i++){const r=i/80,l=r<.5?.6+r*.8:.6,c=(Math.random()-.5)*l;o.push({x:1.5+r*2.5+c*.5,y:5-r*2.5,z:c})}for(let i of[-1,1])for(let r=0;r<40;r++){const l=r/40,h=(Math.random()-.5)*.5;o.push({x:i*(4-l*.5)+h,y:2.5-l*.5,z:(Math.random()-.5)*.6})}for(let i=0;i<100;i++){const r=i/100,l=r<.5?1.2:.8,c=(Math.random()-.5)*l;o.push({x:-1-r*.3+c*.3,y:2-r*5,z:c})}for(let i=0;i<100;i++){const r=i/100,l=r<.5?1.2:.8,c=(Math.random()-.5)*l;o.push({x:1+r*.3+c*.3,y:2-r*5,z:c})}for(let i=0;i<150;i++){const r=i/150,c=(Math.random()-.5)*.3;o.push({x:-5.5+r*11,y:1.8+c,z:(Math.random()-.5)*.3})}for(let i of[-5,5]){for(let r=0;r<100;r++){const l=r/100*Math.PI*2,c=Math.sqrt(Math.random())*1.5;o.push({x:i+Math.cos(l)*c*.4,y:1.8+Math.sin(l)*c,z:(Math.random()-.5)*1.2})}for(let r=1;r<=2;r++)for(let l=0;l<60;l++){const c=l/60*Math.PI*2,h=Math.sqrt(Math.random())*1.4;o.push({x:i+(i>0?.3:-.3)*r+Math.cos(c)*h*.4,y:1.8+Math.sin(c)*h,z:(Math.random()-.5)*1})}}return o}function y2(){const o=[];for(let l=0;l<80;l++){const c=l/80*Math.PI*2,h=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(c)*h,y:5+Math.sin(c)*h,z:(Math.random()-.5)*.6})}for(let l=0;l<200;l++){const c=l/200,h=1+c*3.5,d=2+Math.sin(c*Math.PI)*1.5,p=(Math.random()-.5)*d;o.push({x:p,y:h,z:(Math.random()-.5)*1.5})}for(let l=0;l<50;l++){const c=l/50;o.push({x:-1.5-c*1.5,y:4-c*.5,z:(Math.random()-.5)*.5})}for(let l=0;l<50;l++){const c=l/50;o.push({x:1.5,y:4-c*2,z:(Math.random()-.5)*.5})}const i=-3,r=3.5;for(let l=0;l<80;l++){const h=l/80*Math.PI*2,d=.6,p=Math.random()*1;o.push({x:i+Math.cos(h)*d,y:r+p-.5,z:Math.sin(h)*d})}for(let l=0;l<30;l++){const c=l/30,h=Math.PI+c*Math.PI;o.push({x:i+.6+Math.cos(h)*.4,y:r+Math.sin(h)*.4,z:0})}for(let l=0;l<40;l++){const c=(Math.random()-.5)*.5,h=Math.random()*2;o.push({x:i+c,y:r+.5+h,z:(Math.random()-.5)*.3})}return o}function S2(){const o=[];for(let h=0;h<80;h++){const d=h/80*Math.PI*2,p=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(d)*p,y:3+Math.sin(d)*p,z:(Math.random()-.5)*.6})}for(let h=0;h<20;h++){const d=h/20;o.push({x:(Math.random()-.5)*.5,y:2+d,z:(Math.random()-.5)*.4})}for(let h=0;h<120;h++){const d=h/120,p=-1+d*3,m=1.8-Math.abs(d-.5)*.5,g=(Math.random()-.5)*m;o.push({x:g,y:p,z:(Math.random()-.5)*1})}for(let h=0;h<60;h++){const d=h/60;o.push({x:-.8-d*2,y:2-d*2.5,z:d*2+(Math.random()-.5)*.4})}for(let h=0;h<60;h++){const d=h/60;o.push({x:.8+d*2,y:2-d*2.5,z:d*2+(Math.random()-.5)*.4})}for(let h of[-2.5,2.5])for(let d=0;d<30;d++)o.push({x:h+(Math.random()-.5)*.6,y:-.5,z:2+(Math.random()-.5)*.3});for(let h=0;h<200;h++){const d=-7+Math.random()*14,p=0+Math.random()*4;o.push({x:d,y:-1,z:p})}for(let h=0;h<80;h++){const d=h/80;o.push({x:-7+d*14,y:-1,z:0}),o.push({x:-7+d*14,y:-1,z:4})}for(let h=0;h<200;h++){const d=Math.floor(h/40),m=-4+h%40/40*8,g=0+d/5*4,x=-2-d/5*2;o.push({x:m,y:g,z:x+(Math.random()-.5)*.2})}for(let h=0;h<60;h++){const d=h/60;o.push({x:-4+d*8,y:4,z:-2.1}),o.push({x:-4+d*8,y:0,z:-.1}),o.push({x:-4,y:d*4,z:-1-d}),o.push({x:4,y:d*4,z:-1-d})}for(let h=0;h<180;h++){const d=Math.floor(h/45),m=-4.5+h%45/45*9,g=.5+d/4*3;o.push({x:m,y:-.8,z:g})}for(let h=0;h<100;h++)o.push({x:-4+Math.random()*8,y:-.75,z:1+Math.random()*2.5});for(let h=0;h<40;h++){const d=-1+(Math.random()-.5)*2,p=3+(Math.random()-.5)*.8;o.push({x:d,y:-.8,z:p})}const i=8;for(let h=0;h<i;h++){const d=.5+h*.4,p=20+Math.random()*20;for(let m=0;m<p;m++)o.push({x:-3.5+m*.15,y:d,z:-1.05-h*.15})}const r=6,l=-.5,c=2;for(let h=0;h<60;h++){const d=h/60*Math.PI*2,p=.4,m=Math.random()*.8;o.push({x:r+Math.cos(d)*p,y:l+m,z:c+Math.sin(d)*p})}return o}function M2(){const o=[];for(let r=0;r<50;r++){const l=(r/50-.5)*8,c=1-Math.abs(l)/10;for(let h=0;h<80;h++){const d=h/80*Math.PI*2,p=16*Math.pow(Math.sin(d),3)*c,m=(13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d))*c;o.push({x:p*.4,y:m*.4-1,z:l})}}return o}const b2=({isOpen:o,onClose:t,onOpenTechStack:i,onPlayNameAudio:r})=>o?y.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm about-modal-overlay",onClick:t,children:y.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:l=>l.stopPropagation(),children:y.jsxs("div",{className:"about-modal-window bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden max-h-[90vh]",children:[y.jsxs("div",{className:"about-modal-header flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a] sticky top-0 z-10 flex-shrink-0",children:[y.jsx("p",{className:"about-modal-title",children:"About Ayana"}),y.jsx("button",{onClick:t,"aria-label":"Close about dialog",className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white flex-shrink-0",children:y.jsx(zo,{size:20})})]}),y.jsxs("div",{className:"about-modal-body p-4 md:p-8 space-y-6 md:space-y-12 bg-[#0a0a0a] overflow-y-auto custom-scrollbar flex-1",children:[y.jsxs("div",{children:[y.jsxs("h3",{className:"text-lg md:text-xl font-bold mb-2 text-white",children:["I'm ajena (/ə ˈjenə/)",y.jsx("button",{onClick:r,className:"inline-flex mx-2 align-middle p-1.5 bg-white/10 rounded-full hover:bg-cyan-500/20 text-cyan-400 transition-colors flex-shrink-0",children:y.jsx(E_,{size:16})}),y.jsx("span",{className:"block md:inline",children:", a Production Engineer based at the intersection of hardware and software."})]}),y.jsx("p",{className:"text-sm md:text-base text-gray-400 leading-relaxed",children:"My work focuses on making complex technology accessible through storytelling and interactive media. My journey in tech is fueled by curiosity, creativity, and a relentless pursuit of knowledge. I'm a passionate technologist driven by the desire to build meaningful connections and foster innovation within developer communities."})]}),y.jsxs("div",{children:[y.jsx("h4",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4",children:"Tech Stack"}),y.jsxs("div",{className:"flex flex-wrap gap-2",children:[["Python","Java","React","AWS","Docker","Kubernetes","Terraform","GitHub Actions","PostgreSQL","AI/ML"].map(l=>y.jsx("span",{className:"px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm font-medium text-gray-300",children:l},l)),y.jsx("button",{onClick:i,className:"px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs md:text-sm font-bold text-cyan-400 hover:bg-cyan-500/20 transition-colors",children:"+ View All"})]})]}),y.jsxs("div",{children:[y.jsx("h4",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-2",children:"DevRel & Sponsorships"}),y.jsx("p",{className:"text-sm md:text-base text-gray-400 leading-relaxed mb-6",children:"I partner with innovative dev tools, API platforms, and open-source projects to create technical content that drives adoption. From SDK walkthroughs to infrastructure deep-dives, I help developers build the future."}),y.jsxs("div",{className:"flex flex-col md:flex-row gap-4",children:[y.jsxs("a",{href:"mailto:collab@ajenaration.com?subject=Media%20Kit%20Request&body=Hi%20Ayana%2C%0A%0AI%27d%20like%20to%20request%20your%20media%20kit!%0A%0AThank%20you%2C",className:"flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all w-full md:w-auto text-sm",children:[y.jsx(Hd,{size:18})," Download Media Kit"]}),y.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all w-full md:w-auto text-sm",children:[y.jsx(Oo,{size:18})," Email Me"]})]})]})]})]})})}):null,E2=({isOpen:o,onClose:t,terminalInput:i,setTerminalInput:r})=>o?y.jsx("div",{className:"fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm tech-stack-modal-overlay",onClick:t,children:y.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:l=>l.stopPropagation(),children:y.jsxs("div",{className:"tech-stack-modal-window bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[y.jsxs("div",{className:"tech-stack-modal-header flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a] sticky top-0 z-10",children:[y.jsx("div",{className:"flex items-center gap-4 flex-1",children:y.jsxs("div",{className:"font-mono text-xs md:text-sm flex items-center gap-2 flex-1 min-w-0",children:[y.jsx("span",{className:"tech-stack-modal-prompt",children:"~/tech-stack $"}),y.jsx("input",{type:"text",value:i,onChange:l=>r(l.target.value),onKeyDown:l=>{l.key==="Enter"&&i.trim()==="cd .."&&(r(""),t())},className:"tech-stack-modal-input bg-transparent border-none outline-none flex-1 focus:ring-0 min-w-0",placeholder:"type 'cd ..' to go back",autoFocus:!0})]})}),y.jsx("div",{className:"flex items-center gap-2 flex-shrink-0 ml-2",children:y.jsxs("button",{onClick:()=>{r(""),t()},className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-400 hover:text-white transition-colors",children:[y.jsx(Lc,{size:14})," Back"]})})]}),y.jsx("div",{className:"tech-stack-modal-body p-6 md:p-8 space-y-8 bg-[#0a0a0a] max-h-[calc(90vh-80px)] overflow-y-auto custom-scrollbar",children:Object.entries(R_).map(([l,c])=>y.jsxs("div",{children:[y.jsx("h3",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4",children:l}),y.jsx("div",{className:"flex flex-wrap gap-2 md:gap-3",children:c.map(h=>y.jsx("span",{className:"px-3 md:px-4 py-1.5 md:py-2 bg-white/5 border border-white/10 rounded-lg text-xs md:text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors",children:h},h))})]},l))})]})})}):null,T2=({isOpen:o,onClose:t})=>{const[i,r]=Je.useState(!1);return o?y.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm resume-modal-overlay",onClick:t,children:y.jsx("div",{className:"relative w-full max-w-5xl h-[85vh]",onClick:l=>l.stopPropagation(),children:y.jsxs("div",{className:"resume-modal-window bg-[#0a0a0a] w-full h-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[y.jsxs("div",{className:"resume-modal-header flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a]",children:[y.jsx("p",{className:"resume-modal-title",children:"Résumé & contact"}),y.jsxs("div",{className:"flex items-center gap-4",children:[y.jsxs("a",{href:"/ayana-n-resume.pdf",download:!0,className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors",children:[y.jsx(Hd,{size:14})," Download PDF"]}),y.jsxs("button",{onClick:()=>{navigator.clipboard.writeText("work@ajenaration.com"),r(!0),setTimeout(()=>r(!1),2e3)},className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors",children:[i?y.jsx(Zy,{size:14}):y.jsx(rS,{size:14}),i?"Copied!":"Copy Email"]}),y.jsx("button",{onClick:t,className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white",children:y.jsx(zo,{size:20})})]})]}),y.jsx("div",{className:"resume-modal-body flex-1 bg-[#1a1a1a] p-1 overflow-hidden",children:y.jsx("iframe",{src:"/ayana-n-resume.pdf",className:"w-full h-full rounded-lg bg-white",title:"Resume PDF"})})]})})}):null},A2=({project:o,isOpen:t,onClose:i})=>!t||!o?null:y.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm project-detail-modal-overlay",onClick:i,children:y.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:r=>r.stopPropagation(),children:y.jsxs("div",{className:"project-detail-modal-window bg-[#0a0a0a] w-full rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]",children:[y.jsx("button",{onClick:i,"aria-label":"Close project details",className:"absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white",children:y.jsx(zo,{size:24})}),y.jsxs("div",{className:"project-detail-modal-image relative w-full h-48 overflow-hidden flex-shrink-0",children:[y.jsx("img",{src:o.image,alt:o.title,className:"w-full h-full object-cover"}),y.jsx("div",{className:"project-detail-modal-image-gradient absolute inset-0"})]}),y.jsxs("div",{className:"p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1",children:[y.jsxs("div",{children:[y.jsx("h1",{className:"text-4xl font-bold mb-4",children:o.title}),y.jsx("p",{className:"text-lg text-gray-300 leading-relaxed",children:o.description})]}),y.jsxs("div",{children:[y.jsx("h2",{className:"text-xl font-bold text-cyan-400 mb-4",children:"Technologies Used"}),y.jsx("div",{className:"flex flex-wrap gap-3",children:o.tags.map(r=>y.jsxs("span",{className:"px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors flex items-center gap-2",children:[y.jsx(LS,{size:14}),r]},r))})]}),y.jsxs("div",{className:"pt-6 border-t border-white/10",children:[y.jsx("h2",{className:"text-xl font-bold text-cyan-400 mb-4",children:"Explore Project"}),y.jsxs("div",{className:"flex flex-wrap gap-3",children:[o.link&&y.jsxs("a",{href:o.link,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all",children:[y.jsx(b_,{size:20})," View Repository"]}),o.demoUrl&&y.jsxs("a",{href:o.demoUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all",children:[y.jsx(Gd,{size:20})," Open Interactive Demo"]}),!o.link&&!o.demoUrl&&y.jsx("p",{className:"text-gray-400",children:"No public repository or demo is available for this project."})]})]})]})]})})}),w2=({post:o,isOpen:t,onClose:i})=>!t||!o?null:y.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm blog-detail-modal-overlay",onClick:i,children:y.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:r=>r.stopPropagation(),children:y.jsxs("div",{className:"blog-detail-modal-window bg-[#0a0a0a] w-full rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]",children:[y.jsx("button",{onClick:i,className:"absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white",children:y.jsx(zo,{size:24})}),y.jsx("div",{className:"blog-detail-modal-header p-8 border-b border-white/10 flex-shrink-0",children:y.jsxs("div",{className:"space-y-4",children:[y.jsxs("div",{className:"flex flex-wrap gap-4 text-sm text-gray-400",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx(Xy,{size:16,className:"text-cyan-400"}),o.date]}),y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx(nS,{size:16,className:"text-cyan-400"}),o.readTime]}),y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx(zS,{size:16,className:"text-cyan-400"}),o.platform]})]}),y.jsx("h1",{className:"text-4xl font-bold leading-tight",children:o.title}),y.jsx("p",{className:"text-lg text-gray-300 leading-relaxed",children:o.excerpt})]})}),y.jsxs("div",{className:"p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1",children:[y.jsxs("section",{className:"space-y-4",children:[y.jsx("h2",{className:"text-2xl font-bold text-cyan-400",children:"Key Insights"}),y.jsxs("div",{className:"space-y-4 text-gray-300 leading-relaxed",children:[y.jsx("p",{children:"This article explores important aspects of modern development and technology trends. Whether you're a seasoned engineer or just starting your journey, there are valuable takeaways here."}),y.jsx("p",{children:"Throughout this piece, we delve into practical applications, real-world challenges, and innovative solutions that can help you stay ahead in the rapidly evolving tech landscape."}),y.jsx("p",{children:"The intersection of technology and human creativity is where the most exciting innovations happen. This article attempts to bridge that gap and provide actionable insights."})]})]}),y.jsxs("section",{className:"space-y-4",children:[y.jsx("h2",{className:"text-2xl font-bold text-cyan-400",children:"Topics Covered"}),y.jsxs("ul",{className:"space-y-3 text-gray-300",children:[y.jsxs("li",{className:"flex gap-3",children:[y.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),y.jsx("span",{children:"Understanding the fundamentals and core concepts"})]}),y.jsxs("li",{className:"flex gap-3",children:[y.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),y.jsx("span",{children:"Practical implementation strategies and best practices"})]}),y.jsxs("li",{className:"flex gap-3",children:[y.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),y.jsx("span",{children:"Real-world case studies and use cases"})]}),y.jsxs("li",{className:"flex gap-3",children:[y.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),y.jsx("span",{children:"Future trends and emerging technologies"})]}),y.jsxs("li",{className:"flex gap-3",children:[y.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),y.jsx("span",{children:"Resources and tools for further learning"})]})]})]}),y.jsxs("section",{className:"space-y-4 p-6 bg-white/5 border border-white/10 rounded-lg",children:[y.jsx("h2",{className:"text-xl font-bold text-cyan-400",children:"Main Takeaway"}),y.jsx("p",{className:"text-gray-300 leading-relaxed",children:"The key to success in technology is continuous learning and adaptation. By understanding these concepts and applying them thoughtfully to your projects, you can build more robust, scalable, and user-friendly solutions."})]}),y.jsx("div",{className:"pt-6 border-t border-white/10",children:y.jsxs("a",{href:o.url||"#",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all",children:[y.jsx(Gd,{size:20}),"Read Full Article on ",o.platform]})})]})]})})}),R2=()=>{const{getInitialView:o,navigateTo:t}=Va(),[i,r]=Je.useState(o()),[l,c]=Je.useState(!1),[h,d]=Je.useState(!1),[p,m]=Je.useState(!1),[g,x]=Je.useState(null),[S,b]=Je.useState(null),[A,T]=Je.useState("");Je.useEffect(()=>{const P=()=>{r(o())};return window.addEventListener("popstate",P),()=>window.removeEventListener("popstate",P)},[o]);const M=P=>{r(P),t(P)},v=()=>{new Audio(C_).play()};return y.jsxs("div",{className:i==="atom"?"site-shell min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-cyan-500 selection:text-white":"site-shell editorial-home min-h-screen",children:[i==="atom"?y.jsx(m2,{}):y.jsx(y.Fragment,{children:y.jsxs("div",{className:"relative z-10",children:[y.jsx(FS,{currentView:i,onOpenResume:()=>m(!0)}),i==="home"&&y.jsx(ZS,{onOpenAboutModal:()=>c(!0),onOpenProjectDetail:x,onOpenBlogDetail:b}),i==="about"&&y.jsx(KS,{onNavigate:M}),i==="work"&&y.jsx($S,{onOpenProjectDetail:x,onOpenBlogDetail:b}),i==="sponsorship"&&y.jsx(JS,{onNavigate:M}),i==="resources"&&y.jsx(tM,{}),y.jsx(HS,{})]})}),y.jsx(b2,{isOpen:l,onClose:()=>c(!1),onOpenTechStack:()=>{c(!1),d(!0)},onPlayNameAudio:v}),y.jsx(E2,{isOpen:h,onClose:()=>{d(!1),c(!0)},terminalInput:A,setTerminalInput:T}),y.jsx(T2,{isOpen:p,onClose:()=>m(!1)}),y.jsx(A2,{project:g,isOpen:!!g,onClose:()=>x(null)}),y.jsx(w2,{post:S,isOpen:!!S,onClose:()=>b(null)})]})};Ay.createRoot(document.getElementById("root")).render(y.jsx(v_.StrictMode,{children:y.jsx(R2,{})}));
