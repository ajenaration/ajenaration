(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function gv(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Ff={exports:{}},Mo={};var C0;function py(){if(C0)return Mo;C0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return Mo.Fragment=t,Mo.jsx=i,Mo.jsxs=i,Mo}var N0;function my(){return N0||(N0=1,Ff.exports=py()),Ff.exports}var M=my(),Hf={exports:{}},tt={};var D0;function gy(){if(D0)return tt;D0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),S=Symbol.iterator;function b(D){return D===null||typeof D!="object"?null:(D=S&&D[S]||D["@@iterator"],typeof D=="function"?D:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,y={};function g(D,F,H){this.props=D,this.context=F,this.refs=y,this.updater=H||A}g.prototype.isReactComponent={},g.prototype.setState=function(D,F){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,F,"setState")},g.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function z(){}z.prototype=g.prototype;function R(D,F,H){this.props=D,this.context=F,this.refs=y,this.updater=H||A}var P=R.prototype=new z;P.constructor=R,E(P,g.prototype),P.isPureReactComponent=!0;var q=Array.isArray;function G(){}var B={H:null,A:null,T:null,S:null},ge=Object.prototype.hasOwnProperty;function N(D,F,H){var Y=H.ref;return{$$typeof:o,type:D,key:F,ref:Y!==void 0?Y:null,props:H}}function U(D,F){return N(D.type,F,D.props)}function fe(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function he(D){var F={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(H){return F[H]})}var Me=/\/+/g;function j(D,F){return typeof D=="object"&&D!==null&&D.key!=null?he(""+D.key):F.toString(36)}function ne(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(G,G):(D.status="pending",D.then(function(F){D.status==="pending"&&(D.status="fulfilled",D.value=F)},function(F){D.status==="pending"&&(D.status="rejected",D.reason=F)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function O(D,F,H,Y,ue){var Se=typeof D;(Se==="undefined"||Se==="boolean")&&(D=null);var be=!1;if(D===null)be=!0;else switch(Se){case"bigint":case"string":case"number":be=!0;break;case"object":switch(D.$$typeof){case o:case t:be=!0;break;case v:return be=D._init,O(be(D._payload),F,H,Y,ue)}}if(be)return ue=ue(D),be=Y===""?"."+j(D,0):Y,q(ue)?(H="",be!=null&&(H=be.replace(Me,"$&/")+"/"),O(ue,F,H,"",function(We){return We})):ue!=null&&(fe(ue)&&(ue=U(ue,H+(ue.key==null||D&&D.key===ue.key?"":(""+ue.key).replace(Me,"$&/")+"/")+be)),F.push(ue)),1;be=0;var Fe=Y===""?".":Y+":";if(q(D))for(var Oe=0;Oe<D.length;Oe++)Y=D[Oe],Se=Fe+j(Y,Oe),be+=O(Y,F,H,Se,ue);else if(Oe=b(D),typeof Oe=="function")for(D=Oe.call(D),Oe=0;!(Y=D.next()).done;)Y=Y.value,Se=Fe+j(Y,Oe++),be+=O(Y,F,H,Se,ue);else if(Se==="object"){if(typeof D.then=="function")return O(ne(D),F,H,Y,ue);throw F=String(D),Error("Objects are not valid as a React child (found: "+(F==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":F)+"). If you meant to render a collection of children, use an array instead.")}return be}function W(D,F,H){if(D==null)return D;var Y=[],ue=0;return O(D,Y,"","",function(Se){return F.call(H,Se,ue++)}),Y}function $(D){if(D._status===-1){var F=D._result;F=F(),F.then(function(H){(D._status===0||D._status===-1)&&(D._status=1,D._result=H)},function(H){(D._status===0||D._status===-1)&&(D._status=2,D._result=H)}),D._status===-1&&(D._status=0,D._result=F)}if(D._status===1)return D._result.default;throw D._result}var J=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var F=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(F))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)},ce={map:W,forEach:function(D,F,H){W(D,function(){F.apply(this,arguments)},H)},count:function(D){var F=0;return W(D,function(){F++}),F},toArray:function(D){return W(D,function(F){return F})||[]},only:function(D){if(!fe(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return tt.Activity=x,tt.Children=ce,tt.Component=g,tt.Fragment=i,tt.Profiler=l,tt.PureComponent=R,tt.StrictMode=s,tt.Suspense=m,tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,tt.__COMPILER_RUNTIME={__proto__:null,c:function(D){return B.H.useMemoCache(D)}},tt.cache=function(D){return function(){return D.apply(null,arguments)}},tt.cacheSignal=function(){return null},tt.cloneElement=function(D,F,H){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var Y=E({},D.props),ue=D.key;if(F!=null)for(Se in F.key!==void 0&&(ue=""+F.key),F)!ge.call(F,Se)||Se==="key"||Se==="__self"||Se==="__source"||Se==="ref"&&F.ref===void 0||(Y[Se]=F[Se]);var Se=arguments.length-2;if(Se===1)Y.children=H;else if(1<Se){for(var be=Array(Se),Fe=0;Fe<Se;Fe++)be[Fe]=arguments[Fe+2];Y.children=be}return N(D.type,ue,Y)},tt.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:c,_context:D},D},tt.createElement=function(D,F,H){var Y,ue={},Se=null;if(F!=null)for(Y in F.key!==void 0&&(Se=""+F.key),F)ge.call(F,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(ue[Y]=F[Y]);var be=arguments.length-2;if(be===1)ue.children=H;else if(1<be){for(var Fe=Array(be),Oe=0;Oe<be;Oe++)Fe[Oe]=arguments[Oe+2];ue.children=Fe}if(D&&D.defaultProps)for(Y in be=D.defaultProps,be)ue[Y]===void 0&&(ue[Y]=be[Y]);return N(D,Se,ue)},tt.createRef=function(){return{current:null}},tt.forwardRef=function(D){return{$$typeof:d,render:D}},tt.isValidElement=fe,tt.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:$}},tt.memo=function(D,F){return{$$typeof:p,type:D,compare:F===void 0?null:F}},tt.startTransition=function(D){var F=B.T,H={};B.T=H;try{var Y=D(),ue=B.S;ue!==null&&ue(H,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(G,J)}catch(Se){J(Se)}finally{F!==null&&H.types!==null&&(F.types=H.types),B.T=F}},tt.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},tt.use=function(D){return B.H.use(D)},tt.useActionState=function(D,F,H){return B.H.useActionState(D,F,H)},tt.useCallback=function(D,F){return B.H.useCallback(D,F)},tt.useContext=function(D){return B.H.useContext(D)},tt.useDebugValue=function(){},tt.useDeferredValue=function(D,F){return B.H.useDeferredValue(D,F)},tt.useEffect=function(D,F){return B.H.useEffect(D,F)},tt.useEffectEvent=function(D){return B.H.useEffectEvent(D)},tt.useId=function(){return B.H.useId()},tt.useImperativeHandle=function(D,F,H){return B.H.useImperativeHandle(D,F,H)},tt.useInsertionEffect=function(D,F){return B.H.useInsertionEffect(D,F)},tt.useLayoutEffect=function(D,F){return B.H.useLayoutEffect(D,F)},tt.useMemo=function(D,F){return B.H.useMemo(D,F)},tt.useOptimistic=function(D,F){return B.H.useOptimistic(D,F)},tt.useReducer=function(D,F,H){return B.H.useReducer(D,F,H)},tt.useRef=function(D){return B.H.useRef(D)},tt.useState=function(D){return B.H.useState(D)},tt.useSyncExternalStore=function(D,F,H){return B.H.useSyncExternalStore(D,F,H)},tt.useTransition=function(){return B.H.useTransition()},tt.version="19.2.4",tt}var L0;function Pd(){return L0||(L0=1,Hf.exports=gy()),Hf.exports}var at=Pd();const vv=gv(at);var Gf={exports:{}},bo={},Vf={exports:{}},kf={};var U0;function vy(){return U0||(U0=1,(function(o){function t(O,W){var $=O.length;O.push(W);e:for(;0<$;){var J=$-1>>>1,ce=O[J];if(0<l(ce,W))O[J]=W,O[$]=ce,$=J;else break e}}function i(O){return O.length===0?null:O[0]}function s(O){if(O.length===0)return null;var W=O[0],$=O.pop();if($!==W){O[0]=$;e:for(var J=0,ce=O.length,D=ce>>>1;J<D;){var F=2*(J+1)-1,H=O[F],Y=F+1,ue=O[Y];if(0>l(H,$))Y<ce&&0>l(ue,H)?(O[J]=ue,O[Y]=$,J=Y):(O[J]=H,O[F]=$,J=F);else if(Y<ce&&0>l(ue,$))O[J]=ue,O[Y]=$,J=Y;else break e}}return W}function l(O,W){var $=O.sortIndex-W.sortIndex;return $!==0?$:O.id-W.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],v=1,x=null,S=3,b=!1,A=!1,E=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function P(O){for(var W=i(p);W!==null;){if(W.callback===null)s(p);else if(W.startTime<=O)s(p),W.sortIndex=W.expirationTime,t(m,W);else break;W=i(p)}}function q(O){if(E=!1,P(O),!A)if(i(m)!==null)A=!0,G||(G=!0,he());else{var W=i(p);W!==null&&ne(q,W.startTime-O)}}var G=!1,B=-1,ge=5,N=-1;function U(){return y?!0:!(o.unstable_now()-N<ge)}function fe(){if(y=!1,G){var O=o.unstable_now();N=O;var W=!0;try{e:{A=!1,E&&(E=!1,z(B),B=-1),b=!0;var $=S;try{t:{for(P(O),x=i(m);x!==null&&!(x.expirationTime>O&&U());){var J=x.callback;if(typeof J=="function"){x.callback=null,S=x.priorityLevel;var ce=J(x.expirationTime<=O);if(O=o.unstable_now(),typeof ce=="function"){x.callback=ce,P(O),W=!0;break t}x===i(m)&&s(m),P(O)}else s(m);x=i(m)}if(x!==null)W=!0;else{var D=i(p);D!==null&&ne(q,D.startTime-O),W=!1}}break e}finally{x=null,S=$,b=!1}W=void 0}}finally{W?he():G=!1}}}var he;if(typeof R=="function")he=function(){R(fe)};else if(typeof MessageChannel<"u"){var Me=new MessageChannel,j=Me.port2;Me.port1.onmessage=fe,he=function(){j.postMessage(null)}}else he=function(){g(fe,0)};function ne(O,W){B=g(function(){O(o.unstable_now())},W)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(O){O.callback=null},o.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ge=0<O?Math.floor(1e3/O):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(O){switch(S){case 1:case 2:case 3:var W=3;break;default:W=S}var $=S;S=W;try{return O()}finally{S=$}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(O,W){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var $=S;S=O;try{return W()}finally{S=$}},o.unstable_scheduleCallback=function(O,W,$){var J=o.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?J+$:J):$=J,O){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=$+ce,O={id:v++,callback:W,priorityLevel:O,startTime:$,expirationTime:ce,sortIndex:-1},$>J?(O.sortIndex=$,t(p,O),i(m)===null&&O===i(p)&&(E?(z(B),B=-1):E=!0,ne(q,$-J))):(O.sortIndex=ce,t(m,O),A||b||(A=!0,G||(G=!0,he()))),O},o.unstable_shouldYield=U,o.unstable_wrapCallback=function(O){var W=S;return function(){var $=S;S=W;try{return O.apply(this,arguments)}finally{S=$}}}})(kf)),kf}var O0;function _y(){return O0||(O0=1,Vf.exports=vy()),Vf.exports}var jf={exports:{}},En={};var z0;function xy(){if(z0)return En;z0=1;var o=Pd();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,v){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:""+x,children:m,containerInfo:p,implementation:v}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return En.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,En.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,v)},En.flushSync=function(m){var p=h.T,v=s.p;try{if(h.T=null,s.p=2,m)return m()}finally{h.T=p,s.p=v,s.d.f()}},En.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},En.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},En.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,x=d(v,p.crossOrigin),S=typeof p.integrity=="string"?p.integrity:void 0,b=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:x,integrity:S,fetchPriority:b}):v==="script"&&s.d.X(m,{crossOrigin:x,integrity:S,fetchPriority:b,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},En.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=d(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},En.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,x=d(v,p.crossOrigin);s.d.L(m,v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},En.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=d(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},En.requestFormReset=function(m){s.d.r(m)},En.unstable_batchedUpdates=function(m,p){return m(p)},En.useFormState=function(m,p,v){return h.H.useFormState(m,p,v)},En.useFormStatus=function(){return h.H.useHostTransitionStatus()},En.version="19.2.4",En}var P0;function yy(){if(P0)return jf.exports;P0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),jf.exports=xy(),jf.exports}var B0;function Sy(){if(B0)return bo;B0=1;var o=_y(),t=Pd(),i=yy();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),e;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,T=u.child;T;){if(T===a){_=!0,a=u,r=f;break}if(T===r){_=!0,r=u,a=f;break}T=T.sibling}if(!_){for(T=f.child;T;){if(T===a){_=!0,a=f,r=u;break}if(T===r){_=!0,r=f,a=u;break}T=T.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}var x=Object.assign,S=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),R=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),U=Symbol.for("react.memo_cache_sentinel"),fe=Symbol.iterator;function he(e){return e===null||typeof e!="object"?null:(e=fe&&e[fe]||e["@@iterator"],typeof e=="function"?e:null)}var Me=Symbol.for("react.client.reference");function j(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Me?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case E:return"Fragment";case g:return"Profiler";case y:return"StrictMode";case q:return"Suspense";case G:return"SuspenseList";case N:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case A:return"Portal";case R:return e.displayName||"Context";case z:return(e._context.displayName||"Context")+".Consumer";case P:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return n=e.displayName||null,n!==null?n:j(e.type)||"Memo";case ge:n=e._payload,e=e._init;try{return j(e(n))}catch{}}return null}var ne=Array.isArray,O=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$={pending:!1,data:null,method:null,action:null},J=[],ce=-1;function D(e){return{current:e}}function F(e){0>ce||(e.current=J[ce],J[ce]=null,ce--)}function H(e,n){ce++,J[ce]=e.current,e.current=n}var Y=D(null),ue=D(null),Se=D(null),be=D(null);function Fe(e,n){switch(H(Se,n),H(ue,e),H(Y,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Jm(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Jm(n),e=$m(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}F(Y),H(Y,e)}function Oe(){F(Y),F(ue),F(Se)}function We(e){e.memoizedState!==null&&H(be,e);var n=Y.current,a=$m(n,e.type);n!==a&&(H(ue,e),H(Y,a))}function ft(e){ue.current===e&&(F(Y),F(ue)),be.current===e&&(F(be),_o._currentValue=$)}var ie,dn;function He(e){if(ie===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ie=n&&n[1]||"",dn=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ie+e+dn}var Je=!1;function Be(e,n){if(!e||Je)return"";Je=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var me=function(){throw Error()};if(Object.defineProperty(me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(me,[])}catch(le){var te=le}Reflect.construct(e,[],me)}else{try{me.call()}catch(le){te=le}e.call(me.prototype)}}else{try{throw Error()}catch(le){te=le}(me=e())&&typeof me.catch=="function"&&me.catch(function(){})}}catch(le){if(le&&te&&typeof le.stack=="string")return[le.stack,te.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],T=f[1];if(_&&T){var I=_.split(`
`),Q=T.split(`
`);for(u=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(r===I.length||u===Q.length)for(r=I.length-1,u=Q.length-1;1<=r&&0<=u&&I[r]!==Q[u];)u--;for(;1<=r&&0<=u;r--,u--)if(I[r]!==Q[u]){if(r!==1||u!==1)do if(r--,u--,0>u||I[r]!==Q[u]){var de=`
`+I[r].replace(" at new "," at ");return e.displayName&&de.includes("<anonymous>")&&(de=de.replace("<anonymous>",e.displayName)),de}while(1<=r&&0<=u);break}}}finally{Je=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?He(a):""}function Ft(e,n){switch(e.tag){case 26:case 27:case 5:return He(e.type);case 16:return He("Lazy");case 13:return e.child!==n&&n!==null?He("Suspense Fallback"):He("Suspense");case 19:return He("SuspenseList");case 0:case 15:return Be(e.type,!1);case 11:return Be(e.type.render,!1);case 1:return Be(e.type,!0);case 31:return He("Activity");default:return""}}function nt(e){try{var n="",a=null;do n+=Ft(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var L=Object.prototype.hasOwnProperty,w=o.unstable_scheduleCallback,se=o.unstable_cancelCallback,ye=o.unstable_shouldYield,xe=o.unstable_requestPaint,ve=o.unstable_now,Ge=o.unstable_getCurrentPriorityLevel,Re=o.unstable_ImmediatePriority,Ue=o.unstable_UserBlockingPriority,qe=o.unstable_NormalPriority,st=o.unstable_LowPriority,_e=o.unstable_IdlePriority,Et=o.log,ut=o.unstable_setDisableYieldValue,Qe=null,De=null;function Ne(e){if(typeof Et=="function"&&ut(e),De&&typeof De.setStrictMode=="function")try{De.setStrictMode(Qe,e)}catch{}}var je=Math.clz32?Math.clz32:ot,yt=Math.log,kt=Math.LN2;function ot(e){return e>>>=0,e===0?32:31-(yt(e)/kt|0)|0}var Ee=256,V=262144,we=4194304;function Te(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ze(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var T=r&134217727;return T!==0?(r=T&~f,r!==0?u=Te(r):(_&=T,_!==0?u=Te(_):a||(a=T&~e,a!==0&&(u=Te(a))))):(T=r&~f,T!==0?u=Te(T):_!==0?u=Te(_):a||(a=r&~e,a!==0&&(u=Te(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ve(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ct(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tt(){var e=we;return we<<=1,(we&62914560)===0&&(we=4194304),e}function Wt(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Zt(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Nt(e,n,a,r,u,f){var _=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var T=e.entanglements,I=e.expirationTimes,Q=e.hiddenUpdates;for(a=_&~a;0<a;){var de=31-je(a),me=1<<de;T[de]=0,I[de]=-1;var te=Q[de];if(te!==null)for(Q[de]=null,de=0;de<te.length;de++){var le=te[de];le!==null&&(le.lane&=-536870913)}a&=~me}r!==0&&hn(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(_&~n))}function hn(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-je(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Vn(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-je(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function wr(e,n){var a=n&-n;return a=(a&42)!==0?1:Rr(a),(a&(e.suspendedLanes|n))!==0?0:a}function Rr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function na(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Cr(){var e=W.p;return e!==0?e:(e=window.event,e===void 0?32:M0(e.type))}function ka(e,n){var a=W.p;try{return W.p=e,n()}finally{W.p=a}}var hi=Math.random().toString(36).slice(2),$t="__reactFiber$"+hi,Mn="__reactProps$"+hi,ia="__reactContainer$"+hi,Nr="__reactEvents$"+hi,C="__reactListeners$"+hi,Z="__reactHandles$"+hi,re="__reactResources$"+hi,oe="__reactMarker$"+hi;function ae(e){delete e[$t],delete e[Mn],delete e[Nr],delete e[C],delete e[Z]}function Ce(e){var n=e[$t];if(n)return n;for(var a=e.parentNode;a;){if(n=a[ia]||a[$t]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=r0(e);e!==null;){if(a=e[$t])return a;e=r0(e)}return n}e=a,a=e.parentNode}return null}function ze(e){if(e=e[$t]||e[ia]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Xe(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Ye(e){var n=e[re];return n||(n=e[re]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ie(e){e[oe]=!0}var $e=new Set,et={};function At(e,n){en(e,n),en(e+"Capture",n)}function en(e,n){for(et[e]=n,e=0;e<n.length;e++)$e.add(n[e])}var tn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ei={},It={};function lt(e){return L.call(It,e)?!0:L.call(ei,e)?!1:tn.test(e)?It[e]=!0:(ei[e]=!0,!1)}function aa(e,n,a){if(lt(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Pt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function gn(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+r)}}function wn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function sa(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Dr(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function nn(e){if(!e._valueTracker){var n=sa(e)?"checked":"value";e._valueTracker=Dr(e,n,""+e[n])}}function bi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=sa(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}function ra(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Ln=/[\n"\\]/g;function bn(e){return e.replace(Ln,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Lr(e,n,a,r,u,f,_,T){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),n!=null?_==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+wn(n)):e.value!==""+wn(n)&&(e.value=""+wn(n)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),n!=null?Uc(e,_,wn(n)):a!=null?Uc(e,_,wn(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?e.name=""+wn(T):e.removeAttribute("name")}function Ur(e,n,a,r,u,f,_,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){nn(e);return}a=a!=null?""+wn(a):"",n=n!=null?""+wn(n):a,T||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=T?e.checked:!!r,e.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),nn(e)}function Uc(e,n,a){n==="number"&&ra(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Ss(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+wn(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function qd(e,n,a){if(n!=null&&(n=""+wn(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+wn(a):""}function Yd(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(ne(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=wn(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),nn(e)}function Ms(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var c_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Zd(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||c_.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Kd(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&Zd(e,u,r)}else for(var f in n)n.hasOwnProperty(f)&&Zd(e,f,n[f])}function Oc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var u_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),f_=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fo(e){return f_.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ci(){}var zc=null;function Pc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var bs=null,Es=null;function Qd(e){var n=ze(e);if(n&&(e=n.stateNode)){var a=e[Mn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Lr(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[Mn]||null;if(!u)throw Error(s(90));Lr(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&bi(r)}break e;case"textarea":qd(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Ss(e,!!a.multiple,n,!1)}}}var Bc=!1;function Jd(e,n,a){if(Bc)return e(n,a);Bc=!0;try{var r=e(n);return r}finally{if(Bc=!1,(bs!==null||Es!==null)&&(Al(),bs&&(n=bs,e=Es,Es=bs=null,Qd(n),e)))for(n=0;n<e.length;n++)Qd(e[n])}}function Or(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Mn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ni=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ic=!1;if(Ni)try{var zr={};Object.defineProperty(zr,"passive",{get:function(){Ic=!0}}),window.addEventListener("test",zr,zr),window.removeEventListener("test",zr,zr)}catch{Ic=!1}var oa=null,Fc=null,Ho=null;function $d(){if(Ho)return Ho;var e,n=Fc,a=n.length,r,u="value"in oa?oa.value:oa.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var _=a-e;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return Ho=u.slice(e,1<r?1-r:void 0)}function Go(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Vo(){return!0}function eh(){return!1}function Un(e){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var T in e)e.hasOwnProperty(T)&&(a=e[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Vo:eh,this.isPropagationStopped=eh,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vo)},persist:function(){},isPersistent:Vo}),n}var ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ko=Un(ja),Pr=x({},ja,{view:0,detail:0}),d_=Un(Pr),Hc,Gc,Br,jo=x({},Pr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:kc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Br&&(Br&&e.type==="mousemove"?(Hc=e.screenX-Br.screenX,Gc=e.screenY-Br.screenY):Gc=Hc=0,Br=e),Hc)},movementY:function(e){return"movementY"in e?e.movementY:Gc}}),th=Un(jo),h_=x({},jo,{dataTransfer:0}),p_=Un(h_),m_=x({},Pr,{relatedTarget:0}),Vc=Un(m_),g_=x({},ja,{animationName:0,elapsedTime:0,pseudoElement:0}),v_=Un(g_),__=x({},ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),x_=Un(__),y_=x({},ja,{data:0}),nh=Un(y_),S_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},M_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},b_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function E_(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=b_[e])?!!n[e]:!1}function kc(){return E_}var T_=x({},Pr,{key:function(e){if(e.key){var n=S_[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Go(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?M_[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:kc,charCode:function(e){return e.type==="keypress"?Go(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Go(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),A_=Un(T_),w_=x({},jo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ih=Un(w_),R_=x({},Pr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:kc}),C_=Un(R_),N_=x({},ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),D_=Un(N_),L_=x({},jo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),U_=Un(L_),O_=x({},ja,{newState:0,oldState:0}),z_=Un(O_),P_=[9,13,27,32],jc=Ni&&"CompositionEvent"in window,Ir=null;Ni&&"documentMode"in document&&(Ir=document.documentMode);var B_=Ni&&"TextEvent"in window&&!Ir,ah=Ni&&(!jc||Ir&&8<Ir&&11>=Ir),sh=" ",rh=!1;function oh(e,n){switch(e){case"keyup":return P_.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ts=!1;function I_(e,n){switch(e){case"compositionend":return lh(n);case"keypress":return n.which!==32?null:(rh=!0,sh);case"textInput":return e=n.data,e===sh&&rh?null:e;default:return null}}function F_(e,n){if(Ts)return e==="compositionend"||!jc&&oh(e,n)?(e=$d(),Ho=Fc=oa=null,Ts=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ah&&n.locale!=="ko"?null:n.data;default:return null}}var H_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ch(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!H_[e.type]:n==="textarea"}function uh(e,n,a,r){bs?Es?Es.push(r):Es=[r]:bs=r,n=Ul(n,"onChange"),0<n.length&&(a=new ko("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Fr=null,Hr=null;function G_(e){Wm(e,0)}function Xo(e){var n=Xe(e);if(bi(n))return e}function fh(e,n){if(e==="change")return n}var dh=!1;if(Ni){var Xc;if(Ni){var Wc="oninput"in document;if(!Wc){var hh=document.createElement("div");hh.setAttribute("oninput","return;"),Wc=typeof hh.oninput=="function"}Xc=Wc}else Xc=!1;dh=Xc&&(!document.documentMode||9<document.documentMode)}function ph(){Fr&&(Fr.detachEvent("onpropertychange",mh),Hr=Fr=null)}function mh(e){if(e.propertyName==="value"&&Xo(Hr)){var n=[];uh(n,Hr,e,Pc(e)),Jd(G_,n)}}function V_(e,n,a){e==="focusin"?(ph(),Fr=n,Hr=a,Fr.attachEvent("onpropertychange",mh)):e==="focusout"&&ph()}function k_(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Xo(Hr)}function j_(e,n){if(e==="click")return Xo(n)}function X_(e,n){if(e==="input"||e==="change")return Xo(n)}function W_(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var kn=typeof Object.is=="function"?Object.is:W_;function Gr(e,n){if(kn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!L.call(n,u)||!kn(e[u],n[u]))return!1}return!0}function gh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vh(e,n){var a=gh(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=gh(a)}}function _h(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?_h(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function xh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=ra(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=ra(e.document)}return n}function qc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var q_=Ni&&"documentMode"in document&&11>=document.documentMode,As=null,Yc=null,Vr=null,Zc=!1;function yh(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Zc||As==null||As!==ra(r)||(r=As,"selectionStart"in r&&qc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Vr&&Gr(Vr,r)||(Vr=r,r=Ul(Yc,"onSelect"),0<r.length&&(n=new ko("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=As)))}function Xa(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var ws={animationend:Xa("Animation","AnimationEnd"),animationiteration:Xa("Animation","AnimationIteration"),animationstart:Xa("Animation","AnimationStart"),transitionrun:Xa("Transition","TransitionRun"),transitionstart:Xa("Transition","TransitionStart"),transitioncancel:Xa("Transition","TransitionCancel"),transitionend:Xa("Transition","TransitionEnd")},Kc={},Sh={};Ni&&(Sh=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function Wa(e){if(Kc[e])return Kc[e];if(!ws[e])return e;var n=ws[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Sh)return Kc[e]=n[a];return e}var Mh=Wa("animationend"),bh=Wa("animationiteration"),Eh=Wa("animationstart"),Y_=Wa("transitionrun"),Z_=Wa("transitionstart"),K_=Wa("transitioncancel"),Th=Wa("transitionend"),Ah=new Map,Qc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qc.push("scrollEnd");function pi(e,n){Ah.set(e,n),At(n,[e])}var Wo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ti=[],Rs=0,Jc=0;function qo(){for(var e=Rs,n=Jc=Rs=0;n<e;){var a=ti[n];ti[n++]=null;var r=ti[n];ti[n++]=null;var u=ti[n];ti[n++]=null;var f=ti[n];if(ti[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&wh(a,u,f)}}function Yo(e,n,a,r){ti[Rs++]=e,ti[Rs++]=n,ti[Rs++]=a,ti[Rs++]=r,Jc|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function $c(e,n,a,r){return Yo(e,n,a,r),Zo(e)}function qa(e,n){return Yo(e,null,null,n),Zo(e)}function wh(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-je(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Zo(e){if(50<uo)throw uo=0,cf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Cs={};function Q_(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(e,n,a,r){return new Q_(e,n,a,r)}function eu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Di(e,n){var a=e.alternate;return a===null?(a=jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Rh(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ko(e,n,a,r,u,f){var _=0;if(r=e,typeof e=="function")eu(e)&&(_=1);else if(typeof e=="string")_=ny(e,a,Y.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case N:return e=jn(31,a,n,u),e.elementType=N,e.lanes=f,e;case E:return Ya(a.children,u,f,n);case y:_=8,u|=24;break;case g:return e=jn(12,a,n,u|2),e.elementType=g,e.lanes=f,e;case q:return e=jn(13,a,n,u),e.elementType=q,e.lanes=f,e;case G:return e=jn(19,a,n,u),e.elementType=G,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case R:_=10;break e;case z:_=9;break e;case P:_=11;break e;case B:_=14;break e;case ge:_=16,r=null;break e}_=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=jn(_,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function Ya(e,n,a,r){return e=jn(7,e,r,n),e.lanes=a,e}function tu(e,n,a){return e=jn(6,e,null,n),e.lanes=a,e}function Ch(e){var n=jn(18,null,null,0);return n.stateNode=e,n}function nu(e,n,a){return n=jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Nh=new WeakMap;function ni(e,n){if(typeof e=="object"&&e!==null){var a=Nh.get(e);return a!==void 0?a:(n={value:e,source:n,stack:nt(n)},Nh.set(e,n),n)}return{value:e,source:n,stack:nt(n)}}var Ns=[],Ds=0,Qo=null,kr=0,ii=[],ai=0,la=null,Ei=1,Ti="";function Li(e,n){Ns[Ds++]=kr,Ns[Ds++]=Qo,Qo=e,kr=n}function Dh(e,n,a){ii[ai++]=Ei,ii[ai++]=Ti,ii[ai++]=la,la=e;var r=Ei;e=Ti;var u=32-je(r)-1;r&=~(1<<u),a+=1;var f=32-je(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Ei=1<<32-je(n)+u|a<<u|r,Ti=f+e}else Ei=1<<f|a<<u|r,Ti=e}function iu(e){e.return!==null&&(Li(e,1),Dh(e,1,0))}function au(e){for(;e===Qo;)Qo=Ns[--Ds],Ns[Ds]=null,kr=Ns[--Ds],Ns[Ds]=null;for(;e===la;)la=ii[--ai],ii[ai]=null,Ti=ii[--ai],ii[ai]=null,Ei=ii[--ai],ii[ai]=null}function Lh(e,n){ii[ai++]=Ei,ii[ai++]=Ti,ii[ai++]=la,Ei=n.id,Ti=n.overflow,la=e}var vn=null,Ht=null,vt=!1,ca=null,si=!1,su=Error(s(519));function ua(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw jr(ni(n,e)),su}function Uh(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[$t]=e,n[Mn]=r,a){case"dialog":pt("cancel",n),pt("close",n);break;case"iframe":case"object":case"embed":pt("load",n);break;case"video":case"audio":for(a=0;a<ho.length;a++)pt(ho[a],n);break;case"source":pt("error",n);break;case"img":case"image":case"link":pt("error",n),pt("load",n);break;case"details":pt("toggle",n);break;case"input":pt("invalid",n),Ur(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":pt("invalid",n);break;case"textarea":pt("invalid",n),Yd(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Km(n.textContent,a)?(r.popover!=null&&(pt("beforetoggle",n),pt("toggle",n)),r.onScroll!=null&&pt("scroll",n),r.onScrollEnd!=null&&pt("scrollend",n),r.onClick!=null&&(n.onclick=Ci),n=!0):n=!1,n||ua(e,!0)}function Oh(e){for(vn=e.return;vn;)switch(vn.tag){case 5:case 31:case 13:si=!1;return;case 27:case 3:si=!0;return;default:vn=vn.return}}function Ls(e){if(e!==vn)return!1;if(!vt)return Oh(e),vt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Ef(e.type,e.memoizedProps)),a=!a),a&&Ht&&ua(e),Oh(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ht=s0(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ht=s0(e)}else n===27?(n=Ht,Ea(e.type)?(e=Cf,Cf=null,Ht=e):Ht=n):Ht=vn?oi(e.stateNode.nextSibling):null;return!0}function Za(){Ht=vn=null,vt=!1}function ru(){var e=ca;return e!==null&&(Bn===null?Bn=e:Bn.push.apply(Bn,e),ca=null),e}function jr(e){ca===null?ca=[e]:ca.push(e)}var ou=D(null),Ka=null,Ui=null;function fa(e,n,a){H(ou,n._currentValue),n._currentValue=a}function Oi(e){e._currentValue=ou.current,F(ou)}function lu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function cu(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;e:for(;f!==null;){var T=f;f=u;for(var I=0;I<n.length;I++)if(T.context===n[I]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),lu(f.return,a,e),r||(_=null);break e}f=T.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),lu(_,a,e),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===e){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Us(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=u.type;kn(u.pendingProps.value,_.value)||(e!==null?e.push(T):e=[T])}}else if(u===be.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(_o):e=[_o])}u=u.return}e!==null&&cu(n,e,a,r),n.flags|=262144}function Jo(e){for(e=e.firstContext;e!==null;){if(!kn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Qa(e){Ka=e,Ui=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _n(e){return zh(Ka,e)}function $o(e,n){return Ka===null&&Qa(e),zh(e,n)}function zh(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ui===null){if(e===null)throw Error(s(308));Ui=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ui=Ui.next=n;return a}var J_=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},$_=o.unstable_scheduleCallback,ex=o.unstable_NormalPriority,an={$$typeof:R,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function uu(){return{controller:new J_,data:new Map,refCount:0}}function Xr(e){e.refCount--,e.refCount===0&&$_(ex,function(){e.controller.abort()})}var Wr=null,fu=0,Os=0,zs=null;function tx(e,n){if(Wr===null){var a=Wr=[];fu=0,Os=mf(),zs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return fu++,n.then(Ph,Ph),n}function Ph(){if(--fu===0&&Wr!==null){zs!==null&&(zs.status="fulfilled");var e=Wr;Wr=null,Os=0,zs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function nx(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Bh=O.S;O.S=function(e,n){ym=ve(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&tx(e,n),Bh!==null&&Bh(e,n)};var Ja=D(null);function du(){var e=Ja.current;return e!==null?e:Bt.pooledCache}function el(e,n){n===null?H(Ja,Ja.current):H(Ja,n.pool)}function Ih(){var e=du();return e===null?null:{parent:an._currentValue,pool:e}}var Ps=Error(s(460)),hu=Error(s(474)),tl=Error(s(542)),nl={then:function(){}};function Fh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Hh(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Ci,Ci),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e;default:if(typeof n.status=="string")n.then(Ci,Ci);else{if(e=Bt,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e}throw es=n,Ps}}function $a(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(es=a,Ps):a}}var es=null;function Gh(){if(es===null)throw Error(s(459));var e=es;return es=null,e}function Vh(e){if(e===Ps||e===tl)throw Error(s(483))}var Bs=null,qr=0;function il(e){var n=qr;return qr+=1,Bs===null&&(Bs=[]),Hh(Bs,e,n)}function Yr(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function al(e,n){throw n.$$typeof===S?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function kh(e){function n(X,k){if(e){var K=X.deletions;K===null?(X.deletions=[k],X.flags|=16):K.push(k)}}function a(X,k){if(!e)return null;for(;k!==null;)n(X,k),k=k.sibling;return null}function r(X){for(var k=new Map;X!==null;)X.key!==null?k.set(X.key,X):k.set(X.index,X),X=X.sibling;return k}function u(X,k){return X=Di(X,k),X.index=0,X.sibling=null,X}function f(X,k,K){return X.index=K,e?(K=X.alternate,K!==null?(K=K.index,K<k?(X.flags|=67108866,k):K):(X.flags|=67108866,k)):(X.flags|=1048576,k)}function _(X){return e&&X.alternate===null&&(X.flags|=67108866),X}function T(X,k,K,pe){return k===null||k.tag!==6?(k=tu(K,X.mode,pe),k.return=X,k):(k=u(k,K),k.return=X,k)}function I(X,k,K,pe){var ke=K.type;return ke===E?de(X,k,K.props.children,pe,K.key):k!==null&&(k.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===ge&&$a(ke)===k.type)?(k=u(k,K.props),Yr(k,K),k.return=X,k):(k=Ko(K.type,K.key,K.props,null,X.mode,pe),Yr(k,K),k.return=X,k)}function Q(X,k,K,pe){return k===null||k.tag!==4||k.stateNode.containerInfo!==K.containerInfo||k.stateNode.implementation!==K.implementation?(k=nu(K,X.mode,pe),k.return=X,k):(k=u(k,K.children||[]),k.return=X,k)}function de(X,k,K,pe,ke){return k===null||k.tag!==7?(k=Ya(K,X.mode,pe,ke),k.return=X,k):(k=u(k,K),k.return=X,k)}function me(X,k,K){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=tu(""+k,X.mode,K),k.return=X,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case b:return K=Ko(k.type,k.key,k.props,null,X.mode,K),Yr(K,k),K.return=X,K;case A:return k=nu(k,X.mode,K),k.return=X,k;case ge:return k=$a(k),me(X,k,K)}if(ne(k)||he(k))return k=Ya(k,X.mode,K,null),k.return=X,k;if(typeof k.then=="function")return me(X,il(k),K);if(k.$$typeof===R)return me(X,$o(X,k),K);al(X,k)}return null}function te(X,k,K,pe){var ke=k!==null?k.key:null;if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return ke!==null?null:T(X,k,""+K,pe);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case b:return K.key===ke?I(X,k,K,pe):null;case A:return K.key===ke?Q(X,k,K,pe):null;case ge:return K=$a(K),te(X,k,K,pe)}if(ne(K)||he(K))return ke!==null?null:de(X,k,K,pe,null);if(typeof K.then=="function")return te(X,k,il(K),pe);if(K.$$typeof===R)return te(X,k,$o(X,K),pe);al(X,K)}return null}function le(X,k,K,pe,ke){if(typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint")return X=X.get(K)||null,T(k,X,""+pe,ke);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case b:return X=X.get(pe.key===null?K:pe.key)||null,I(k,X,pe,ke);case A:return X=X.get(pe.key===null?K:pe.key)||null,Q(k,X,pe,ke);case ge:return pe=$a(pe),le(X,k,K,pe,ke)}if(ne(pe)||he(pe))return X=X.get(K)||null,de(k,X,pe,ke,null);if(typeof pe.then=="function")return le(X,k,K,il(pe),ke);if(pe.$$typeof===R)return le(X,k,K,$o(k,pe),ke);al(k,pe)}return null}function Le(X,k,K,pe){for(var ke=null,_t=null,Pe=k,rt=k=0,gt=null;Pe!==null&&rt<K.length;rt++){Pe.index>rt?(gt=Pe,Pe=null):gt=Pe.sibling;var xt=te(X,Pe,K[rt],pe);if(xt===null){Pe===null&&(Pe=gt);break}e&&Pe&&xt.alternate===null&&n(X,Pe),k=f(xt,k,rt),_t===null?ke=xt:_t.sibling=xt,_t=xt,Pe=gt}if(rt===K.length)return a(X,Pe),vt&&Li(X,rt),ke;if(Pe===null){for(;rt<K.length;rt++)Pe=me(X,K[rt],pe),Pe!==null&&(k=f(Pe,k,rt),_t===null?ke=Pe:_t.sibling=Pe,_t=Pe);return vt&&Li(X,rt),ke}for(Pe=r(Pe);rt<K.length;rt++)gt=le(Pe,X,rt,K[rt],pe),gt!==null&&(e&&gt.alternate!==null&&Pe.delete(gt.key===null?rt:gt.key),k=f(gt,k,rt),_t===null?ke=gt:_t.sibling=gt,_t=gt);return e&&Pe.forEach(function(Ca){return n(X,Ca)}),vt&&Li(X,rt),ke}function Ke(X,k,K,pe){if(K==null)throw Error(s(151));for(var ke=null,_t=null,Pe=k,rt=k=0,gt=null,xt=K.next();Pe!==null&&!xt.done;rt++,xt=K.next()){Pe.index>rt?(gt=Pe,Pe=null):gt=Pe.sibling;var Ca=te(X,Pe,xt.value,pe);if(Ca===null){Pe===null&&(Pe=gt);break}e&&Pe&&Ca.alternate===null&&n(X,Pe),k=f(Ca,k,rt),_t===null?ke=Ca:_t.sibling=Ca,_t=Ca,Pe=gt}if(xt.done)return a(X,Pe),vt&&Li(X,rt),ke;if(Pe===null){for(;!xt.done;rt++,xt=K.next())xt=me(X,xt.value,pe),xt!==null&&(k=f(xt,k,rt),_t===null?ke=xt:_t.sibling=xt,_t=xt);return vt&&Li(X,rt),ke}for(Pe=r(Pe);!xt.done;rt++,xt=K.next())xt=le(Pe,X,rt,xt.value,pe),xt!==null&&(e&&xt.alternate!==null&&Pe.delete(xt.key===null?rt:xt.key),k=f(xt,k,rt),_t===null?ke=xt:_t.sibling=xt,_t=xt);return e&&Pe.forEach(function(hy){return n(X,hy)}),vt&&Li(X,rt),ke}function Ut(X,k,K,pe){if(typeof K=="object"&&K!==null&&K.type===E&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case b:e:{for(var ke=K.key;k!==null;){if(k.key===ke){if(ke=K.type,ke===E){if(k.tag===7){a(X,k.sibling),pe=u(k,K.props.children),pe.return=X,X=pe;break e}}else if(k.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===ge&&$a(ke)===k.type){a(X,k.sibling),pe=u(k,K.props),Yr(pe,K),pe.return=X,X=pe;break e}a(X,k);break}else n(X,k);k=k.sibling}K.type===E?(pe=Ya(K.props.children,X.mode,pe,K.key),pe.return=X,X=pe):(pe=Ko(K.type,K.key,K.props,null,X.mode,pe),Yr(pe,K),pe.return=X,X=pe)}return _(X);case A:e:{for(ke=K.key;k!==null;){if(k.key===ke)if(k.tag===4&&k.stateNode.containerInfo===K.containerInfo&&k.stateNode.implementation===K.implementation){a(X,k.sibling),pe=u(k,K.children||[]),pe.return=X,X=pe;break e}else{a(X,k);break}else n(X,k);k=k.sibling}pe=nu(K,X.mode,pe),pe.return=X,X=pe}return _(X);case ge:return K=$a(K),Ut(X,k,K,pe)}if(ne(K))return Le(X,k,K,pe);if(he(K)){if(ke=he(K),typeof ke!="function")throw Error(s(150));return K=ke.call(K),Ke(X,k,K,pe)}if(typeof K.then=="function")return Ut(X,k,il(K),pe);if(K.$$typeof===R)return Ut(X,k,$o(X,K),pe);al(X,K)}return typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint"?(K=""+K,k!==null&&k.tag===6?(a(X,k.sibling),pe=u(k,K),pe.return=X,X=pe):(a(X,k),pe=tu(K,X.mode,pe),pe.return=X,X=pe),_(X)):a(X,k)}return function(X,k,K,pe){try{qr=0;var ke=Ut(X,k,K,pe);return Bs=null,ke}catch(Pe){if(Pe===Ps||Pe===tl)throw Pe;var _t=jn(29,Pe,null,X.mode);return _t.lanes=pe,_t.return=X,_t}}}var ts=kh(!0),jh=kh(!1),da=!1;function pu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ha(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function pa(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(St&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Zo(e),wh(e,null,a),n}return Yo(e,r,n,a),Zo(e)}function Zr(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Vn(e,a)}}function gu(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var vu=!1;function Kr(){if(vu){var e=zs;if(e!==null)throw e}}function Qr(e,n,a,r){vu=!1;var u=e.updateQueue;da=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var I=T,Q=I.next;I.next=null,_===null?f=Q:_.next=Q,_=I;var de=e.alternate;de!==null&&(de=de.updateQueue,T=de.lastBaseUpdate,T!==_&&(T===null?de.firstBaseUpdate=Q:T.next=Q,de.lastBaseUpdate=I))}if(f!==null){var me=u.baseState;_=0,de=Q=I=null,T=f;do{var te=T.lane&-536870913,le=te!==T.lane;if(le?(mt&te)===te:(r&te)===te){te!==0&&te===Os&&(vu=!0),de!==null&&(de=de.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});e:{var Le=e,Ke=T;te=n;var Ut=a;switch(Ke.tag){case 1:if(Le=Ke.payload,typeof Le=="function"){me=Le.call(Ut,me,te);break e}me=Le;break e;case 3:Le.flags=Le.flags&-65537|128;case 0:if(Le=Ke.payload,te=typeof Le=="function"?Le.call(Ut,me,te):Le,te==null)break e;me=x({},me,te);break e;case 2:da=!0}}te=T.callback,te!==null&&(e.flags|=64,le&&(e.flags|=8192),le=u.callbacks,le===null?u.callbacks=[te]:le.push(te))}else le={lane:te,tag:T.tag,payload:T.payload,callback:T.callback,next:null},de===null?(Q=de=le,I=me):de=de.next=le,_|=te;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;le=T,T=le.next,le.next=null,u.lastBaseUpdate=le,u.shared.pending=null}}while(!0);de===null&&(I=me),u.baseState=I,u.firstBaseUpdate=Q,u.lastBaseUpdate=de,f===null&&(u.shared.lanes=0),xa|=_,e.lanes=_,e.memoizedState=me}}function Xh(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Wh(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Xh(a[e],n)}var Is=D(null),sl=D(0);function qh(e,n){e=ki,H(sl,e),H(Is,n),ki=e|n.baseLanes}function _u(){H(sl,ki),H(Is,Is.current)}function xu(){ki=sl.current,F(Is),F(sl)}var Xn=D(null),ri=null;function ma(e){var n=e.alternate;H(Kt,Kt.current&1),H(Xn,e),ri===null&&(n===null||Is.current!==null||n.memoizedState!==null)&&(ri=e)}function yu(e){H(Kt,Kt.current),H(Xn,e),ri===null&&(ri=e)}function Yh(e){e.tag===22?(H(Kt,Kt.current),H(Xn,e),ri===null&&(ri=e)):ga()}function ga(){H(Kt,Kt.current),H(Xn,Xn.current)}function Wn(e){F(Xn),ri===e&&(ri=null),F(Kt)}var Kt=D(0);function rl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||wf(a)||Rf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var zi=0,it=null,Dt=null,sn=null,ol=!1,Fs=!1,ns=!1,ll=0,Jr=0,Hs=null,ix=0;function qt(){throw Error(s(321))}function Su(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!kn(e[a],n[a]))return!1;return!0}function Mu(e,n,a,r,u,f){return zi=f,it=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,O.H=e===null||e.memoizedState===null?Dp:Bu,ns=!1,f=a(r,u),ns=!1,Fs&&(f=Kh(n,a,r,u)),Zh(e),f}function Zh(e){O.H=to;var n=Dt!==null&&Dt.next!==null;if(zi=0,sn=Dt=it=null,ol=!1,Jr=0,Hs=null,n)throw Error(s(300));e===null||rn||(e=e.dependencies,e!==null&&Jo(e)&&(rn=!0))}function Kh(e,n,a,r){it=e;var u=0;do{if(Fs&&(Hs=null),Jr=0,Fs=!1,25<=u)throw Error(s(301));if(u+=1,sn=Dt=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}O.H=Lp,f=n(a,r)}while(Fs);return f}function ax(){var e=O.H,n=e.useState()[0];return n=typeof n.then=="function"?$r(n):n,e=e.useState()[0],(Dt!==null?Dt.memoizedState:null)!==e&&(it.flags|=1024),n}function bu(){var e=ll!==0;return ll=0,e}function Eu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Tu(e){if(ol){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ol=!1}zi=0,sn=Dt=it=null,Fs=!1,Jr=ll=0,Hs=null}function Rn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?it.memoizedState=sn=e:sn=sn.next=e,sn}function Qt(){if(Dt===null){var e=it.alternate;e=e!==null?e.memoizedState:null}else e=Dt.next;var n=sn===null?it.memoizedState:sn.next;if(n!==null)sn=n,Dt=e;else{if(e===null)throw it.alternate===null?Error(s(467)):Error(s(310));Dt=e,e={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},sn===null?it.memoizedState=sn=e:sn=sn.next=e}return sn}function cl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $r(e){var n=Jr;return Jr+=1,Hs===null&&(Hs=[]),e=Hh(Hs,e,n),n=it,(sn===null?n.memoizedState:sn.next)===null&&(n=n.alternate,O.H=n===null||n.memoizedState===null?Dp:Bu),e}function ul(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return $r(e);if(e.$$typeof===R)return _n(e)}throw Error(s(438,String(e)))}function Au(e){var n=null,a=it.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=it.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cl(),it.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=U;return n.index++,a}function Pi(e,n){return typeof n=="function"?n(e):n}function fl(e){var n=Qt();return wu(n,Dt,e)}function wu(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var T=_=null,I=null,Q=n,de=!1;do{var me=Q.lane&-536870913;if(me!==Q.lane?(mt&me)===me:(zi&me)===me){var te=Q.revertLane;if(te===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),me===Os&&(de=!0);else if((zi&te)===te){Q=Q.next,te===Os&&(de=!0);continue}else me={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(T=I=me,_=f):I=I.next=me,it.lanes|=te,xa|=te;me=Q.action,ns&&a(f,me),f=Q.hasEagerState?Q.eagerState:a(f,me)}else te={lane:me,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(T=I=te,_=f):I=I.next=te,it.lanes|=me,xa|=me;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?_=f:I.next=T,!kn(f,e.memoizedState)&&(rn=!0,de&&(a=zs,a!==null)))throw a;e.memoizedState=f,e.baseState=_,e.baseQueue=I,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Ru(e){var n=Qt(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=e(f,_.action),_=_.next;while(_!==u);kn(f,n.memoizedState)||(rn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Qh(e,n,a){var r=it,u=Qt(),f=vt;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!kn((Dt||u).memoizedState,a);if(_&&(u.memoizedState=a,rn=!0),u=u.queue,Du(ep.bind(null,r,u,e),[e]),u.getSnapshot!==n||_||sn!==null&&sn.memoizedState.tag&1){if(r.flags|=2048,Gs(9,{destroy:void 0},$h.bind(null,r,u,a,n),null),Bt===null)throw Error(s(349));f||(zi&127)!==0||Jh(r,n,a)}return a}function Jh(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=it.updateQueue,n===null?(n=cl(),it.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function $h(e,n,a,r){n.value=a,n.getSnapshot=r,tp(n)&&np(e)}function ep(e,n,a){return a(function(){tp(n)&&np(e)})}function tp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!kn(e,a)}catch{return!0}}function np(e){var n=qa(e,2);n!==null&&In(n,e,2)}function Cu(e){var n=Rn();if(typeof e=="function"){var a=e;if(e=a(),ns){Ne(!0);try{a()}finally{Ne(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:e},n}function ip(e,n,a,r){return e.baseState=a,wu(e,Dt,typeof r=="function"?r:Pi)}function sx(e,n,a,r,u){if(pl(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};O.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,ap(n,f)):(f.next=a.next,n.pending=a.next=f)}}function ap(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=O.T,_={};O.T=_;try{var T=a(u,r),I=O.S;I!==null&&I(_,T),sp(e,n,T)}catch(Q){Nu(e,n,Q)}finally{f!==null&&_.types!==null&&(f.types=_.types),O.T=f}}else try{f=a(u,r),sp(e,n,f)}catch(Q){Nu(e,n,Q)}}function sp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){rp(e,n,r)},function(r){return Nu(e,n,r)}):rp(e,n,a)}function rp(e,n,a){n.status="fulfilled",n.value=a,op(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,ap(e,a)))}function Nu(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,op(n),n=n.next;while(n!==r)}e.action=null}function op(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function lp(e,n){return n}function cp(e,n){if(vt){var a=Bt.formState;if(a!==null){e:{var r=it;if(vt){if(Ht){t:{for(var u=Ht,f=si;u.nodeType!==8;){if(!f){u=null;break t}if(u=oi(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ht=oi(u.nextSibling),r=u.data==="F!";break e}}ua(r)}r=!1}r&&(n=a[0])}}return a=Rn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lp,lastRenderedState:n},a.queue=r,a=Rp.bind(null,it,r),r.dispatch=a,r=Cu(!1),f=Pu.bind(null,it,!1,r.queue),r=Rn(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=sx.bind(null,it,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function up(e){var n=Qt();return fp(n,Dt,e)}function fp(e,n,a){if(n=wu(e,n,lp)[0],e=fl(Pi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=$r(n)}catch(_){throw _===Ps?tl:_}else r=n;n=Qt();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(it.flags|=2048,Gs(9,{destroy:void 0},rx.bind(null,u,a),null)),[r,f,e]}function rx(e,n){e.action=n}function dp(e){var n=Qt(),a=Dt;if(a!==null)return fp(n,a,e);Qt(),n=n.memoizedState,a=Qt();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Gs(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=it.updateQueue,n===null&&(n=cl(),it.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function hp(){return Qt().memoizedState}function dl(e,n,a,r){var u=Rn();it.flags|=e,u.memoizedState=Gs(1|n,{destroy:void 0},a,r===void 0?null:r)}function hl(e,n,a,r){var u=Qt();r=r===void 0?null:r;var f=u.memoizedState.inst;Dt!==null&&r!==null&&Su(r,Dt.memoizedState.deps)?u.memoizedState=Gs(n,f,a,r):(it.flags|=e,u.memoizedState=Gs(1|n,f,a,r))}function pp(e,n){dl(8390656,8,e,n)}function Du(e,n){hl(2048,8,e,n)}function ox(e){it.flags|=4;var n=it.updateQueue;if(n===null)n=cl(),it.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function mp(e){var n=Qt().memoizedState;return ox({ref:n,nextImpl:e}),function(){if((St&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function gp(e,n){return hl(4,2,e,n)}function vp(e,n){return hl(4,4,e,n)}function _p(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function xp(e,n,a){a=a!=null?a.concat([e]):null,hl(4,4,_p.bind(null,n,e),a)}function Lu(){}function yp(e,n){var a=Qt();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Su(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function Sp(e,n){var a=Qt();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Su(n,r[1]))return r[0];if(r=e(),ns){Ne(!0);try{e()}finally{Ne(!1)}}return a.memoizedState=[r,n],r}function Uu(e,n,a){return a===void 0||(zi&1073741824)!==0&&(mt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Mm(),it.lanes|=e,xa|=e,a)}function Mp(e,n,a,r){return kn(a,n)?a:Is.current!==null?(e=Uu(e,a,r),kn(e,n)||(rn=!0),e):(zi&42)===0||(zi&1073741824)!==0&&(mt&261930)===0?(rn=!0,e.memoizedState=a):(e=Mm(),it.lanes|=e,xa|=e,n)}function bp(e,n,a,r,u){var f=W.p;W.p=f!==0&&8>f?f:8;var _=O.T,T={};O.T=T,Pu(e,!1,n,a);try{var I=u(),Q=O.S;if(Q!==null&&Q(T,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var de=nx(I,r);eo(e,n,de,Zn(e))}else eo(e,n,r,Zn(e))}catch(me){eo(e,n,{then:function(){},status:"rejected",reason:me},Zn())}finally{W.p=f,_!==null&&T.types!==null&&(_.types=T.types),O.T=_}}function lx(){}function Ou(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=Ep(e).queue;bp(e,u,n,$,a===null?lx:function(){return Tp(e),a(r)})}function Ep(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:$,baseState:$,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:$},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Tp(e){var n=Ep(e);n.next===null&&(n=e.alternate.memoizedState),eo(e,n.next.queue,{},Zn())}function zu(){return _n(_o)}function Ap(){return Qt().memoizedState}function wp(){return Qt().memoizedState}function cx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Zn();e=ha(a);var r=pa(n,e,a);r!==null&&(In(r,n,a),Zr(r,n,a)),n={cache:uu()},e.payload=n;return}n=n.return}}function ux(e,n,a){var r=Zn();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pl(e)?Cp(n,a):(a=$c(e,n,a,r),a!==null&&(In(a,e,r),Np(a,n,r)))}function Rp(e,n,a){var r=Zn();eo(e,n,a,r)}function eo(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pl(e))Cp(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,T=f(_,a);if(u.hasEagerState=!0,u.eagerState=T,kn(T,_))return Yo(e,n,u,0),Bt===null&&qo(),!1}catch{}if(a=$c(e,n,u,r),a!==null)return In(a,e,r),Np(a,n,r),!0}return!1}function Pu(e,n,a,r){if(r={lane:2,revertLane:mf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pl(e)){if(n)throw Error(s(479))}else n=$c(e,a,r,2),n!==null&&In(n,e,2)}function pl(e){var n=e.alternate;return e===it||n!==null&&n===it}function Cp(e,n){Fs=ol=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Np(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Vn(e,a)}}var to={readContext:_n,use:ul,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useLayoutEffect:qt,useInsertionEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useSyncExternalStore:qt,useId:qt,useHostTransitionStatus:qt,useFormState:qt,useActionState:qt,useOptimistic:qt,useMemoCache:qt,useCacheRefresh:qt};to.useEffectEvent=qt;var Dp={readContext:_n,use:ul,useCallback:function(e,n){return Rn().memoizedState=[e,n===void 0?null:n],e},useContext:_n,useEffect:pp,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,dl(4194308,4,_p.bind(null,n,e),a)},useLayoutEffect:function(e,n){return dl(4194308,4,e,n)},useInsertionEffect:function(e,n){dl(4,2,e,n)},useMemo:function(e,n){var a=Rn();n=n===void 0?null:n;var r=e();if(ns){Ne(!0);try{e()}finally{Ne(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Rn();if(a!==void 0){var u=a(n);if(ns){Ne(!0);try{a(n)}finally{Ne(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=ux.bind(null,it,e),[r.memoizedState,e]},useRef:function(e){var n=Rn();return e={current:e},n.memoizedState=e},useState:function(e){e=Cu(e);var n=e.queue,a=Rp.bind(null,it,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Lu,useDeferredValue:function(e,n){var a=Rn();return Uu(a,e,n)},useTransition:function(){var e=Cu(!1);return e=bp.bind(null,it,e.queue,!0,!1),Rn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=it,u=Rn();if(vt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Bt===null)throw Error(s(349));(mt&127)!==0||Jh(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,pp(ep.bind(null,r,f,e),[e]),r.flags|=2048,Gs(9,{destroy:void 0},$h.bind(null,r,f,a,n),null),a},useId:function(){var e=Rn(),n=Bt.identifierPrefix;if(vt){var a=Ti,r=Ei;a=(r&~(1<<32-je(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ll++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ix++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:zu,useFormState:cp,useActionState:cp,useOptimistic:function(e){var n=Rn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Pu.bind(null,it,!0,a),a.dispatch=n,[e,n]},useMemoCache:Au,useCacheRefresh:function(){return Rn().memoizedState=cx.bind(null,it)},useEffectEvent:function(e){var n=Rn(),a={impl:e};return n.memoizedState=a,function(){if((St&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Bu={readContext:_n,use:ul,useCallback:yp,useContext:_n,useEffect:Du,useImperativeHandle:xp,useInsertionEffect:gp,useLayoutEffect:vp,useMemo:Sp,useReducer:fl,useRef:hp,useState:function(){return fl(Pi)},useDebugValue:Lu,useDeferredValue:function(e,n){var a=Qt();return Mp(a,Dt.memoizedState,e,n)},useTransition:function(){var e=fl(Pi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:$r(e),n]},useSyncExternalStore:Qh,useId:Ap,useHostTransitionStatus:zu,useFormState:up,useActionState:up,useOptimistic:function(e,n){var a=Qt();return ip(a,Dt,e,n)},useMemoCache:Au,useCacheRefresh:wp};Bu.useEffectEvent=mp;var Lp={readContext:_n,use:ul,useCallback:yp,useContext:_n,useEffect:Du,useImperativeHandle:xp,useInsertionEffect:gp,useLayoutEffect:vp,useMemo:Sp,useReducer:Ru,useRef:hp,useState:function(){return Ru(Pi)},useDebugValue:Lu,useDeferredValue:function(e,n){var a=Qt();return Dt===null?Uu(a,e,n):Mp(a,Dt.memoizedState,e,n)},useTransition:function(){var e=Ru(Pi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:$r(e),n]},useSyncExternalStore:Qh,useId:Ap,useHostTransitionStatus:zu,useFormState:dp,useActionState:dp,useOptimistic:function(e,n){var a=Qt();return Dt!==null?ip(a,Dt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Au,useCacheRefresh:wp};Lp.useEffectEvent=mp;function Iu(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:x({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Fu={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=Zn(),u=ha(r);u.payload=n,a!=null&&(u.callback=a),n=pa(e,u,r),n!==null&&(In(n,e,r),Zr(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=Zn(),u=ha(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=pa(e,u,r),n!==null&&(In(n,e,r),Zr(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Zn(),r=ha(a);r.tag=2,n!=null&&(r.callback=n),n=pa(e,r,a),n!==null&&(In(n,e,a),Zr(n,e,a))}};function Up(e,n,a,r,u,f,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Gr(a,r)||!Gr(u,f):!0}function Op(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&Fu.enqueueReplaceState(n,n.state,null)}function is(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=x({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function zp(e){Wo(e)}function Pp(e){console.error(e)}function Bp(e){Wo(e)}function ml(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Ip(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Hu(e,n,a){return a=ha(a),a.tag=3,a.payload={element:null},a.callback=function(){ml(e,n)},a}function Fp(e){return e=ha(e),e.tag=3,e}function Hp(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){Ip(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){Ip(n,a,r),typeof u!="function"&&(ya===null?ya=new Set([this]):ya.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function fx(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Us(n,a,u,!0),a=Xn.current,a!==null){switch(a.tag){case 31:case 13:return ri===null?wl():a.alternate===null&&Yt===0&&(Yt=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===nl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),df(e,r,u)),!1;case 22:return a.flags|=65536,r===nl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),df(e,r,u)),!1}throw Error(s(435,a.tag))}return df(e,r,u),wl(),!1}if(vt)return n=Xn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==su&&(e=Error(s(422),{cause:r}),jr(ni(e,a)))):(r!==su&&(n=Error(s(423),{cause:r}),jr(ni(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=ni(r,a),u=Hu(e.stateNode,r,u),gu(e,u),Yt!==4&&(Yt=2)),!1;var f=Error(s(520),{cause:r});if(f=ni(f,a),co===null?co=[f]:co.push(f),Yt!==4&&(Yt=2),n===null)return!0;r=ni(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Hu(a.stateNode,r,e),gu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ya===null||!ya.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Fp(u),Hp(u,e,a,r),gu(a,u),!1}a=a.return}while(a!==null);return!1}var Gu=Error(s(461)),rn=!1;function xn(e,n,a,r){n.child=e===null?jh(n,null,a,r):ts(n,e.child,a,r)}function Gp(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return Qa(n),r=Mu(e,n,a,_,f,u),T=bu(),e!==null&&!rn?(Eu(e,n,u),Bi(e,n,u)):(vt&&T&&iu(n),n.flags|=1,xn(e,n,r,u),n.child)}function Vp(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!eu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,kp(e,n,f,r,u)):(e=Ko(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Zu(e,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Gr,a(_,r)&&e.ref===n.ref)return Bi(e,n,u)}return n.flags|=1,e=Di(f,r),e.ref=n.ref,e.return=n,n.child=e}function kp(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(Gr(f,r)&&e.ref===n.ref)if(rn=!1,n.pendingProps=r=f,Zu(e,u))(e.flags&131072)!==0&&(rn=!0);else return n.lanes=e.lanes,Bi(e,n,u)}return Vu(e,n,a,r,u)}function jp(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Xp(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&el(n,f!==null?f.cachePool:null),f!==null?qh(n,f):_u(),Yh(n);else return r=n.lanes=536870912,Xp(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(el(n,f.cachePool),qh(n,f),ga(),n.memoizedState=null):(e!==null&&el(n,null),_u(),ga());return xn(e,n,u,a),n.child}function no(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Xp(e,n,a,r,u){var f=du();return f=f===null?null:{parent:an._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&el(n,null),_u(),Yh(n),e!==null&&Us(e,n,r,!0),n.childLanes=u,null}function gl(e,n){return n=_l({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Wp(e,n,a){return ts(n,e.child,null,a),e=gl(n,n.pendingProps),e.flags|=2,Wn(n),n.memoizedState=null,e}function dx(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(vt){if(r.mode==="hidden")return e=gl(n,r),n.lanes=536870912,no(null,e);if(yu(n),(e=Ht)?(e=a0(e,si),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:la!==null?{id:Ei,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=Ch(e),a.return=n,n.child=a,vn=n,Ht=null)):e=null,e===null)throw ua(n);return n.lanes=536870912,null}return gl(n,r)}var f=e.memoizedState;if(f!==null){var _=f.dehydrated;if(yu(n),u)if(n.flags&256)n.flags&=-257,n=Wp(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(rn||Us(e,n,a,!1),u=(a&e.childLanes)!==0,rn||u){if(r=Bt,r!==null&&(_=wr(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,qa(e,_),In(r,e,_),Gu;wl(),n=Wp(e,n,a)}else e=f.treeContext,Ht=oi(_.nextSibling),vn=n,vt=!0,ca=null,si=!1,e!==null&&Lh(n,e),n=gl(n,r),n.flags|=4096;return n}return e=Di(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function vl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Vu(e,n,a,r,u){return Qa(n),a=Mu(e,n,a,r,void 0,u),r=bu(),e!==null&&!rn?(Eu(e,n,u),Bi(e,n,u)):(vt&&r&&iu(n),n.flags|=1,xn(e,n,a,u),n.child)}function qp(e,n,a,r,u,f){return Qa(n),n.updateQueue=null,a=Kh(n,r,a,u),Zh(e),r=bu(),e!==null&&!rn?(Eu(e,n,f),Bi(e,n,f)):(vt&&r&&iu(n),n.flags|=1,xn(e,n,a,f),n.child)}function Yp(e,n,a,r,u){if(Qa(n),n.stateNode===null){var f=Cs,_=a.contextType;typeof _=="object"&&_!==null&&(f=_n(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Fu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},pu(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?_n(_):Cs,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Iu(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Fu.enqueueReplaceState(f,f.state,null),Qr(n,r,f,u),Kr(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var T=n.memoizedProps,I=is(a,T);f.props=I;var Q=f.context,de=a.contextType;_=Cs,typeof de=="object"&&de!==null&&(_=_n(de));var me=a.getDerivedStateFromProps;de=typeof me=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,de||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||Q!==_)&&Op(n,f,r,_),da=!1;var te=n.memoizedState;f.state=te,Qr(n,r,f,u),Kr(),Q=n.memoizedState,T||te!==Q||da?(typeof me=="function"&&(Iu(n,a,me,r),Q=n.memoizedState),(I=da||Up(n,a,I,r,te,Q,_))?(de||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),f.props=r,f.state=Q,f.context=_,r=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,mu(e,n),_=n.memoizedProps,de=is(a,_),f.props=de,me=n.pendingProps,te=f.context,Q=a.contextType,I=Cs,typeof Q=="object"&&Q!==null&&(I=_n(Q)),T=a.getDerivedStateFromProps,(Q=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==me||te!==I)&&Op(n,f,r,I),da=!1,te=n.memoizedState,f.state=te,Qr(n,r,f,u),Kr();var le=n.memoizedState;_!==me||te!==le||da||e!==null&&e.dependencies!==null&&Jo(e.dependencies)?(typeof T=="function"&&(Iu(n,a,T,r),le=n.memoizedState),(de=da||Up(n,a,de,r,te,le,I)||e!==null&&e.dependencies!==null&&Jo(e.dependencies))?(Q||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,le,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,le,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=le),f.props=r,f.state=le,f.context=I,r=de):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,vl(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=ts(n,e.child,null,u),n.child=ts(n,null,a,u)):xn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Bi(e,n,u),e}function Zp(e,n,a,r){return Za(),n.flags|=256,xn(e,n,a,r),n.child}var ku={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ju(e){return{baseLanes:e,cachePool:Ih()}}function Xu(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Yn),e}function Kp(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=e!==null&&e.memoizedState===null?!1:(Kt.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,e===null){if(vt){if(u?ma(n):ga(),(e=Ht)?(e=a0(e,si),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:la!==null?{id:Ei,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=Ch(e),a.return=n,n.child=a,vn=n,Ht=null)):e=null,e===null)throw ua(n);return Rf(e)?n.lanes=32:n.lanes=536870912,null}var T=r.children;return r=r.fallback,u?(ga(),u=n.mode,T=_l({mode:"hidden",children:T},u),r=Ya(r,u,a,null),T.return=n,r.return=n,T.sibling=r,n.child=T,r=n.child,r.memoizedState=ju(a),r.childLanes=Xu(e,_,a),n.memoizedState=ku,no(null,r)):(ma(n),Wu(n,T))}var I=e.memoizedState;if(I!==null&&(T=I.dehydrated,T!==null)){if(f)n.flags&256?(ma(n),n.flags&=-257,n=qu(e,n,a)):n.memoizedState!==null?(ga(),n.child=e.child,n.flags|=128,n=null):(ga(),T=r.fallback,u=n.mode,r=_l({mode:"visible",children:r.children},u),T=Ya(T,u,a,null),T.flags|=2,r.return=n,T.return=n,r.sibling=T,n.child=r,ts(n,e.child,null,a),r=n.child,r.memoizedState=ju(a),r.childLanes=Xu(e,_,a),n.memoizedState=ku,n=no(null,r));else if(ma(n),Rf(T)){if(_=T.nextSibling&&T.nextSibling.dataset,_)var Q=_.dgst;_=Q,r=Error(s(419)),r.stack="",r.digest=_,jr({value:r,source:null,stack:null}),n=qu(e,n,a)}else if(rn||Us(e,n,a,!1),_=(a&e.childLanes)!==0,rn||_){if(_=Bt,_!==null&&(r=wr(_,a),r!==0&&r!==I.retryLane))throw I.retryLane=r,qa(e,r),In(_,e,r),Gu;wf(T)||wl(),n=qu(e,n,a)}else wf(T)?(n.flags|=192,n.child=e.child,n=null):(e=I.treeContext,Ht=oi(T.nextSibling),vn=n,vt=!0,ca=null,si=!1,e!==null&&Lh(n,e),n=Wu(n,r.children),n.flags|=4096);return n}return u?(ga(),T=r.fallback,u=n.mode,I=e.child,Q=I.sibling,r=Di(I,{mode:"hidden",children:r.children}),r.subtreeFlags=I.subtreeFlags&65011712,Q!==null?T=Di(Q,T):(T=Ya(T,u,a,null),T.flags|=2),T.return=n,r.return=n,r.sibling=T,n.child=r,no(null,r),r=n.child,T=e.child.memoizedState,T===null?T=ju(a):(u=T.cachePool,u!==null?(I=an._currentValue,u=u.parent!==I?{parent:I,pool:I}:u):u=Ih(),T={baseLanes:T.baseLanes|a,cachePool:u}),r.memoizedState=T,r.childLanes=Xu(e,_,a),n.memoizedState=ku,no(e.child,r)):(ma(n),a=e.child,e=a.sibling,a=Di(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(_=n.deletions,_===null?(n.deletions=[e],n.flags|=16):_.push(e)),n.child=a,n.memoizedState=null,a)}function Wu(e,n){return n=_l({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function _l(e,n){return e=jn(22,e,null,n),e.lanes=0,e}function qu(e,n,a){return ts(n,e.child,null,a),e=Wu(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Qp(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),lu(e.return,n,a)}function Yu(e,n,a,r,u,f){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function Jp(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=Kt.current,T=(_&2)!==0;if(T?(_=_&1|2,n.flags|=128):_&=1,H(Kt,_),xn(e,n,r,a),r=vt?kr:0,!T&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qp(e,a,n);else if(e.tag===19)Qp(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&rl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Yu(n,!1,u,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&rl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Yu(n,!0,a,null,f,r);break;case"together":Yu(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Bi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),xa|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Us(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Di(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Di(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Zu(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Jo(e)))}function hx(e,n,a){switch(n.tag){case 3:Fe(n,n.stateNode.containerInfo),fa(n,an,e.memoizedState.cache),Za();break;case 27:case 5:We(n);break;case 4:Fe(n,n.stateNode.containerInfo);break;case 10:fa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,yu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(ma(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Kp(e,n,a):(ma(n),e=Bi(e,n,a),e!==null?e.sibling:null);ma(n);break;case 19:var u=(e.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(Us(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Jp(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),H(Kt,Kt.current),r)break;return null;case 22:return n.lanes=0,jp(e,n,a,n.pendingProps);case 24:fa(n,an,e.memoizedState.cache)}return Bi(e,n,a)}function $p(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)rn=!0;else{if(!Zu(e,a)&&(n.flags&128)===0)return rn=!1,hx(e,n,a);rn=(e.flags&131072)!==0}else rn=!1,vt&&(n.flags&1048576)!==0&&Dh(n,kr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=$a(n.elementType),n.type=e,typeof e=="function")eu(e)?(r=is(e,r),n.tag=1,n=Yp(null,n,e,r,a)):(n.tag=0,n=Vu(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===P){n.tag=11,n=Gp(null,n,e,r,a);break e}else if(u===B){n.tag=14,n=Vp(null,n,e,r,a);break e}}throw n=j(e)||e,Error(s(306,n,""))}}return n;case 0:return Vu(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=is(r,n.pendingProps),Yp(e,n,r,u,a);case 3:e:{if(Fe(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,mu(e,n),Qr(n,r,null,a);var _=n.memoizedState;if(r=_.cache,fa(n,an,r),r!==f.cache&&cu(n,[an],a,!0),Kr(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Zp(e,n,r,a);break e}else if(r!==u){u=ni(Error(s(424)),n),jr(u),n=Zp(e,n,r,a);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ht=oi(e.firstChild),vn=n,vt=!0,ca=null,si=!0,a=jh(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Za(),r===u){n=Bi(e,n,a);break e}xn(e,n,r,a)}n=n.child}return n;case 26:return vl(e,n),e===null?(a=u0(n.type,null,n.pendingProps,null))?n.memoizedState=a:vt||(a=n.type,e=n.pendingProps,r=Ol(Se.current).createElement(a),r[$t]=n,r[Mn]=e,yn(r,a,e),Ie(r),n.stateNode=r):n.memoizedState=u0(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return We(n),e===null&&vt&&(r=n.stateNode=o0(n.type,n.pendingProps,Se.current),vn=n,si=!0,u=Ht,Ea(n.type)?(Cf=u,Ht=oi(r.firstChild)):Ht=u),xn(e,n,n.pendingProps.children,a),vl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&vt&&((u=r=Ht)&&(r=kx(r,n.type,n.pendingProps,si),r!==null?(n.stateNode=r,vn=n,Ht=oi(r.firstChild),si=!1,u=!0):u=!1),u||ua(n)),We(n),u=n.type,f=n.pendingProps,_=e!==null?e.memoizedProps:null,r=f.children,Ef(u,f)?r=null:_!==null&&Ef(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Mu(e,n,ax,null,null,a),_o._currentValue=u),vl(e,n),xn(e,n,r,a),n.child;case 6:return e===null&&vt&&((e=a=Ht)&&(a=jx(a,n.pendingProps,si),a!==null?(n.stateNode=a,vn=n,Ht=null,e=!0):e=!1),e||ua(n)),null;case 13:return Kp(e,n,a);case 4:return Fe(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=ts(n,null,r,a):xn(e,n,r,a),n.child;case 11:return Gp(e,n,n.type,n.pendingProps,a);case 7:return xn(e,n,n.pendingProps,a),n.child;case 8:return xn(e,n,n.pendingProps.children,a),n.child;case 12:return xn(e,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,fa(n,n.type,r.value),xn(e,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,Qa(n),u=_n(u),r=r(u),n.flags|=1,xn(e,n,r,a),n.child;case 14:return Vp(e,n,n.type,n.pendingProps,a);case 15:return kp(e,n,n.type,n.pendingProps,a);case 19:return Jp(e,n,a);case 31:return dx(e,n,a);case 22:return jp(e,n,a,n.pendingProps);case 24:return Qa(n),r=_n(an),e===null?(u=du(),u===null&&(u=Bt,f=uu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},pu(n),fa(n,an,u)):((e.lanes&a)!==0&&(mu(e,n),Qr(n,null,null,a),Kr()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),fa(n,an,r)):(r=f.cache,fa(n,an,r),r!==u.cache&&cu(n,[an],a,!0))),xn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ii(e){e.flags|=4}function Ku(e,n,a,r,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Am())e.flags|=8192;else throw es=nl,hu}else e.flags&=-16777217}function em(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!m0(n))if(Am())e.flags|=8192;else throw es=nl,hu}function xl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Tt():536870912,e.lanes|=n,Xs|=n)}function io(e,n){if(!vt)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Gt(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function px(e,n,a){var r=n.pendingProps;switch(au(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gt(n),null;case 1:return Gt(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Oi(an),Oe(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ls(n)?Ii(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ru())),Gt(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ii(n),f!==null?(Gt(n),em(n,f)):(Gt(n),Ku(n,u,null,r,a))):f?f!==e.memoizedState?(Ii(n),Gt(n),em(n,f)):(Gt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ii(n),Gt(n),Ku(n,u,e,r,a)),null;case 27:if(ft(n),a=Se.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ii(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Gt(n),null}e=Y.current,Ls(n)?Uh(n):(e=o0(u,r,a),n.stateNode=e,Ii(n))}return Gt(n),null;case 5:if(ft(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ii(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Gt(n),null}if(f=Y.current,Ls(n))Uh(n);else{var _=Ol(Se.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[$t]=n,f[Mn]=r;e:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break e;for(;_.sibling===null;){if(_.return===null||_.return===n)break e;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;e:switch(yn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ii(n)}}return Gt(n),Ku(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ii(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Se.current,Ls(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=vn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[$t]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Km(e.nodeValue,a)),e||ua(n,!0)}else e=Ol(e).createTextNode(r),e[$t]=n,n.stateNode=e}return Gt(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Ls(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[$t]=n}else Za(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Gt(n),e=!1}else a=ru(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Wn(n),n):(Wn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Gt(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Ls(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[$t]=n}else Za(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Gt(n),u=!1}else u=ru(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Wn(n),n):(Wn(n),null)}return Wn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),xl(n,n.updateQueue),Gt(n),null);case 4:return Oe(),e===null&&xf(n.stateNode.containerInfo),Gt(n),null;case 10:return Oi(n.type),Gt(n),null;case 19:if(F(Kt),r=n.memoizedState,r===null)return Gt(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)io(r,!1);else{if(Yt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=rl(e),f!==null){for(n.flags|=128,io(r,!1),e=f.updateQueue,n.updateQueue=e,xl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Rh(a,e),a=a.sibling;return H(Kt,Kt.current&1|2),vt&&Li(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&ve()>El&&(n.flags|=128,u=!0,io(r,!1),n.lanes=4194304)}else{if(!u)if(e=rl(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,xl(n,e),io(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!vt)return Gt(n),null}else 2*ve()-r.renderingStartTime>El&&a!==536870912&&(n.flags|=128,u=!0,io(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ve(),e.sibling=null,a=Kt.current,H(Kt,u?a&1|2:a&1),vt&&Li(n,r.treeForkCount),e):(Gt(n),null);case 22:case 23:return Wn(n),xu(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Gt(n),n.subtreeFlags&6&&(n.flags|=8192)):Gt(n),a=n.updateQueue,a!==null&&xl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&F(Ja),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Oi(an),Gt(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function mx(e,n){switch(au(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Oi(an),Oe(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return ft(n),null;case 31:if(n.memoizedState!==null){if(Wn(n),n.alternate===null)throw Error(s(340));Za()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Wn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Za()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return F(Kt),null;case 4:return Oe(),null;case 10:return Oi(n.type),null;case 22:case 23:return Wn(n),xu(),e!==null&&F(Ja),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Oi(an),null;case 25:return null;default:return null}}function tm(e,n){switch(au(n),n.tag){case 3:Oi(an),Oe();break;case 26:case 27:case 5:ft(n);break;case 4:Oe();break;case 31:n.memoizedState!==null&&Wn(n);break;case 13:Wn(n);break;case 19:F(Kt);break;case 10:Oi(n.type);break;case 22:case 23:Wn(n),xu(),e!==null&&F(Ja);break;case 24:Oi(an)}}function ao(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(T){Rt(n,n.return,T)}}function va(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,u=n;var I=a,Q=T;try{Q()}catch(de){Rt(u,I,de)}}}r=r.next}while(r!==f)}}catch(de){Rt(n,n.return,de)}}function nm(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Wh(n,a)}catch(r){Rt(e,e.return,r)}}}function im(e,n,a){a.props=is(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Rt(e,n,r)}}function so(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(u){Rt(e,n,u)}}function Ai(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Rt(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Rt(e,n,u)}else a.current=null}function am(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Rt(e,e.return,u)}}function Qu(e,n,a){try{var r=e.stateNode;Bx(r,e.type,a,n),r[Mn]=n}catch(u){Rt(e,e.return,u)}}function sm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ea(e.type)||e.tag===4}function Ju(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||sm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ea(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $u(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ci));else if(r!==4&&(r===27&&Ea(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for($u(e,n,a),e=e.sibling;e!==null;)$u(e,n,a),e=e.sibling}function yl(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(r!==4&&(r===27&&Ea(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(yl(e,n,a),e=e.sibling;e!==null;)yl(e,n,a),e=e.sibling}function rm(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);yn(n,r,a),n[$t]=e,n[Mn]=a}catch(f){Rt(e,e.return,f)}}var Fi=!1,on=!1,ef=!1,om=typeof WeakSet=="function"?WeakSet:Set,pn=null;function gx(e,n){if(e=e.containerInfo,Mf=Gl,e=xh(e),qc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var _=0,T=-1,I=-1,Q=0,de=0,me=e,te=null;t:for(;;){for(var le;me!==a||u!==0&&me.nodeType!==3||(T=_+u),me!==f||r!==0&&me.nodeType!==3||(I=_+r),me.nodeType===3&&(_+=me.nodeValue.length),(le=me.firstChild)!==null;)te=me,me=le;for(;;){if(me===e)break t;if(te===a&&++Q===u&&(T=_),te===f&&++de===r&&(I=_),(le=me.nextSibling)!==null)break;me=te,te=me.parentNode}me=le}a=T===-1||I===-1?null:{start:T,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(bf={focusedElem:e,selectionRange:a},Gl=!1,pn=n;pn!==null;)if(n=pn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,pn=e;else for(;pn!==null;){switch(n=pn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var Le=is(a.type,u);e=r.getSnapshotBeforeUpdate(Le,f),r.__reactInternalSnapshotBeforeUpdate=e}catch(Ke){Rt(a,a.return,Ke)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Af(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Af(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,pn=e;break}pn=n.return}}function lm(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Gi(e,a),r&4&&ao(5,a);break;case 1:if(Gi(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(_){Rt(a,a.return,_)}else{var u=is(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(_){Rt(a,a.return,_)}}r&64&&nm(a),r&512&&so(a,a.return);break;case 3:if(Gi(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Wh(e,n)}catch(_){Rt(a,a.return,_)}}break;case 27:n===null&&r&4&&rm(a);case 26:case 5:Gi(e,a),n===null&&r&4&&am(a),r&512&&so(a,a.return);break;case 12:Gi(e,a);break;case 31:Gi(e,a),r&4&&fm(e,a);break;case 13:Gi(e,a),r&4&&dm(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Tx.bind(null,a),Xx(e,a))));break;case 22:if(r=a.memoizedState!==null||Fi,!r){n=n!==null&&n.memoizedState!==null||on,u=Fi;var f=on;Fi=r,(on=n)&&!f?Vi(e,a,(a.subtreeFlags&8772)!==0):Gi(e,a),Fi=u,on=f}break;case 30:break;default:Gi(e,a)}}function cm(e){var n=e.alternate;n!==null&&(e.alternate=null,cm(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ae(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var jt=null,On=!1;function Hi(e,n,a){for(a=a.child;a!==null;)um(e,n,a),a=a.sibling}function um(e,n,a){if(De&&typeof De.onCommitFiberUnmount=="function")try{De.onCommitFiberUnmount(Qe,a)}catch{}switch(a.tag){case 26:on||Ai(a,n),Hi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:on||Ai(a,n);var r=jt,u=On;Ea(a.type)&&(jt=a.stateNode,On=!1),Hi(e,n,a),mo(a.stateNode),jt=r,On=u;break;case 5:on||Ai(a,n);case 6:if(r=jt,u=On,jt=null,Hi(e,n,a),jt=r,On=u,jt!==null)if(On)try{(jt.nodeType===9?jt.body:jt.nodeName==="HTML"?jt.ownerDocument.body:jt).removeChild(a.stateNode)}catch(f){Rt(a,n,f)}else try{jt.removeChild(a.stateNode)}catch(f){Rt(a,n,f)}break;case 18:jt!==null&&(On?(e=jt,n0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),$s(e)):n0(jt,a.stateNode));break;case 4:r=jt,u=On,jt=a.stateNode.containerInfo,On=!0,Hi(e,n,a),jt=r,On=u;break;case 0:case 11:case 14:case 15:va(2,a,n),on||va(4,a,n),Hi(e,n,a);break;case 1:on||(Ai(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&im(a,n,r)),Hi(e,n,a);break;case 21:Hi(e,n,a);break;case 22:on=(r=on)||a.memoizedState!==null,Hi(e,n,a),on=r;break;default:Hi(e,n,a)}}function fm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{$s(e)}catch(a){Rt(n,n.return,a)}}}function dm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{$s(e)}catch(a){Rt(n,n.return,a)}}function vx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new om),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new om),n;default:throw Error(s(435,e.tag))}}function Sl(e,n){var a=vx(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Ax.bind(null,e,r);r.then(u,u)}})}function zn(e,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],f=e,_=n,T=_;e:for(;T!==null;){switch(T.tag){case 27:if(Ea(T.type)){jt=T.stateNode,On=!1;break e}break;case 5:jt=T.stateNode,On=!1;break e;case 3:case 4:jt=T.stateNode.containerInfo,On=!0;break e}T=T.return}if(jt===null)throw Error(s(160));um(f,_,u),jt=null,On=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)hm(n,e),n=n.sibling}var mi=null;function hm(e,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:zn(n,e),Pn(e),r&4&&(va(3,e,e.return),ao(3,e),va(5,e,e.return));break;case 1:zn(n,e),Pn(e),r&512&&(on||a===null||Ai(a,a.return)),r&64&&Fi&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=mi;if(zn(n,e),Pn(e),r&512&&(on||a===null||Ai(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=e.memoizedState,a===null)if(r===null)if(e.stateNode===null){e:{r=e.type,a=e.memoizedProps,u=u.ownerDocument||u;t:switch(r){case"title":f=u.getElementsByTagName("title")[0],(!f||f[oe]||f[$t]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(r),u.head.insertBefore(f,u.querySelector("head > title"))),yn(f,r,a),f[$t]=e,Ie(f),r=f;break e;case"link":var _=h0("link","href",u).get(r+(a.href||""));if(_){for(var T=0;T<_.length;T++)if(f=_[T],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(T,1);break t}}f=u.createElement(r),yn(f,r,a),u.head.appendChild(f);break;case"meta":if(_=h0("meta","content",u).get(r+(a.content||""))){for(T=0;T<_.length;T++)if(f=_[T],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(T,1);break t}}f=u.createElement(r),yn(f,r,a),u.head.appendChild(f);break;default:throw Error(s(468,r))}f[$t]=e,Ie(f),r=f}e.stateNode=r}else p0(u,e.type,e.stateNode);else e.stateNode=d0(u,r,e.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?p0(u,e.type,e.stateNode):d0(u,r,e.memoizedProps)):r===null&&e.stateNode!==null&&Qu(e,e.memoizedProps,a.memoizedProps)}break;case 27:zn(n,e),Pn(e),r&512&&(on||a===null||Ai(a,a.return)),a!==null&&r&4&&Qu(e,e.memoizedProps,a.memoizedProps);break;case 5:if(zn(n,e),Pn(e),r&512&&(on||a===null||Ai(a,a.return)),e.flags&32){u=e.stateNode;try{Ms(u,"")}catch(Le){Rt(e,e.return,Le)}}r&4&&e.stateNode!=null&&(u=e.memoizedProps,Qu(e,u,a!==null?a.memoizedProps:u)),r&1024&&(ef=!0);break;case 6:if(zn(n,e),Pn(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,a=e.stateNode;try{a.nodeValue=r}catch(Le){Rt(e,e.return,Le)}}break;case 3:if(Bl=null,u=mi,mi=zl(n.containerInfo),zn(n,e),mi=u,Pn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{$s(n.containerInfo)}catch(Le){Rt(e,e.return,Le)}ef&&(ef=!1,pm(e));break;case 4:r=mi,mi=zl(e.stateNode.containerInfo),zn(n,e),Pn(e),mi=r;break;case 12:zn(n,e),Pn(e);break;case 31:zn(n,e),Pn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Sl(e,r)));break;case 13:zn(n,e),Pn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(bl=ve()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Sl(e,r)));break;case 22:u=e.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,Q=Fi,de=on;if(Fi=Q||u,on=de||I,zn(n,e),on=de,Fi=Q,Pn(e),r&8192)e:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||I||Fi||on||as(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(f=I.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{T=I.stateNode;var me=I.memoizedProps.style,te=me!=null&&me.hasOwnProperty("display")?me.display:null;T.style.display=te==null||typeof te=="boolean"?"":(""+te).trim()}}catch(Le){Rt(I,I.return,Le)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=u?"":I.memoizedProps}catch(Le){Rt(I,I.return,Le)}}}else if(n.tag===18){if(a===null){I=n;try{var le=I.stateNode;u?i0(le,!0):i0(I.stateNode,!1)}catch(Le){Rt(I,I.return,Le)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,Sl(e,a))));break;case 19:zn(n,e),Pn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Sl(e,r)));break;case 30:break;case 21:break;default:zn(n,e),Pn(e)}}function Pn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(sm(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=Ju(e);yl(e,f,u);break;case 5:var _=a.stateNode;a.flags&32&&(Ms(_,""),a.flags&=-33);var T=Ju(e);yl(e,T,_);break;case 3:case 4:var I=a.stateNode.containerInfo,Q=Ju(e);$u(e,Q,I);break;default:throw Error(s(161))}}catch(de){Rt(e,e.return,de)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function pm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;pm(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Gi(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)lm(e,n.alternate,n),n=n.sibling}function as(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:va(4,n,n.return),as(n);break;case 1:Ai(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&im(n,n.return,a),as(n);break;case 27:mo(n.stateNode);case 26:case 5:Ai(n,n.return),as(n);break;case 22:n.memoizedState===null&&as(n);break;case 30:as(n);break;default:as(n)}e=e.sibling}}function Vi(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:Vi(u,f,a),ao(4,f);break;case 1:if(Vi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(Q){Rt(r,r.return,Q)}if(r=f,u=r.updateQueue,u!==null){var T=r.stateNode;try{var I=u.shared.hiddenCallbacks;if(I!==null)for(u.shared.hiddenCallbacks=null,u=0;u<I.length;u++)Xh(I[u],T)}catch(Q){Rt(r,r.return,Q)}}a&&_&64&&nm(f),so(f,f.return);break;case 27:rm(f);case 26:case 5:Vi(u,f,a),a&&r===null&&_&4&&am(f),so(f,f.return);break;case 12:Vi(u,f,a);break;case 31:Vi(u,f,a),a&&_&4&&fm(u,f);break;case 13:Vi(u,f,a),a&&_&4&&dm(u,f);break;case 22:f.memoizedState===null&&Vi(u,f,a),so(f,f.return);break;case 30:break;default:Vi(u,f,a)}n=n.sibling}}function tf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Xr(a))}function nf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xr(e))}function gi(e,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)mm(e,n,a,r),n=n.sibling}function mm(e,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:gi(e,n,a,r),u&2048&&ao(9,n);break;case 1:gi(e,n,a,r);break;case 3:gi(e,n,a,r),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xr(e)));break;case 12:if(u&2048){gi(e,n,a,r),e=n.stateNode;try{var f=n.memoizedProps,_=f.id,T=f.onPostCommit;typeof T=="function"&&T(_,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(I){Rt(n,n.return,I)}}else gi(e,n,a,r);break;case 31:gi(e,n,a,r);break;case 13:gi(e,n,a,r);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?gi(e,n,a,r):ro(e,n):f._visibility&2?gi(e,n,a,r):(f._visibility|=2,Vs(e,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&tf(_,n);break;case 24:gi(e,n,a,r),u&2048&&nf(n.alternate,n);break;default:gi(e,n,a,r)}}function Vs(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,_=n,T=a,I=r,Q=_.flags;switch(_.tag){case 0:case 11:case 15:Vs(f,_,T,I,u),ao(8,_);break;case 23:break;case 22:var de=_.stateNode;_.memoizedState!==null?de._visibility&2?Vs(f,_,T,I,u):ro(f,_):(de._visibility|=2,Vs(f,_,T,I,u)),u&&Q&2048&&tf(_.alternate,_);break;case 24:Vs(f,_,T,I,u),u&&Q&2048&&nf(_.alternate,_);break;default:Vs(f,_,T,I,u)}n=n.sibling}}function ro(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:ro(a,r),u&2048&&tf(r.alternate,r);break;case 24:ro(a,r),u&2048&&nf(r.alternate,r);break;default:ro(a,r)}n=n.sibling}}var oo=8192;function ks(e,n,a){if(e.subtreeFlags&oo)for(e=e.child;e!==null;)gm(e,n,a),e=e.sibling}function gm(e,n,a){switch(e.tag){case 26:ks(e,n,a),e.flags&oo&&e.memoizedState!==null&&iy(a,mi,e.memoizedState,e.memoizedProps);break;case 5:ks(e,n,a);break;case 3:case 4:var r=mi;mi=zl(e.stateNode.containerInfo),ks(e,n,a),mi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=oo,oo=16777216,ks(e,n,a),oo=r):ks(e,n,a));break;default:ks(e,n,a)}}function vm(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function lo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];pn=r,xm(r,e)}vm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_m(e),e=e.sibling}function _m(e){switch(e.tag){case 0:case 11:case 15:lo(e),e.flags&2048&&va(9,e,e.return);break;case 3:lo(e);break;case 12:lo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Ml(e)):lo(e);break;default:lo(e)}}function Ml(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];pn=r,xm(r,e)}vm(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:va(8,n,n.return),Ml(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ml(n));break;default:Ml(n)}e=e.sibling}}function xm(e,n){for(;pn!==null;){var a=pn;switch(a.tag){case 0:case 11:case 15:va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Xr(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,pn=r;else e:for(a=e;pn!==null;){r=pn;var u=r.sibling,f=r.return;if(cm(r),r===a){pn=null;break e}if(u!==null){u.return=f,pn=u;break e}pn=f}}}var _x={getCacheForType:function(e){var n=_n(an),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return _n(an).controller.signal}},xx=typeof WeakMap=="function"?WeakMap:Map,St=0,Bt=null,ht=null,mt=0,wt=0,qn=null,_a=!1,js=!1,af=!1,ki=0,Yt=0,xa=0,ss=0,sf=0,Yn=0,Xs=0,co=null,Bn=null,rf=!1,bl=0,ym=0,El=1/0,Tl=null,ya=null,cn=0,Sa=null,Ws=null,ji=0,of=0,lf=null,Sm=null,uo=0,cf=null;function Zn(){return(St&2)!==0&&mt!==0?mt&-mt:O.T!==null?mf():Cr()}function Mm(){if(Yn===0)if((mt&536870912)===0||vt){var e=V;V<<=1,(V&3932160)===0&&(V=262144),Yn=e}else Yn=536870912;return e=Xn.current,e!==null&&(e.flags|=32),Yn}function In(e,n,a){(e===Bt&&(wt===2||wt===9)||e.cancelPendingCommit!==null)&&(qs(e,0),Ma(e,mt,Yn,!1)),Zt(e,a),((St&2)===0||e!==Bt)&&(e===Bt&&((St&2)===0&&(ss|=a),Yt===4&&Ma(e,mt,Yn,!1)),wi(e))}function bm(e,n,a){if((St&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ve(e,n),u=r?Mx(e,n):ff(e,n,!0),f=r;do{if(u===0){js&&!r&&Ma(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!yx(a)){u=ff(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;e:{var T=e;u=co;var I=T.current.memoizedState.isDehydrated;if(I&&(qs(T,_).flags|=256),_=ff(T,_,!1),_!==2){if(af&&!I){T.errorRecoveryDisabledLanes|=f,ss|=f,u=4;break e}f=Bn,Bn=u,f!==null&&(Bn===null?Bn=f:Bn.push.apply(Bn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){qs(e,0),Ma(e,n,0,!0);break}e:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Ma(r,n,Yn,!_a);break e;case 2:Bn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=bl+300-ve(),10<u)){if(Ma(r,n,Yn,!_a),Ze(r,0,!0)!==0)break e;ji=n,r.timeoutHandle=e0(Em.bind(null,r,a,Bn,Tl,rf,n,Yn,ss,Xs,_a,f,"Throttled",-0,0),u);break e}Em(r,a,Bn,Tl,rf,n,Yn,ss,Xs,_a,f,null,-0,0)}}break}while(!0);wi(e)}function Em(e,n,a,r,u,f,_,T,I,Q,de,me,te,le){if(e.timeoutHandle=-1,me=n.subtreeFlags,me&8192||(me&16785408)===16785408){me={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ci},gm(n,f,me);var Le=(f&62914560)===f?bl-ve():(f&4194048)===f?ym-ve():0;if(Le=ay(me,Le),Le!==null){ji=f,e.cancelPendingCommit=Le(Lm.bind(null,e,n,f,a,r,u,_,T,I,de,me,null,te,le)),Ma(e,f,_,!Q);return}}Lm(e,n,f,a,r,u,_,T,I)}function yx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!kn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ma(e,n,a,r){n&=~sf,n&=~ss,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-je(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&hn(e,a,n)}function Al(){return(St&6)===0?(fo(0),!1):!0}function uf(){if(ht!==null){if(wt===0)var e=ht.return;else e=ht,Ui=Ka=null,Tu(e),Bs=null,qr=0,e=ht;for(;e!==null;)tm(e.alternate,e),e=e.return;ht=null}}function qs(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Hx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ji=0,uf(),Bt=e,ht=a=Di(e.current,null),mt=n,wt=0,qn=null,_a=!1,js=Ve(e,n),af=!1,Xs=Yn=sf=ss=xa=Yt=0,Bn=co=null,rf=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var u=31-je(r),f=1<<u;n|=e[u],r&=~f}return ki=n,qo(),a}function Tm(e,n){it=null,O.H=to,n===Ps||n===tl?(n=Gh(),wt=3):n===hu?(n=Gh(),wt=4):wt=n===Gu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,qn=n,ht===null&&(Yt=1,ml(e,ni(n,e.current)))}function Am(){var e=Xn.current;return e===null?!0:(mt&4194048)===mt?ri===null:(mt&62914560)===mt||(mt&536870912)!==0?e===ri:!1}function wm(){var e=O.H;return O.H=to,e===null?to:e}function Rm(){var e=O.A;return O.A=_x,e}function wl(){Yt=4,_a||(mt&4194048)!==mt&&Xn.current!==null||(js=!0),(xa&134217727)===0&&(ss&134217727)===0||Bt===null||Ma(Bt,mt,Yn,!1)}function ff(e,n,a){var r=St;St|=2;var u=wm(),f=Rm();(Bt!==e||mt!==n)&&(Tl=null,qs(e,n)),n=!1;var _=Yt;e:do try{if(wt!==0&&ht!==null){var T=ht,I=qn;switch(wt){case 8:uf(),_=6;break e;case 3:case 2:case 9:case 6:Xn.current===null&&(n=!0);var Q=wt;if(wt=0,qn=null,Ys(e,T,I,Q),a&&js){_=0;break e}break;default:Q=wt,wt=0,qn=null,Ys(e,T,I,Q)}}Sx(),_=Yt;break}catch(de){Tm(e,de)}while(!0);return n&&e.shellSuspendCounter++,Ui=Ka=null,St=r,O.H=u,O.A=f,ht===null&&(Bt=null,mt=0,qo()),_}function Sx(){for(;ht!==null;)Cm(ht)}function Mx(e,n){var a=St;St|=2;var r=wm(),u=Rm();Bt!==e||mt!==n?(Tl=null,El=ve()+500,qs(e,n)):js=Ve(e,n);e:do try{if(wt!==0&&ht!==null){n=ht;var f=qn;t:switch(wt){case 1:wt=0,qn=null,Ys(e,n,f,1);break;case 2:case 9:if(Fh(f)){wt=0,qn=null,Nm(n);break}n=function(){wt!==2&&wt!==9||Bt!==e||(wt=7),wi(e)},f.then(n,n);break e;case 3:wt=7;break e;case 4:wt=5;break e;case 7:Fh(f)?(wt=0,qn=null,Nm(n)):(wt=0,qn=null,Ys(e,n,f,7));break;case 5:var _=null;switch(ht.tag){case 26:_=ht.memoizedState;case 5:case 27:var T=ht;if(_?m0(_):T.stateNode.complete){wt=0,qn=null;var I=T.sibling;if(I!==null)ht=I;else{var Q=T.return;Q!==null?(ht=Q,Rl(Q)):ht=null}break t}}wt=0,qn=null,Ys(e,n,f,5);break;case 6:wt=0,qn=null,Ys(e,n,f,6);break;case 8:uf(),Yt=6;break e;default:throw Error(s(462))}}bx();break}catch(de){Tm(e,de)}while(!0);return Ui=Ka=null,O.H=r,O.A=u,St=a,ht!==null?0:(Bt=null,mt=0,qo(),Yt)}function bx(){for(;ht!==null&&!ye();)Cm(ht)}function Cm(e){var n=$p(e.alternate,e,ki);e.memoizedProps=e.pendingProps,n===null?Rl(e):ht=n}function Nm(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=qp(a,n,n.pendingProps,n.type,void 0,mt);break;case 11:n=qp(a,n,n.pendingProps,n.type.render,n.ref,mt);break;case 5:Tu(n);default:tm(a,n),n=ht=Rh(n,ki),n=$p(a,n,ki)}e.memoizedProps=e.pendingProps,n===null?Rl(e):ht=n}function Ys(e,n,a,r){Ui=Ka=null,Tu(n),Bs=null,qr=0;var u=n.return;try{if(fx(e,u,n,a,mt)){Yt=1,ml(e,ni(a,e.current)),ht=null;return}}catch(f){if(u!==null)throw ht=u,f;Yt=1,ml(e,ni(a,e.current)),ht=null;return}n.flags&32768?(vt||r===1?e=!0:js||(mt&536870912)!==0?e=!1:(_a=e=!0,(r===2||r===9||r===3||r===6)&&(r=Xn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Dm(n,e)):Rl(n)}function Rl(e){var n=e;do{if((n.flags&32768)!==0){Dm(n,_a);return}e=n.return;var a=px(n.alternate,n,ki);if(a!==null){ht=a;return}if(n=n.sibling,n!==null){ht=n;return}ht=n=e}while(n!==null);Yt===0&&(Yt=5)}function Dm(e,n){do{var a=mx(e.alternate,e);if(a!==null){a.flags&=32767,ht=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){ht=e;return}ht=e=a}while(e!==null);Yt=6,ht=null}function Lm(e,n,a,r,u,f,_,T,I){e.cancelPendingCommit=null;do Cl();while(cn!==0);if((St&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=Jc,Nt(e,a,f,_,T,I),e===Bt&&(ht=Bt=null,mt=0),Ws=n,Sa=e,ji=a,of=f,lf=u,Sm=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,wx(qe,function(){return Bm(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=O.T,O.T=null,u=W.p,W.p=2,_=St,St|=4;try{gx(e,n,a)}finally{St=_,W.p=u,O.T=r}}cn=1,Um(),Om(),zm()}}function Um(){if(cn===1){cn=0;var e=Sa,n=Ws,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var r=W.p;W.p=2;var u=St;St|=4;try{hm(n,e);var f=bf,_=xh(e.containerInfo),T=f.focusedElem,I=f.selectionRange;if(_!==T&&T&&T.ownerDocument&&_h(T.ownerDocument.documentElement,T)){if(I!==null&&qc(T)){var Q=I.start,de=I.end;if(de===void 0&&(de=Q),"selectionStart"in T)T.selectionStart=Q,T.selectionEnd=Math.min(de,T.value.length);else{var me=T.ownerDocument||document,te=me&&me.defaultView||window;if(te.getSelection){var le=te.getSelection(),Le=T.textContent.length,Ke=Math.min(I.start,Le),Ut=I.end===void 0?Ke:Math.min(I.end,Le);!le.extend&&Ke>Ut&&(_=Ut,Ut=Ke,Ke=_);var X=vh(T,Ke),k=vh(T,Ut);if(X&&k&&(le.rangeCount!==1||le.anchorNode!==X.node||le.anchorOffset!==X.offset||le.focusNode!==k.node||le.focusOffset!==k.offset)){var K=me.createRange();K.setStart(X.node,X.offset),le.removeAllRanges(),Ke>Ut?(le.addRange(K),le.extend(k.node,k.offset)):(K.setEnd(k.node,k.offset),le.addRange(K))}}}}for(me=[],le=T;le=le.parentNode;)le.nodeType===1&&me.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<me.length;T++){var pe=me[T];pe.element.scrollLeft=pe.left,pe.element.scrollTop=pe.top}}Gl=!!Mf,bf=Mf=null}finally{St=u,W.p=r,O.T=a}}e.current=n,cn=2}}function Om(){if(cn===2){cn=0;var e=Sa,n=Ws,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var r=W.p;W.p=2;var u=St;St|=4;try{lm(e,n.alternate,n)}finally{St=u,W.p=r,O.T=a}}cn=3}}function zm(){if(cn===4||cn===3){cn=0,xe();var e=Sa,n=Ws,a=ji,r=Sm;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?cn=5:(cn=0,Ws=Sa=null,Pm(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(ya=null),na(a),n=n.stateNode,De&&typeof De.onCommitFiberRoot=="function")try{De.onCommitFiberRoot(Qe,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=O.T,u=W.p,W.p=2,O.T=null;try{for(var f=e.onRecoverableError,_=0;_<r.length;_++){var T=r[_];f(T.value,{componentStack:T.stack})}}finally{O.T=n,W.p=u}}(ji&3)!==0&&Cl(),wi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===cf?uo++:(uo=0,cf=e):uo=0,fo(0)}}function Pm(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Xr(n)))}function Cl(){return Um(),Om(),zm(),Bm()}function Bm(){if(cn!==5)return!1;var e=Sa,n=of;of=0;var a=na(ji),r=O.T,u=W.p;try{W.p=32>a?32:a,O.T=null,a=lf,lf=null;var f=Sa,_=ji;if(cn=0,Ws=Sa=null,ji=0,(St&6)!==0)throw Error(s(331));var T=St;if(St|=4,_m(f.current),mm(f,f.current,_,a),St=T,fo(0,!1),De&&typeof De.onPostCommitFiberRoot=="function")try{De.onPostCommitFiberRoot(Qe,f)}catch{}return!0}finally{W.p=u,O.T=r,Pm(e,n)}}function Im(e,n,a){n=ni(a,n),n=Hu(e.stateNode,n,2),e=pa(e,n,2),e!==null&&(Zt(e,2),wi(e))}function Rt(e,n,a){if(e.tag===3)Im(e,e,a);else for(;n!==null;){if(n.tag===3){Im(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ya===null||!ya.has(r))){e=ni(a,e),a=Fp(2),r=pa(n,a,2),r!==null&&(Hp(a,r,n,e),Zt(r,2),wi(r));break}}n=n.return}}function df(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new xx;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(af=!0,u.add(a),e=Ex.bind(null,e,n,a),n.then(e,e))}function Ex(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Bt===e&&(mt&a)===a&&(Yt===4||Yt===3&&(mt&62914560)===mt&&300>ve()-bl?(St&2)===0&&qs(e,0):sf|=a,Xs===mt&&(Xs=0)),wi(e)}function Fm(e,n){n===0&&(n=Tt()),e=qa(e,n),e!==null&&(Zt(e,n),wi(e))}function Tx(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Fm(e,a)}function Ax(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Fm(e,a)}function wx(e,n){return w(e,n)}var Nl=null,Zs=null,hf=!1,Dl=!1,pf=!1,ba=0;function wi(e){e!==Zs&&e.next===null&&(Zs===null?Nl=Zs=e:Zs=Zs.next=e),Dl=!0,hf||(hf=!0,Cx())}function fo(e,n){if(!pf&&Dl){pf=!0;do for(var a=!1,r=Nl;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,T=r.pingedLanes;f=(1<<31-je(42|e)+1)-1,f&=u&~(_&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,km(r,f))}else f=mt,f=Ze(r,r===Bt?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ve(r,f)||(a=!0,km(r,f));r=r.next}while(a);pf=!1}}function Rx(){Hm()}function Hm(){Dl=hf=!1;var e=0;ba!==0&&Fx()&&(e=ba);for(var n=ve(),a=null,r=Nl;r!==null;){var u=r.next,f=Gm(r,n);f===0?(r.next=null,a===null?Nl=u:a.next=u,u===null&&(Zs=a)):(a=r,(e!==0||(f&3)!==0)&&(Dl=!0)),r=u}cn!==0&&cn!==5||fo(e),ba!==0&&(ba=0)}function Gm(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var _=31-je(f),T=1<<_,I=u[_];I===-1?((T&a)===0||(T&r)!==0)&&(u[_]=Ct(T,n)):I<=n&&(e.expiredLanes|=T),f&=~T}if(n=Bt,a=mt,a=Ze(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(wt===2||wt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&se(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ve(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&se(r),na(a)){case 2:case 8:a=Ue;break;case 32:a=qe;break;case 268435456:a=_e;break;default:a=qe}return r=Vm.bind(null,e),a=w(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&se(r),e.callbackPriority=2,e.callbackNode=null,2}function Vm(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Cl()&&e.callbackNode!==a)return null;var r=mt;return r=Ze(e,e===Bt?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(bm(e,r,n),Gm(e,ve()),e.callbackNode!=null&&e.callbackNode===a?Vm.bind(null,e):null)}function km(e,n){if(Cl())return null;bm(e,n,!0)}function Cx(){Gx(function(){(St&6)!==0?w(Re,Rx):Hm()})}function mf(){if(ba===0){var e=Os;e===0&&(e=Ee,Ee<<=1,(Ee&261888)===0&&(Ee=256)),ba=e}return ba}function jm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Fo(""+e)}function Xm(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Nx(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=jm((u[Mn]||null).action),_=r.submitter;_&&(n=(n=_[Mn]||null)?jm(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var T=new ko("action","action",null,r,u);e.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ba!==0){var I=_?Xm(u,_):new FormData(u);Ou(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(T.preventDefault(),I=_?Xm(u,_):new FormData(u),Ou(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var gf=0;gf<Qc.length;gf++){var vf=Qc[gf],Dx=vf.toLowerCase(),Lx=vf[0].toUpperCase()+vf.slice(1);pi(Dx,"on"+Lx)}pi(Mh,"onAnimationEnd"),pi(bh,"onAnimationIteration"),pi(Eh,"onAnimationStart"),pi("dblclick","onDoubleClick"),pi("focusin","onFocus"),pi("focusout","onBlur"),pi(Y_,"onTransitionRun"),pi(Z_,"onTransitionStart"),pi(K_,"onTransitionCancel"),pi(Th,"onTransitionEnd"),en("onMouseEnter",["mouseout","mouseover"]),en("onMouseLeave",["mouseout","mouseover"]),en("onPointerEnter",["pointerout","pointerover"]),en("onPointerLeave",["pointerout","pointerover"]),At("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),At("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),At("onBeforeInput",["compositionend","keypress","textInput","paste"]),At("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),At("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),At("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ux=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ho));function Wm(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;e:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var T=r[_],I=T.instance,Q=T.currentTarget;if(T=T.listener,I!==f&&u.isPropagationStopped())break e;f=T,u.currentTarget=Q;try{f(u)}catch(de){Wo(de)}u.currentTarget=null,f=I}else for(_=0;_<r.length;_++){if(T=r[_],I=T.instance,Q=T.currentTarget,T=T.listener,I!==f&&u.isPropagationStopped())break e;f=T,u.currentTarget=Q;try{f(u)}catch(de){Wo(de)}u.currentTarget=null,f=I}}}}function pt(e,n){var a=n[Nr];a===void 0&&(a=n[Nr]=new Set);var r=e+"__bubble";a.has(r)||(qm(n,e,2,!1),a.add(r))}function _f(e,n,a){var r=0;n&&(r|=4),qm(a,e,r,n)}var Ll="_reactListening"+Math.random().toString(36).slice(2);function xf(e){if(!e[Ll]){e[Ll]=!0,$e.forEach(function(a){a!=="selectionchange"&&(Ux.has(a)||_f(a,!1,e),_f(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ll]||(n[Ll]=!0,_f("selectionchange",!1,n))}}function qm(e,n,a,r){switch(M0(n)){case 2:var u=oy;break;case 8:u=ly;break;default:u=Of}a=u.bind(null,n,a,e),u=void 0,!Ic||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function yf(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===u)break;if(_===4)for(_=r.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;T!==null;){if(_=Ce(T),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){r=f=_;continue e}T=T.parentNode}}r=r.return}Jd(function(){var Q=f,de=Pc(a),me=[];e:{var te=Ah.get(e);if(te!==void 0){var le=ko,Le=e;switch(e){case"keypress":if(Go(a)===0)break e;case"keydown":case"keyup":le=A_;break;case"focusin":Le="focus",le=Vc;break;case"focusout":Le="blur",le=Vc;break;case"beforeblur":case"afterblur":le=Vc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=th;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=p_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=C_;break;case Mh:case bh:case Eh:le=v_;break;case Th:le=D_;break;case"scroll":case"scrollend":le=d_;break;case"wheel":le=U_;break;case"copy":case"cut":case"paste":le=x_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=ih;break;case"toggle":case"beforetoggle":le=z_}var Ke=(n&4)!==0,Ut=!Ke&&(e==="scroll"||e==="scrollend"),X=Ke?te!==null?te+"Capture":null:te;Ke=[];for(var k=Q,K;k!==null;){var pe=k;if(K=pe.stateNode,pe=pe.tag,pe!==5&&pe!==26&&pe!==27||K===null||X===null||(pe=Or(k,X),pe!=null&&Ke.push(po(k,pe,K))),Ut)break;k=k.return}0<Ke.length&&(te=new le(te,Le,null,a,de),me.push({event:te,listeners:Ke}))}}if((n&7)===0){e:{if(te=e==="mouseover"||e==="pointerover",le=e==="mouseout"||e==="pointerout",te&&a!==zc&&(Le=a.relatedTarget||a.fromElement)&&(Ce(Le)||Le[ia]))break e;if((le||te)&&(te=de.window===de?de:(te=de.ownerDocument)?te.defaultView||te.parentWindow:window,le?(Le=a.relatedTarget||a.toElement,le=Q,Le=Le?Ce(Le):null,Le!==null&&(Ut=c(Le),Ke=Le.tag,Le!==Ut||Ke!==5&&Ke!==27&&Ke!==6)&&(Le=null)):(le=null,Le=Q),le!==Le)){if(Ke=th,pe="onMouseLeave",X="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(Ke=ih,pe="onPointerLeave",X="onPointerEnter",k="pointer"),Ut=le==null?te:Xe(le),K=Le==null?te:Xe(Le),te=new Ke(pe,k+"leave",le,a,de),te.target=Ut,te.relatedTarget=K,pe=null,Ce(de)===Q&&(Ke=new Ke(X,k+"enter",Le,a,de),Ke.target=K,Ke.relatedTarget=Ut,pe=Ke),Ut=pe,le&&Le)t:{for(Ke=Ox,X=le,k=Le,K=0,pe=X;pe;pe=Ke(pe))K++;pe=0;for(var ke=k;ke;ke=Ke(ke))pe++;for(;0<K-pe;)X=Ke(X),K--;for(;0<pe-K;)k=Ke(k),pe--;for(;K--;){if(X===k||k!==null&&X===k.alternate){Ke=X;break t}X=Ke(X),k=Ke(k)}Ke=null}else Ke=null;le!==null&&Ym(me,te,le,Ke,!1),Le!==null&&Ut!==null&&Ym(me,Ut,Le,Ke,!0)}}e:{if(te=Q?Xe(Q):window,le=te.nodeName&&te.nodeName.toLowerCase(),le==="select"||le==="input"&&te.type==="file")var _t=fh;else if(ch(te))if(dh)_t=X_;else{_t=k_;var Pe=V_}else le=te.nodeName,!le||le.toLowerCase()!=="input"||te.type!=="checkbox"&&te.type!=="radio"?Q&&Oc(Q.elementType)&&(_t=fh):_t=j_;if(_t&&(_t=_t(e,Q))){uh(me,_t,a,de);break e}Pe&&Pe(e,te,Q),e==="focusout"&&Q&&te.type==="number"&&Q.memoizedProps.value!=null&&Uc(te,"number",te.value)}switch(Pe=Q?Xe(Q):window,e){case"focusin":(ch(Pe)||Pe.contentEditable==="true")&&(As=Pe,Yc=Q,Vr=null);break;case"focusout":Vr=Yc=As=null;break;case"mousedown":Zc=!0;break;case"contextmenu":case"mouseup":case"dragend":Zc=!1,yh(me,a,de);break;case"selectionchange":if(q_)break;case"keydown":case"keyup":yh(me,a,de)}var rt;if(jc)e:{switch(e){case"compositionstart":var gt="onCompositionStart";break e;case"compositionend":gt="onCompositionEnd";break e;case"compositionupdate":gt="onCompositionUpdate";break e}gt=void 0}else Ts?oh(e,a)&&(gt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(gt="onCompositionStart");gt&&(ah&&a.locale!=="ko"&&(Ts||gt!=="onCompositionStart"?gt==="onCompositionEnd"&&Ts&&(rt=$d()):(oa=de,Fc="value"in oa?oa.value:oa.textContent,Ts=!0)),Pe=Ul(Q,gt),0<Pe.length&&(gt=new nh(gt,e,null,a,de),me.push({event:gt,listeners:Pe}),rt?gt.data=rt:(rt=lh(a),rt!==null&&(gt.data=rt)))),(rt=B_?I_(e,a):F_(e,a))&&(gt=Ul(Q,"onBeforeInput"),0<gt.length&&(Pe=new nh("onBeforeInput","beforeinput",null,a,de),me.push({event:Pe,listeners:gt}),Pe.data=rt)),Nx(me,e,Q,a,de)}Wm(me,n)})}function po(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Ul(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Or(e,a),u!=null&&r.unshift(po(e,u,f)),u=Or(e,n),u!=null&&r.push(po(e,u,f))),e.tag===3)return r;e=e.return}return[]}function Ox(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ym(e,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var T=a,I=T.alternate,Q=T.stateNode;if(T=T.tag,I!==null&&I===r)break;T!==5&&T!==26&&T!==27||Q===null||(I=Q,u?(Q=Or(a,f),Q!=null&&_.unshift(po(a,Q,I))):u||(Q=Or(a,f),Q!=null&&_.push(po(a,Q,I)))),a=a.return}_.length!==0&&e.push({event:n,listeners:_})}var zx=/\r\n?/g,Px=/\u0000|\uFFFD/g;function Zm(e){return(typeof e=="string"?e:""+e).replace(zx,`
`).replace(Px,"")}function Km(e,n){return n=Zm(n),Zm(e)===n}function Lt(e,n,a,r,u,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Ms(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&Ms(e,""+r);break;case"className":Pt(e,"class",r);break;case"tabIndex":Pt(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Pt(e,a,r);break;case"style":Kd(e,r,f);break;case"data":if(n!=="object"){Pt(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Fo(""+r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Lt(e,n,"name",u.name,u,null),Lt(e,n,"formEncType",u.formEncType,u,null),Lt(e,n,"formMethod",u.formMethod,u,null),Lt(e,n,"formTarget",u.formTarget,u,null)):(Lt(e,n,"encType",u.encType,u,null),Lt(e,n,"method",u.method,u,null),Lt(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Fo(""+r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Ci);break;case"onScroll":r!=null&&pt("scroll",e);break;case"onScrollEnd":r!=null&&pt("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Fo(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""+r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":pt("beforetoggle",e),pt("toggle",e),aa(e,"popover",r);break;case"xlinkActuate":gn(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":gn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":gn(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":gn(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":gn(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":gn(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":gn(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":gn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":gn(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":aa(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=u_.get(a)||a,aa(e,a,r))}}function Sf(e,n,a,r,u,f){switch(a){case"style":Kd(e,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof r=="string"?Ms(e,r):(typeof r=="number"||typeof r=="bigint")&&Ms(e,""+r);break;case"onScroll":r!=null&&pt("scroll",e);break;case"onScrollEnd":r!=null&&pt("scrollend",e);break;case"onClick":r!=null&&(e.onclick=Ci);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!et.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[Mn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof r=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,r,u);break e}a in e?e[a]=r:r===!0?e.setAttribute(a,""):aa(e,a,r)}}}function yn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pt("error",e),pt("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Lt(e,n,f,_,a,null)}}u&&Lt(e,n,"srcSet",a.srcSet,a,null),r&&Lt(e,n,"src",a.src,a,null);return;case"input":pt("invalid",e);var T=f=_=u=null,I=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var de=a[r];if(de!=null)switch(r){case"name":u=de;break;case"type":_=de;break;case"checked":I=de;break;case"defaultChecked":Q=de;break;case"value":f=de;break;case"defaultValue":T=de;break;case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(s(137,n));break;default:Lt(e,n,r,de,a,null)}}Ur(e,f,T,I,Q,_,u,!1);return;case"select":pt("invalid",e),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:Lt(e,n,u,T,a,null)}n=f,a=_,e.multiple=!!r,n!=null?Ss(e,!!r,n,!1):a!=null&&Ss(e,!!r,a,!0);return;case"textarea":pt("invalid",e),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(T=a[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Lt(e,n,_,T,a,null)}Yd(e,r,u,f);return;case"option":for(I in a)a.hasOwnProperty(I)&&(r=a[I],r!=null)&&(I==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":Lt(e,n,I,r,a,null));return;case"dialog":pt("beforetoggle",e),pt("toggle",e),pt("cancel",e),pt("close",e);break;case"iframe":case"object":pt("load",e);break;case"video":case"audio":for(r=0;r<ho.length;r++)pt(ho[r],e);break;case"image":pt("error",e),pt("load",e);break;case"details":pt("toggle",e);break;case"embed":case"source":case"link":pt("error",e),pt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Lt(e,n,Q,r,a,null)}return;default:if(Oc(n)){for(de in a)a.hasOwnProperty(de)&&(r=a[de],r!==void 0&&Sf(e,n,de,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Lt(e,n,T,r,a,null))}function Bx(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,T=null,I=null,Q=null,de=null;for(le in a){var me=a[le];if(a.hasOwnProperty(le)&&me!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":I=me;default:r.hasOwnProperty(le)||Lt(e,n,le,null,r,me)}}for(var te in r){var le=r[te];if(me=a[te],r.hasOwnProperty(te)&&(le!=null||me!=null))switch(te){case"type":f=le;break;case"name":u=le;break;case"checked":Q=le;break;case"defaultChecked":de=le;break;case"value":_=le;break;case"defaultValue":T=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,n));break;default:le!==me&&Lt(e,n,te,le,r,me)}}Lr(e,_,T,I,Q,de,f,u);return;case"select":le=_=T=te=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":le=I;default:r.hasOwnProperty(f)||Lt(e,n,f,null,r,I)}for(u in r)if(f=r[u],I=a[u],r.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":te=f;break;case"defaultValue":T=f;break;case"multiple":_=f;default:f!==I&&Lt(e,n,u,f,r,I)}n=T,a=_,r=le,te!=null?Ss(e,!!a,te,!1):!!r!=!!a&&(n!=null?Ss(e,!!a,n,!0):Ss(e,!!a,a?[]:"",!1));return;case"textarea":le=te=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Lt(e,n,T,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":te=u;break;case"defaultValue":le=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Lt(e,n,_,u,r,f)}qd(e,te,le);return;case"option":for(var Le in a)te=a[Le],a.hasOwnProperty(Le)&&te!=null&&!r.hasOwnProperty(Le)&&(Le==="selected"?e.selected=!1:Lt(e,n,Le,null,r,te));for(I in r)te=r[I],le=a[I],r.hasOwnProperty(I)&&te!==le&&(te!=null||le!=null)&&(I==="selected"?e.selected=te&&typeof te!="function"&&typeof te!="symbol":Lt(e,n,I,te,r,le));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ke in a)te=a[Ke],a.hasOwnProperty(Ke)&&te!=null&&!r.hasOwnProperty(Ke)&&Lt(e,n,Ke,null,r,te);for(Q in r)if(te=r[Q],le=a[Q],r.hasOwnProperty(Q)&&te!==le&&(te!=null||le!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(te!=null)throw Error(s(137,n));break;default:Lt(e,n,Q,te,r,le)}return;default:if(Oc(n)){for(var Ut in a)te=a[Ut],a.hasOwnProperty(Ut)&&te!==void 0&&!r.hasOwnProperty(Ut)&&Sf(e,n,Ut,void 0,r,te);for(de in r)te=r[de],le=a[de],!r.hasOwnProperty(de)||te===le||te===void 0&&le===void 0||Sf(e,n,de,te,r,le);return}}for(var X in a)te=a[X],a.hasOwnProperty(X)&&te!=null&&!r.hasOwnProperty(X)&&Lt(e,n,X,null,r,te);for(me in r)te=r[me],le=a[me],!r.hasOwnProperty(me)||te===le||te==null&&le==null||Lt(e,n,me,te,r,le)}function Qm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ix(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,T=u.duration;if(f&&T&&Qm(_)){for(_=0,T=u.responseEnd,r+=1;r<a.length;r++){var I=a[r],Q=I.startTime;if(Q>T)break;var de=I.transferSize,me=I.initiatorType;de&&Qm(me)&&(I=I.responseEnd,_+=de*(I<T?1:(T-Q)/(I-Q)))}if(--r,n+=8*(f+_)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Mf=null,bf=null;function Ol(e){return e.nodeType===9?e:e.ownerDocument}function Jm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function $m(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Ef(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Tf=null;function Fx(){var e=window.event;return e&&e.type==="popstate"?e===Tf?!1:(Tf=e,!0):(Tf=null,!1)}var e0=typeof setTimeout=="function"?setTimeout:void 0,Hx=typeof clearTimeout=="function"?clearTimeout:void 0,t0=typeof Promise=="function"?Promise:void 0,Gx=typeof queueMicrotask=="function"?queueMicrotask:typeof t0<"u"?function(e){return t0.resolve(null).then(e).catch(Vx)}:e0;function Vx(e){setTimeout(function(){throw e})}function Ea(e){return e==="head"}function n0(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),$s(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")mo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,mo(a);for(var f=a.firstChild;f;){var _=f.nextSibling,T=f.nodeName;f[oe]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&mo(e.ownerDocument.body);a=u}while(a);$s(n)}function i0(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Af(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Af(a),ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function kx(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[oe])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=oi(e.nextSibling),e===null)break}return null}function jx(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=oi(e.nextSibling),e===null))return null;return e}function a0(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=oi(e.nextSibling),e===null))return null;return e}function wf(e){return e.data==="$?"||e.data==="$~"}function Rf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Xx(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function oi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Cf=null;function s0(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return oi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function r0(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function o0(e,n,a){switch(n=Ol(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function mo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ae(e)}var li=new Map,l0=new Set;function zl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Xi=W.d;W.d={f:Wx,r:qx,D:Yx,C:Zx,L:Kx,m:Qx,X:$x,S:Jx,M:ey};function Wx(){var e=Xi.f(),n=Al();return e||n}function qx(e){var n=ze(e);n!==null&&n.tag===5&&n.type==="form"?Tp(n):Xi.r(e)}var Ks=typeof document>"u"?null:document;function c0(e,n,a){var r=Ks;if(r&&typeof n=="string"&&n){var u=bn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),l0.has(u)||(l0.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),yn(n,"link",e),Ie(n),r.head.appendChild(n)))}}function Yx(e){Xi.D(e),c0("dns-prefetch",e,null)}function Zx(e,n){Xi.C(e,n),c0("preconnect",e,n)}function Kx(e,n,a){Xi.L(e,n,a);var r=Ks;if(r&&e&&n){var u='link[rel="preload"][as="'+bn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+bn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+bn(a.imageSizes)+'"]')):u+='[href="'+bn(e)+'"]';var f=u;switch(n){case"style":f=Qs(e);break;case"script":f=Js(e)}li.has(f)||(e=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),li.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(go(f))||n==="script"&&r.querySelector(vo(f))||(n=r.createElement("link"),yn(n,"link",e),Ie(n),r.head.appendChild(n)))}}function Qx(e,n){Xi.m(e,n);var a=Ks;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+bn(r)+'"][href="'+bn(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Js(e)}if(!li.has(f)&&(e=x({rel:"modulepreload",href:e},n),li.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(vo(f)))return}r=a.createElement("link"),yn(r,"link",e),Ie(r),a.head.appendChild(r)}}}function Jx(e,n,a){Xi.S(e,n,a);var r=Ks;if(r&&e){var u=Ye(r).hoistableStyles,f=Qs(e);n=n||"default";var _=u.get(f);if(!_){var T={loading:0,preload:null};if(_=r.querySelector(go(f)))T.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":n},a),(a=li.get(f))&&Nf(e,a);var I=_=r.createElement("link");Ie(I),yn(I,"link",e),I._p=new Promise(function(Q,de){I.onload=Q,I.onerror=de}),I.addEventListener("load",function(){T.loading|=1}),I.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Pl(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:T},u.set(f,_)}}}function $x(e,n){Xi.X(e,n);var a=Ks;if(a&&e){var r=Ye(a).hoistableScripts,u=Js(e),f=r.get(u);f||(f=a.querySelector(vo(u)),f||(e=x({src:e,async:!0},n),(n=li.get(u))&&Df(e,n),f=a.createElement("script"),Ie(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function ey(e,n){Xi.M(e,n);var a=Ks;if(a&&e){var r=Ye(a).hoistableScripts,u=Js(e),f=r.get(u);f||(f=a.querySelector(vo(u)),f||(e=x({src:e,async:!0,type:"module"},n),(n=li.get(u))&&Df(e,n),f=a.createElement("script"),Ie(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function u0(e,n,a,r){var u=(u=Se.current)?zl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Qs(a.href),a=Ye(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Qs(a.href);var f=Ye(u).hoistableStyles,_=f.get(e);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,_),(f=u.querySelector(go(e)))&&!f._p&&(_.instance=f,_.state.loading=5),li.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},li.set(e,a),f||ty(u,e,a,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Js(a),a=Ye(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Qs(e){return'href="'+bn(e)+'"'}function go(e){return'link[rel="stylesheet"]['+e+"]"}function f0(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function ty(e,n,a,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),yn(n,"link",a),Ie(n),e.head.appendChild(n))}function Js(e){return'[src="'+bn(e)+'"]'}function vo(e){return"script[async]"+e}function d0(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+bn(a.href)+'"]');if(r)return n.instance=r,Ie(r),r;var u=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Ie(r),yn(r,"style",u),Pl(r,a.precedence,e),n.instance=r;case"stylesheet":u=Qs(a.href);var f=e.querySelector(go(u));if(f)return n.state.loading|=4,n.instance=f,Ie(f),f;r=f0(a),(u=li.get(u))&&Nf(r,u),f=(e.ownerDocument||e).createElement("link"),Ie(f);var _=f;return _._p=new Promise(function(T,I){_.onload=T,_.onerror=I}),yn(f,"link",r),n.state.loading|=4,Pl(f,a.precedence,e),n.instance=f;case"script":return f=Js(a.src),(u=e.querySelector(vo(f)))?(n.instance=u,Ie(u),u):(r=a,(u=li.get(f))&&(r=x({},a),Df(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ie(u),yn(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Pl(r,a.precedence,e));return n.instance}function Pl(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Nf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Df(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Bl=null;function h0(e,n,a){if(Bl===null){var r=new Map,u=Bl=new Map;u.set(a,r)}else u=Bl,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[oe]||f[$t]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=e+_;var T=r.get(_);T?T.push(f):r.set(_,[f])}}return r}function p0(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function ny(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function m0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function iy(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Qs(r.href),f=n.querySelector(go(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Il.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Ie(f);return}f=n.ownerDocument||n,r=f0(r),(u=li.get(u))&&Nf(r,u),f=f.createElement("link"),Ie(f);var _=f;_._p=new Promise(function(T,I){_.onload=T,_.onerror=I}),yn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Il.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Lf=0;function ay(e,n){return e.stylesheets&&e.count===0&&Hl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Hl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Lf===0&&(Lf=62500*Ix());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Hl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Lf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Il(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Hl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Fl=null;function Hl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Fl=new Map,n.forEach(sy,e),Fl=null,Il.call(e))}function sy(e,n){if(!(n.state.loading&4)){var a=Fl.get(e);if(a)var r=a.get(null);else{a=new Map,Fl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=Il.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var _o={$$typeof:R,Provider:null,Consumer:null,_currentValue:$,_currentValue2:$,_threadCount:0};function ry(e,n,a,r,u,f,_,T,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Wt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wt(0),this.hiddenUpdates=Wt(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function g0(e,n,a,r,u,f,_,T,I,Q,de,me){return e=new ry(e,n,a,_,I,Q,de,me,T),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),e.current=f,f.stateNode=e,n=uu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},pu(f),e}function v0(e){return e?(e=Cs,e):Cs}function _0(e,n,a,r,u,f){u=v0(u),r.context===null?r.context=u:r.pendingContext=u,r=ha(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=pa(e,r,n),a!==null&&(In(a,e,n),Zr(a,e,n))}function x0(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Uf(e,n){x0(e,n),(e=e.alternate)&&x0(e,n)}function y0(e){if(e.tag===13||e.tag===31){var n=qa(e,67108864);n!==null&&In(n,e,67108864),Uf(e,67108864)}}function S0(e){if(e.tag===13||e.tag===31){var n=Zn();n=Rr(n);var a=qa(e,n);a!==null&&In(a,e,n),Uf(e,n)}}var Gl=!0;function oy(e,n,a,r){var u=O.T;O.T=null;var f=W.p;try{W.p=2,Of(e,n,a,r)}finally{W.p=f,O.T=u}}function ly(e,n,a,r){var u=O.T;O.T=null;var f=W.p;try{W.p=8,Of(e,n,a,r)}finally{W.p=f,O.T=u}}function Of(e,n,a,r){if(Gl){var u=zf(r);if(u===null)yf(e,n,r,Vl,a),b0(e,r);else if(uy(u,e,n,a,r))r.stopPropagation();else if(b0(e,r),n&4&&-1<cy.indexOf(e)){for(;u!==null;){var f=ze(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Te(f.pendingLanes);if(_!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var I=1<<31-je(_);T.entanglements[1]|=I,_&=~I}wi(f),(St&6)===0&&(El=ve()+500,fo(0))}}break;case 31:case 13:T=qa(f,2),T!==null&&In(T,f,2),Al(),Uf(f,2)}if(f=zf(r),f===null&&yf(e,n,r,Vl,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else yf(e,n,r,null,a)}}function zf(e){return e=Pc(e),Pf(e)}var Vl=null;function Pf(e){if(Vl=null,e=Ce(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Vl=e,null}function M0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ge()){case Re:return 2;case Ue:return 8;case qe:case st:return 32;case _e:return 268435456;default:return 32}default:return 32}}var Bf=!1,Ta=null,Aa=null,wa=null,xo=new Map,yo=new Map,Ra=[],cy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function b0(e,n){switch(e){case"focusin":case"focusout":Ta=null;break;case"dragenter":case"dragleave":Aa=null;break;case"mouseover":case"mouseout":wa=null;break;case"pointerover":case"pointerout":xo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":yo.delete(n.pointerId)}}function So(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ze(n),n!==null&&y0(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function uy(e,n,a,r,u){switch(n){case"focusin":return Ta=So(Ta,e,n,a,r,u),!0;case"dragenter":return Aa=So(Aa,e,n,a,r,u),!0;case"mouseover":return wa=So(wa,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return xo.set(f,So(xo.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,yo.set(f,So(yo.get(f)||null,e,n,a,r,u)),!0}return!1}function E0(e){var n=Ce(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,ka(e.priority,function(){S0(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,ka(e.priority,function(){S0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function kl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=zf(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);zc=r,a.target.dispatchEvent(r),zc=null}else return n=ze(a),n!==null&&y0(n),e.blockedOn=a,!1;n.shift()}return!0}function T0(e,n,a){kl(e)&&a.delete(n)}function fy(){Bf=!1,Ta!==null&&kl(Ta)&&(Ta=null),Aa!==null&&kl(Aa)&&(Aa=null),wa!==null&&kl(wa)&&(wa=null),xo.forEach(T0),yo.forEach(T0)}function jl(e,n){e.blockedOn===n&&(e.blockedOn=null,Bf||(Bf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,fy)))}var Xl=null;function A0(e){Xl!==e&&(Xl=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Xl===e&&(Xl=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(Pf(r||a)===null)continue;break}var f=ze(a);f!==null&&(e.splice(n,3),n-=3,Ou(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function $s(e){function n(I){return jl(I,e)}Ta!==null&&jl(Ta,e),Aa!==null&&jl(Aa,e),wa!==null&&jl(wa,e),xo.forEach(n),yo.forEach(n);for(var a=0;a<Ra.length;a++){var r=Ra[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ra.length&&(a=Ra[0],a.blockedOn===null);)E0(a),a.blockedOn===null&&Ra.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[Mn]||null;if(typeof f=="function")_||A0(a);else if(_){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Mn]||null)T=_.formAction;else if(Pf(u)!==null)continue}else T=_.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),A0(a)}}}function w0(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function If(e){this._internalRoot=e}Wl.prototype.render=If.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Zn();_0(a,r,e,n,null,null)},Wl.prototype.unmount=If.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;_0(e.current,2,null,e,null,null),Al(),n[ia]=null}};function Wl(e){this._internalRoot=e}Wl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Cr();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Ra.length&&n!==0&&n<Ra[a].priority;a++);Ra.splice(a,0,e),a===0&&E0(e)}};var R0=t.version;if(R0!=="19.2.4")throw Error(s(527,R0,"19.2.4"));W.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var dy={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{Qe=ql.inject(dy),De=ql}catch{}}return bo.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=zp,f=Pp,_=Bp;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=g0(e,1,!1,null,null,a,r,null,u,f,_,w0),e[ia]=n.current,xf(e),new If(n)},bo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=zp,_=Pp,T=Bp,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=g0(e,1,!0,n,a??null,r,u,I,f,_,T,w0),n.context=v0(null),a=n.current,r=Zn(),r=Rr(r),u=ha(r),u.callback=null,pa(a,u,r),a=r,n.current.lanes=a,Zt(n,a),wi(n),e[ia]=n.current,xf(e),new Wl(n)},bo.version="19.2.4",bo}var I0;function My(){if(I0)return Gf.exports;I0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Gf.exports=Sy(),Gf.exports}var by=My();const Ey=gv(by),Ty=()=>{const o=at.useRef(null);return at.useEffect(()=>{const t=o.current;if(!t)return;const i=t.getContext("2d");if(!i)return;class s{constructor(){this.x=Math.random()*t.clientWidth,this.y=Math.random()*t.clientHeight,this.vx=(Math.random()-.5)*1.5,this.vy=(Math.random()-.5)*1.5,this.size=Math.random()*2+1}update(){this.x+=this.vx,this.y+=this.vy,(this.x<0||this.x>t.clientWidth)&&(this.vx*=-1),(this.y<0||this.y>t.clientHeight)&&(this.vy*=-1)}draw(){i&&(i.beginPath(),i.arc(this.x,this.y,this.size,0,Math.PI*2),i.fillStyle="#22d3ee",i.fill())}}let l,c=[];const h=60,d=()=>{const S=window.devicePixelRatio||1,b=t.getBoundingClientRect();t.width=b.width*S,t.height=b.height*S,i.scale(S,S)},m=()=>{d(),c=[];for(let S=0;S<h;S++)c.push(new s)},p=()=>{i.clearRect(0,0,t.clientWidth,t.clientHeight),i.fillStyle="rgba(10, 10, 10, 0.1)",i.fillRect(0,0,t.clientWidth,t.clientHeight),window.scrollY>50&&c.forEach((b,A)=>{b.update(),b.draw();for(let E=A+1;E<c.length;E++){const y=b.x-c[E].x,g=b.y-c[E].y,z=Math.sqrt(y*y+g*g);z<100&&(i.beginPath(),i.strokeStyle=`rgba(34, 211, 238, ${1-z/100})`,i.lineWidth=.5,i.moveTo(b.x,b.y),i.lineTo(c[E].x,c[E].y),i.stroke())}}),l=requestAnimationFrame(p)};let v;const x=()=>{window.cancelAnimationFrame(l),clearTimeout(v),v=window.setTimeout(()=>{m(),p()},250)};return window.addEventListener("resize",x),m(),p(),()=>{cancelAnimationFrame(l),window.removeEventListener("resize",x)}},[]),M.jsx("canvas",{ref:o,className:"w-full h-full"})},Bd=()=>{const o=at.useCallback(s=>{window.history.pushState({},"",s==="home"?"/":`/${s}`),window.dispatchEvent(new PopStateEvent("popstate")),window.scrollTo(0,0)},[]),t=at.useCallback(s=>{setTimeout(()=>{document.getElementById(s)?.scrollIntoView({behavior:"smooth"})},100)},[]),i=at.useCallback(()=>{const s=window.location.pathname;return s==="/about"?"about":s==="/work"?"work":s==="/sponsorship"?"sponsorship":s==="/dexd"?"dexd":"home"},[]);return{navigateTo:o,scrollToSection:t,getInitialView:i}},No=({size:o=24,className:t=""})=>M.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,fill:"currentColor",viewBox:"0 0 16 16",className:t,children:M.jsx("path",{d:"M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"})}),Ay=({size:o=24,className:t=""})=>M.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,fill:"currentColor",viewBox:"0 0 24 24",className:t,children:M.jsx("path",{d:"M12 10.8c-1.6-3.6-5.3-5.4-8.4-5.4-1 0-1.8.1-2.3.3-.6.2-1 .8-.9 1.5.1 1.4 1.1 5.1 4.8 8.8-3.4 1.3-6.1 4.2-5.1 8.3.1.4.5.7.9.7h.1c3.5 0 7.3-3.3 10.9-9.1 3.6 5.8 7.4 9.1 10.9 9.1h.1c.4 0 .8-.3.9-.7 1-4.1-1.7-7-5.1-8.3 3.7-3.7 4.7-7.4 4.8-8.8.1-.7-.3-1.3-.9-1.5-.5-.2-1.3-.3-2.3-.3-3.1 0-6.8 1.8-8.4 5.4z"})}),wy=({size:o=24,className:t=""})=>M.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,viewBox:"0 0 24 24",fill:"none",className:t,stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:[M.jsx("path",{d:"M2 15c3-6 8-9 12-7 3 1.8 3.5 4 6 4 1.5 0 2.5-0.8 3.5-1.8"}),M.jsx("path",{d:"M6 13c1.5-1.6 3-2 5-1.2 1.8.7 2.8 2 5 2.6"}),M.jsx("path",{d:"M9 17c2-1 4-2 7-1.5",opacity:"0.9"})]});const Ry=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Cy=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase()),F0=o=>{const t=Cy(o);return t.charAt(0).toUpperCase()+t.slice(1)},_v=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim(),Ny=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};var Dy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Ly=at.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:h,...d},m)=>at.createElement("svg",{ref:m,...Dy,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:_v("lucide",l),...!c&&!Ny(d)&&{"aria-hidden":"true"},...d},[...h.map(([p,v])=>at.createElement(p,v)),...Array.isArray(c)?c:[c]]));const zt=(o,t)=>{const i=at.forwardRef(({className:s,...l},c)=>at.createElement(Ly,{ref:c,iconNode:t,className:_v(`lucide-${Ry(F0(o))}`,`lucide-${o}`,s),...l}));return i.displayName=F0(o),i};const Uy=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Oy=zt("arrow-left",Uy);const zy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],H0=zt("arrow-right",zy);const Py=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],xv=zt("book-open",Py);const By=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Iy=zt("calendar",By);const Fy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Hy=zt("check",Fy);const Gy=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Vy=zt("chevron-left",Gy);const ky=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],yv=zt("chevron-right",ky);const jy=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Xy=zt("clock",jy);const Wy=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],Ed=zt("code-xml",Wy);const qy=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],Yy=zt("coffee",qy);const Zy=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ky=zt("copy",Zy);const Qy=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Id=zt("download",Qy);const Jy=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Fd=zt("external-link",Jy);const $y=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Hd=zt("github",$y);const eS=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],tS=zt("instagram",eS);const nS=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],iS=zt("linkedin",nS);const aS=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],wc=zt("mail",aS);const sS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],rS=zt("map-pin",sS);const oS=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],lS=zt("menu",oS);const cS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],uS=zt("play",cS);const fS=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Sv=zt("star",fS);const dS=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],hS=zt("tag",dS);const pS=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],mS=zt("twitter",pS);const gS=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],vS=zt("user",gS);const _S=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Mv=zt("volume-2",_S);const xS=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Er=zt("x",xS);const yS=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],bv=zt("youtube",yS);const SS=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],MS=zt("zap",SS),bS=({currentView:o,onOpenResume:t})=>{const{navigateTo:i}=Bd(),[s,l]=at.useState(!1);vv.useEffect(()=>{const h=()=>{l(!1)};if(s)return window.addEventListener("scroll",h),()=>window.removeEventListener("scroll",h)},[s]);const c=h=>{h(),l(!1)};return M.jsxs("nav",{className:"fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10",children:[M.jsxs("div",{className:"max-w-6xl mx-auto px-6 h-16 flex items-center justify-between",children:[M.jsxs("a",{href:"/",onClick:h=>{h.preventDefault(),i("home")},className:"flex items-center gap-2 font-bold text-xl tracking-tighter",children:[M.jsx(wy,{size:28,className:"text-cyan-400"}),M.jsx("span",{className:"font-accent font-normal text-2xl",children:"ajenaration"})]}),M.jsxs("div",{className:"hidden md:flex items-center gap-8 text-sm font-medium text-gray-400",children:[M.jsx("button",{onClick:()=>i("home"),className:`hover:text-cyan-400 transition-colors ${o==="home"?"text-cyan-400":""}`,children:"Home"}),M.jsx("button",{onClick:()=>i("about"),className:`hover:text-cyan-400 transition-colors ${o==="about"?"text-cyan-400":""}`,children:"About"}),M.jsx("button",{onClick:()=>i("work"),className:`hover:text-cyan-400 transition-colors ${o==="work"?"text-cyan-400":""}`,children:"Work"}),M.jsx("button",{onClick:()=>i("sponsorship"),className:`hover:text-cyan-400 transition-colors ${o==="sponsorship"?"text-cyan-400":""}`,children:"Sponsorship"}),M.jsx("button",{onClick:t,className:"bg-white text-black px-4 py-2 rounded-full hover:bg-cyan-400 transition-all duration-300",children:"Hire Me"})]}),M.jsx("button",{className:"md:hidden p-2 text-gray-400 hover:text-cyan-400 transition-colors",onClick:()=>l(!s),children:s?M.jsx(Er,{size:24}):M.jsx(lS,{size:24})})]}),s&&M.jsx("div",{className:"md:hidden bg-[#0a0a0a]/95 border-t border-white/10",children:M.jsxs("div",{className:"px-6 py-4 space-y-4 flex flex-col",children:[M.jsx("button",{onClick:()=>c(()=>i("home")),className:`text-left py-2 transition-colors ${o==="home"?"text-cyan-400":"text-gray-400 hover:text-cyan-400"}`,children:"Home"}),M.jsx("button",{onClick:()=>c(()=>i("about")),className:`text-left py-2 transition-colors ${o==="about"?"text-cyan-400":"text-gray-400 hover:text-cyan-400"}`,children:"About"}),M.jsx("button",{onClick:()=>c(()=>i("work")),className:`text-left py-2 transition-colors ${o==="work"?"text-cyan-400":"text-gray-400 hover:text-cyan-400"}`,children:"Work"}),M.jsx("button",{onClick:()=>c(()=>i("sponsorship")),className:`text-left py-2 transition-colors ${o==="sponsorship"?"text-cyan-400":"text-gray-400 hover:text-cyan-400"}`,children:"Sponsorship"}),M.jsx("button",{onClick:()=>{c(t)},className:"bg-white text-black px-4 py-2 rounded-full hover:bg-cyan-400 transition-all duration-300 font-medium w-full",children:"Hire Me"})]})})]})},ES=()=>M.jsx("footer",{className:"py-10 border-t border-white/10 text-center text-gray-500 text-sm",children:M.jsxs("p",{children:["© 2025 ",M.jsx("span",{className:"font-accent",children:"ajenaration"}),"."]})}),rs={github:"https://github.com/ajenaration",twitter:"https://twitter.com/ajenaration",instagram:"https://instagram.com/ajenaration",tiktok:"https://tiktok.com/@ajenaration",youtube:"https://youtube.com/@ajenaration",bluesky:"https://bsky.app/profile/ajenaration.bsky.social",linkedin:"https://linkedin.com/in/ayana-n/"},za=["TECHGEAR","ROGERS","FIDO","A&CO","LOGIC","MLH","TAIT"],TS="/assets/ajenaration-main-DeU9qA05.jpg",AS=({onOpenAboutModal:o})=>M.jsx("section",{id:"home",className:"pt-32 pb-20 px-6",children:M.jsxs("div",{className:"max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center",children:[M.jsxs("div",{children:[M.jsxs("button",{onClick:o,className:"flex flex-row items-start md:items-start gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-6 uppercase tracking-widest hover:bg-cyan-500/20 transition-colors cursor-pointer w-fit",children:[M.jsx(MS,{size:12,className:"flex-shrink-0 mt-0.5"}),M.jsx("span",{className:"text-left",children:"Available for Developer Advocate and Backend Roles"})]}),M.jsxs("h1",{className:"text-5xl md:text-7xl font-bold leading-tight mb-6",children:["Obsessed with the ",M.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500",children:"new"}),"."]}),M.jsx("p",{className:"text-xl text-gray-400 mb-8 leading-relaxed",children:"Creative Technologist & Developer Advocate. I bridge the gap between complex engineering and human-centric storytelling."}),M.jsxs("div",{className:"grid grid-cols-4 md:flex md:items-center gap-2 md:gap-4 px-0",children:[M.jsx("a",{href:rs.github,className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:M.jsx(Hd,{size:24})}),M.jsx("a",{href:rs.twitter,className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:M.jsx(mS,{size:24})}),M.jsx("a",{href:rs.linkedin,className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:M.jsx(iS,{size:24})}),M.jsx("a",{href:rs.instagram,className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:M.jsx(tS,{size:24})}),M.jsx("a",{href:rs.youtube,className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:M.jsx(bv,{size:24})}),M.jsx("a",{href:rs.tiktok,className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:M.jsx(No,{size:24})}),M.jsx("a",{href:rs.bluesky,className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:M.jsx(Ay,{size:24})})]})]}),M.jsxs("div",{className:"flex flex-col items-center max-w-lg mx-auto",children:[M.jsxs("div",{className:"relative w-full",children:[M.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),M.jsx("img",{src:TS,alt:"Tech Setup",className:"relative rounded-2xl border border-white/10 shadow-2xl w-full h-[280px] md:h-[450px] object-cover object-top"})]}),M.jsxs("div",{className:"flex items-center gap-2 mt-8 text-gray-400",children:[M.jsx(rS,{size:16,className:"text-cyan-400"}),M.jsx("span",{className:"text-sm font-medium",children:"Toronto & New York"})]})]})]})}),wS=[{id:1,title:"Neural Interface Dashboard",description:"A real-time data visualization tool for BCI devices using React and Three.js. Optimized for high-frequency data streams.",tags:["React","Three.js","WebSockets"],image:"https://csspicker.dev/api/image/?q=cyberpunk+interface&image_type=photo",link:"#"},{id:2,title:"Mobile/Web Inventory Upgrade @ Rogers/Fido",description:"Led comprehensive upgrade of Rogers' mobile and web inventory management systems with enhanced real-time tracking, reconciliation, and order processing capabilities across telecommunications infrastructure.",tags:["React","Node.js","Supply Chain","Full Stack","Enterprise Systems"],image:"https://csspicker.dev/api/image/?q=telecommunications+network+infrastructure&image_type=photo",link:"#"},{id:3,title:"Processing @ Brain",description:"A collection of experimental generative art and visualization projects using Processing. Explores dynamic, interactive, and aesthetically striking visuals ideal for music videos and immersive art installations.",tags:["Processing","Generative Art","Creative Coding","Sound Reactivity"],image:"https://csspicker.dev/api/image/?q=generative+art+abstract+neon&image_type=photo",link:"#"}],RS=[{id:13,title:"Think Like a Lead Engineer: System Design for Beginners",excerpt:"Demystifying system design through three mental models refined from 100+ production engineering interviews. Learn the Sprocky Checklist, think about what others miss, and apply the Grandma Test to solve any system design problem with confidence.",date:"January 18, 2026",readTime:"15 min read",platform:"Medium",url:"#"},{id:1,title:"AI Tools & Workflows: Building Your Development Stack in 2025",excerpt:"Explore essential AI tools and workflows that are transforming development. From code generation to automation, discover how to integrate these tools into your development process.",date:"January 18, 2026",readTime:"13 min read",platform:"Medium",url:"#"},{id:2,title:"Documenting AI: Best Practices for AI Tool Integration",excerpt:"Learn how to document and standardize AI tool usage across your team. Create workflows that maximize efficiency while maintaining code quality and team collaboration.",date:"January 16, 2026",readTime:"11 min read",platform:"Dev.to",url:"#"}],Ev=({project:o,onClick:t})=>M.jsxs("div",{onClick:t,className:"group relative bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all cursor-pointer",children:[M.jsxs("div",{className:"h-48 overflow-hidden",children:[M.jsx("div",{className:"absolute inset-0 bg-cyan-500/10 group-hover:bg-cyan-500/0 transition-colors z-10"}),M.jsx("img",{src:o.image,alt:o.title,className:"w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"})]}),M.jsxs("div",{className:"p-6",children:[M.jsx("div",{className:"flex flex-wrap gap-2 mb-4",children:o.tags.map(i=>M.jsx("span",{className:"text-xs font-bold px-2 py-1 bg-white/5 rounded text-cyan-400",children:i},i))}),M.jsxs("h3",{className:"text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors flex items-center gap-2",children:[o.title," ",M.jsx(Fd,{size:16,className:"opacity-0 group-hover:opacity-100 transition-opacity"})]}),M.jsx("p",{className:"text-gray-400 text-sm leading-relaxed",children:o.description})]})]}),Tv=({post:o,onClick:t})=>M.jsxs("div",{onClick:t,className:"block group p-6 bg-[#1a1a1a] border border-white/10 rounded-2xl hover:border-cyan-500/50 transition-all cursor-pointer",children:[M.jsxs("div",{className:"flex justify-between items-start mb-4",children:[M.jsx("span",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:o.platform}),M.jsxs("span",{className:"text-xs text-gray-500",children:[o.date," • ",o.readTime]})]}),M.jsx("h3",{className:"text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors",children:o.title}),M.jsx("p",{className:"text-gray-400 text-sm mb-4",children:o.excerpt}),M.jsxs("div",{className:"flex items-center gap-2 text-sm font-bold text-white group-hover:text-cyan-400 transition-colors",children:["Read Article ",M.jsx(yv,{size:16})]})]}),CS=({onOpenProjectDetail:o,onOpenBlogDetail:t})=>{const{navigateTo:i}=Bd(),[s,l]=at.useState("projects");return M.jsx("section",{id:"work",className:"py-20 px-6",children:M.jsxs("div",{className:"max-w-6xl mx-auto",children:[M.jsx("div",{className:"flex justify-center mb-16",children:M.jsxs("div",{className:"inline-flex p-1 bg-white/5 rounded-2xl border border-white/10",children:[M.jsxs("button",{onClick:()=>l("projects"),className:`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${s==="projects"?"bg-cyan-500 text-black shadow-lg shadow-cyan-500/20":"text-gray-400 hover:text-white"}`,children:[M.jsx(Ed,{size:18})," Projects"]}),M.jsxs("button",{onClick:()=>l("blog"),className:`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${s==="blog"?"bg-cyan-500 text-black shadow-lg shadow-cyan-500/20":"text-gray-400 hover:text-white"}`,children:[M.jsx(xv,{size:18})," Blog Posts"]})]})}),s==="projects"?M.jsxs(M.Fragment,{children:[M.jsx("div",{className:"grid md:grid-cols-3 gap-8 mb-12",children:wS.map(c=>M.jsx(Ev,{project:c,onClick:()=>o(c)},c.id))}),M.jsx("div",{className:"flex justify-center",children:M.jsxs("button",{onClick:()=>i("work"),className:"flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold rounded-xl transition-all transform hover:scale-105",children:["View All Projects ",M.jsx(H0,{size:20})]})})]}):M.jsxs(M.Fragment,{children:[M.jsx("div",{className:"max-w-3xl mx-auto space-y-6 mb-12",children:RS.map(c=>M.jsx(Tv,{post:c,onClick:()=>t(c)},c.id))}),M.jsx("div",{className:"flex justify-center",children:M.jsxs("button",{onClick:()=>i("work"),className:"flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold rounded-xl transition-all transform hover:scale-105",children:["View All Articles ",M.jsx(H0,{size:20})]})})]})]})})},NS=()=>M.jsxs("section",{id:"sponsorship",className:"py-12 border-t-2 border-b-2 border-cyan-500/60 relative overflow-hidden shadow-[0_0_20px_rgba(34,211,238,0.3),inset_0_0_20px_rgba(34,211,238,0.1)]",children:[M.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-blue-500/5 pointer-events-none"}),M.jsxs("div",{className:"max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8",children:[M.jsxs("div",{className:"flex items-center gap-4 shrink-0",children:[M.jsx(Sv,{className:"text-yellow-400 fill-yellow-400"}),M.jsx("p",{className:"text-lg font-medium",children:"Trusted by industry leaders for hardware reviews & technical advocacy."})]}),M.jsx("div",{className:"w-full md:w-1/2 overflow-hidden relative marquee-mask",children:M.jsx("div",{className:"flex gap-8 animate-scroll whitespace-nowrap w-max opacity-50 grayscale hover:grayscale-0 transition-all",children:[...za,...za,...za,...za].map((o,t)=>M.jsx("span",{className:"font-semibold text-sm tracking-wider",children:o},t))})})]})]}),DS=()=>M.jsx("section",{className:"py-20 px-6 bg-gradient-to-b from-transparent to-cyan-950/20",children:M.jsxs("div",{className:"max-w-4xl mx-auto text-center",children:[M.jsx("h2",{className:"text-4xl font-bold mb-6",children:"Let's build something legendary."}),M.jsx("p",{className:"text-xl text-gray-400 mb-10",children:"Looking for a technical speaker, hardware reviewer, or a developer advocate to grow your community?"}),M.jsxs("div",{className:"flex flex-col md:flex-row justify-center gap-4",children:[M.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center justify-center gap-2 bg-white text-black font-bold px-8 py-4 rounded-xl hover:bg-cyan-400 transition-all",children:[M.jsx(wc,{size:20})," Let's collab"]}),M.jsxs("a",{href:"https://buymeacoffee.com/ajena",target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 bg-white/10 border border-white/10 text-gray-100 font-bold px-8 py-4 rounded-xl hover:bg-white/20 transition-all",children:[M.jsx(Yy,{size:20})," Support me"]})]})]})}),LS=({onOpenAboutModal:o,onOpenProjectDetail:t,onOpenBlogDetail:i})=>M.jsxs(M.Fragment,{children:[M.jsx(AS,{onOpenAboutModal:o}),M.jsx(NS,{}),M.jsx(CS,{onOpenProjectDetail:t,onOpenBlogDetail:i}),M.jsx(DS,{})]}),Av={"Languages & Frameworks":["Python","C#",".NET","Swift","Bash","Java","AngularJS","PHP","Spring Boot"],"Cloud & DevOps":["AWS","Azure","Docker","Kubernetes","GitHub Actions","Terraform"],Databases:["MySQL","PostgreSQL","MongoDB","ELK Stack","Oracle SQL"],"Tools & Observability":["Git","Postman","Linux","Dynatrace","JIRA","Grafana","Datadog","Splunk"],Security:["VPN","PKI","SSL","Vault","Incident Management"],"AI & ML":["TensorFlow","PyTorch","Scikit-learn","MLOps","Predictive Analytics"]},wv="/assets/fullname-DrKbOSlP.mp3",US=({onNavigate:o})=>{const t=()=>{new Audio(wv).play()};return M.jsx("div",{className:"pt-32 pb-20 px-6 min-h-screen",children:M.jsxs("div",{className:"relative w-full max-w-6xl mx-auto",children:[M.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),M.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[M.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a]",children:[M.jsxs("div",{className:"flex items-center gap-4",children:[M.jsxs("div",{className:"flex gap-2",children:[M.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500/80"}),M.jsx("div",{className:"w-3 h-3 rounded-full bg-yellow-500/80"}),M.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500/80"})]}),M.jsxs("div",{className:"font-mono text-sm flex items-center gap-2",children:[M.jsx("span",{className:"text-green-400",children:"➜"}),M.jsx("span",{className:"text-cyan-400",children:"~"}),M.jsx("span",{className:"text-white",children:"sudo whoami"}),M.jsx("span",{className:"animate-blink w-2 h-4 bg-gray-400 block"})]})]}),M.jsx("button",{onClick:()=>o("home"),className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white",children:M.jsx(Er,{size:20})})]}),M.jsxs("div",{className:"p-8 space-y-12 bg-[#0a0a0a]",children:[M.jsxs("div",{children:[M.jsxs("h3",{className:"text-xl font-bold mb-2 text-white",children:["I'm ajena (/ə ˈjenə/)",M.jsx("button",{onClick:t,className:"inline-flex mx-2 align-middle p-1.5 bg-white/10 rounded-full hover:bg-cyan-500/20 text-cyan-400 transition-colors",title:"Play pronunciation",children:M.jsx(Mv,{size:16})}),", a Production Engineer based at the intersection of hardware and software."]}),M.jsx("p",{className:"text-gray-400 leading-relaxed",children:"My work focuses on making complex technology accessible through storytelling and interactive media. My journey in tech is fueled by curiosity, creativity, and a relentless pursuit of knowledge. I'm a passionate technologist driven by the desire to build meaningful connections and foster innovation within developer communities."})]}),M.jsxs("div",{children:[M.jsx("h4",{className:"text-sm font-bold uppercase tracking-wider text-cyan-400 mb-6",children:"Tech Stack"}),M.jsx("div",{className:"grid md:grid-cols-2 gap-8",children:Object.entries(Av).map(([i,s])=>M.jsxs("div",{children:[M.jsx("h5",{className:"text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider",children:i}),M.jsx("div",{className:"flex flex-wrap gap-2",children:s.map(l=>M.jsx("span",{className:"px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-gray-300",children:l},l))})]},i))})]}),M.jsxs("div",{children:[M.jsx("h4",{className:"text-sm font-bold uppercase tracking-wider text-cyan-400 mb-2",children:"DevRel & Sponsorships"}),M.jsx("p",{className:"text-gray-400 leading-relaxed mb-6",children:"I partner with innovative dev tools, API platforms, and open-source projects to create technical content that drives adoption. From SDK walkthroughs to infrastructure deep-dives, I help developers build the future."}),M.jsxs("div",{className:"flex flex-col md:flex-row gap-4",children:[M.jsxs("a",{href:"mailto:collab@ajenaration.com?subject=Media%20Kit%20Request&body=Hi%20Ayana%2C%0A%0AI%27d%20like%20to%20request%20your%20media%20kit!%0A%0AThank%20you%2C",className:"flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all w-full md:w-auto justify-center",children:[M.jsx(Id,{size:18})," Download Media Kit"]}),M.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all w-full md:w-auto justify-center",children:[M.jsx(wc,{size:18})," Email Me"]})]})]})]})]})]})})},OS=[{platform:"YouTube",icon:M.jsx(bv,{size:20}),url:"https://www.youtube.com/watch?v=8m58xF2bnI8",views:"12.5K",title:"FlixList Project Walkthrough",image:"https://img.youtube.com/vi/8m58xF2bnI8/maxresdefault.jpg"},{platform:"TikTok",icon:M.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7563638573807766814",views:"45.2K",title:"What I Do When us-east-1 is Down",image:"https://csspicker.dev/api/image/?q=server+outage+monitoring&image_type=photo"},{platform:"TikTok",icon:M.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7563720367739505951",views:"82.1K",title:"Day in the Life ft. PagerDuty",image:"https://csspicker.dev/api/image/?q=incident+response+monitoring&image_type=photo"},{platform:"TikTok",icon:M.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7574134173900885279",views:"28.4K",title:"Working Hard When Cloudflare is Down",image:"https://csspicker.dev/api/image/?q=internet+outage+dns+cloudflare&image_type=photo"},{platform:"TikTok",icon:M.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7574331979953474846",views:"156K",title:"Work vs Personal: Another Cloudflare Outage",image:"https://csspicker.dev/api/image/?q=dual+laptop+setup+multitasking&image_type=photo"}],zS=({onNavigate:o})=>M.jsx("div",{className:"pt-32 pb-20 px-6 min-h-screen",children:M.jsxs("div",{className:"max-w-6xl mx-auto",children:[M.jsxs("div",{className:"text-center mb-16",children:[M.jsxs("h1",{className:"text-5xl font-bold mb-6",children:["Sponsorships & ",M.jsx("span",{className:"text-cyan-400",children:"Collaborations"})]}),M.jsx("p",{className:"text-xl text-gray-400 max-w-2xl mx-auto",children:"Partnering with brands to tell compelling technical stories. From hardware reviews to developer advocacy, I help bridge the gap between product and community."})]}),M.jsxs("div",{className:"mb-20 py-12 border-t-2 border-b-2 border-cyan-500/60 relative overflow-hidden shadow-[0_0_20px_rgba(34,211,238,0.3),inset_0_0_20px_rgba(34,211,238,0.1)]",children:[M.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-blue-500/5 pointer-events-none"}),M.jsxs("div",{className:"max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8",children:[M.jsxs("div",{className:"flex items-center gap-4 shrink-0",children:[M.jsx(Sv,{className:"text-yellow-400 fill-yellow-400"}),M.jsx("p",{className:"text-lg font-medium",children:"Trusted by industry leaders for hardware reviews & technical advocacy."})]}),M.jsx("div",{className:"w-full md:w-1/2 overflow-hidden relative marquee-mask",children:M.jsx("div",{className:"flex gap-8 animate-scroll whitespace-nowrap w-max opacity-50 grayscale hover:grayscale-0 transition-all",children:[...za,...za,...za,...za].map((t,i)=>M.jsx("span",{className:"font-semibold text-sm tracking-wider",children:t},i))})})]})]}),M.jsxs("h2",{className:"text-3xl font-bold mb-8 flex items-center gap-3",children:[M.jsx(uS,{className:"text-cyan-400"})," Content Showcase"]}),M.jsx("div",{className:"grid md:grid-cols-2 lg:grid-cols-3 gap-6",children:OS.map((t,i)=>M.jsxs("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:"block group relative overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a] hover:border-cyan-500/50 transition-all",children:[M.jsxs("div",{className:"aspect-video overflow-hidden",children:[M.jsx("img",{src:t.image,alt:t.title,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"}),M.jsx("div",{className:"absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors flex items-center justify-center",children:M.jsx("div",{className:"w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform",children:t.icon})})]}),M.jsxs("div",{className:"p-4",children:[M.jsxs("div",{className:"flex justify-between items-start mb-2",children:[M.jsx("span",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:t.platform}),M.jsxs("span",{className:"text-xs text-gray-400 flex items-center gap-1",children:[t.views," views"]})]}),M.jsx("h3",{className:"font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1",children:t.title})]})]},i))})]})}),G0=({children:o,title:t,className:i=""})=>{const s=at.useRef(null),[l,c]=at.useState(!1),[h,d]=at.useState(!1),[m,p]=at.useState(0),[v,x]=at.useState(0),S=z=>{d(!0),p(z.pageX-(s.current?.offsetLeft||0)),x(s.current?.scrollLeft||0)},b=()=>{d(!1)},A=z=>{if(!h||!s.current)return;z.preventDefault();const P=(z.pageX-(s.current?.offsetLeft||0)-m)*2;s.current.scrollLeft=v-P},E=()=>{c(!0)},y=()=>{c(!1),d(!1)},g=z=>{s.current&&s.current.scrollBy({left:z==="left"?-400:400,behavior:"smooth"})};return M.jsx("section",{className:`py-20 px-6 ${i}`,children:M.jsxs("div",{className:"max-w-7xl mx-auto",children:[M.jsxs("div",{className:"mb-12 flex items-end justify-between",children:[M.jsxs("div",{children:[M.jsx("h2",{className:"text-4xl md:text-5xl font-bold",children:t}),M.jsx("div",{className:"h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mt-4 rounded-full"})]}),M.jsx("p",{className:"text-sm text-gray-400 hidden md:block",children:h?"Release to stop":"Drag to explore"})]}),M.jsxs("div",{className:"relative group",onMouseEnter:E,onMouseLeave:y,children:[M.jsx("div",{className:"absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#0a0a0a] to-transparent z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"}),M.jsx("div",{className:"absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0a0a0a] to-transparent z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"}),M.jsxs("div",{ref:s,onMouseDown:S,onMouseUp:b,onMouseMove:A,className:`flex gap-6 overflow-x-auto scroll-smooth pb-6 -mb-6 transition-all ${h?"cursor-grabbing":"cursor-grab"}`,style:{scrollBehavior:"smooth",userSelect:"none",scrollbarWidth:"none",msOverflowStyle:"none"},children:[M.jsx("style",{children:`
              div::-webkit-scrollbar {
                display: none;
              }
            `}),o]}),l&&M.jsxs(M.Fragment,{children:[M.jsx("button",{onClick:()=>g("left"),className:"absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-30 p-3 bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-blue-400 text-black rounded-full transition-all transform hover:scale-125 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50","aria-label":"Scroll left",children:M.jsx(Vy,{size:24,strokeWidth:3})}),M.jsx("button",{onClick:()=>g("right"),className:"absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-30 p-3 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black rounded-full transition-all transform hover:scale-125 shadow-lg shadow-blue-500/30 hover:shadow-blue-400/50","aria-label":"Scroll right",children:M.jsx(yv,{size:24,strokeWidth:3})})]})]}),M.jsx("p",{className:"text-xs text-gray-500 mt-6 text-center md:hidden",children:"Swipe left or right to explore"})]})})},V0=[{id:1,title:"Neural Interface Dashboard",description:"A real-time data visualization tool for BCI devices using React and Three.js. Optimized for high-frequency data streams.",tags:["React","Three.js","WebSockets"],image:"https://csspicker.dev/api/image/?q=cyberpunk+interface&image_type=photo",link:"#"},{id:2,title:"Mobile/Web Inventory Upgrade @ Rogers/Fido",description:"Led comprehensive upgrade of Rogers' mobile and web inventory management systems with enhanced real-time tracking, reconciliation, and order processing capabilities across telecommunications infrastructure.",tags:["React","Node.js","Supply Chain","Full Stack","Enterprise Systems"],image:"https://csspicker.dev/api/image/?q=logistics+warehouse+supply+chain&image_type=photo",link:"#"},{id:3,title:"Processing @ Brain",description:"A collection of experimental generative art and visualization projects using Processing. Explores dynamic, interactive, and aesthetically striking visuals ideal for music videos and immersive art installations.",tags:["Processing","Generative Art","Creative Coding","Sound Reactivity"],image:"https://csspicker.dev/api/image/?q=generative+art+abstract+neon&image_type=photo",link:"https://github.com/ajenaration/visuals"},{id:4,title:"Pokéview",description:"A comprehensive data tracker and community platform for Pokémon enthusiasts featuring in-depth statistics, battle simulations, collection management, and advanced search capabilities. Users can review stops, connect with other trainers, and track their Pokémon collections with detailed analytics and team building tools.",tags:["PHP","AWS","MySQL","JavaScript","jQuery","Data Analytics","Community"],image:"https://csspicker.dev/api/image/?q=pokemon+go+augmented+reality&image_type=photo",link:"https://github.com/ajenaration/pokeview"},{id:5,title:"WarZone",description:"A mathematical model that analyzes the likelihood of conflict between countries using Python and Jupyter.",tags:["Python","Jupyter Notebooks","Data Science"],image:"https://csspicker.dev/api/image/?q=data+visualization+analytics&image_type=photo",link:"https://github.com/ajenaration/warzone"},{id:6,title:"OverTheLuna",description:"A platform enabling users to buy handmade products via Shopify with AJAX and modern JavaScript.",tags:["Shopify","AJAX","jQuery","JavaScript","PowerBI"],image:"https://csspicker.dev/api/image/?q=handmade+artisan+beautiful+products&image_type=photo",link:"https://github.com/ajenaration/overtheluna"},{id:7,title:"Learn2Code",description:"A hackathon project designed to help learners develop technical, empathetic, and mental well-being skills through multimedia.",tags:["Python","Flask","HTML","JavaScript","Angular"],image:"https://csspicker.dev/api/image/?q=laptop+study+library&image_type=photo",link:"https://github.com/ajenaration/hackTheMountain"},{id:8,title:"5G Network Integration @ Rogers",description:"Contributed to seamless 5G network infrastructure integration with focus on optimization, reliability, and security. Developed automation scripts for deployment and monitoring.",tags:["5G","Network Engineering","Automation","DevOps","Infrastructure"],image:"https://csspicker.dev/api/image/?q=5g+network+towers+infrastructure&image_type=photo",link:"#"},{id:9,title:"FlixList",description:"A robust media tracking platform built at MLH hackathon with Python, Flask, Docker, and monitoring with Prometheus & Grafana.",tags:["Python","Flask","Docker","AWS","PostgreSQL"],image:"https://csspicker.dev/api/image/?q=streaming+movies&image_type=photo",link:"https://github.com/ajenaration/flixlist"},{id:10,title:"YouTubify",description:"A Python app that leverages YouTube and Spotify APIs to create curated playlists using NLP and recommendation algorithms.",tags:["Python","ML/AI","YouTube API","Spotify API"],image:"https://csspicker.dev/api/image/?q=audio+production+headphones+music+studio&image_type=photo",link:"https://github.com/ajenaration/youtubify"},{id:11,title:"Daily Report",description:"A Python automation script that sends daily email reports using SMTP, demonstrating mail automation and scheduled tasks.",tags:["Python","SMTP","HTML","Automation"],image:"https://csspicker.dev/api/image/?q=email+automation+workflow&image_type=photo",link:"https://github.com/ajenaration/daily-report"},{id:12,title:"The Detailed Friend",description:"A personal diary application that helps users keep track of life's important moments with Django and React.",tags:["Python","Django","JavaScript","React"],image:"https://csspicker.dev/api/image/?q=diary+journal+laptop+code&image_type=photo",link:"https://github.com/ajenaration/the-detailed-friend"},{id:13,title:"Eater",description:"A fun collaborative app that helps friends decide what to eat together using React.",tags:["JavaScript","React"],image:"https://csspicker.dev/api/image/?q=fine+dining+luxury+food&image_type=photo",link:"https://github.com/ajenaration/eater"},{id:14,title:"BirthYay!",description:"An automated birthday reminder system using Google Sheets and App Scripts with email notifications.",tags:["Google Sheets","App Scripts","Automation"],image:"https://csspicker.dev/api/image/?q=birthday+celebration+party&image_type=photo",link:"https://github.com/ajenaration/birthyay"},{id:15,title:"Multiplication & Me",description:"An educational app built with Elm to help grade 2 students learn multiplication through design thinking.",tags:["Elm","Functional Programming","Design Thinking"],image:"https://csspicker.dev/api/image/?q=math+education+learning&image_type=photo",link:"https://github.com/ajenaration/mult-and-me"},{id:16,title:"Portfolio for Derya",description:"A professional portfolio website showcasing skills and work experience, built at MLH hackathon.",tags:["Python","HTML","CSS","JavaScript"],image:"https://csspicker.dev/api/image/?q=portfolio+coding+web+development&image_type=photo",link:"https://github.com/ajenaration/Portfolio"},{id:17,title:"Meal Randomizer Mobile App",description:"A fun and intuitive mobile application that helps users discover new meal ideas with customizable dietary filters and ingredient preferences.",tags:["Mobile Development","React Native","API Integration","UX Design"],image:"https://csspicker.dev/api/image/?q=healthy+meal+planning+cooking&image_type=photo",link:"#"}],k0=[{id:13,title:"Think Like a Lead Engineer: System Design for Beginners",excerpt:"Demystifying system design through three mental models refined from 100+ production engineering interviews. Learn the Sprocky Checklist, think about what others miss, and apply the Grandma Test to solve any system design problem with confidence.",date:"January 18, 2026",readTime:"15 min read",platform:"Medium",url:"#"},{id:1,title:"AI Tools & Workflows: Building Your Development Stack in 2025",excerpt:"Explore essential AI tools and workflows that are transforming development. From code generation to automation, discover how to integrate these tools into your development process.",date:"January 18, 2026",readTime:"13 min read",platform:"Medium",url:"#"},{id:2,title:"Documenting AI: Best Practices for AI Tool Integration",excerpt:"Learn how to document and standardize AI tool usage across your team. Create workflows that maximize efficiency while maintaining code quality and team collaboration.",date:"January 16, 2026",readTime:"11 min read",platform:"Dev.to",url:"#"},{id:3,title:"AI in Everyday Life: How Algorithms Shape Our World",excerpt:"Artificial Intelligence isn't just a futuristic concept confined to sci-fi movies. It's an integral part of our daily lives, shaping our experiences from morning routines to work productivity.",date:"July 18, 2025",readTime:"10 min read",platform:"Medium",url:"#"},{id:4,title:"Beyond Frameworks: The Power of Vanilla JavaScript",excerpt:"While modern frameworks are powerful, there's incredible strength in understanding vanilla JavaScript fundamentals. Explore why going framework-less can be liberating and efficient.",date:"July 10, 2025",readTime:"9 min read",platform:"Dev.to",url:"#"},{id:5,title:"Ethical AI: Building Responsible Technology",excerpt:"As AI becomes more prevalent, the importance of building ethical AI systems cannot be overstated. This article explores responsibility in technology development.",date:"June 28, 2025",readTime:"11 min read",platform:"Medium",url:"#"},{id:6,title:"Demystifying Cloud Computing: A Beginner's Guide",excerpt:"Cloud computing has revolutionized how we deploy and scale applications. A comprehensive guide to understanding the cloud and its various models.",date:"June 15, 2025",readTime:"8 min read",platform:"Dev.to",url:"#"},{id:7,title:"The Art of Debugging: A Developer's Essential Skill",excerpt:"Debugging isn't just about fixing bugs—it's about understanding your code deeply. Learn strategies and techniques that make you a more effective developer.",date:"May 30, 2025",readTime:"12 min read",platform:"Medium",url:"#"},{id:8,title:"Beyond Aesthetics: Designing for User Experience",excerpt:"Good design goes beyond beauty. Discover how UX design principles can create products that are both beautiful and functional.",date:"May 12, 2025",readTime:"7 min read",platform:"Dev.to",url:"#"},{id:9,title:"Mastering Markdown for Developers and Documentarians",excerpt:"Markdown is a powerful tool for documentation and communication. Learn how to write clear, professional documentation using Markdown.",date:"April 25, 2025",readTime:"6 min read",platform:"Medium",url:"#"},{id:10,title:"The Evolution of Dark Mode: More Than Just a Trend",excerpt:"Dark mode has evolved from a niche feature to a standard expectation. Explore its history, benefits, and implementation best practices.",date:"April 10, 2025",readTime:"8 min read",platform:"Dev.to",url:"#"},{id:11,title:"Navigating Burnout: Strategies for Sustainable Development",excerpt:"Developer burnout is real. Learn practical strategies to maintain a sustainable pace and keep your passion for coding alive.",date:"March 28, 2025",readTime:"10 min read",platform:"Medium",url:"#"},{id:12,title:"Cultivating Creativity in a Tech-Driven World",excerpt:"In a world of algorithms and data, how do we maintain our creative edge? Explore the intersection of technology and creativity.",date:"March 15, 2025",readTime:"9 min read",platform:"Dev.to",url:"#"}],PS=({onOpenProjectDetail:o,onOpenBlogDetail:t})=>M.jsxs("main",{className:"min-h-screen",children:[M.jsx("div",{className:"pt-32 pb-16 px-6 bg-gradient-to-b from-cyan-500/5 to-transparent",children:M.jsxs("div",{className:"max-w-7xl mx-auto",children:[M.jsx("div",{className:"mb-8",children:M.jsxs("div",{className:"inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-6",children:[M.jsx(Ed,{size:16}),M.jsx("span",{className:"text-sm font-bold",children:"MY PORTFOLIO"})]})}),M.jsxs("h1",{className:"text-5xl md:text-7xl font-bold leading-tight mb-6",children:["Creative & Technical ",M.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500",children:"Excellence"})]}),M.jsx("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed mb-8",children:"Explore my projects and articles where I blend hardware, software, and storytelling. Each piece represents a learning journey and a step toward making technology more accessible."}),M.jsxs("div",{className:"flex flex-col md:flex-row gap-4",children:[M.jsxs("div",{className:"flex items-center gap-3 px-6 py-3 bg-white/5 rounded-lg border border-white/10",children:[M.jsx(Ed,{className:"text-cyan-400",size:20}),M.jsxs("div",{children:[M.jsx("p",{className:"text-xs text-gray-400",children:"Projects"}),M.jsx("p",{className:"text-lg font-bold",children:V0.length})]})]}),M.jsxs("div",{className:"flex items-center gap-3 px-6 py-3 bg-white/5 rounded-lg border border-white/10",children:[M.jsx(xv,{className:"text-cyan-400",size:20}),M.jsxs("div",{children:[M.jsx("p",{className:"text-xs text-gray-400",children:"Articles"}),M.jsx("p",{className:"text-lg font-bold",children:k0.length})]})]})]})]})}),M.jsx(G0,{title:"Featured Projects",children:V0.map(i=>M.jsx("div",{className:"flex-shrink-0 w-full md:w-[400px]",children:M.jsx(Ev,{project:i,onClick:()=>o(i)})},i.id))}),M.jsx(G0,{title:"Blog Posts & Articles",children:k0.map(i=>M.jsx("div",{className:"flex-shrink-0 w-full md:w-[500px]",children:M.jsx(Tv,{post:i,onClick:()=>t(i)})},i.id))}),M.jsx("section",{className:"py-24 px-6 bg-gradient-to-t from-cyan-500/5 to-transparent",children:M.jsx("div",{className:"max-w-6xl mx-auto",children:M.jsxs("div",{className:"rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center backdrop-blur-sm",children:[M.jsx("h2",{className:"text-3xl md:text-4xl font-bold mb-4",children:"Let's collaborate"}),M.jsx("p",{className:"text-gray-300 mb-8 max-w-2xl mx-auto",children:"Whether you're looking for a technical speaker, content creator, or developer advocate partnership, I'd love to hear from you."}),M.jsxs("div",{className:"flex flex-col sm:flex-row gap-4 justify-center",children:[M.jsxs("a",{href:"https://github.com/ajenaration",target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all",children:[M.jsx(Hd,{size:20})," GitHub"]}),M.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center justify-center gap-2 px-8 py-3 bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold rounded-xl hover:bg-cyan-500/30 transition-all",children:[M.jsx(wc,{size:20})," Get in Touch"]})]})]})})})]});const Gd="160",BS=0,j0=1,IS=2,Rv=1,FS=2,Qi=3,Va=0,Gn=1,Ji=2,Fa=0,_r=1,X0=2,W0=3,q0=4,HS=5,hs=100,GS=101,VS=102,Y0=103,Z0=104,kS=200,jS=201,XS=202,WS=203,Td=204,Ad=205,qS=206,YS=207,ZS=208,KS=209,QS=210,JS=211,$S=212,eM=213,tM=214,nM=0,iM=1,aM=2,Sc=3,sM=4,rM=5,oM=6,lM=7,Cv=0,cM=1,uM=2,Ha=0,fM=1,dM=2,hM=3,pM=4,mM=5,gM=6,Nv=300,yr=301,Sr=302,wd=303,Rd=304,Rc=306,Cd=1e3,Si=1001,Nd=1002,Nn=1003,K0=1004,Xf=1005,ui=1006,vM=1007,Lo=1008,Ga=1009,_M=1010,xM=1011,Vd=1012,Dv=1013,Pa=1014,Ba=1015,Uo=1016,Lv=1017,Uv=1018,ms=1020,yM=1021,Mi=1023,SM=1024,MM=1025,gs=1026,Mr=1027,bM=1028,Ov=1029,EM=1030,zv=1031,Pv=1033,Wf=33776,qf=33777,Yf=33778,Zf=33779,Q0=35840,J0=35841,$0=35842,eg=35843,Bv=36196,tg=37492,ng=37496,ig=37808,ag=37809,sg=37810,rg=37811,og=37812,lg=37813,cg=37814,ug=37815,fg=37816,dg=37817,hg=37818,pg=37819,mg=37820,gg=37821,Kf=36492,vg=36494,_g=36495,TM=36283,xg=36284,yg=36285,Sg=36286,Iv=3e3,vs=3001,AM=3200,wM=3201,RM=0,CM=1,fi="",Sn="srgb",ea="srgb-linear",kd="display-p3",Cc="display-p3-linear",Mc="linear",Vt="srgb",bc="rec709",Ec="p3",er=7680,Mg=519,NM=512,DM=513,LM=514,Fv=515,UM=516,OM=517,zM=518,PM=519,bg=35044,Eg="300 es",Dd=1035,$i=2e3,Tc=2001;class Tr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qf=Math.PI/180,Ld=180/Math.PI;function Oo(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Tn[o&255]+Tn[o>>8&255]+Tn[o>>16&255]+Tn[o>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[i&63|128]+Tn[i>>8&255]+"-"+Tn[i>>16&255]+Tn[i>>24&255]+Tn[s&255]+Tn[s>>8&255]+Tn[s>>16&255]+Tn[s>>24&255]).toLowerCase()}function Hn(o,t,i){return Math.max(t,Math.min(i,o))}function BM(o,t){return(o%t+t)%t}function Jf(o,t,i){return(1-i)*o+i*t}function Tg(o){return(o&o-1)===0&&o!==0}function Ud(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Eo(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Fn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class bt{constructor(t=0,i=0){bt.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Hn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(t,i,s,l,c,h,d,m,p){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,m,p)}set(t,i,s,l,c,h,d,m,p){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=m,v[6]=s,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],v=s[4],x=s[7],S=s[2],b=s[5],A=s[8],E=l[0],y=l[3],g=l[6],z=l[1],R=l[4],P=l[7],q=l[2],G=l[5],B=l[8];return c[0]=h*E+d*z+m*q,c[3]=h*y+d*R+m*G,c[6]=h*g+d*P+m*B,c[1]=p*E+v*z+x*q,c[4]=p*y+v*R+x*G,c[7]=p*g+v*P+x*B,c[2]=S*E+b*z+A*q,c[5]=S*y+b*R+A*G,c[8]=S*g+b*P+A*B,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],v=t[8];return i*h*v-i*d*p-s*c*v+s*d*m+l*c*p-l*h*m}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],v=t[8],x=v*h-d*p,S=d*m-v*c,b=p*c-h*m,A=i*x+s*S+l*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=x*E,t[1]=(l*p-v*s)*E,t[2]=(d*s-l*h)*E,t[3]=S*E,t[4]=(v*i-l*m)*E,t[5]=(l*c-d*i)*E,t[6]=b*E,t[7]=(s*m-p*i)*E,t[8]=(h*i-s*c)*E,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*h+p*d)+h+t,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply($f.makeScale(t,i)),this}rotate(t){return this.premultiply($f.makeRotation(-t)),this}translate(t,i){return this.premultiply($f.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $f=new dt;function Hv(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ac(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function IM(){const o=Ac("canvas");return o.style.display="block",o}const Ag={};function Do(o){o in Ag||(Ag[o]=!0,console.warn(o))}const wg=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rg=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Yl={[ea]:{transfer:Mc,primaries:bc,toReference:o=>o,fromReference:o=>o},[Sn]:{transfer:Vt,primaries:bc,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[Cc]:{transfer:Mc,primaries:Ec,toReference:o=>o.applyMatrix3(Rg),fromReference:o=>o.applyMatrix3(wg)},[kd]:{transfer:Vt,primaries:Ec,toReference:o=>o.convertSRGBToLinear().applyMatrix3(Rg),fromReference:o=>o.applyMatrix3(wg).convertLinearToSRGB()}},FM=new Set([ea,Cc]),Ot={enabled:!0,_workingColorSpace:ea,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!FM.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,t,i){if(this.enabled===!1||t===i||!t||!i)return o;const s=Yl[t].toReference,l=Yl[i].fromReference;return l(s(o))},fromWorkingColorSpace:function(o,t){return this.convert(o,this._workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this._workingColorSpace)},getPrimaries:function(o){return Yl[o].primaries},getTransfer:function(o){return o===fi?Mc:Yl[o].transfer}};function xr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ed(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let tr;class Gv{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{tr===void 0&&(tr=Ac("canvas")),tr.width=t.width,tr.height=t.height;const s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=tr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Ac("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=xr(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(xr(i[s]/255)*255):i[s]=xr(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let HM=0;class Vv{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=Oo(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(td(l[h].image)):c.push(td(l[h]))}else c=td(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function td(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Gv.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let GM=0;class $n extends Tr{constructor(t=$n.DEFAULT_IMAGE,i=$n.DEFAULT_MAPPING,s=Si,l=Si,c=ui,h=Lo,d=Mi,m=Ga,p=$n.DEFAULT_ANISOTROPY,v=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=Oo(),this.name="",this.source=new Vv(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof v=="string"?this.colorSpace=v:(Do("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=v===vs?Sn:fi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cd:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Nd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cd:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Nd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Do("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Sn?vs:Iv}set encoding(t){Do("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===vs?Sn:fi}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Nv;$n.DEFAULT_ANISOTROPY=1;class Xt{constructor(t=0,i=0,s=0,l=1){Xt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const m=t.elements,p=m[0],v=m[4],x=m[8],S=m[1],b=m[5],A=m[9],E=m[2],y=m[6],g=m[10];if(Math.abs(v-S)<.01&&Math.abs(x-E)<.01&&Math.abs(A-y)<.01){if(Math.abs(v+S)<.1&&Math.abs(x+E)<.1&&Math.abs(A+y)<.1&&Math.abs(p+b+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const R=(p+1)/2,P=(b+1)/2,q=(g+1)/2,G=(v+S)/4,B=(x+E)/4,ge=(A+y)/4;return R>P&&R>q?R<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(R),l=G/s,c=B/s):P>q?P<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(P),s=G/l,c=ge/l):q<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(q),s=B/c,l=ge/c),this.set(s,l,c,i),this}let z=Math.sqrt((y-A)*(y-A)+(x-E)*(x-E)+(S-v)*(S-v));return Math.abs(z)<.001&&(z=1),this.x=(y-A)/z,this.y=(x-E)/z,this.z=(S-v)/z,this.w=Math.acos((p+b+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class VM extends Tr{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Xt(0,0,t,i),this.scissorTest=!1,this.viewport=new Xt(0,0,t,i);const l={width:t,height:i,depth:1};s.encoding!==void 0&&(Do("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),s.colorSpace=s.encoding===vs?Sn:fi),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},s),this.texture=new $n(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=s.generateMipmaps,this.texture.internalFormat=s.internalFormat,this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}setSize(t,i,s=1){(this.width!==t||this.height!==i||this.depth!==s)&&(this.width=t,this.height=i,this.depth=s,this.texture.image.width=t,this.texture.image.height=i,this.texture.image.depth=s,this.dispose()),this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new Vv(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xs extends VM{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class kv extends $n{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kM extends $n{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let m=s[l+0],p=s[l+1],v=s[l+2],x=s[l+3];const S=c[h+0],b=c[h+1],A=c[h+2],E=c[h+3];if(d===0){t[i+0]=m,t[i+1]=p,t[i+2]=v,t[i+3]=x;return}if(d===1){t[i+0]=S,t[i+1]=b,t[i+2]=A,t[i+3]=E;return}if(x!==E||m!==S||p!==b||v!==A){let y=1-d;const g=m*S+p*b+v*A+x*E,z=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){const q=Math.sqrt(R),G=Math.atan2(q,g*z);y=Math.sin(y*G)/q,d=Math.sin(d*G)/q}const P=d*z;if(m=m*y+S*P,p=p*y+b*P,v=v*y+A*P,x=x*y+E*P,y===1-d){const q=1/Math.sqrt(m*m+p*p+v*v+x*x);m*=q,p*=q,v*=q,x*=q}}t[i]=m,t[i+1]=p,t[i+2]=v,t[i+3]=x}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],m=s[l+1],p=s[l+2],v=s[l+3],x=c[h],S=c[h+1],b=c[h+2],A=c[h+3];return t[i]=d*A+v*x+m*b-p*S,t[i+1]=m*A+v*S+p*x-d*b,t[i+2]=p*A+v*b+d*S-m*x,t[i+3]=v*A-d*x-m*S-p*b,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,m=Math.sin,p=d(s/2),v=d(l/2),x=d(c/2),S=m(s/2),b=m(l/2),A=m(c/2);switch(h){case"XYZ":this._x=S*v*x+p*b*A,this._y=p*b*x-S*v*A,this._z=p*v*A+S*b*x,this._w=p*v*x-S*b*A;break;case"YXZ":this._x=S*v*x+p*b*A,this._y=p*b*x-S*v*A,this._z=p*v*A-S*b*x,this._w=p*v*x+S*b*A;break;case"ZXY":this._x=S*v*x-p*b*A,this._y=p*b*x+S*v*A,this._z=p*v*A+S*b*x,this._w=p*v*x-S*b*A;break;case"ZYX":this._x=S*v*x-p*b*A,this._y=p*b*x+S*v*A,this._z=p*v*A-S*b*x,this._w=p*v*x+S*b*A;break;case"YZX":this._x=S*v*x+p*b*A,this._y=p*b*x+S*v*A,this._z=p*v*A-S*b*x,this._w=p*v*x-S*b*A;break;case"XZY":this._x=S*v*x-p*b*A,this._y=p*b*x-S*v*A,this._z=p*v*A+S*b*x,this._w=p*v*x+S*b*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],v=i[6],x=i[10],S=s+d+x;if(S>0){const b=.5/Math.sqrt(S+1);this._w=.25/b,this._x=(v-m)*b,this._y=(c-p)*b,this._z=(h-l)*b}else if(s>d&&s>x){const b=2*Math.sqrt(1+s-d-x);this._w=(v-m)/b,this._x=.25*b,this._y=(l+h)/b,this._z=(c+p)/b}else if(d>x){const b=2*Math.sqrt(1+d-s-x);this._w=(c-p)/b,this._x=(l+h)/b,this._y=.25*b,this._z=(m+v)/b}else{const b=2*Math.sqrt(1+x-s-d);this._w=(h-l)/b,this._x=(c+p)/b,this._y=(m+v)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+h*d+l*p-c*m,this._y=l*v+h*m+c*d-s*p,this._z=c*v+h*p+s*m-l*d,this._w=h*v-s*d-l*m-c*p,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+s*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const b=1-i;return this._w=b*h+i*this._w,this._x=b*s+i*this._x,this._y=b*l+i*this._y,this._z=b*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),v=Math.atan2(p,d),x=Math.sin((1-i)*v)/p,S=Math.sin(i*v)/p;return this._w=h*x+this._w*S,this._x=s*x+this._x*S,this._y=l*x+this._y*S,this._z=c*x+this._z*S,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=Math.random(),i=Math.sqrt(1-t),s=Math.sqrt(t),l=2*Math.PI*Math.random(),c=2*Math.PI*Math.random();return this.set(i*Math.cos(l),s*Math.sin(c),s*Math.cos(c),i*Math.sin(l))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(t=0,i=0,s=0){ee.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Cg.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Cg.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,m=t.w,p=2*(h*l-d*s),v=2*(d*i-c*l),x=2*(c*s-h*i);return this.x=i+m*p+h*x-d*v,this.y=s+m*v+d*p-c*x,this.z=l+m*x+c*v-h*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-s*m,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return nd.copy(this).projectOnVector(t),this.sub(nd)}reflect(t){return this.sub(nd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Hn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,s=Math.sqrt(1-t**2);return this.x=s*Math.cos(i),this.y=s*Math.sin(i),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nd=new ee,Cg=new zo;class Po{constructor(t=new ee(1/0,1/0,1/0),i=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(vi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(vi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=vi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,vi):vi.fromBufferAttribute(c,h),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zl.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Zl.copy(s.boundingBox)),Zl.applyMatrix4(t.matrixWorld),this.union(Zl)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),Kl.subVectors(this.max,To),nr.subVectors(t.a,To),ir.subVectors(t.b,To),ar.subVectors(t.c,To),Na.subVectors(ir,nr),Da.subVectors(ar,ir),os.subVectors(nr,ar);let i=[0,-Na.z,Na.y,0,-Da.z,Da.y,0,-os.z,os.y,Na.z,0,-Na.x,Da.z,0,-Da.x,os.z,0,-os.x,-Na.y,Na.x,0,-Da.y,Da.x,0,-os.y,os.x,0];return!id(i,nr,ir,ar,Kl)||(i=[1,0,0,0,1,0,0,0,1],!id(i,nr,ir,ar,Kl))?!1:(Ql.crossVectors(Na,Da),i=[Ql.x,Ql.y,Ql.z],id(i,nr,ir,ar,Kl))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],vi=new ee,Zl=new Po,nr=new ee,ir=new ee,ar=new ee,Na=new ee,Da=new ee,os=new ee,To=new ee,Kl=new ee,Ql=new ee,ls=new ee;function id(o,t,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){ls.fromArray(o,c);const d=l.x*Math.abs(ls.x)+l.y*Math.abs(ls.y)+l.z*Math.abs(ls.z),m=t.dot(ls),p=i.dot(ls),v=s.dot(ls);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const jM=new Po,Ao=new ee,ad=new ee;class Nc{constructor(t=new ee,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):jM.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);const i=Ao.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ao,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ad.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(ad)),this.expandByPoint(Ao.copy(t.center).sub(ad))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new ee,sd=new ee,Jl=new ee,La=new ee,rd=new ee,$l=new ee,od=new ee;class jv{constructor(t=new ee,i=new ee(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=qi.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,i),qi.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){sd.copy(t).add(i).multiplyScalar(.5),Jl.copy(i).sub(t).normalize(),La.copy(this.origin).sub(sd);const c=t.distanceTo(i)*.5,h=-this.direction.dot(Jl),d=La.dot(this.direction),m=-La.dot(Jl),p=La.lengthSq(),v=Math.abs(1-h*h);let x,S,b,A;if(v>0)if(x=h*m-d,S=h*d-m,A=c*v,x>=0)if(S>=-A)if(S<=A){const E=1/v;x*=E,S*=E,b=x*(x+h*S+2*d)+S*(h*x+S+2*m)+p}else S=c,x=Math.max(0,-(h*S+d)),b=-x*x+S*(S+2*m)+p;else S=-c,x=Math.max(0,-(h*S+d)),b=-x*x+S*(S+2*m)+p;else S<=-A?(x=Math.max(0,-(-h*c+d)),S=x>0?-c:Math.min(Math.max(-c,-m),c),b=-x*x+S*(S+2*m)+p):S<=A?(x=0,S=Math.min(Math.max(-c,-m),c),b=S*(S+2*m)+p):(x=Math.max(0,-(h*c+d)),S=x>0?c:Math.min(Math.max(-c,-m),c),b=-x*x+S*(S+2*m)+p);else S=h>0?-c:c,x=Math.max(0,-(h*S+d)),b=-x*x+S*(S+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,x),l&&l.copy(sd).addScaledVector(Jl,S),b}intersectSphere(t,i){qi.subVectors(t.center,this.origin);const s=qi.dot(this.direction),l=qi.dot(qi)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,m;const p=1/this.direction.x,v=1/this.direction.y,x=1/this.direction.z,S=this.origin;return p>=0?(s=(t.min.x-S.x)*p,l=(t.max.x-S.x)*p):(s=(t.max.x-S.x)*p,l=(t.min.x-S.x)*p),v>=0?(c=(t.min.y-S.y)*v,h=(t.max.y-S.y)*v):(c=(t.max.y-S.y)*v,h=(t.min.y-S.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),x>=0?(d=(t.min.z-S.z)*x,m=(t.max.z-S.z)*x):(d=(t.max.z-S.z)*x,m=(t.min.z-S.z)*x),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,i,s,l,c){rd.subVectors(i,t),$l.subVectors(s,t),od.crossVectors(rd,$l);let h=this.direction.dot(od),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;La.subVectors(this.origin,t);const m=d*this.direction.dot($l.crossVectors(La,$l));if(m<0)return null;const p=d*this.direction.dot(rd.cross(La));if(p<0||m+p>h)return null;const v=-d*La.dot(od);return v<0?null:this.at(v/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,i,s,l,c,h,d,m,p,v,x,S,b,A,E,y){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,m,p,v,x,S,b,A,E,y)}set(t,i,s,l,c,h,d,m,p,v,x,S,b,A,E,y){const g=this.elements;return g[0]=t,g[4]=i,g[8]=s,g[12]=l,g[1]=c,g[5]=h,g[9]=d,g[13]=m,g[2]=p,g[6]=v,g[10]=x,g[14]=S,g[3]=b,g[7]=A,g[11]=E,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/sr.setFromMatrixColumn(t,0).length(),c=1/sr.setFromMatrixColumn(t,1).length(),h=1/sr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(c),x=Math.sin(c);if(t.order==="XYZ"){const S=h*v,b=h*x,A=d*v,E=d*x;i[0]=m*v,i[4]=-m*x,i[8]=p,i[1]=b+A*p,i[5]=S-E*p,i[9]=-d*m,i[2]=E-S*p,i[6]=A+b*p,i[10]=h*m}else if(t.order==="YXZ"){const S=m*v,b=m*x,A=p*v,E=p*x;i[0]=S+E*d,i[4]=A*d-b,i[8]=h*p,i[1]=h*x,i[5]=h*v,i[9]=-d,i[2]=b*d-A,i[6]=E+S*d,i[10]=h*m}else if(t.order==="ZXY"){const S=m*v,b=m*x,A=p*v,E=p*x;i[0]=S-E*d,i[4]=-h*x,i[8]=A+b*d,i[1]=b+A*d,i[5]=h*v,i[9]=E-S*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(t.order==="ZYX"){const S=h*v,b=h*x,A=d*v,E=d*x;i[0]=m*v,i[4]=A*p-b,i[8]=S*p+E,i[1]=m*x,i[5]=E*p+S,i[9]=b*p-A,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(t.order==="YZX"){const S=h*m,b=h*p,A=d*m,E=d*p;i[0]=m*v,i[4]=E-S*x,i[8]=A*x+b,i[1]=x,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=b*x+A,i[10]=S-E*x}else if(t.order==="XZY"){const S=h*m,b=h*p,A=d*m,E=d*p;i[0]=m*v,i[4]=-x,i[8]=p*v,i[1]=S*x+E,i[5]=h*v,i[9]=b*x-A,i[2]=A*x-b,i[6]=d*v,i[10]=E*x+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(XM,t,WM)}lookAt(t,i,s){const l=this.elements;return Kn.subVectors(t,i),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ua.crossVectors(s,Kn),Ua.lengthSq()===0&&(Math.abs(s.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ua.crossVectors(s,Kn)),Ua.normalize(),ec.crossVectors(Kn,Ua),l[0]=Ua.x,l[4]=ec.x,l[8]=Kn.x,l[1]=Ua.y,l[5]=ec.y,l[9]=Kn.y,l[2]=Ua.z,l[6]=ec.z,l[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],v=s[1],x=s[5],S=s[9],b=s[13],A=s[2],E=s[6],y=s[10],g=s[14],z=s[3],R=s[7],P=s[11],q=s[15],G=l[0],B=l[4],ge=l[8],N=l[12],U=l[1],fe=l[5],he=l[9],Me=l[13],j=l[2],ne=l[6],O=l[10],W=l[14],$=l[3],J=l[7],ce=l[11],D=l[15];return c[0]=h*G+d*U+m*j+p*$,c[4]=h*B+d*fe+m*ne+p*J,c[8]=h*ge+d*he+m*O+p*ce,c[12]=h*N+d*Me+m*W+p*D,c[1]=v*G+x*U+S*j+b*$,c[5]=v*B+x*fe+S*ne+b*J,c[9]=v*ge+x*he+S*O+b*ce,c[13]=v*N+x*Me+S*W+b*D,c[2]=A*G+E*U+y*j+g*$,c[6]=A*B+E*fe+y*ne+g*J,c[10]=A*ge+E*he+y*O+g*ce,c[14]=A*N+E*Me+y*W+g*D,c[3]=z*G+R*U+P*j+q*$,c[7]=z*B+R*fe+P*ne+q*J,c[11]=z*ge+R*he+P*O+q*ce,c[15]=z*N+R*Me+P*W+q*D,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],m=t[9],p=t[13],v=t[2],x=t[6],S=t[10],b=t[14],A=t[3],E=t[7],y=t[11],g=t[15];return A*(+c*m*x-l*p*x-c*d*S+s*p*S+l*d*b-s*m*b)+E*(+i*m*b-i*p*S+c*h*S-l*h*b+l*p*v-c*m*v)+y*(+i*p*x-i*d*b-c*h*x+s*h*b+c*d*v-s*p*v)+g*(-l*d*v-i*m*x+i*d*S+l*h*x-s*h*S+s*m*v)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],v=t[8],x=t[9],S=t[10],b=t[11],A=t[12],E=t[13],y=t[14],g=t[15],z=x*y*p-E*S*p+E*m*b-d*y*b-x*m*g+d*S*g,R=A*S*p-v*y*p-A*m*b+h*y*b+v*m*g-h*S*g,P=v*E*p-A*x*p+A*d*b-h*E*b-v*d*g+h*x*g,q=A*x*m-v*E*m-A*d*S+h*E*S+v*d*y-h*x*y,G=i*z+s*R+l*P+c*q;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/G;return t[0]=z*B,t[1]=(E*S*c-x*y*c-E*l*b+s*y*b+x*l*g-s*S*g)*B,t[2]=(d*y*c-E*m*c+E*l*p-s*y*p-d*l*g+s*m*g)*B,t[3]=(x*m*c-d*S*c-x*l*p+s*S*p+d*l*b-s*m*b)*B,t[4]=R*B,t[5]=(v*y*c-A*S*c+A*l*b-i*y*b-v*l*g+i*S*g)*B,t[6]=(A*m*c-h*y*c-A*l*p+i*y*p+h*l*g-i*m*g)*B,t[7]=(h*S*c-v*m*c+v*l*p-i*S*p-h*l*b+i*m*b)*B,t[8]=P*B,t[9]=(A*x*c-v*E*c-A*s*b+i*E*b+v*s*g-i*x*g)*B,t[10]=(h*E*c-A*d*c+A*s*p-i*E*p-h*s*g+i*d*g)*B,t[11]=(v*d*c-h*x*c-v*s*p+i*x*p+h*s*b-i*d*b)*B,t[12]=q*B,t[13]=(v*E*l-A*x*l+A*s*S-i*E*S-v*s*y+i*x*y)*B,t[14]=(A*d*l-h*E*l-A*s*m+i*E*m+h*s*y-i*d*y)*B,t[15]=(h*x*l-v*d*l+v*s*m-i*x*m-h*s*S+i*d*S)*B,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,m=t.z,p=c*h,v=c*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,v*d+s,v*m-l*h,0,p*m-l*d,v*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,v=h+h,x=d+d,S=c*p,b=c*v,A=c*x,E=h*v,y=h*x,g=d*x,z=m*p,R=m*v,P=m*x,q=s.x,G=s.y,B=s.z;return l[0]=(1-(E+g))*q,l[1]=(b+P)*q,l[2]=(A-R)*q,l[3]=0,l[4]=(b-P)*G,l[5]=(1-(S+g))*G,l[6]=(y+z)*G,l[7]=0,l[8]=(A+R)*B,l[9]=(y-z)*B,l[10]=(1-(S+E))*B,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=sr.set(l[0],l[1],l[2]).length();const h=sr.set(l[4],l[5],l[6]).length(),d=sr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],_i.copy(this);const p=1/c,v=1/h,x=1/d;return _i.elements[0]*=p,_i.elements[1]*=p,_i.elements[2]*=p,_i.elements[4]*=v,_i.elements[5]*=v,_i.elements[6]*=v,_i.elements[8]*=x,_i.elements[9]*=x,_i.elements[10]*=x,i.setFromRotationMatrix(_i),s.x=c,s.y=h,s.z=d,this}makePerspective(t,i,s,l,c,h,d=$i){const m=this.elements,p=2*c/(i-t),v=2*c/(s-l),x=(i+t)/(i-t),S=(s+l)/(s-l);let b,A;if(d===$i)b=-(h+c)/(h-c),A=-2*h*c/(h-c);else if(d===Tc)b=-h/(h-c),A=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=p,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=v,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=$i){const m=this.elements,p=1/(i-t),v=1/(s-l),x=1/(h-c),S=(i+t)*p,b=(s+l)*v;let A,E;if(d===$i)A=(h+c)*x,E=-2*x;else if(d===Tc)A=c*x,E=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-S,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-b,m[2]=0,m[6]=0,m[10]=E,m[14]=-A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const sr=new ee,_i=new Jt,XM=new ee(0,0,0),WM=new ee(1,1,1),Ua=new ee,ec=new ee,Kn=new ee,Ng=new Jt,Dg=new zo;class Dc{constructor(t=0,i=0,s=0,l=Dc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],v=l[9],x=l[2],S=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,b),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,b),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-x,c),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-x,b),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Hn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(S,b),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Hn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-x,c)):(this._x=0,this._y=Math.atan2(d,b));break;case"XZY":this._z=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Ng.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ng,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Dg.setFromEuler(this),this.setFromQuaternion(Dg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dc.DEFAULT_ORDER="XYZ";class Xv{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qM=0;const Lg=new ee,rr=new zo,Yi=new Jt,tc=new ee,wo=new ee,YM=new ee,ZM=new zo,Ug=new ee(1,0,0),Og=new ee(0,1,0),zg=new ee(0,0,1),KM={type:"added"},QM={type:"removed"};class Dn extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=Oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dn.DEFAULT_UP.clone();const t=new ee,i=new Dc,s=new zo,l=new ee(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Jt},normalMatrix:{value:new dt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return rr.setFromAxisAngle(t,i),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,i){return rr.setFromAxisAngle(t,i),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Ug,t)}rotateY(t){return this.rotateOnAxis(Og,t)}rotateZ(t){return this.rotateOnAxis(zg,t)}translateOnAxis(t,i){return Lg.copy(t).applyQuaternion(this.quaternion),this.position.add(Lg.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ug,t)}translateY(t){return this.translateOnAxis(Og,t)}translateZ(t){return this.translateOnAxis(zg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?tc.copy(t):tc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(wo,tc,this.up):Yi.lookAt(tc,wo,this.up),this.quaternion.setFromRotationMatrix(Yi),l&&(Yi.extractRotation(l.matrixWorld),rr.setFromRotationMatrix(Yi),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(KM)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(QM)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,YM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,ZM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++){const c=i[s];(c.matrixWorldAutoUpdate===!0||t===!0)&&c.updateMatrixWorld(t)}}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++){const d=l[c];d.matrixWorldAutoUpdate===!0&&d.updateWorldMatrix(!1,!0)}}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxGeometryCount=this._maxGeometryCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const x=m[p];c(t.shapes,x)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(t.materials,this.material[m]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(t.animations,m))}}if(i){const d=h(t.geometries),m=h(t.materials),p=h(t.textures),v=h(t.images),x=h(t.shapes),S=h(t.skeletons),b=h(t.animations),A=h(t.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),x.length>0&&(s.shapes=x),S.length>0&&(s.skeletons=S),b.length>0&&(s.animations=b),A.length>0&&(s.nodes=A)}return s.object=l,s;function h(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}Dn.DEFAULT_UP=new ee(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new ee,Zi=new ee,ld=new ee,Ki=new ee,or=new ee,lr=new ee,Pg=new ee,cd=new ee,ud=new ee,fd=new ee;let nc=!1;class yi{constructor(t=new ee,i=new ee,s=new ee){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),xi.subVectors(t,i),l.cross(xi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){xi.subVectors(l,i),Zi.subVectors(s,i),ld.subVectors(t,i);const h=xi.dot(xi),d=xi.dot(Zi),m=xi.dot(ld),p=Zi.dot(Zi),v=Zi.dot(ld),x=h*p-d*d;if(x===0)return c.set(0,0,0),null;const S=1/x,b=(p*m-d*v)*S,A=(h*v-d*m)*S;return c.set(1-b-A,A,b)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getUV(t,i,s,l,c,h,d,m){return nc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),nc=!0),this.getInterpolation(t,i,s,l,c,h,d,m)}static getInterpolation(t,i,s,l,c,h,d,m){return this.getBarycoord(t,i,s,l,Ki)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ki.x),m.addScaledVector(h,Ki.y),m.addScaledVector(d,Ki.z),m)}static isFrontFacing(t,i,s,l){return xi.subVectors(s,i),Zi.subVectors(t,i),xi.cross(Zi).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return yi.getBarycoord(t,this.a,this.b,this.c,i)}getUV(t,i,s,l,c){return nc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),nc=!0),yi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}getInterpolation(t,i,s,l,c){return yi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;or.subVectors(l,s),lr.subVectors(c,s),cd.subVectors(t,s);const m=or.dot(cd),p=lr.dot(cd);if(m<=0&&p<=0)return i.copy(s);ud.subVectors(t,l);const v=or.dot(ud),x=lr.dot(ud);if(v>=0&&x<=v)return i.copy(l);const S=m*x-v*p;if(S<=0&&m>=0&&v<=0)return h=m/(m-v),i.copy(s).addScaledVector(or,h);fd.subVectors(t,c);const b=or.dot(fd),A=lr.dot(fd);if(A>=0&&b<=A)return i.copy(c);const E=b*p-m*A;if(E<=0&&p>=0&&A<=0)return d=p/(p-A),i.copy(s).addScaledVector(lr,d);const y=v*A-b*x;if(y<=0&&x-v>=0&&b-A>=0)return Pg.subVectors(c,l),d=(x-v)/(x-v+(b-A)),i.copy(l).addScaledVector(Pg,d);const g=1/(y+E+S);return h=E*g,d=S*g,i.copy(s).addScaledVector(or,h).addScaledVector(lr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oa={h:0,s:0,l:0},ic={h:0,s:0,l:0};function dd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Mt{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ot.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=Ot.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ot.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=Ot.workingColorSpace){if(t=BM(t,1),i=Hn(i,0,1),s=Hn(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=dd(h,c,t+1/3),this.g=dd(h,c,t),this.b=dd(h,c,t-1/3)}return Ot.toWorkingColorSpace(this,l),this}setStyle(t,i=Sn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Sn){const s=Wv[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}copyLinearToSRGB(t){return this.r=ed(t.r),this.g=ed(t.g),this.b=ed(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Ot.fromWorkingColorSpace(An.copy(this),t),Math.round(Hn(An.r*255,0,255))*65536+Math.round(Hn(An.g*255,0,255))*256+Math.round(Hn(An.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ot.workingColorSpace){Ot.fromWorkingColorSpace(An.copy(this),i);const s=An.r,l=An.g,c=An.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let m,p;const v=(d+h)/2;if(d===h)m=0,p=0;else{const x=h-d;switch(p=v<=.5?x/(h+d):x/(2-h-d),h){case s:m=(l-c)/x+(l<c?6:0);break;case l:m=(c-s)/x+2;break;case c:m=(s-l)/x+4;break}m/=6}return t.h=m,t.s=p,t.l=v,t}getRGB(t,i=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(An.copy(this),i),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Sn){Ot.fromWorkingColorSpace(An.copy(this),t);const i=An.r,s=An.g,l=An.b;return t!==Sn?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Oa),this.setHSL(Oa.h+t,Oa.s+i,Oa.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Oa),t.getHSL(ic);const s=Jf(Oa.h,ic.h,i),l=Jf(Oa.s,ic.s,i),c=Jf(Oa.l,ic.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Mt;Mt.NAMES=Wv;let JM=0;class Bo extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JM++}),this.uuid=Oo(),this.name="",this.type="Material",this.blending=_r,this.side=Va,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=Ad,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Sc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(s.blending=this.blending),this.side!==Va&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Td&&(s.blendSrc=this.blendSrc),this.blendDst!==Ad&&(s.blendDst=this.blendDst),this.blendEquation!==hs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Sc&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(s.stencilFail=this.stencilFail),this.stencilZFail!==er&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qv extends Bo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ln=new ee,ac=new bt;class di{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=bg,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ba,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ac.fromBufferAttribute(this,i),ac.applyMatrix3(t),this.setXY(i,ac.x,ac.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix3(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix4(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyNormalMatrix(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.transformDirection(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Eo(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Fn(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Eo(i,this.array)),i}setX(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Eo(i,this.array)),i}setY(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Eo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Eo(i,this.array)),i}setW(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),s=Fn(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),s=Fn(s,this.array),l=Fn(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),s=Fn(s,this.array),l=Fn(l,this.array),c=Fn(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bg&&(t.usage=this.usage),t}}class Yv extends di{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Zv extends di{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class _s extends di{constructor(t,i,s){super(new Float32Array(t),i,s)}}let $M=0;const ci=new Jt,hd=new Dn,cr=new ee,Qn=new Po,Ro=new Po,mn=new ee;class ta extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$M++}),this.uuid=Oo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hv(t)?Zv:Yv)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new dt().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,i,s){return ci.makeTranslation(t,i,s),this.applyMatrix4(ci),this}scale(t,i,s){return ci.makeScale(t,i,s),this.applyMatrix4(ci),this}lookAt(t){return hd.lookAt(t),hd.updateMatrix(),this.applyMatrix4(hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){const i=[];for(let s=0,l=t.length;s<l;s++){const c=t[s];i.push(c.x,c.y,c.z||0)}return this.setAttribute("position",new _s(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Po);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Qn.setFromBufferAttribute(c),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nc);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ee,1/0);return}if(t){const s=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Ro.setFromBufferAttribute(d),this.morphTargetsRelative?(mn.addVectors(Qn.min,Ro.min),Qn.expandByPoint(mn),mn.addVectors(Qn.max,Ro.max),Qn.expandByPoint(mn)):(Qn.expandByPoint(Ro.min),Qn.expandByPoint(Ro.max))}Qn.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)mn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(mn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)mn.fromBufferAttribute(d,p),m&&(cr.fromBufferAttribute(t,p),mn.add(cr)),l=Math.max(l,s.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.array,l=i.position.array,c=i.normal.array,h=i.uv.array,d=l.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*d),4));const m=this.getAttribute("tangent").array,p=[],v=[];for(let U=0;U<d;U++)p[U]=new ee,v[U]=new ee;const x=new ee,S=new ee,b=new ee,A=new bt,E=new bt,y=new bt,g=new ee,z=new ee;function R(U,fe,he){x.fromArray(l,U*3),S.fromArray(l,fe*3),b.fromArray(l,he*3),A.fromArray(h,U*2),E.fromArray(h,fe*2),y.fromArray(h,he*2),S.sub(x),b.sub(x),E.sub(A),y.sub(A);const Me=1/(E.x*y.y-y.x*E.y);isFinite(Me)&&(g.copy(S).multiplyScalar(y.y).addScaledVector(b,-E.y).multiplyScalar(Me),z.copy(b).multiplyScalar(E.x).addScaledVector(S,-y.x).multiplyScalar(Me),p[U].add(g),p[fe].add(g),p[he].add(g),v[U].add(z),v[fe].add(z),v[he].add(z))}let P=this.groups;P.length===0&&(P=[{start:0,count:s.length}]);for(let U=0,fe=P.length;U<fe;++U){const he=P[U],Me=he.start,j=he.count;for(let ne=Me,O=Me+j;ne<O;ne+=3)R(s[ne+0],s[ne+1],s[ne+2])}const q=new ee,G=new ee,B=new ee,ge=new ee;function N(U){B.fromArray(c,U*3),ge.copy(B);const fe=p[U];q.copy(fe),q.sub(B.multiplyScalar(B.dot(fe))).normalize(),G.crossVectors(ge,fe);const Me=G.dot(v[U])<0?-1:1;m[U*4]=q.x,m[U*4+1]=q.y,m[U*4+2]=q.z,m[U*4+3]=Me}for(let U=0,fe=P.length;U<fe;++U){const he=P[U],Me=he.start,j=he.count;for(let ne=Me,O=Me+j;ne<O;ne+=3)N(s[ne+0]),N(s[ne+1]),N(s[ne+2])}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new di(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,b=s.count;S<b;S++)s.setXYZ(S,0,0,0);const l=new ee,c=new ee,h=new ee,d=new ee,m=new ee,p=new ee,v=new ee,x=new ee;if(t)for(let S=0,b=t.count;S<b;S+=3){const A=t.getX(S+0),E=t.getX(S+1),y=t.getX(S+2);l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,y),v.subVectors(h,c),x.subVectors(l,c),v.cross(x),d.fromBufferAttribute(s,A),m.fromBufferAttribute(s,E),p.fromBufferAttribute(s,y),d.add(v),m.add(v),p.add(v),s.setXYZ(A,d.x,d.y,d.z),s.setXYZ(E,m.x,m.y,m.z),s.setXYZ(y,p.x,p.y,p.z)}else for(let S=0,b=i.count;S<b;S+=3)l.fromBufferAttribute(i,S+0),c.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,c),x.subVectors(l,c),v.cross(x),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)mn.fromBufferAttribute(t,i),mn.normalize(),t.setXYZ(i,mn.x,mn.y,mn.z)}toNonIndexed(){function t(d,m){const p=d.array,v=d.itemSize,x=d.normalized,S=new p.constructor(m.length*v);let b=0,A=0;for(let E=0,y=m.length;E<y;E++){d.isInterleavedBufferAttribute?b=m[E]*d.data.stride+d.offset:b=m[E]*v;for(let g=0;g<v;g++)S[A++]=p[b++]}return new di(S,v,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ta,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=t(m,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let v=0,x=p.length;v<x;v++){const S=p[v],b=t(S,s);m.push(b)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let x=0,S=p.length;x<S;x++){const b=p[x];v.push(b.toJSON(t.data))}v.length>0&&(l[m]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=t.morphAttributes;for(const p in c){const v=[],x=c[p];for(let S=0,b=x.length;S<b;S++)v.push(x[S].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let p=0,v=h.length;p<v;p++){const x=h[p];this.addGroup(x.start,x.count,x.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bg=new Jt,cs=new jv,sc=new Nc,Ig=new ee,ur=new ee,fr=new ee,dr=new ee,pd=new ee,rc=new ee,oc=new bt,lc=new bt,cc=new bt,Fg=new ee,Hg=new ee,Gg=new ee,uc=new ee,fc=new ee;class Ia extends Dn{constructor(t=new ta,i=new qv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){rc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=d[m],x=c[m];v!==0&&(pd.fromBufferAttribute(x,t),h?rc.addScaledVector(pd,v):rc.addScaledVector(pd.sub(i),v))}i.add(rc)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(c),cs.copy(t.ray).recast(t.near),!(sc.containsPoint(cs.origin)===!1&&(cs.intersectSphere(sc,Ig)===null||cs.origin.distanceToSquared(Ig)>(t.far-t.near)**2))&&(Bg.copy(c).invert(),cs.copy(t.ray).applyMatrix4(Bg),!(s.boundingBox!==null&&cs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,cs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,x=c.attributes.normal,S=c.groups,b=c.drawRange;if(d!==null)if(Array.isArray(h))for(let A=0,E=S.length;A<E;A++){const y=S[A],g=h[y.materialIndex],z=Math.max(y.start,b.start),R=Math.min(d.count,Math.min(y.start+y.count,b.start+b.count));for(let P=z,q=R;P<q;P+=3){const G=d.getX(P),B=d.getX(P+1),ge=d.getX(P+2);l=dc(this,g,t,s,p,v,x,G,B,ge),l&&(l.faceIndex=Math.floor(P/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const A=Math.max(0,b.start),E=Math.min(d.count,b.start+b.count);for(let y=A,g=E;y<g;y+=3){const z=d.getX(y),R=d.getX(y+1),P=d.getX(y+2);l=dc(this,h,t,s,p,v,x,z,R,P),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let A=0,E=S.length;A<E;A++){const y=S[A],g=h[y.materialIndex],z=Math.max(y.start,b.start),R=Math.min(m.count,Math.min(y.start+y.count,b.start+b.count));for(let P=z,q=R;P<q;P+=3){const G=P,B=P+1,ge=P+2;l=dc(this,g,t,s,p,v,x,G,B,ge),l&&(l.faceIndex=Math.floor(P/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const A=Math.max(0,b.start),E=Math.min(m.count,b.start+b.count);for(let y=A,g=E;y<g;y+=3){const z=y,R=y+1,P=y+2;l=dc(this,h,t,s,p,v,x,z,R,P),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function eb(o,t,i,s,l,c,h,d){let m;if(t.side===Gn?m=s.intersectTriangle(h,c,l,!0,d):m=s.intersectTriangle(l,c,h,t.side===Va,d),m===null)return null;fc.copy(d),fc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(fc);return p<i.near||p>i.far?null:{distance:p,point:fc.clone(),object:o}}function dc(o,t,i,s,l,c,h,d,m,p){o.getVertexPosition(d,ur),o.getVertexPosition(m,fr),o.getVertexPosition(p,dr);const v=eb(o,t,i,s,ur,fr,dr,uc);if(v){l&&(oc.fromBufferAttribute(l,d),lc.fromBufferAttribute(l,m),cc.fromBufferAttribute(l,p),v.uv=yi.getInterpolation(uc,ur,fr,dr,oc,lc,cc,new bt)),c&&(oc.fromBufferAttribute(c,d),lc.fromBufferAttribute(c,m),cc.fromBufferAttribute(c,p),v.uv1=yi.getInterpolation(uc,ur,fr,dr,oc,lc,cc,new bt),v.uv2=v.uv1),h&&(Fg.fromBufferAttribute(h,d),Hg.fromBufferAttribute(h,m),Gg.fromBufferAttribute(h,p),v.normal=yi.getInterpolation(uc,ur,fr,dr,Fg,Hg,Gg,new ee),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:m,c:p,normal:new ee,materialIndex:0};yi.getNormal(ur,fr,dr,x.normal),v.face=x}return v}class Io extends ta{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],v=[],x=[];let S=0,b=0;A("z","y","x",-1,-1,s,i,t,h,c,0),A("z","y","x",1,-1,s,i,-t,h,c,1),A("x","z","y",1,1,t,s,i,l,h,2),A("x","z","y",1,-1,t,s,-i,l,h,3),A("x","y","z",1,-1,t,i,s,l,c,4),A("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new _s(p,3)),this.setAttribute("normal",new _s(v,3)),this.setAttribute("uv",new _s(x,2));function A(E,y,g,z,R,P,q,G,B,ge,N){const U=P/B,fe=q/ge,he=P/2,Me=q/2,j=G/2,ne=B+1,O=ge+1;let W=0,$=0;const J=new ee;for(let ce=0;ce<O;ce++){const D=ce*fe-Me;for(let F=0;F<ne;F++){const H=F*U-he;J[E]=H*z,J[y]=D*R,J[g]=j,p.push(J.x,J.y,J.z),J[E]=0,J[y]=0,J[g]=G>0?1:-1,v.push(J.x,J.y,J.z),x.push(F/B),x.push(1-ce/ge),W+=1}}for(let ce=0;ce<ge;ce++)for(let D=0;D<B;D++){const F=S+D+ne*ce,H=S+D+ne*(ce+1),Y=S+(D+1)+ne*(ce+1),ue=S+(D+1)+ne*ce;m.push(F,H,ue),m.push(H,Y,ue),$+=6}d.addGroup(b,$,N),b+=$,S+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function br(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function Cn(o){const t={};for(let i=0;i<o.length;i++){const s=br(o[i]);for(const l in s)t[l]=s[l]}return t}function tb(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Kv(o){return o.getRenderTarget()===null?o.outputColorSpace:Ot.workingColorSpace}const nb={clone:br,merge:Cn};var ib=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ab=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ys extends Bo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ib,this.fragmentShader=ab,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=tb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Qv extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=$i}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Jn extends Qv{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Ld*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ld*2*Math.atan(Math.tan(Qf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Qf*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const hr=-90,pr=1;class sb extends Dn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Jn(hr,pr,t,i);l.layers=this.layers,this.add(l);const c=new Jn(hr,pr,t,i);c.layers=this.layers,this.add(c);const h=new Jn(hr,pr,t,i);h.layers=this.layers,this.add(h);const d=new Jn(hr,pr,t,i);d.layers=this.layers,this.add(d);const m=new Jn(hr,pr,t,i);m.layers=this.layers,this.add(m);const p=new Jn(hr,pr,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(t===$i)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Tc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,v]=this.children,x=t.getRenderTarget(),S=t.getActiveCubeFace(),b=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,h),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,m),t.setRenderTarget(s,4,l),t.render(i,p),s.texture.generateMipmaps=E,t.setRenderTarget(s,5,l),t.render(i,v),t.setRenderTarget(x,S,b),t.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class Jv extends $n{constructor(t,i,s,l,c,h,d,m,p,v){t=t!==void 0?t:[],i=i!==void 0?i:yr,super(t,i,s,l,c,h,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rb extends xs{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];i.encoding!==void 0&&(Do("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===vs?Sn:fi),this.texture=new Jv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ui}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Io(5,5,5),c=new ys({name:"CubemapFromEquirect",uniforms:br(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Gn,blending:Fa});c.uniforms.tEquirect.value=i;const h=new Ia(l,c),d=i.minFilter;return i.minFilter===Lo&&(i.minFilter=ui),new sb(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}const md=new ee,ob=new ee,lb=new dt;class fs{constructor(t=new ee(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=md.subVectors(s,i).cross(ob.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(md),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||lb.getNormalMatrix(t),l=this.coplanarPoint(md).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new Nc,hc=new ee;class jd{constructor(t=new fs,i=new fs,s=new fs,l=new fs,c=new fs,h=new fs){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=$i){const s=this.planes,l=t.elements,c=l[0],h=l[1],d=l[2],m=l[3],p=l[4],v=l[5],x=l[6],S=l[7],b=l[8],A=l[9],E=l[10],y=l[11],g=l[12],z=l[13],R=l[14],P=l[15];if(s[0].setComponents(m-c,S-p,y-b,P-g).normalize(),s[1].setComponents(m+c,S+p,y+b,P+g).normalize(),s[2].setComponents(m+h,S+v,y+A,P+z).normalize(),s[3].setComponents(m-h,S-v,y-A,P-z).normalize(),s[4].setComponents(m-d,S-x,y-E,P-R).normalize(),i===$i)s[5].setComponents(m+d,S+x,y+E,P+R).normalize();else if(i===Tc)s[5].setComponents(d,x,E,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),us.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(hc.x=l.normal.x>0?t.max.x:t.min.x,hc.y=l.normal.y>0?t.max.y:t.min.y,hc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $v(){let o=null,t=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function cb(o,t){const i=t.isWebGL2,s=new WeakMap;function l(p,v){const x=p.array,S=p.usage,b=x.byteLength,A=o.createBuffer();o.bindBuffer(v,A),o.bufferData(v,x,S),p.onUploadCallback();let E;if(x instanceof Float32Array)E=o.FLOAT;else if(x instanceof Uint16Array)if(p.isFloat16BufferAttribute)if(i)E=o.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else E=o.UNSIGNED_SHORT;else if(x instanceof Int16Array)E=o.SHORT;else if(x instanceof Uint32Array)E=o.UNSIGNED_INT;else if(x instanceof Int32Array)E=o.INT;else if(x instanceof Int8Array)E=o.BYTE;else if(x instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:A,type:E,bytesPerElement:x.BYTES_PER_ELEMENT,version:p.version,size:b}}function c(p,v,x){const S=v.array,b=v._updateRange,A=v.updateRanges;if(o.bindBuffer(x,p),b.count===-1&&A.length===0&&o.bufferSubData(x,0,S),A.length!==0){for(let E=0,y=A.length;E<y;E++){const g=A[E];i?o.bufferSubData(x,g.start*S.BYTES_PER_ELEMENT,S,g.start,g.count):o.bufferSubData(x,g.start*S.BYTES_PER_ELEMENT,S.subarray(g.start,g.start+g.count))}v.clearUpdateRanges()}b.count!==-1&&(i?o.bufferSubData(x,b.offset*S.BYTES_PER_ELEMENT,S,b.offset,b.count):o.bufferSubData(x,b.offset*S.BYTES_PER_ELEMENT,S.subarray(b.offset,b.offset+b.count)),b.count=-1),v.onUploadCallback()}function h(p){return p.isInterleavedBufferAttribute&&(p=p.data),s.get(p)}function d(p){p.isInterleavedBufferAttribute&&(p=p.data);const v=s.get(p);v&&(o.deleteBuffer(v.buffer),s.delete(p))}function m(p,v){if(p.isGLBufferAttribute){const S=s.get(p);(!S||S.version<p.version)&&s.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}p.isInterleavedBufferAttribute&&(p=p.data);const x=s.get(p);if(x===void 0)s.set(p,l(p,v));else if(x.version<p.version){if(x.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");c(x.buffer,p,v),x.version=p.version}}return{get:h,remove:d,update:m}}class Xd extends ta{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,v=m+1,x=t/d,S=i/m,b=[],A=[],E=[],y=[];for(let g=0;g<v;g++){const z=g*S-h;for(let R=0;R<p;R++){const P=R*x-c;A.push(P,-z,0),E.push(0,0,1),y.push(R/d),y.push(1-g/m)}}for(let g=0;g<m;g++)for(let z=0;z<d;z++){const R=z+p*g,P=z+p*(g+1),q=z+1+p*(g+1),G=z+1+p*g;b.push(R,P,G),b.push(P,q,G)}this.setIndex(b),this.setAttribute("position",new _s(A,3)),this.setAttribute("normal",new _s(E,3)),this.setAttribute("uv",new _s(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xd(t.width,t.height,t.widthSegments,t.heightSegments)}}var ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fb=`#ifdef USE_ALPHAHASH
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
#endif`,db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pb=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,mb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gb=`#ifdef USE_AOMAP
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
#endif`,vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_b=`#ifdef USE_BATCHING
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
#endif`,xb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,yb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bb=`#ifdef USE_IRIDESCENCE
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
#endif`,Eb=`#ifdef USE_BUMPMAP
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
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Lb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ub=`#define PI 3.141592653589793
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
} // validated`,Ob=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Pb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ib=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gb=`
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
}`,Vb=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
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
#endif`,qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qb=`#ifdef USE_GRADIENTMAP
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
}`,Jb=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$b=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,c1=`struct PhysicalMaterial {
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
}`,u1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,g1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E1=`#ifdef USE_MORPHNORMALS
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
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,U1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y1=`float getShadowMask() {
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
}`,Z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iE=`#ifdef USE_TRANSMISSION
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
#endif`,aE=`#ifdef USE_TRANSMISSION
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
#endif`,sE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uE=`uniform sampler2D t2D;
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
}`,fE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mE=`#include <common>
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
}`,gE=`#if DEPTH_PACKING == 3200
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
}`,vE=`#define DISTANCE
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
}`,_E=`#define DISTANCE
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
}`,xE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SE=`uniform float scale;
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
}`,ME=`uniform vec3 diffuse;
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
}`,bE=`#include <common>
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
}`,EE=`uniform vec3 diffuse;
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
}`,TE=`#define LAMBERT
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
}`,AE=`#define LAMBERT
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
}`,wE=`#define MATCAP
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
}`,RE=`#define MATCAP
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
}`,CE=`#define NORMAL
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
}`,NE=`#define NORMAL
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
}`,DE=`#define PHONG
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
}`,LE=`#define PHONG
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
}`,UE=`#define STANDARD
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
}`,OE=`#define STANDARD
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
}`,zE=`#define TOON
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
}`,BE=`uniform float size;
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
}`,IE=`uniform vec3 diffuse;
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
}`,FE=`#include <common>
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
}`,HE=`uniform vec3 color;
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
}`,GE=`uniform float rotation;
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
}`,VE=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:ub,alphahash_pars_fragment:fb,alphamap_fragment:db,alphamap_pars_fragment:hb,alphatest_fragment:pb,alphatest_pars_fragment:mb,aomap_fragment:gb,aomap_pars_fragment:vb,batching_pars_vertex:_b,batching_vertex:xb,begin_vertex:yb,beginnormal_vertex:Sb,bsdfs:Mb,iridescence_fragment:bb,bumpmap_pars_fragment:Eb,clipping_planes_fragment:Tb,clipping_planes_pars_fragment:Ab,clipping_planes_pars_vertex:wb,clipping_planes_vertex:Rb,color_fragment:Cb,color_pars_fragment:Nb,color_pars_vertex:Db,color_vertex:Lb,common:Ub,cube_uv_reflection_fragment:Ob,defaultnormal_vertex:zb,displacementmap_pars_vertex:Pb,displacementmap_vertex:Bb,emissivemap_fragment:Ib,emissivemap_pars_fragment:Fb,colorspace_fragment:Hb,colorspace_pars_fragment:Gb,envmap_fragment:Vb,envmap_common_pars_fragment:kb,envmap_pars_fragment:jb,envmap_pars_vertex:Xb,envmap_physical_pars_fragment:i1,envmap_vertex:Wb,fog_vertex:qb,fog_pars_vertex:Yb,fog_fragment:Zb,fog_pars_fragment:Kb,gradientmap_pars_fragment:Qb,lightmap_fragment:Jb,lightmap_pars_fragment:$b,lights_lambert_fragment:e1,lights_lambert_pars_fragment:t1,lights_pars_begin:n1,lights_toon_fragment:a1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:u1,lights_fragment_maps:f1,lights_fragment_end:d1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:v1,map_pars_fragment:_1,map_particle_fragment:x1,map_particle_pars_fragment:y1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:M1,morphcolor_vertex:b1,morphnormal_vertex:E1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:w1,normal_fragment_maps:R1,normal_pars_fragment:C1,normal_pars_vertex:N1,normal_vertex:D1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:U1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:P1,opaque_fragment:B1,packing:I1,premultiplied_alpha_fragment:F1,project_vertex:H1,dithering_fragment:G1,dithering_pars_fragment:V1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:W1,shadowmap_vertex:q1,shadowmask_pars_fragment:Y1,skinbase_vertex:Z1,skinning_pars_vertex:K1,skinning_vertex:Q1,skinnormal_vertex:J1,specularmap_fragment:$1,specularmap_pars_fragment:eE,tonemapping_fragment:tE,tonemapping_pars_fragment:nE,transmission_fragment:iE,transmission_pars_fragment:aE,uv_pars_fragment:sE,uv_pars_vertex:rE,uv_vertex:oE,worldpos_vertex:lE,background_vert:cE,background_frag:uE,backgroundCube_vert:fE,backgroundCube_frag:dE,cube_vert:hE,cube_frag:pE,depth_vert:mE,depth_frag:gE,distanceRGBA_vert:vE,distanceRGBA_frag:_E,equirect_vert:xE,equirect_frag:yE,linedashed_vert:SE,linedashed_frag:ME,meshbasic_vert:bE,meshbasic_frag:EE,meshlambert_vert:TE,meshlambert_frag:AE,meshmatcap_vert:wE,meshmatcap_frag:RE,meshnormal_vert:CE,meshnormal_frag:NE,meshphong_vert:DE,meshphong_frag:LE,meshphysical_vert:UE,meshphysical_frag:OE,meshtoon_vert:zE,meshtoon_frag:PE,points_vert:BE,points_frag:IE,shadow_vert:FE,shadow_frag:HE,sprite_vert:GE,sprite_frag:VE},Ae={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ri={basic:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Cn([Ae.points,Ae.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Cn([Ae.common,Ae.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Cn([Ae.sprite,Ae.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Cn([Ae.lights,Ae.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ri.physical={uniforms:Cn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const pc={r:0,b:0,g:0};function kE(o,t,i,s,l,c,h){const d=new Mt(0);let m=c===!0?0:1,p,v,x=null,S=0,b=null;function A(y,g){let z=!1,R=g.isScene===!0?g.background:null;R&&R.isTexture&&(R=(g.backgroundBlurriness>0?i:t).get(R)),R===null?E(d,m):R&&R.isColor&&(E(R,1),z=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?s.buffers.color.setClear(0,0,0,1,h):P==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||z)&&o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil),R&&(R.isCubeTexture||R.mapping===Rc)?(v===void 0&&(v=new Ia(new Io(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:br(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(q,G,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),v.material.uniforms.envMap.value=R,v.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,v.material.toneMapped=Ot.getTransfer(R.colorSpace)!==Vt,(x!==R||S!==R.version||b!==o.toneMapping)&&(v.material.needsUpdate=!0,x=R,S=R.version,b=o.toneMapping),v.layers.enableAll(),y.unshift(v,v.geometry,v.material,0,0,null)):R&&R.isTexture&&(p===void 0&&(p=new Ia(new Xd(2,2),new ys({name:"BackgroundMaterial",uniforms:br(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Va,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,p.material.toneMapped=Ot.getTransfer(R.colorSpace)!==Vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),p.material.uniforms.uvTransform.value.copy(R.matrix),(x!==R||S!==R.version||b!==o.toneMapping)&&(p.material.needsUpdate=!0,x=R,S=R.version,b=o.toneMapping),p.layers.enableAll(),y.unshift(p,p.geometry,p.material,0,0,null))}function E(y,g){y.getRGB(pc,Kv(o)),s.buffers.color.setClear(pc.r,pc.g,pc.b,g,h)}return{getClearColor:function(){return d},setClearColor:function(y,g=1){d.set(y),m=g,E(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(y){m=y,E(d,m)},render:A}}function jE(o,t,i,s){const l=o.getParameter(o.MAX_VERTEX_ATTRIBS),c=s.isWebGL2?null:t.get("OES_vertex_array_object"),h=s.isWebGL2||c!==null,d={},m=y(null);let p=m,v=!1;function x(j,ne,O,W,$){let J=!1;if(h){const ce=E(W,O,ne);p!==ce&&(p=ce,b(p.object)),J=g(j,W,O,$),J&&z(j,W,O,$)}else{const ce=ne.wireframe===!0;(p.geometry!==W.id||p.program!==O.id||p.wireframe!==ce)&&(p.geometry=W.id,p.program=O.id,p.wireframe=ce,J=!0)}$!==null&&i.update($,o.ELEMENT_ARRAY_BUFFER),(J||v)&&(v=!1,ge(j,ne,O,W),$!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,i.get($).buffer))}function S(){return s.isWebGL2?o.createVertexArray():c.createVertexArrayOES()}function b(j){return s.isWebGL2?o.bindVertexArray(j):c.bindVertexArrayOES(j)}function A(j){return s.isWebGL2?o.deleteVertexArray(j):c.deleteVertexArrayOES(j)}function E(j,ne,O){const W=O.wireframe===!0;let $=d[j.id];$===void 0&&($={},d[j.id]=$);let J=$[ne.id];J===void 0&&(J={},$[ne.id]=J);let ce=J[W];return ce===void 0&&(ce=y(S()),J[W]=ce),ce}function y(j){const ne=[],O=[],W=[];for(let $=0;$<l;$++)ne[$]=0,O[$]=0,W[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:O,attributeDivisors:W,object:j,attributes:{},index:null}}function g(j,ne,O,W){const $=p.attributes,J=ne.attributes;let ce=0;const D=O.getAttributes();for(const F in D)if(D[F].location>=0){const Y=$[F];let ue=J[F];if(ue===void 0&&(F==="instanceMatrix"&&j.instanceMatrix&&(ue=j.instanceMatrix),F==="instanceColor"&&j.instanceColor&&(ue=j.instanceColor)),Y===void 0||Y.attribute!==ue||ue&&Y.data!==ue.data)return!0;ce++}return p.attributesNum!==ce||p.index!==W}function z(j,ne,O,W){const $={},J=ne.attributes;let ce=0;const D=O.getAttributes();for(const F in D)if(D[F].location>=0){let Y=J[F];Y===void 0&&(F==="instanceMatrix"&&j.instanceMatrix&&(Y=j.instanceMatrix),F==="instanceColor"&&j.instanceColor&&(Y=j.instanceColor));const ue={};ue.attribute=Y,Y&&Y.data&&(ue.data=Y.data),$[F]=ue,ce++}p.attributes=$,p.attributesNum=ce,p.index=W}function R(){const j=p.newAttributes;for(let ne=0,O=j.length;ne<O;ne++)j[ne]=0}function P(j){q(j,0)}function q(j,ne){const O=p.newAttributes,W=p.enabledAttributes,$=p.attributeDivisors;O[j]=1,W[j]===0&&(o.enableVertexAttribArray(j),W[j]=1),$[j]!==ne&&((s.isWebGL2?o:t.get("ANGLE_instanced_arrays"))[s.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](j,ne),$[j]=ne)}function G(){const j=p.newAttributes,ne=p.enabledAttributes;for(let O=0,W=ne.length;O<W;O++)ne[O]!==j[O]&&(o.disableVertexAttribArray(O),ne[O]=0)}function B(j,ne,O,W,$,J,ce){ce===!0?o.vertexAttribIPointer(j,ne,O,$,J):o.vertexAttribPointer(j,ne,O,W,$,J)}function ge(j,ne,O,W){if(s.isWebGL2===!1&&(j.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;R();const $=W.attributes,J=O.getAttributes(),ce=ne.defaultAttributeValues;for(const D in J){const F=J[D];if(F.location>=0){let H=$[D];if(H===void 0&&(D==="instanceMatrix"&&j.instanceMatrix&&(H=j.instanceMatrix),D==="instanceColor"&&j.instanceColor&&(H=j.instanceColor)),H!==void 0){const Y=H.normalized,ue=H.itemSize,Se=i.get(H);if(Se===void 0)continue;const be=Se.buffer,Fe=Se.type,Oe=Se.bytesPerElement,We=s.isWebGL2===!0&&(Fe===o.INT||Fe===o.UNSIGNED_INT||H.gpuType===Dv);if(H.isInterleavedBufferAttribute){const ft=H.data,ie=ft.stride,dn=H.offset;if(ft.isInstancedInterleavedBuffer){for(let He=0;He<F.locationSize;He++)q(F.location+He,ft.meshPerAttribute);j.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let He=0;He<F.locationSize;He++)P(F.location+He);o.bindBuffer(o.ARRAY_BUFFER,be);for(let He=0;He<F.locationSize;He++)B(F.location+He,ue/F.locationSize,Fe,Y,ie*Oe,(dn+ue/F.locationSize*He)*Oe,We)}else{if(H.isInstancedBufferAttribute){for(let ft=0;ft<F.locationSize;ft++)q(F.location+ft,H.meshPerAttribute);j.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ft=0;ft<F.locationSize;ft++)P(F.location+ft);o.bindBuffer(o.ARRAY_BUFFER,be);for(let ft=0;ft<F.locationSize;ft++)B(F.location+ft,ue/F.locationSize,Fe,Y,ue*Oe,ue/F.locationSize*ft*Oe,We)}}else if(ce!==void 0){const Y=ce[D];if(Y!==void 0)switch(Y.length){case 2:o.vertexAttrib2fv(F.location,Y);break;case 3:o.vertexAttrib3fv(F.location,Y);break;case 4:o.vertexAttrib4fv(F.location,Y);break;default:o.vertexAttrib1fv(F.location,Y)}}}}G()}function N(){he();for(const j in d){const ne=d[j];for(const O in ne){const W=ne[O];for(const $ in W)A(W[$].object),delete W[$];delete ne[O]}delete d[j]}}function U(j){if(d[j.id]===void 0)return;const ne=d[j.id];for(const O in ne){const W=ne[O];for(const $ in W)A(W[$].object),delete W[$];delete ne[O]}delete d[j.id]}function fe(j){for(const ne in d){const O=d[ne];if(O[j.id]===void 0)continue;const W=O[j.id];for(const $ in W)A(W[$].object),delete W[$];delete O[j.id]}}function he(){Me(),v=!0,p!==m&&(p=m,b(p.object))}function Me(){m.geometry=null,m.program=null,m.wireframe=!1}return{setup:x,reset:he,resetDefaultState:Me,dispose:N,releaseStatesOfGeometry:U,releaseStatesOfProgram:fe,initAttributes:R,enableAttribute:P,disableUnusedAttributes:G}}function XE(o,t,i,s){const l=s.isWebGL2;let c;function h(v){c=v}function d(v,x){o.drawArrays(c,v,x),i.update(x,c,1)}function m(v,x,S){if(S===0)return;let b,A;if(l)b=o,A="drawArraysInstanced";else if(b=t.get("ANGLE_instanced_arrays"),A="drawArraysInstancedANGLE",b===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}b[A](c,v,x,S),i.update(x,c,S)}function p(v,x,S){if(S===0)return;const b=t.get("WEBGL_multi_draw");if(b===null)for(let A=0;A<S;A++)this.render(v[A],x[A]);else{b.multiDrawArraysWEBGL(c,v,0,x,0,S);let A=0;for(let E=0;E<S;E++)A+=x[E];i.update(A,c,1)}}this.setMode=h,this.render=d,this.renderInstances=m,this.renderMultiDraw=p}function WE(o,t,i){let s;function l(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");s=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const h=typeof WebGL2RenderingContext<"u"&&o.constructor.name==="WebGL2RenderingContext";let d=i.precision!==void 0?i.precision:"highp";const m=c(d);m!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);const p=h||t.has("WEBGL_draw_buffers"),v=i.logarithmicDepthBuffer===!0,x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),S=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),A=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),g=o.getParameter(o.MAX_VARYING_VECTORS),z=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=S>0,P=h||t.has("OES_texture_float"),q=R&&P,G=h?o.getParameter(o.MAX_SAMPLES):0;return{isWebGL2:h,drawBuffers:p,getMaxAnisotropy:l,getMaxPrecision:c,precision:d,logarithmicDepthBuffer:v,maxTextures:x,maxVertexTextures:S,maxTextureSize:b,maxCubemapSize:A,maxAttributes:E,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:z,vertexTextures:R,floatFragmentTextures:P,floatVertexTextures:q,maxSamples:G}}function qE(o){const t=this;let i=null,s=0,l=!1,c=!1;const h=new fs,d=new dt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(x,S){const b=x.length!==0||S||s!==0||l;return l=S,s=x.length,b},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(x,S){i=v(x,S,0)},this.setState=function(x,S,b){const A=x.clippingPlanes,E=x.clipIntersection,y=x.clipShadows,g=o.get(x);if(!l||A===null||A.length===0||c&&!y)c?v(null):p();else{const z=c?0:s,R=z*4;let P=g.clippingState||null;m.value=P,P=v(A,S,R,b);for(let q=0;q!==R;++q)P[q]=i[q];g.clippingState=P,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=z}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(x,S,b,A){const E=x!==null?x.length:0;let y=null;if(E!==0){if(y=m.value,A!==!0||y===null){const g=b+E*4,z=S.matrixWorldInverse;d.getNormalMatrix(z),(y===null||y.length<g)&&(y=new Float32Array(g));for(let R=0,P=b;R!==E;++R,P+=4)h.copy(x[R]).applyMatrix4(z,d),h.normal.toArray(y,P),y[P+3]=h.constant}m.value=y,m.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,y}}function YE(o){let t=new WeakMap;function i(h,d){return d===wd?h.mapping=yr:d===Rd&&(h.mapping=Sr),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===wd||d===Rd)if(t.has(h)){const m=t.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new rb(m.height/2);return p.fromEquirectangularTexture(o,h),t.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}class ZE extends Qv{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const gr=4,Vg=[.125,.215,.35,.446,.526,.582],ps=20,gd=new ZE,kg=new Mt;let vd=null,_d=0,xd=0;const ds=(1+Math.sqrt(5))/2,mr=1/ds,jg=[new ee(1,1,1),new ee(-1,1,1),new ee(1,1,-1),new ee(-1,1,-1),new ee(0,ds,mr),new ee(0,ds,-mr),new ee(mr,0,ds),new ee(-mr,0,ds),new ee(ds,mr,0),new ee(-ds,mr,0)];class Xg{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){vd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vd,_d,xd),t.scissorTest=!1,mc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===yr||t.mapping===Sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel();const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Uo,format:Mi,colorSpace:ea,depthBuffer:!1},l=Wg(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wg(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KE(c)),this._blurMaterial=QE(c,t,i)}return l}_compileMaterial(t){const i=new Ia(this._lodPlanes[0],t);this._renderer.compile(i,gd)}_sceneToCubeUV(t,i,s,l){const d=new Jn(90,1,i,s),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,x=v.autoClear,S=v.toneMapping;v.getClearColor(kg),v.toneMapping=Ha,v.autoClear=!1;const b=new qv({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),A=new Ia(new Io,b);let E=!1;const y=t.background;y?y.isColor&&(b.color.copy(y),t.background=null,E=!0):(b.color.copy(kg),E=!0);for(let g=0;g<6;g++){const z=g%3;z===0?(d.up.set(0,m[g],0),d.lookAt(p[g],0,0)):z===1?(d.up.set(0,0,m[g]),d.lookAt(0,p[g],0)):(d.up.set(0,m[g],0),d.lookAt(0,0,p[g]));const R=this._cubeSize;mc(l,z*R,g>2?R:0,R,R),v.setRenderTarget(l),E&&v.render(A,d),v.render(t,d)}A.geometry.dispose(),A.material.dispose(),v.toneMapping=S,v.autoClear=x,t.background=y}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===yr||t.mapping===Sr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qg());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Ia(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const m=this._cubeSize;mc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,gd)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;for(let l=1;l<this._lodPlanes.length;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=jg[(l-1)%jg.length];this._blur(t,l-1,l,c,h)}i.autoClear=s}_blur(t,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",c),this._halfBlur(h,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,x=new Ia(this._lodPlanes[l],p),S=p.uniforms,b=this._sizeLods[s]-1,A=isFinite(c)?Math.PI/(2*b):2*Math.PI/(2*ps-1),E=c/A,y=isFinite(c)?1+Math.floor(v*E):ps;y>ps&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ps}`);const g=[];let z=0;for(let B=0;B<ps;++B){const ge=B/E,N=Math.exp(-ge*ge/2);g.push(N),B===0?z+=N:B<y&&(z+=2*N)}for(let B=0;B<g.length;B++)g[B]=g[B]/z;S.envMap.value=t.texture,S.samples.value=y,S.weights.value=g,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:R}=this;S.dTheta.value=A,S.mipInt.value=R-s;const P=this._sizeLods[l],q=3*P*(l>R-gr?l-R+gr:0),G=4*(this._cubeSize-P);mc(i,q,G,3*P,2*P),m.setRenderTarget(i),m.render(x,gd)}}function KE(o){const t=[],i=[],s=[];let l=o;const c=o-gr+1+Vg.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-gr?m=Vg[h-o+gr-1]:h===0&&(m=0),s.push(m);const p=1/(d-2),v=-p,x=1+p,S=[v,v,x,v,x,x,v,v,x,x,v,x],b=6,A=6,E=3,y=2,g=1,z=new Float32Array(E*A*b),R=new Float32Array(y*A*b),P=new Float32Array(g*A*b);for(let G=0;G<b;G++){const B=G%3*2/3-1,ge=G>2?0:-1,N=[B,ge,0,B+2/3,ge,0,B+2/3,ge+1,0,B,ge,0,B+2/3,ge+1,0,B,ge+1,0];z.set(N,E*A*G),R.set(S,y*A*G);const U=[G,G,G,G,G,G];P.set(U,g*A*G)}const q=new ta;q.setAttribute("position",new di(z,E)),q.setAttribute("uv",new di(R,y)),q.setAttribute("faceIndex",new di(P,g)),t.push(q),l>gr&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function Wg(o,t,i){const s=new xs(o,t,i);return s.texture.mapping=Rc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function mc(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function QE(o,t,i){const s=new Float32Array(ps),l=new ee(0,1,0);return new ys({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function qg(){return new ys({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Yg(){return new ys({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Wd(){return`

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
	`}function JE(o){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,p=m===wd||m===Rd,v=m===yr||m===Sr;if(p||v)if(d.isRenderTargetTexture&&d.needsPMREMUpdate===!0){d.needsPMREMUpdate=!1;let x=t.get(d);return i===null&&(i=new Xg(o)),x=p?i.fromEquirectangular(d,x):i.fromCubemap(d,x),t.set(d,x),x.texture}else{if(t.has(d))return t.get(d).texture;{const x=d.image;if(p&&x&&x.height>0||v&&x&&l(x)){i===null&&(i=new Xg(o));const S=p?i.fromEquirectangular(d):i.fromCubemap(d);return t.set(d,S),d.addEventListener("dispose",c),S.texture}else return null}}}return d}function l(d){let m=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function $E(o){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(s){s.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(s){const l=i(s);return l===null&&console.warn("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function eT(o,t,i,s){const l={},c=new WeakMap;function h(x){const S=x.target;S.index!==null&&t.remove(S.index);for(const A in S.attributes)t.remove(S.attributes[A]);for(const A in S.morphAttributes){const E=S.morphAttributes[A];for(let y=0,g=E.length;y<g;y++)t.remove(E[y])}S.removeEventListener("dispose",h),delete l[S.id];const b=c.get(S);b&&(t.remove(b),c.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(x,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function m(x){const S=x.attributes;for(const A in S)t.update(S[A],o.ARRAY_BUFFER);const b=x.morphAttributes;for(const A in b){const E=b[A];for(let y=0,g=E.length;y<g;y++)t.update(E[y],o.ARRAY_BUFFER)}}function p(x){const S=[],b=x.index,A=x.attributes.position;let E=0;if(b!==null){const z=b.array;E=b.version;for(let R=0,P=z.length;R<P;R+=3){const q=z[R+0],G=z[R+1],B=z[R+2];S.push(q,G,G,B,B,q)}}else if(A!==void 0){const z=A.array;E=A.version;for(let R=0,P=z.length/3-1;R<P;R+=3){const q=R+0,G=R+1,B=R+2;S.push(q,G,G,B,B,q)}}else return;const y=new(Hv(S)?Zv:Yv)(S,1);y.version=E;const g=c.get(x);g&&t.remove(g),c.set(x,y)}function v(x){const S=c.get(x);if(S){const b=x.index;b!==null&&S.version<b.version&&p(x)}else p(x);return c.get(x)}return{get:d,update:m,getWireframeAttribute:v}}function tT(o,t,i,s){const l=s.isWebGL2;let c;function h(b){c=b}let d,m;function p(b){d=b.type,m=b.bytesPerElement}function v(b,A){o.drawElements(c,A,d,b*m),i.update(A,c,1)}function x(b,A,E){if(E===0)return;let y,g;if(l)y=o,g="drawElementsInstanced";else if(y=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[g](c,A,d,b*m,E),i.update(A,c,E)}function S(b,A,E){if(E===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<E;g++)this.render(b[g]/m,A[g]);else{y.multiDrawElementsWEBGL(c,A,0,d,b,0,E);let g=0;for(let z=0;z<E;z++)g+=A[z];i.update(g,c,1)}}this.setMode=h,this.setIndex=p,this.render=v,this.renderInstances=x,this.renderMultiDraw=S}function nT(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function iT(o,t){return o[0]-t[0]}function aT(o,t){return Math.abs(t[1])-Math.abs(o[1])}function sT(o,t,i){const s={},l=new Float32Array(8),c=new WeakMap,h=new Xt,d=[];for(let p=0;p<8;p++)d[p]=[p,0];function m(p,v,x){const S=p.morphTargetInfluences;if(t.isWebGL2===!0){const A=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=A!==void 0?A.length:0;let y=c.get(v);if(y===void 0||y.count!==E){let ne=function(){Me.dispose(),c.delete(v),v.removeEventListener("dispose",ne)};var b=ne;y!==void 0&&y.texture.dispose();const R=v.morphAttributes.position!==void 0,P=v.morphAttributes.normal!==void 0,q=v.morphAttributes.color!==void 0,G=v.morphAttributes.position||[],B=v.morphAttributes.normal||[],ge=v.morphAttributes.color||[];let N=0;R===!0&&(N=1),P===!0&&(N=2),q===!0&&(N=3);let U=v.attributes.position.count*N,fe=1;U>t.maxTextureSize&&(fe=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const he=new Float32Array(U*fe*4*E),Me=new kv(he,U,fe,E);Me.type=Ba,Me.needsUpdate=!0;const j=N*4;for(let O=0;O<E;O++){const W=G[O],$=B[O],J=ge[O],ce=U*fe*4*O;for(let D=0;D<W.count;D++){const F=D*j;R===!0&&(h.fromBufferAttribute(W,D),he[ce+F+0]=h.x,he[ce+F+1]=h.y,he[ce+F+2]=h.z,he[ce+F+3]=0),P===!0&&(h.fromBufferAttribute($,D),he[ce+F+4]=h.x,he[ce+F+5]=h.y,he[ce+F+6]=h.z,he[ce+F+7]=0),q===!0&&(h.fromBufferAttribute(J,D),he[ce+F+8]=h.x,he[ce+F+9]=h.y,he[ce+F+10]=h.z,he[ce+F+11]=J.itemSize===4?h.w:1)}}y={count:E,texture:Me,size:new bt(U,fe)},c.set(v,y),v.addEventListener("dispose",ne)}let g=0;for(let R=0;R<S.length;R++)g+=S[R];const z=v.morphTargetsRelative?1:1-g;x.getUniforms().setValue(o,"morphTargetBaseInfluence",z),x.getUniforms().setValue(o,"morphTargetInfluences",S),x.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}else{const A=S===void 0?0:S.length;let E=s[v.id];if(E===void 0||E.length!==A){E=[];for(let P=0;P<A;P++)E[P]=[P,0];s[v.id]=E}for(let P=0;P<A;P++){const q=E[P];q[0]=P,q[1]=S[P]}E.sort(aT);for(let P=0;P<8;P++)P<A&&E[P][1]?(d[P][0]=E[P][0],d[P][1]=E[P][1]):(d[P][0]=Number.MAX_SAFE_INTEGER,d[P][1]=0);d.sort(iT);const y=v.morphAttributes.position,g=v.morphAttributes.normal;let z=0;for(let P=0;P<8;P++){const q=d[P],G=q[0],B=q[1];G!==Number.MAX_SAFE_INTEGER&&B?(y&&v.getAttribute("morphTarget"+P)!==y[G]&&v.setAttribute("morphTarget"+P,y[G]),g&&v.getAttribute("morphNormal"+P)!==g[G]&&v.setAttribute("morphNormal"+P,g[G]),l[P]=B,z+=B):(y&&v.hasAttribute("morphTarget"+P)===!0&&v.deleteAttribute("morphTarget"+P),g&&v.hasAttribute("morphNormal"+P)===!0&&v.deleteAttribute("morphNormal"+P),l[P]=0)}const R=v.morphTargetsRelative?1:1-z;x.getUniforms().setValue(o,"morphTargetBaseInfluence",R),x.getUniforms().setValue(o,"morphTargetInfluences",l)}}return{update:m}}function rT(o,t,i,s){let l=new WeakMap;function c(m){const p=s.render.frame,v=m.geometry,x=t.get(m,v);if(l.get(x)!==p&&(t.update(x),l.set(x,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const S=m.skeleton;l.get(S)!==p&&(S.update(),l.set(S,p))}return x}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}class e_ extends $n{constructor(t,i,s,l,c,h,d,m,p,v){if(v=v!==void 0?v:gs,v!==gs&&v!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===gs&&(s=Pa),s===void 0&&v===Mr&&(s=ms),super(null,l,c,h,d,m,v,s,p),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Nn,this.minFilter=m!==void 0?m:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const t_=new $n,n_=new e_(1,1);n_.compareFunction=Fv;const i_=new kv,a_=new kM,s_=new Jv,Zg=[],Kg=[],Qg=new Float32Array(16),Jg=new Float32Array(9),$g=new Float32Array(4);function Ar(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=Zg[l];if(c===void 0&&(c=new Float32Array(l),Zg[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function un(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function fn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Lc(o,t){let i=Kg[t];i===void 0&&(i=new Int32Array(t),Kg[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function oT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function lT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2fv(this.addr,t),fn(i,t)}}function cT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(un(i,t))return;o.uniform3fv(this.addr,t),fn(i,t)}}function uT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4fv(this.addr,t),fn(i,t)}}function fT(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(un(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),fn(i,t)}else{if(un(i,s))return;$g.set(s),o.uniformMatrix2fv(this.addr,!1,$g),fn(i,s)}}function dT(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(un(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),fn(i,t)}else{if(un(i,s))return;Jg.set(s),o.uniformMatrix3fv(this.addr,!1,Jg),fn(i,s)}}function hT(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(un(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),fn(i,t)}else{if(un(i,s))return;Qg.set(s),o.uniformMatrix4fv(this.addr,!1,Qg),fn(i,s)}}function pT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function mT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2iv(this.addr,t),fn(i,t)}}function gT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3iv(this.addr,t),fn(i,t)}}function vT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4iv(this.addr,t),fn(i,t)}}function _T(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function xT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2uiv(this.addr,t),fn(i,t)}}function yT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3uiv(this.addr,t),fn(i,t)}}function ST(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4uiv(this.addr,t),fn(i,t)}}function MT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);const c=this.type===o.SAMPLER_2D_SHADOW?n_:t_;i.setTexture2D(t||c,l)}function bT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||a_,l)}function ET(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||s_,l)}function TT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||i_,l)}function AT(o){switch(o){case 5126:return oT;case 35664:return lT;case 35665:return cT;case 35666:return uT;case 35674:return fT;case 35675:return dT;case 35676:return hT;case 5124:case 35670:return pT;case 35667:case 35671:return mT;case 35668:case 35672:return gT;case 35669:case 35673:return vT;case 5125:return _T;case 36294:return xT;case 36295:return yT;case 36296:return ST;case 35678:case 36198:case 36298:case 36306:case 35682:return MT;case 35679:case 36299:case 36307:return bT;case 35680:case 36300:case 36308:case 36293:return ET;case 36289:case 36303:case 36311:case 36292:return TT}}function wT(o,t){o.uniform1fv(this.addr,t)}function RT(o,t){const i=Ar(t,this.size,2);o.uniform2fv(this.addr,i)}function CT(o,t){const i=Ar(t,this.size,3);o.uniform3fv(this.addr,i)}function NT(o,t){const i=Ar(t,this.size,4);o.uniform4fv(this.addr,i)}function DT(o,t){const i=Ar(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function LT(o,t){const i=Ar(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function UT(o,t){const i=Ar(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function OT(o,t){o.uniform1iv(this.addr,t)}function zT(o,t){o.uniform2iv(this.addr,t)}function PT(o,t){o.uniform3iv(this.addr,t)}function BT(o,t){o.uniform4iv(this.addr,t)}function IT(o,t){o.uniform1uiv(this.addr,t)}function FT(o,t){o.uniform2uiv(this.addr,t)}function HT(o,t){o.uniform3uiv(this.addr,t)}function GT(o,t){o.uniform4uiv(this.addr,t)}function VT(o,t,i){const s=this.cache,l=t.length,c=Lc(i,l);un(s,c)||(o.uniform1iv(this.addr,c),fn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||t_,c[h])}function kT(o,t,i){const s=this.cache,l=t.length,c=Lc(i,l);un(s,c)||(o.uniform1iv(this.addr,c),fn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||a_,c[h])}function jT(o,t,i){const s=this.cache,l=t.length,c=Lc(i,l);un(s,c)||(o.uniform1iv(this.addr,c),fn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||s_,c[h])}function XT(o,t,i){const s=this.cache,l=t.length,c=Lc(i,l);un(s,c)||(o.uniform1iv(this.addr,c),fn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||i_,c[h])}function WT(o){switch(o){case 5126:return wT;case 35664:return RT;case 35665:return CT;case 35666:return NT;case 35674:return DT;case 35675:return LT;case 35676:return UT;case 5124:case 35670:return OT;case 35667:case 35671:return zT;case 35668:case 35672:return PT;case 35669:case 35673:return BT;case 5125:return IT;case 36294:return FT;case 36295:return HT;case 36296:return GT;case 35678:case 36198:case 36298:case 36306:case 35682:return VT;case 35679:case 36299:case 36307:return kT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return XT}}class qT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=AT(i.type)}}class YT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=WT(i.type)}}class ZT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const yd=/(\w+)(\])?(\[|\.)?/g;function ev(o,t){o.seq.push(t),o.map[t.id]=t}function KT(o,t,i){const s=o.name,l=s.length;for(yd.lastIndex=0;;){const c=yd.exec(s),h=yd.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){ev(i,p===void 0?new qT(d,o,t):new YT(d,o,t));break}else{let x=i.map[d];x===void 0&&(x=new ZT(d),ev(i,x)),i=x}}}class yc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);KT(c,h,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=s[d.id];m.needsUpdate!==!1&&d.setValue(t,m.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function tv(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const QT=37297;let JT=0;function $T(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}function e2(o){const t=Ot.getPrimaries(Ot.workingColorSpace),i=Ot.getPrimaries(o);let s;switch(t===i?s="":t===Ec&&i===bc?s="LinearDisplayP3ToLinearSRGB":t===bc&&i===Ec&&(s="LinearSRGBToLinearDisplayP3"),o){case ea:case Cc:return[s,"LinearTransferOETF"];case Sn:case kd:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[s,"LinearTransferOETF"]}}function nv(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+$T(o.getShaderSource(t),h)}else return l}function t2(o,t){const i=e2(t);return`vec4 ${o}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function n2(o,t){let i;switch(t){case fM:i="Linear";break;case dM:i="Reinhard";break;case hM:i="OptimizedCineon";break;case pM:i="ACESFilmic";break;case gM:i="AgX";break;case mM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function i2(o){return[o.extensionDerivatives||o.envMapCubeUVHeight||o.bumpMap||o.normalMapTangentSpace||o.clearcoatNormalMap||o.flatShading||o.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(o.extensionFragDepth||o.logarithmicDepthBuffer)&&o.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",o.extensionDrawBuffers&&o.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(o.extensionShaderTextureLOD||o.envMap||o.transmission)&&o.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vr).join(`
`)}function a2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vr).join(`
`)}function s2(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function r2(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function vr(o){return o!==""}function iv(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function av(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Od(o){return o.replace(o2,c2)}const l2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function c2(o,t){let i=ct[t];if(i===void 0){const s=l2.get(t);if(s!==void 0)i=ct[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Od(i)}const u2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sv(o){return o.replace(u2,f2)}function f2(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function rv(o){let t="precision "+o.precision+` float;
precision `+o.precision+" int;";return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function d2(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Rv?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===FS?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function h2(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case yr:case Sr:t="ENVMAP_TYPE_CUBE";break;case Rc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p2(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Sr&&(t="ENVMAP_MODE_REFRACTION"),t}function m2(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Cv:t="ENVMAP_BLENDING_MULTIPLY";break;case cM:t="ENVMAP_BLENDING_MIX";break;case uM:t="ENVMAP_BLENDING_ADD";break}return t}function g2(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function v2(o,t,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=d2(i),p=h2(i),v=p2(i),x=m2(i),S=g2(i),b=i.isWebGL2?"":i2(i),A=a2(i),E=s2(c),y=l.createProgram();let g,z,R=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(vr).join(`
`),g.length>0&&(g+=`
`),z=[b,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(vr).join(`
`),z.length>0&&(z+=`
`)):(g=[rv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),z=[b,rv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+x:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ha?"#define TONE_MAPPING":"",i.toneMapping!==Ha?ct.tonemapping_pars_fragment:"",i.toneMapping!==Ha?n2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,t2("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vr).join(`
`)),h=Od(h),h=iv(h,i),h=av(h,i),d=Od(d),d=iv(d,i),d=av(d,i),h=sv(h),d=sv(d),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[A,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,z=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===Eg?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Eg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+z);const P=R+g+h,q=R+z+d,G=tv(l,l.VERTEX_SHADER,P),B=tv(l,l.FRAGMENT_SHADER,q);l.attachShader(y,G),l.attachShader(y,B),i.index0AttributeName!==void 0?l.bindAttribLocation(y,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(y,0,"position"),l.linkProgram(y);function ge(he){if(o.debug.checkShaderErrors){const Me=l.getProgramInfoLog(y).trim(),j=l.getShaderInfoLog(G).trim(),ne=l.getShaderInfoLog(B).trim();let O=!0,W=!0;if(l.getProgramParameter(y,l.LINK_STATUS)===!1)if(O=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,y,G,B);else{const $=nv(l,G,"vertex"),J=nv(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(y,l.VALIDATE_STATUS)+`

Program Info Log: `+Me+`
`+$+`
`+J)}else Me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Me):(j===""||ne==="")&&(W=!1);W&&(he.diagnostics={runnable:O,programLog:Me,vertexShader:{log:j,prefix:g},fragmentShader:{log:ne,prefix:z}})}l.deleteShader(G),l.deleteShader(B),N=new yc(l,y),U=r2(l,y)}let N;this.getUniforms=function(){return N===void 0&&ge(this),N};let U;this.getAttributes=function(){return U===void 0&&ge(this),U};let fe=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return fe===!1&&(fe=l.getProgramParameter(y,QT)),fe},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(y),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=JT++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=G,this.fragmentShader=B,this}let _2=0;class x2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new y2(t),i.set(t,s)),s}}class y2{constructor(t){this.id=_2++,this.code=t,this.usedTimes=0}}function S2(o,t,i,s,l,c,h){const d=new Xv,m=new x2,p=[],v=l.isWebGL2,x=l.logarithmicDepthBuffer,S=l.vertexTextures;let b=l.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(N){return N===0?"uv":`uv${N}`}function y(N,U,fe,he,Me){const j=he.fog,ne=Me.geometry,O=N.isMeshStandardMaterial?he.environment:null,W=(N.isMeshStandardMaterial?i:t).get(N.envMap||O),$=W&&W.mapping===Rc?W.image.height:null,J=A[N.type];N.precision!==null&&(b=l.getMaxPrecision(N.precision),b!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",b,"instead."));const ce=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,D=ce!==void 0?ce.length:0;let F=0;ne.morphAttributes.position!==void 0&&(F=1),ne.morphAttributes.normal!==void 0&&(F=2),ne.morphAttributes.color!==void 0&&(F=3);let H,Y,ue,Se;if(J){const Zt=Ri[J];H=Zt.vertexShader,Y=Zt.fragmentShader}else H=N.vertexShader,Y=N.fragmentShader,m.update(N),ue=m.getVertexShaderID(N),Se=m.getFragmentShaderID(N);const be=o.getRenderTarget(),Fe=Me.isInstancedMesh===!0,Oe=Me.isBatchedMesh===!0,We=!!N.map,ft=!!N.matcap,ie=!!W,dn=!!N.aoMap,He=!!N.lightMap,Je=!!N.bumpMap,Be=!!N.normalMap,Ft=!!N.displacementMap,nt=!!N.emissiveMap,L=!!N.metalnessMap,w=!!N.roughnessMap,se=N.anisotropy>0,ye=N.clearcoat>0,xe=N.iridescence>0,ve=N.sheen>0,Ge=N.transmission>0,Re=se&&!!N.anisotropyMap,Ue=ye&&!!N.clearcoatMap,qe=ye&&!!N.clearcoatNormalMap,st=ye&&!!N.clearcoatRoughnessMap,_e=xe&&!!N.iridescenceMap,Et=xe&&!!N.iridescenceThicknessMap,ut=ve&&!!N.sheenColorMap,Qe=ve&&!!N.sheenRoughnessMap,De=!!N.specularMap,Ne=!!N.specularColorMap,je=!!N.specularIntensityMap,yt=Ge&&!!N.transmissionMap,kt=Ge&&!!N.thicknessMap,ot=!!N.gradientMap,Ee=!!N.alphaMap,V=N.alphaTest>0,we=!!N.alphaHash,Te=!!N.extensions,Ze=!!ne.attributes.uv1,Ve=!!ne.attributes.uv2,Ct=!!ne.attributes.uv3;let Tt=Ha;return N.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Tt=o.toneMapping),{isWebGL2:v,shaderID:J,shaderType:N.type,shaderName:N.name,vertexShader:H,fragmentShader:Y,defines:N.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:b,batching:Oe,instancing:Fe,instancingColor:Fe&&Me.instanceColor!==null,supportsVertexTextures:S,outputColorSpace:be===null?o.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ea,map:We,matcap:ft,envMap:ie,envMapMode:ie&&W.mapping,envMapCubeUVHeight:$,aoMap:dn,lightMap:He,bumpMap:Je,normalMap:Be,displacementMap:S&&Ft,emissiveMap:nt,normalMapObjectSpace:Be&&N.normalMapType===CM,normalMapTangentSpace:Be&&N.normalMapType===RM,metalnessMap:L,roughnessMap:w,anisotropy:se,anisotropyMap:Re,clearcoat:ye,clearcoatMap:Ue,clearcoatNormalMap:qe,clearcoatRoughnessMap:st,iridescence:xe,iridescenceMap:_e,iridescenceThicknessMap:Et,sheen:ve,sheenColorMap:ut,sheenRoughnessMap:Qe,specularMap:De,specularColorMap:Ne,specularIntensityMap:je,transmission:Ge,transmissionMap:yt,thicknessMap:kt,gradientMap:ot,opaque:N.transparent===!1&&N.blending===_r,alphaMap:Ee,alphaTest:V,alphaHash:we,combine:N.combine,mapUv:We&&E(N.map.channel),aoMapUv:dn&&E(N.aoMap.channel),lightMapUv:He&&E(N.lightMap.channel),bumpMapUv:Je&&E(N.bumpMap.channel),normalMapUv:Be&&E(N.normalMap.channel),displacementMapUv:Ft&&E(N.displacementMap.channel),emissiveMapUv:nt&&E(N.emissiveMap.channel),metalnessMapUv:L&&E(N.metalnessMap.channel),roughnessMapUv:w&&E(N.roughnessMap.channel),anisotropyMapUv:Re&&E(N.anisotropyMap.channel),clearcoatMapUv:Ue&&E(N.clearcoatMap.channel),clearcoatNormalMapUv:qe&&E(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&E(N.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&E(N.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&E(N.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&E(N.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&E(N.sheenRoughnessMap.channel),specularMapUv:De&&E(N.specularMap.channel),specularColorMapUv:Ne&&E(N.specularColorMap.channel),specularIntensityMapUv:je&&E(N.specularIntensityMap.channel),transmissionMapUv:yt&&E(N.transmissionMap.channel),thicknessMapUv:kt&&E(N.thicknessMap.channel),alphaMapUv:Ee&&E(N.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Be||se),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,vertexUv1s:Ze,vertexUv2s:Ve,vertexUv3s:Ct,pointsUvs:Me.isPoints===!0&&!!ne.attributes.uv&&(We||Ee),fog:!!j,useFog:N.fog===!0,fogExp2:j&&j.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:x,skinning:Me.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:F,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&fe.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,useLegacyLights:o._useLegacyLights,decodeVideoTexture:We&&N.map.isVideoTexture===!0&&Ot.getTransfer(N.map.colorSpace)===Vt,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Ji,flipSided:N.side===Gn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionDerivatives:Te&&N.extensions.derivatives===!0,extensionFragDepth:Te&&N.extensions.fragDepth===!0,extensionDrawBuffers:Te&&N.extensions.drawBuffers===!0,extensionShaderTextureLOD:Te&&N.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Te&&N.extensions.clipCullDistance&&s.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:v||s.has("EXT_frag_depth"),rendererExtensionDrawBuffers:v||s.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:v||s.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()}}function g(N){const U=[];if(N.shaderID?U.push(N.shaderID):(U.push(N.customVertexShaderID),U.push(N.customFragmentShaderID)),N.defines!==void 0)for(const fe in N.defines)U.push(fe),U.push(N.defines[fe]);return N.isRawShaderMaterial===!1&&(z(U,N),R(U,N),U.push(o.outputColorSpace)),U.push(N.customProgramCacheKey),U.join()}function z(N,U){N.push(U.precision),N.push(U.outputColorSpace),N.push(U.envMapMode),N.push(U.envMapCubeUVHeight),N.push(U.mapUv),N.push(U.alphaMapUv),N.push(U.lightMapUv),N.push(U.aoMapUv),N.push(U.bumpMapUv),N.push(U.normalMapUv),N.push(U.displacementMapUv),N.push(U.emissiveMapUv),N.push(U.metalnessMapUv),N.push(U.roughnessMapUv),N.push(U.anisotropyMapUv),N.push(U.clearcoatMapUv),N.push(U.clearcoatNormalMapUv),N.push(U.clearcoatRoughnessMapUv),N.push(U.iridescenceMapUv),N.push(U.iridescenceThicknessMapUv),N.push(U.sheenColorMapUv),N.push(U.sheenRoughnessMapUv),N.push(U.specularMapUv),N.push(U.specularColorMapUv),N.push(U.specularIntensityMapUv),N.push(U.transmissionMapUv),N.push(U.thicknessMapUv),N.push(U.combine),N.push(U.fogExp2),N.push(U.sizeAttenuation),N.push(U.morphTargetsCount),N.push(U.morphAttributeCount),N.push(U.numDirLights),N.push(U.numPointLights),N.push(U.numSpotLights),N.push(U.numSpotLightMaps),N.push(U.numHemiLights),N.push(U.numRectAreaLights),N.push(U.numDirLightShadows),N.push(U.numPointLightShadows),N.push(U.numSpotLightShadows),N.push(U.numSpotLightShadowsWithMaps),N.push(U.numLightProbes),N.push(U.shadowMapType),N.push(U.toneMapping),N.push(U.numClippingPlanes),N.push(U.numClipIntersection),N.push(U.depthPacking)}function R(N,U){d.disableAll(),U.isWebGL2&&d.enable(0),U.supportsVertexTextures&&d.enable(1),U.instancing&&d.enable(2),U.instancingColor&&d.enable(3),U.matcap&&d.enable(4),U.envMap&&d.enable(5),U.normalMapObjectSpace&&d.enable(6),U.normalMapTangentSpace&&d.enable(7),U.clearcoat&&d.enable(8),U.iridescence&&d.enable(9),U.alphaTest&&d.enable(10),U.vertexColors&&d.enable(11),U.vertexAlphas&&d.enable(12),U.vertexUv1s&&d.enable(13),U.vertexUv2s&&d.enable(14),U.vertexUv3s&&d.enable(15),U.vertexTangents&&d.enable(16),U.anisotropy&&d.enable(17),U.alphaHash&&d.enable(18),U.batching&&d.enable(19),N.push(d.mask),d.disableAll(),U.fog&&d.enable(0),U.useFog&&d.enable(1),U.flatShading&&d.enable(2),U.logarithmicDepthBuffer&&d.enable(3),U.skinning&&d.enable(4),U.morphTargets&&d.enable(5),U.morphNormals&&d.enable(6),U.morphColors&&d.enable(7),U.premultipliedAlpha&&d.enable(8),U.shadowMapEnabled&&d.enable(9),U.useLegacyLights&&d.enable(10),U.doubleSided&&d.enable(11),U.flipSided&&d.enable(12),U.useDepthPacking&&d.enable(13),U.dithering&&d.enable(14),U.transmission&&d.enable(15),U.sheen&&d.enable(16),U.opaque&&d.enable(17),U.pointsUvs&&d.enable(18),U.decodeVideoTexture&&d.enable(19),N.push(d.mask)}function P(N){const U=A[N.type];let fe;if(U){const he=Ri[U];fe=nb.clone(he.uniforms)}else fe=N.uniforms;return fe}function q(N,U){let fe;for(let he=0,Me=p.length;he<Me;he++){const j=p[he];if(j.cacheKey===U){fe=j,++fe.usedTimes;break}}return fe===void 0&&(fe=new v2(o,U,N,c),p.push(fe)),fe}function G(N){if(--N.usedTimes===0){const U=p.indexOf(N);p[U]=p[p.length-1],p.pop(),N.destroy()}}function B(N){m.remove(N)}function ge(){m.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:P,acquireProgram:q,releaseProgram:G,releaseShaderCache:B,programs:p,dispose:ge}}function M2(){let o=new WeakMap;function t(c){let h=o.get(c);return h===void 0&&(h={},o.set(c,h)),h}function i(c){o.delete(c)}function s(c,h,d){o.get(c)[h]=d}function l(){o=new WeakMap}return{get:t,remove:i,update:s,dispose:l}}function b2(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function ov(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function lv(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(x,S,b,A,E,y){let g=o[t];return g===void 0?(g={id:x.id,object:x,geometry:S,material:b,groupOrder:A,renderOrder:x.renderOrder,z:E,group:y},o[t]=g):(g.id=x.id,g.object=x,g.geometry=S,g.material=b,g.groupOrder=A,g.renderOrder=x.renderOrder,g.z=E,g.group=y),t++,g}function d(x,S,b,A,E,y){const g=h(x,S,b,A,E,y);b.transmission>0?s.push(g):b.transparent===!0?l.push(g):i.push(g)}function m(x,S,b,A,E,y){const g=h(x,S,b,A,E,y);b.transmission>0?s.unshift(g):b.transparent===!0?l.unshift(g):i.unshift(g)}function p(x,S){i.length>1&&i.sort(x||b2),s.length>1&&s.sort(S||ov),l.length>1&&l.sort(S||ov)}function v(){for(let x=t,S=o.length;x<S;x++){const b=o[x];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:m,finish:v,sort:p}}function E2(){let o=new WeakMap;function t(s,l){const c=o.get(s);let h;return c===void 0?(h=new lv,o.set(s,[h])):l>=c.length?(h=new lv,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function T2(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new ee,color:new Mt};break;case"SpotLight":i={position:new ee,direction:new ee,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ee,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ee,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":i={color:new Mt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return o[t.id]=i,i}}}function A2(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let w2=0;function R2(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function C2(o,t){const i=new T2,s=A2(),l={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)l.probe.push(new ee);const c=new ee,h=new Jt,d=new Jt;function m(v,x){let S=0,b=0,A=0;for(let he=0;he<9;he++)l.probe[he].set(0,0,0);let E=0,y=0,g=0,z=0,R=0,P=0,q=0,G=0,B=0,ge=0,N=0;v.sort(R2);const U=x===!0?Math.PI:1;for(let he=0,Me=v.length;he<Me;he++){const j=v[he],ne=j.color,O=j.intensity,W=j.distance,$=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)S+=ne.r*O*U,b+=ne.g*O*U,A+=ne.b*O*U;else if(j.isLightProbe){for(let J=0;J<9;J++)l.probe[J].addScaledVector(j.sh.coefficients[J],O);N++}else if(j.isDirectionalLight){const J=i.get(j);if(J.color.copy(j.color).multiplyScalar(j.intensity*U),j.castShadow){const ce=j.shadow,D=s.get(j);D.shadowBias=ce.bias,D.shadowNormalBias=ce.normalBias,D.shadowRadius=ce.radius,D.shadowMapSize=ce.mapSize,l.directionalShadow[E]=D,l.directionalShadowMap[E]=$,l.directionalShadowMatrix[E]=j.shadow.matrix,P++}l.directional[E]=J,E++}else if(j.isSpotLight){const J=i.get(j);J.position.setFromMatrixPosition(j.matrixWorld),J.color.copy(ne).multiplyScalar(O*U),J.distance=W,J.coneCos=Math.cos(j.angle),J.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),J.decay=j.decay,l.spot[g]=J;const ce=j.shadow;if(j.map&&(l.spotLightMap[B]=j.map,B++,ce.updateMatrices(j),j.castShadow&&ge++),l.spotLightMatrix[g]=ce.matrix,j.castShadow){const D=s.get(j);D.shadowBias=ce.bias,D.shadowNormalBias=ce.normalBias,D.shadowRadius=ce.radius,D.shadowMapSize=ce.mapSize,l.spotShadow[g]=D,l.spotShadowMap[g]=$,G++}g++}else if(j.isRectAreaLight){const J=i.get(j);J.color.copy(ne).multiplyScalar(O),J.halfWidth.set(j.width*.5,0,0),J.halfHeight.set(0,j.height*.5,0),l.rectArea[z]=J,z++}else if(j.isPointLight){const J=i.get(j);if(J.color.copy(j.color).multiplyScalar(j.intensity*U),J.distance=j.distance,J.decay=j.decay,j.castShadow){const ce=j.shadow,D=s.get(j);D.shadowBias=ce.bias,D.shadowNormalBias=ce.normalBias,D.shadowRadius=ce.radius,D.shadowMapSize=ce.mapSize,D.shadowCameraNear=ce.camera.near,D.shadowCameraFar=ce.camera.far,l.pointShadow[y]=D,l.pointShadowMap[y]=$,l.pointShadowMatrix[y]=j.shadow.matrix,q++}l.point[y]=J,y++}else if(j.isHemisphereLight){const J=i.get(j);J.skyColor.copy(j.color).multiplyScalar(O*U),J.groundColor.copy(j.groundColor).multiplyScalar(O*U),l.hemi[R]=J,R++}}z>0&&(t.isWebGL2?o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_FLOAT_1,l.rectAreaLTC2=Ae.LTC_FLOAT_2):(l.rectAreaLTC1=Ae.LTC_HALF_1,l.rectAreaLTC2=Ae.LTC_HALF_2):o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_FLOAT_1,l.rectAreaLTC2=Ae.LTC_FLOAT_2):o.has("OES_texture_half_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_HALF_1,l.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),l.ambient[0]=S,l.ambient[1]=b,l.ambient[2]=A;const fe=l.hash;(fe.directionalLength!==E||fe.pointLength!==y||fe.spotLength!==g||fe.rectAreaLength!==z||fe.hemiLength!==R||fe.numDirectionalShadows!==P||fe.numPointShadows!==q||fe.numSpotShadows!==G||fe.numSpotMaps!==B||fe.numLightProbes!==N)&&(l.directional.length=E,l.spot.length=g,l.rectArea.length=z,l.point.length=y,l.hemi.length=R,l.directionalShadow.length=P,l.directionalShadowMap.length=P,l.pointShadow.length=q,l.pointShadowMap.length=q,l.spotShadow.length=G,l.spotShadowMap.length=G,l.directionalShadowMatrix.length=P,l.pointShadowMatrix.length=q,l.spotLightMatrix.length=G+B-ge,l.spotLightMap.length=B,l.numSpotLightShadowsWithMaps=ge,l.numLightProbes=N,fe.directionalLength=E,fe.pointLength=y,fe.spotLength=g,fe.rectAreaLength=z,fe.hemiLength=R,fe.numDirectionalShadows=P,fe.numPointShadows=q,fe.numSpotShadows=G,fe.numSpotMaps=B,fe.numLightProbes=N,l.version=w2++)}function p(v,x){let S=0,b=0,A=0,E=0,y=0;const g=x.matrixWorldInverse;for(let z=0,R=v.length;z<R;z++){const P=v[z];if(P.isDirectionalLight){const q=l.directional[S];q.direction.setFromMatrixPosition(P.matrixWorld),c.setFromMatrixPosition(P.target.matrixWorld),q.direction.sub(c),q.direction.transformDirection(g),S++}else if(P.isSpotLight){const q=l.spot[A];q.position.setFromMatrixPosition(P.matrixWorld),q.position.applyMatrix4(g),q.direction.setFromMatrixPosition(P.matrixWorld),c.setFromMatrixPosition(P.target.matrixWorld),q.direction.sub(c),q.direction.transformDirection(g),A++}else if(P.isRectAreaLight){const q=l.rectArea[E];q.position.setFromMatrixPosition(P.matrixWorld),q.position.applyMatrix4(g),d.identity(),h.copy(P.matrixWorld),h.premultiply(g),d.extractRotation(h),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),q.halfWidth.applyMatrix4(d),q.halfHeight.applyMatrix4(d),E++}else if(P.isPointLight){const q=l.point[b];q.position.setFromMatrixPosition(P.matrixWorld),q.position.applyMatrix4(g),b++}else if(P.isHemisphereLight){const q=l.hemi[y];q.direction.setFromMatrixPosition(P.matrixWorld),q.direction.transformDirection(g),y++}}}return{setup:m,setupView:p,state:l}}function cv(o,t){const i=new C2(o,t),s=[],l=[];function c(){s.length=0,l.length=0}function h(x){s.push(x)}function d(x){l.push(x)}function m(x){i.setup(s,x)}function p(x){i.setupView(s,x)}return{init:c,state:{lightsArray:s,shadowsArray:l,lights:i},setupLights:m,setupLightsView:p,pushLight:h,pushShadow:d}}function N2(o,t){let i=new WeakMap;function s(c,h=0){const d=i.get(c);let m;return d===void 0?(m=new cv(o,t),i.set(c,[m])):h>=d.length?(m=new cv(o,t),d.push(m)):m=d[h],m}function l(){i=new WeakMap}return{get:s,dispose:l}}class D2 extends Bo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=AM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class L2 extends Bo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const U2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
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
}`;function z2(o,t,i){let s=new jd;const l=new bt,c=new bt,h=new Xt,d=new D2({depthPacking:wM}),m=new L2,p={},v=i.maxTextureSize,x={[Va]:Gn,[Gn]:Va,[Ji]:Ji},S=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:U2,fragmentShader:O2}),b=S.clone();b.defines.HORIZONTAL_PASS=1;const A=new ta;A.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Ia(A,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rv;let g=this.type;this.render=function(G,B,ge){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||G.length===0)return;const N=o.getRenderTarget(),U=o.getActiveCubeFace(),fe=o.getActiveMipmapLevel(),he=o.state;he.setBlending(Fa),he.buffers.color.setClear(1,1,1,1),he.buffers.depth.setTest(!0),he.setScissorTest(!1);const Me=g!==Qi&&this.type===Qi,j=g===Qi&&this.type!==Qi;for(let ne=0,O=G.length;ne<O;ne++){const W=G[ne],$=W.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;l.copy($.mapSize);const J=$.getFrameExtents();if(l.multiply(J),c.copy($.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/J.x),l.x=c.x*J.x,$.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/J.y),l.y=c.y*J.y,$.mapSize.y=c.y)),$.map===null||Me===!0||j===!0){const D=this.type!==Qi?{minFilter:Nn,magFilter:Nn}:{};$.map!==null&&$.map.dispose(),$.map=new xs(l.x,l.y,D),$.map.texture.name=W.name+".shadowMap",$.camera.updateProjectionMatrix()}o.setRenderTarget($.map),o.clear();const ce=$.getViewportCount();for(let D=0;D<ce;D++){const F=$.getViewport(D);h.set(c.x*F.x,c.y*F.y,c.x*F.z,c.y*F.w),he.viewport(h),$.updateMatrices(W,D),s=$.getFrustum(),P(B,ge,$.camera,W,this.type)}$.isPointLightShadow!==!0&&this.type===Qi&&z($,ge),$.needsUpdate=!1}g=this.type,y.needsUpdate=!1,o.setRenderTarget(N,U,fe)};function z(G,B){const ge=t.update(E);S.defines.VSM_SAMPLES!==G.blurSamples&&(S.defines.VSM_SAMPLES=G.blurSamples,b.defines.VSM_SAMPLES=G.blurSamples,S.needsUpdate=!0,b.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new xs(l.x,l.y)),S.uniforms.shadow_pass.value=G.map.texture,S.uniforms.resolution.value=G.mapSize,S.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(B,null,ge,S,E,null),b.uniforms.shadow_pass.value=G.mapPass.texture,b.uniforms.resolution.value=G.mapSize,b.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(B,null,ge,b,E,null)}function R(G,B,ge,N){let U=null;const fe=ge.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(fe!==void 0)U=fe;else if(U=ge.isPointLight===!0?m:d,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const he=U.uuid,Me=B.uuid;let j=p[he];j===void 0&&(j={},p[he]=j);let ne=j[Me];ne===void 0&&(ne=U.clone(),j[Me]=ne,B.addEventListener("dispose",q)),U=ne}if(U.visible=B.visible,U.wireframe=B.wireframe,N===Qi?U.side=B.shadowSide!==null?B.shadowSide:B.side:U.side=B.shadowSide!==null?B.shadowSide:x[B.side],U.alphaMap=B.alphaMap,U.alphaTest=B.alphaTest,U.map=B.map,U.clipShadows=B.clipShadows,U.clippingPlanes=B.clippingPlanes,U.clipIntersection=B.clipIntersection,U.displacementMap=B.displacementMap,U.displacementScale=B.displacementScale,U.displacementBias=B.displacementBias,U.wireframeLinewidth=B.wireframeLinewidth,U.linewidth=B.linewidth,ge.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const he=o.properties.get(U);he.light=ge}return U}function P(G,B,ge,N,U){if(G.visible===!1)return;if(G.layers.test(B.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&U===Qi)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,G.matrixWorld);const Me=t.update(G),j=G.material;if(Array.isArray(j)){const ne=Me.groups;for(let O=0,W=ne.length;O<W;O++){const $=ne[O],J=j[$.materialIndex];if(J&&J.visible){const ce=R(G,J,N,U);G.onBeforeShadow(o,G,B,ge,Me,ce,$),o.renderBufferDirect(ge,null,Me,ce,G,$),G.onAfterShadow(o,G,B,ge,Me,ce,$)}}}else if(j.visible){const ne=R(G,j,N,U);G.onBeforeShadow(o,G,B,ge,Me,ne,null),o.renderBufferDirect(ge,null,Me,ne,G,null),G.onAfterShadow(o,G,B,ge,Me,ne,null)}}const he=G.children;for(let Me=0,j=he.length;Me<j;Me++)P(he[Me],B,ge,N,U)}function q(G){G.target.removeEventListener("dispose",q);for(const ge in p){const N=p[ge],U=G.target.uuid;U in N&&(N[U].dispose(),delete N[U])}}}function P2(o,t,i){const s=i.isWebGL2;function l(){let V=!1;const we=new Xt;let Te=null;const Ze=new Xt(0,0,0,0);return{setMask:function(Ve){Te!==Ve&&!V&&(o.colorMask(Ve,Ve,Ve,Ve),Te=Ve)},setLocked:function(Ve){V=Ve},setClear:function(Ve,Ct,Tt,Wt,Zt){Zt===!0&&(Ve*=Wt,Ct*=Wt,Tt*=Wt),we.set(Ve,Ct,Tt,Wt),Ze.equals(we)===!1&&(o.clearColor(Ve,Ct,Tt,Wt),Ze.copy(we))},reset:function(){V=!1,Te=null,Ze.set(-1,0,0,0)}}}function c(){let V=!1,we=null,Te=null,Ze=null;return{setTest:function(Ve){Ve?Oe(o.DEPTH_TEST):We(o.DEPTH_TEST)},setMask:function(Ve){we!==Ve&&!V&&(o.depthMask(Ve),we=Ve)},setFunc:function(Ve){if(Te!==Ve){switch(Ve){case nM:o.depthFunc(o.NEVER);break;case iM:o.depthFunc(o.ALWAYS);break;case aM:o.depthFunc(o.LESS);break;case Sc:o.depthFunc(o.LEQUAL);break;case sM:o.depthFunc(o.EQUAL);break;case rM:o.depthFunc(o.GEQUAL);break;case oM:o.depthFunc(o.GREATER);break;case lM:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Te=Ve}},setLocked:function(Ve){V=Ve},setClear:function(Ve){Ze!==Ve&&(o.clearDepth(Ve),Ze=Ve)},reset:function(){V=!1,we=null,Te=null,Ze=null}}}function h(){let V=!1,we=null,Te=null,Ze=null,Ve=null,Ct=null,Tt=null,Wt=null,Zt=null;return{setTest:function(Nt){V||(Nt?Oe(o.STENCIL_TEST):We(o.STENCIL_TEST))},setMask:function(Nt){we!==Nt&&!V&&(o.stencilMask(Nt),we=Nt)},setFunc:function(Nt,hn,Vn){(Te!==Nt||Ze!==hn||Ve!==Vn)&&(o.stencilFunc(Nt,hn,Vn),Te=Nt,Ze=hn,Ve=Vn)},setOp:function(Nt,hn,Vn){(Ct!==Nt||Tt!==hn||Wt!==Vn)&&(o.stencilOp(Nt,hn,Vn),Ct=Nt,Tt=hn,Wt=Vn)},setLocked:function(Nt){V=Nt},setClear:function(Nt){Zt!==Nt&&(o.clearStencil(Nt),Zt=Nt)},reset:function(){V=!1,we=null,Te=null,Ze=null,Ve=null,Ct=null,Tt=null,Wt=null,Zt=null}}}const d=new l,m=new c,p=new h,v=new WeakMap,x=new WeakMap;let S={},b={},A=new WeakMap,E=[],y=null,g=!1,z=null,R=null,P=null,q=null,G=null,B=null,ge=null,N=new Mt(0,0,0),U=0,fe=!1,he=null,Me=null,j=null,ne=null,O=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,J=0;const ce=o.getParameter(o.VERSION);ce.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(ce)[1]),$=J>=1):ce.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),$=J>=2);let D=null,F={};const H=o.getParameter(o.SCISSOR_BOX),Y=o.getParameter(o.VIEWPORT),ue=new Xt().fromArray(H),Se=new Xt().fromArray(Y);function be(V,we,Te,Ze){const Ve=new Uint8Array(4),Ct=o.createTexture();o.bindTexture(V,Ct),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Tt=0;Tt<Te;Tt++)s&&(V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY)?o.texImage3D(we,0,o.RGBA,1,1,Ze,0,o.RGBA,o.UNSIGNED_BYTE,Ve):o.texImage2D(we+Tt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ve);return Ct}const Fe={};Fe[o.TEXTURE_2D]=be(o.TEXTURE_2D,o.TEXTURE_2D,1),Fe[o.TEXTURE_CUBE_MAP]=be(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),s&&(Fe[o.TEXTURE_2D_ARRAY]=be(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Fe[o.TEXTURE_3D]=be(o.TEXTURE_3D,o.TEXTURE_3D,1,1)),d.setClear(0,0,0,1),m.setClear(1),p.setClear(0),Oe(o.DEPTH_TEST),m.setFunc(Sc),nt(!1),L(j0),Oe(o.CULL_FACE),Be(Fa);function Oe(V){S[V]!==!0&&(o.enable(V),S[V]=!0)}function We(V){S[V]!==!1&&(o.disable(V),S[V]=!1)}function ft(V,we){return b[V]!==we?(o.bindFramebuffer(V,we),b[V]=we,s&&(V===o.DRAW_FRAMEBUFFER&&(b[o.FRAMEBUFFER]=we),V===o.FRAMEBUFFER&&(b[o.DRAW_FRAMEBUFFER]=we)),!0):!1}function ie(V,we){let Te=E,Ze=!1;if(V)if(Te=A.get(we),Te===void 0&&(Te=[],A.set(we,Te)),V.isWebGLMultipleRenderTargets){const Ve=V.texture;if(Te.length!==Ve.length||Te[0]!==o.COLOR_ATTACHMENT0){for(let Ct=0,Tt=Ve.length;Ct<Tt;Ct++)Te[Ct]=o.COLOR_ATTACHMENT0+Ct;Te.length=Ve.length,Ze=!0}}else Te[0]!==o.COLOR_ATTACHMENT0&&(Te[0]=o.COLOR_ATTACHMENT0,Ze=!0);else Te[0]!==o.BACK&&(Te[0]=o.BACK,Ze=!0);Ze&&(i.isWebGL2?o.drawBuffers(Te):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Te))}function dn(V){return y!==V?(o.useProgram(V),y=V,!0):!1}const He={[hs]:o.FUNC_ADD,[GS]:o.FUNC_SUBTRACT,[VS]:o.FUNC_REVERSE_SUBTRACT};if(s)He[Y0]=o.MIN,He[Z0]=o.MAX;else{const V=t.get("EXT_blend_minmax");V!==null&&(He[Y0]=V.MIN_EXT,He[Z0]=V.MAX_EXT)}const Je={[kS]:o.ZERO,[jS]:o.ONE,[XS]:o.SRC_COLOR,[Td]:o.SRC_ALPHA,[QS]:o.SRC_ALPHA_SATURATE,[ZS]:o.DST_COLOR,[qS]:o.DST_ALPHA,[WS]:o.ONE_MINUS_SRC_COLOR,[Ad]:o.ONE_MINUS_SRC_ALPHA,[KS]:o.ONE_MINUS_DST_COLOR,[YS]:o.ONE_MINUS_DST_ALPHA,[JS]:o.CONSTANT_COLOR,[$S]:o.ONE_MINUS_CONSTANT_COLOR,[eM]:o.CONSTANT_ALPHA,[tM]:o.ONE_MINUS_CONSTANT_ALPHA};function Be(V,we,Te,Ze,Ve,Ct,Tt,Wt,Zt,Nt){if(V===Fa){g===!0&&(We(o.BLEND),g=!1);return}if(g===!1&&(Oe(o.BLEND),g=!0),V!==HS){if(V!==z||Nt!==fe){if((R!==hs||G!==hs)&&(o.blendEquation(o.FUNC_ADD),R=hs,G=hs),Nt)switch(V){case _r:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case X0:o.blendFunc(o.ONE,o.ONE);break;case W0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case q0:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case _r:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case X0:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case W0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case q0:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}P=null,q=null,B=null,ge=null,N.set(0,0,0),U=0,z=V,fe=Nt}return}Ve=Ve||we,Ct=Ct||Te,Tt=Tt||Ze,(we!==R||Ve!==G)&&(o.blendEquationSeparate(He[we],He[Ve]),R=we,G=Ve),(Te!==P||Ze!==q||Ct!==B||Tt!==ge)&&(o.blendFuncSeparate(Je[Te],Je[Ze],Je[Ct],Je[Tt]),P=Te,q=Ze,B=Ct,ge=Tt),(Wt.equals(N)===!1||Zt!==U)&&(o.blendColor(Wt.r,Wt.g,Wt.b,Zt),N.copy(Wt),U=Zt),z=V,fe=!1}function Ft(V,we){V.side===Ji?We(o.CULL_FACE):Oe(o.CULL_FACE);let Te=V.side===Gn;we&&(Te=!Te),nt(Te),V.blending===_r&&V.transparent===!1?Be(Fa):Be(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),m.setFunc(V.depthFunc),m.setTest(V.depthTest),m.setMask(V.depthWrite),d.setMask(V.colorWrite);const Ze=V.stencilWrite;p.setTest(Ze),Ze&&(p.setMask(V.stencilWriteMask),p.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),p.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),se(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Oe(o.SAMPLE_ALPHA_TO_COVERAGE):We(o.SAMPLE_ALPHA_TO_COVERAGE)}function nt(V){he!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),he=V)}function L(V){V!==BS?(Oe(o.CULL_FACE),V!==Me&&(V===j0?o.cullFace(o.BACK):V===IS?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):We(o.CULL_FACE),Me=V}function w(V){V!==j&&($&&o.lineWidth(V),j=V)}function se(V,we,Te){V?(Oe(o.POLYGON_OFFSET_FILL),(ne!==we||O!==Te)&&(o.polygonOffset(we,Te),ne=we,O=Te)):We(o.POLYGON_OFFSET_FILL)}function ye(V){V?Oe(o.SCISSOR_TEST):We(o.SCISSOR_TEST)}function xe(V){V===void 0&&(V=o.TEXTURE0+W-1),D!==V&&(o.activeTexture(V),D=V)}function ve(V,we,Te){Te===void 0&&(D===null?Te=o.TEXTURE0+W-1:Te=D);let Ze=F[Te];Ze===void 0&&(Ze={type:void 0,texture:void 0},F[Te]=Ze),(Ze.type!==V||Ze.texture!==we)&&(D!==Te&&(o.activeTexture(Te),D=Te),o.bindTexture(V,we||Fe[V]),Ze.type=V,Ze.texture=we)}function Ge(){const V=F[D];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Re(){try{o.compressedTexImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{o.compressedTexImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{o.texSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{o.texSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{o.texStorage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Qe(){try{o.texStorage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{o.texImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{o.texImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function je(V){ue.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),ue.copy(V))}function yt(V){Se.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),Se.copy(V))}function kt(V,we){let Te=x.get(we);Te===void 0&&(Te=new WeakMap,x.set(we,Te));let Ze=Te.get(V);Ze===void 0&&(Ze=o.getUniformBlockIndex(we,V.name),Te.set(V,Ze))}function ot(V,we){const Ze=x.get(we).get(V);v.get(we)!==Ze&&(o.uniformBlockBinding(we,Ze,V.__bindingPointIndex),v.set(we,Ze))}function Ee(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),s===!0&&(o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null)),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),S={},D=null,F={},b={},A=new WeakMap,E=[],y=null,g=!1,z=null,R=null,P=null,q=null,G=null,B=null,ge=null,N=new Mt(0,0,0),U=0,fe=!1,he=null,Me=null,j=null,ne=null,O=null,ue.set(0,0,o.canvas.width,o.canvas.height),Se.set(0,0,o.canvas.width,o.canvas.height),d.reset(),m.reset(),p.reset()}return{buffers:{color:d,depth:m,stencil:p},enable:Oe,disable:We,bindFramebuffer:ft,drawBuffers:ie,useProgram:dn,setBlending:Be,setMaterial:Ft,setFlipSided:nt,setCullFace:L,setLineWidth:w,setPolygonOffset:se,setScissorTest:ye,activeTexture:xe,bindTexture:ve,unbindTexture:Ge,compressedTexImage2D:Re,compressedTexImage3D:Ue,texImage2D:De,texImage3D:Ne,updateUBOMapping:kt,uniformBlockBinding:ot,texStorage2D:ut,texStorage3D:Qe,texSubImage2D:qe,texSubImage3D:st,compressedTexSubImage2D:_e,compressedTexSubImage3D:Et,scissor:je,viewport:yt,reset:Ee}}function B2(o,t,i,s,l,c,h){const d=l.isWebGL2,m=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new WeakMap;let x;const S=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(L,w){return b?new OffscreenCanvas(L,w):Ac("canvas")}function E(L,w,se,ye){let xe=1;if((L.width>ye||L.height>ye)&&(xe=ye/Math.max(L.width,L.height)),xe<1||w===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const ve=w?Ud:Math.floor,Ge=ve(xe*L.width),Re=ve(xe*L.height);x===void 0&&(x=A(Ge,Re));const Ue=se?A(Ge,Re):x;return Ue.width=Ge,Ue.height=Re,Ue.getContext("2d").drawImage(L,0,0,Ge,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Ge+"x"+Re+")."),Ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function y(L){return Tg(L.width)&&Tg(L.height)}function g(L){return d?!1:L.wrapS!==Si||L.wrapT!==Si||L.minFilter!==Nn&&L.minFilter!==ui}function z(L,w){return L.generateMipmaps&&w&&L.minFilter!==Nn&&L.minFilter!==ui}function R(L){o.generateMipmap(L)}function P(L,w,se,ye,xe=!1){if(d===!1)return w;if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ve=w;if(w===o.RED&&(se===o.FLOAT&&(ve=o.R32F),se===o.HALF_FLOAT&&(ve=o.R16F),se===o.UNSIGNED_BYTE&&(ve=o.R8)),w===o.RED_INTEGER&&(se===o.UNSIGNED_BYTE&&(ve=o.R8UI),se===o.UNSIGNED_SHORT&&(ve=o.R16UI),se===o.UNSIGNED_INT&&(ve=o.R32UI),se===o.BYTE&&(ve=o.R8I),se===o.SHORT&&(ve=o.R16I),se===o.INT&&(ve=o.R32I)),w===o.RG&&(se===o.FLOAT&&(ve=o.RG32F),se===o.HALF_FLOAT&&(ve=o.RG16F),se===o.UNSIGNED_BYTE&&(ve=o.RG8)),w===o.RGBA){const Ge=xe?Mc:Ot.getTransfer(ye);se===o.FLOAT&&(ve=o.RGBA32F),se===o.HALF_FLOAT&&(ve=o.RGBA16F),se===o.UNSIGNED_BYTE&&(ve=Ge===Vt?o.SRGB8_ALPHA8:o.RGBA8),se===o.UNSIGNED_SHORT_4_4_4_4&&(ve=o.RGBA4),se===o.UNSIGNED_SHORT_5_5_5_1&&(ve=o.RGB5_A1)}return(ve===o.R16F||ve===o.R32F||ve===o.RG16F||ve===o.RG32F||ve===o.RGBA16F||ve===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ve}function q(L,w,se){return z(L,se)===!0||L.isFramebufferTexture&&L.minFilter!==Nn&&L.minFilter!==ui?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function G(L){return L===Nn||L===K0||L===Xf?o.NEAREST:o.LINEAR}function B(L){const w=L.target;w.removeEventListener("dispose",B),N(w),w.isVideoTexture&&v.delete(w)}function ge(L){const w=L.target;w.removeEventListener("dispose",ge),fe(w)}function N(L){const w=s.get(L);if(w.__webglInit===void 0)return;const se=L.source,ye=S.get(se);if(ye){const xe=ye[w.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&U(L),Object.keys(ye).length===0&&S.delete(se)}s.remove(L)}function U(L){const w=s.get(L);o.deleteTexture(w.__webglTexture);const se=L.source,ye=S.get(se);delete ye[w.__cacheKey],h.memory.textures--}function fe(L){const w=L.texture,se=s.get(L),ye=s.get(w);if(ye.__webglTexture!==void 0&&(o.deleteTexture(ye.__webglTexture),h.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(se.__webglFramebuffer[xe]))for(let ve=0;ve<se.__webglFramebuffer[xe].length;ve++)o.deleteFramebuffer(se.__webglFramebuffer[xe][ve]);else o.deleteFramebuffer(se.__webglFramebuffer[xe]);se.__webglDepthbuffer&&o.deleteRenderbuffer(se.__webglDepthbuffer[xe])}else{if(Array.isArray(se.__webglFramebuffer))for(let xe=0;xe<se.__webglFramebuffer.length;xe++)o.deleteFramebuffer(se.__webglFramebuffer[xe]);else o.deleteFramebuffer(se.__webglFramebuffer);if(se.__webglDepthbuffer&&o.deleteRenderbuffer(se.__webglDepthbuffer),se.__webglMultisampledFramebuffer&&o.deleteFramebuffer(se.__webglMultisampledFramebuffer),se.__webglColorRenderbuffer)for(let xe=0;xe<se.__webglColorRenderbuffer.length;xe++)se.__webglColorRenderbuffer[xe]&&o.deleteRenderbuffer(se.__webglColorRenderbuffer[xe]);se.__webglDepthRenderbuffer&&o.deleteRenderbuffer(se.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let xe=0,ve=w.length;xe<ve;xe++){const Ge=s.get(w[xe]);Ge.__webglTexture&&(o.deleteTexture(Ge.__webglTexture),h.memory.textures--),s.remove(w[xe])}s.remove(w),s.remove(L)}let he=0;function Me(){he=0}function j(){const L=he;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),he+=1,L}function ne(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function O(L,w){const se=s.get(L);if(L.isVideoTexture&&Ft(L),L.isRenderTargetTexture===!1&&L.version>0&&se.__version!==L.version){const ye=L.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(se,L,w);return}}i.bindTexture(o.TEXTURE_2D,se.__webglTexture,o.TEXTURE0+w)}function W(L,w){const se=s.get(L);if(L.version>0&&se.__version!==L.version){ue(se,L,w);return}i.bindTexture(o.TEXTURE_2D_ARRAY,se.__webglTexture,o.TEXTURE0+w)}function $(L,w){const se=s.get(L);if(L.version>0&&se.__version!==L.version){ue(se,L,w);return}i.bindTexture(o.TEXTURE_3D,se.__webglTexture,o.TEXTURE0+w)}function J(L,w){const se=s.get(L);if(L.version>0&&se.__version!==L.version){Se(se,L,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,se.__webglTexture,o.TEXTURE0+w)}const ce={[Cd]:o.REPEAT,[Si]:o.CLAMP_TO_EDGE,[Nd]:o.MIRRORED_REPEAT},D={[Nn]:o.NEAREST,[K0]:o.NEAREST_MIPMAP_NEAREST,[Xf]:o.NEAREST_MIPMAP_LINEAR,[ui]:o.LINEAR,[vM]:o.LINEAR_MIPMAP_NEAREST,[Lo]:o.LINEAR_MIPMAP_LINEAR},F={[NM]:o.NEVER,[PM]:o.ALWAYS,[DM]:o.LESS,[Fv]:o.LEQUAL,[LM]:o.EQUAL,[zM]:o.GEQUAL,[UM]:o.GREATER,[OM]:o.NOTEQUAL};function H(L,w,se){if(se?(o.texParameteri(L,o.TEXTURE_WRAP_S,ce[w.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,ce[w.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,ce[w.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,D[w.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,D[w.minFilter])):(o.texParameteri(L,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(L,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,o.CLAMP_TO_EDGE),(w.wrapS!==Si||w.wrapT!==Si)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),o.texParameteri(L,o.TEXTURE_MAG_FILTER,G(w.magFilter)),o.texParameteri(L,o.TEXTURE_MIN_FILTER,G(w.minFilter)),w.minFilter!==Nn&&w.minFilter!==ui&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ye=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===Nn||w.minFilter!==Xf&&w.minFilter!==Lo||w.type===Ba&&t.has("OES_texture_float_linear")===!1||d===!1&&w.type===Uo&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||s.get(w).__currentAnisotropy)&&(o.texParameterf(L,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy)}}function Y(L,w){let se=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",B));const ye=w.source;let xe=S.get(ye);xe===void 0&&(xe={},S.set(ye,xe));const ve=ne(w);if(ve!==L.__cacheKey){xe[ve]===void 0&&(xe[ve]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,se=!0),xe[ve].usedTimes++;const Ge=xe[L.__cacheKey];Ge!==void 0&&(xe[L.__cacheKey].usedTimes--,Ge.usedTimes===0&&U(w)),L.__cacheKey=ve,L.__webglTexture=xe[ve].texture}return se}function ue(L,w,se){let ye=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ye=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ye=o.TEXTURE_3D);const xe=Y(L,w),ve=w.source;i.bindTexture(ye,L.__webglTexture,o.TEXTURE0+se);const Ge=s.get(ve);if(ve.version!==Ge.__version||xe===!0){i.activeTexture(o.TEXTURE0+se);const Re=Ot.getPrimaries(Ot.workingColorSpace),Ue=w.colorSpace===fi?null:Ot.getPrimaries(w.colorSpace),qe=w.colorSpace===fi||Re===Ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);const st=g(w)&&y(w.image)===!1;let _e=E(w.image,st,!1,l.maxTextureSize);_e=nt(w,_e);const Et=y(_e)||d,ut=c.convert(w.format,w.colorSpace);let Qe=c.convert(w.type),De=P(w.internalFormat,ut,Qe,w.colorSpace,w.isVideoTexture);H(ye,w,Et);let Ne;const je=w.mipmaps,yt=d&&w.isVideoTexture!==!0&&De!==Bv,kt=Ge.__version===void 0||xe===!0,ot=q(w,_e,Et);if(w.isDepthTexture)De=o.DEPTH_COMPONENT,d?w.type===Ba?De=o.DEPTH_COMPONENT32F:w.type===Pa?De=o.DEPTH_COMPONENT24:w.type===ms?De=o.DEPTH24_STENCIL8:De=o.DEPTH_COMPONENT16:w.type===Ba&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===gs&&De===o.DEPTH_COMPONENT&&w.type!==Vd&&w.type!==Pa&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Pa,Qe=c.convert(w.type)),w.format===Mr&&De===o.DEPTH_COMPONENT&&(De=o.DEPTH_STENCIL,w.type!==ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=ms,Qe=c.convert(w.type))),kt&&(yt?i.texStorage2D(o.TEXTURE_2D,1,De,_e.width,_e.height):i.texImage2D(o.TEXTURE_2D,0,De,_e.width,_e.height,0,ut,Qe,null));else if(w.isDataTexture)if(je.length>0&&Et){yt&&kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,je[0].width,je[0].height);for(let Ee=0,V=je.length;Ee<V;Ee++)Ne=je[Ee],yt?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,ut,Qe,Ne.data):i.texImage2D(o.TEXTURE_2D,Ee,De,Ne.width,Ne.height,0,ut,Qe,Ne.data);w.generateMipmaps=!1}else yt?(kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,_e.width,_e.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,_e.width,_e.height,ut,Qe,_e.data)):i.texImage2D(o.TEXTURE_2D,0,De,_e.width,_e.height,0,ut,Qe,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){yt&&kt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ot,De,je[0].width,je[0].height,_e.depth);for(let Ee=0,V=je.length;Ee<V;Ee++)Ne=je[Ee],w.format!==Mi?ut!==null?yt?i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,_e.depth,ut,Ne.data,0,0):i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ee,De,Ne.width,Ne.height,_e.depth,0,Ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,_e.depth,ut,Qe,Ne.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ee,De,Ne.width,Ne.height,_e.depth,0,ut,Qe,Ne.data)}else{yt&&kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,je[0].width,je[0].height);for(let Ee=0,V=je.length;Ee<V;Ee++)Ne=je[Ee],w.format!==Mi?ut!==null?yt?i.compressedTexSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,ut,Ne.data):i.compressedTexImage2D(o.TEXTURE_2D,Ee,De,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,ut,Qe,Ne.data):i.texImage2D(o.TEXTURE_2D,Ee,De,Ne.width,Ne.height,0,ut,Qe,Ne.data)}else if(w.isDataArrayTexture)yt?(kt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ot,De,_e.width,_e.height,_e.depth),i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ut,Qe,_e.data)):i.texImage3D(o.TEXTURE_2D_ARRAY,0,De,_e.width,_e.height,_e.depth,0,ut,Qe,_e.data);else if(w.isData3DTexture)yt?(kt&&i.texStorage3D(o.TEXTURE_3D,ot,De,_e.width,_e.height,_e.depth),i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ut,Qe,_e.data)):i.texImage3D(o.TEXTURE_3D,0,De,_e.width,_e.height,_e.depth,0,ut,Qe,_e.data);else if(w.isFramebufferTexture){if(kt)if(yt)i.texStorage2D(o.TEXTURE_2D,ot,De,_e.width,_e.height);else{let Ee=_e.width,V=_e.height;for(let we=0;we<ot;we++)i.texImage2D(o.TEXTURE_2D,we,De,Ee,V,0,ut,Qe,null),Ee>>=1,V>>=1}}else if(je.length>0&&Et){yt&&kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,je[0].width,je[0].height);for(let Ee=0,V=je.length;Ee<V;Ee++)Ne=je[Ee],yt?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,ut,Qe,Ne):i.texImage2D(o.TEXTURE_2D,Ee,De,ut,Qe,Ne);w.generateMipmaps=!1}else yt?(kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,_e.width,_e.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,ut,Qe,_e)):i.texImage2D(o.TEXTURE_2D,0,De,ut,Qe,_e);z(w,Et)&&R(ye),Ge.__version=ve.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Se(L,w,se){if(w.image.length!==6)return;const ye=Y(L,w),xe=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+se);const ve=s.get(xe);if(xe.version!==ve.__version||ye===!0){i.activeTexture(o.TEXTURE0+se);const Ge=Ot.getPrimaries(Ot.workingColorSpace),Re=w.colorSpace===fi?null:Ot.getPrimaries(w.colorSpace),Ue=w.colorSpace===fi||Ge===Re?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const qe=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,_e=[];for(let Ee=0;Ee<6;Ee++)!qe&&!st?_e[Ee]=E(w.image[Ee],!1,!0,l.maxCubemapSize):_e[Ee]=st?w.image[Ee].image:w.image[Ee],_e[Ee]=nt(w,_e[Ee]);const Et=_e[0],ut=y(Et)||d,Qe=c.convert(w.format,w.colorSpace),De=c.convert(w.type),Ne=P(w.internalFormat,Qe,De,w.colorSpace),je=d&&w.isVideoTexture!==!0,yt=ve.__version===void 0||ye===!0;let kt=q(w,Et,ut);H(o.TEXTURE_CUBE_MAP,w,ut);let ot;if(qe){je&&yt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ne,Et.width,Et.height);for(let Ee=0;Ee<6;Ee++){ot=_e[Ee].mipmaps;for(let V=0;V<ot.length;V++){const we=ot[V];w.format!==Mi?Qe!==null?je?i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,V,0,0,we.width,we.height,Qe,we.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,V,Ne,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,V,0,0,we.width,we.height,Qe,De,we.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,V,Ne,we.width,we.height,0,Qe,De,we.data)}}}else{ot=w.mipmaps,je&&yt&&(ot.length>0&&kt++,i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ne,_e[0].width,_e[0].height));for(let Ee=0;Ee<6;Ee++)if(st){je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,_e[Ee].width,_e[Ee].height,Qe,De,_e[Ee].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ne,_e[Ee].width,_e[Ee].height,0,Qe,De,_e[Ee].data);for(let V=0;V<ot.length;V++){const Te=ot[V].image[Ee].image;je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,V+1,0,0,Te.width,Te.height,Qe,De,Te.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,V+1,Ne,Te.width,Te.height,0,Qe,De,Te.data)}}else{je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Qe,De,_e[Ee]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ne,Qe,De,_e[Ee]);for(let V=0;V<ot.length;V++){const we=ot[V];je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,V+1,0,0,Qe,De,we.image[Ee]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,V+1,Ne,Qe,De,we.image[Ee])}}}z(w,ut)&&R(o.TEXTURE_CUBE_MAP),ve.__version=xe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function be(L,w,se,ye,xe,ve){const Ge=c.convert(se.format,se.colorSpace),Re=c.convert(se.type),Ue=P(se.internalFormat,Ge,Re,se.colorSpace);if(!s.get(w).__hasExternalTextures){const st=Math.max(1,w.width>>ve),_e=Math.max(1,w.height>>ve);xe===o.TEXTURE_3D||xe===o.TEXTURE_2D_ARRAY?i.texImage3D(xe,ve,Ue,st,_e,w.depth,0,Ge,Re,null):i.texImage2D(xe,ve,Ue,st,_e,0,Ge,Re,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Be(w)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ye,xe,s.get(se).__webglTexture,0,Je(w)):(xe===o.TEXTURE_2D||xe>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ye,xe,s.get(se).__webglTexture,ve),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Fe(L,w,se){if(o.bindRenderbuffer(o.RENDERBUFFER,L),w.depthBuffer&&!w.stencilBuffer){let ye=d===!0?o.DEPTH_COMPONENT24:o.DEPTH_COMPONENT16;if(se||Be(w)){const xe=w.depthTexture;xe&&xe.isDepthTexture&&(xe.type===Ba?ye=o.DEPTH_COMPONENT32F:xe.type===Pa&&(ye=o.DEPTH_COMPONENT24));const ve=Je(w);Be(w)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,ye,w.width,w.height):o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,ye,w.width,w.height)}else o.renderbufferStorage(o.RENDERBUFFER,ye,w.width,w.height);o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,L)}else if(w.depthBuffer&&w.stencilBuffer){const ye=Je(w);se&&Be(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ye,o.DEPTH24_STENCIL8,w.width,w.height):Be(w)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ye,o.DEPTH24_STENCIL8,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_STENCIL,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.RENDERBUFFER,L)}else{const ye=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let xe=0;xe<ye.length;xe++){const ve=ye[xe],Ge=c.convert(ve.format,ve.colorSpace),Re=c.convert(ve.type),Ue=P(ve.internalFormat,Ge,Re,ve.colorSpace),qe=Je(w);se&&Be(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,qe,Ue,w.width,w.height):Be(w)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,qe,Ue,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Ue,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Oe(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!s.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);const ye=s.get(w.depthTexture).__webglTexture,xe=Je(w);if(w.depthTexture.format===gs)Be(w)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0);else if(w.depthTexture.format===Mr)Be(w)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function We(L){const w=s.get(L),se=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(se)throw new Error("target.depthTexture not supported in Cube render targets");Oe(w.__webglFramebuffer,L)}else if(se){w.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[ye]),w.__webglDepthbuffer[ye]=o.createRenderbuffer(),Fe(w.__webglDepthbuffer[ye],L,!1)}else i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=o.createRenderbuffer(),Fe(w.__webglDepthbuffer,L,!1);i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(L,w,se){const ye=s.get(L);w!==void 0&&be(ye.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),se!==void 0&&We(L)}function ie(L){const w=L.texture,se=s.get(L),ye=s.get(w);L.addEventListener("dispose",ge),L.isWebGLMultipleRenderTargets!==!0&&(ye.__webglTexture===void 0&&(ye.__webglTexture=o.createTexture()),ye.__version=w.version,h.memory.textures++);const xe=L.isWebGLCubeRenderTarget===!0,ve=L.isWebGLMultipleRenderTargets===!0,Ge=y(L)||d;if(xe){se.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(d&&w.mipmaps&&w.mipmaps.length>0){se.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)se.__webglFramebuffer[Re][Ue]=o.createFramebuffer()}else se.__webglFramebuffer[Re]=o.createFramebuffer()}else{if(d&&w.mipmaps&&w.mipmaps.length>0){se.__webglFramebuffer=[];for(let Re=0;Re<w.mipmaps.length;Re++)se.__webglFramebuffer[Re]=o.createFramebuffer()}else se.__webglFramebuffer=o.createFramebuffer();if(ve)if(l.drawBuffers){const Re=L.texture;for(let Ue=0,qe=Re.length;Ue<qe;Ue++){const st=s.get(Re[Ue]);st.__webglTexture===void 0&&(st.__webglTexture=o.createTexture(),h.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(d&&L.samples>0&&Be(L)===!1){const Re=ve?w:[w];se.__webglMultisampledFramebuffer=o.createFramebuffer(),se.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Re.length;Ue++){const qe=Re[Ue];se.__webglColorRenderbuffer[Ue]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,se.__webglColorRenderbuffer[Ue]);const st=c.convert(qe.format,qe.colorSpace),_e=c.convert(qe.type),Et=P(qe.internalFormat,st,_e,qe.colorSpace,L.isXRRenderTarget===!0),ut=Je(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,ut,Et,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.RENDERBUFFER,se.__webglColorRenderbuffer[Ue])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(se.__webglDepthRenderbuffer=o.createRenderbuffer(),Fe(se.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(xe){i.bindTexture(o.TEXTURE_CUBE_MAP,ye.__webglTexture),H(o.TEXTURE_CUBE_MAP,w,Ge);for(let Re=0;Re<6;Re++)if(d&&w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)be(se.__webglFramebuffer[Re][Ue],L,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else be(se.__webglFramebuffer[Re],L,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);z(w,Ge)&&R(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ve){const Re=L.texture;for(let Ue=0,qe=Re.length;Ue<qe;Ue++){const st=Re[Ue],_e=s.get(st);i.bindTexture(o.TEXTURE_2D,_e.__webglTexture),H(o.TEXTURE_2D,st,Ge),be(se.__webglFramebuffer,L,st,o.COLOR_ATTACHMENT0+Ue,o.TEXTURE_2D,0),z(st,Ge)&&R(o.TEXTURE_2D)}i.unbindTexture()}else{let Re=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(d?Re=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(Re,ye.__webglTexture),H(Re,w,Ge),d&&w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)be(se.__webglFramebuffer[Ue],L,w,o.COLOR_ATTACHMENT0,Re,Ue);else be(se.__webglFramebuffer,L,w,o.COLOR_ATTACHMENT0,Re,0);z(w,Ge)&&R(Re),i.unbindTexture()}L.depthBuffer&&We(L)}function dn(L){const w=y(L)||d,se=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let ye=0,xe=se.length;ye<xe;ye++){const ve=se[ye];if(z(ve,w)){const Ge=L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,Re=s.get(ve).__webglTexture;i.bindTexture(Ge,Re),R(Ge),i.unbindTexture()}}}function He(L){if(d&&L.samples>0&&Be(L)===!1){const w=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],se=L.width,ye=L.height;let xe=o.COLOR_BUFFER_BIT;const ve=[],Ge=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=s.get(L),Ue=L.isWebGLMultipleRenderTargets===!0;if(Ue)for(let qe=0;qe<w.length;qe++)i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let qe=0;qe<w.length;qe++){ve.push(o.COLOR_ATTACHMENT0+qe),L.depthBuffer&&ve.push(Ge);const st=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(st===!1&&(L.depthBuffer&&(xe|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&(xe|=o.STENCIL_BUFFER_BIT)),Ue&&o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Re.__webglColorRenderbuffer[qe]),st===!0&&(o.invalidateFramebuffer(o.READ_FRAMEBUFFER,[Ge]),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[Ge])),Ue){const _e=s.get(w[qe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_e,0)}o.blitFramebuffer(0,0,se,ye,0,0,se,ye,xe,o.NEAREST),p&&o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ve)}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ue)for(let qe=0;qe<w.length;qe++){i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.RENDERBUFFER,Re.__webglColorRenderbuffer[qe]);const st=s.get(w[qe]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.TEXTURE_2D,st,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function Je(L){return Math.min(l.maxSamples,L.samples)}function Be(L){const w=s.get(L);return d&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ft(L){const w=h.render.frame;v.get(L)!==w&&(v.set(L,w),L.update())}function nt(L,w){const se=L.colorSpace,ye=L.format,xe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Dd||se!==ea&&se!==fi&&(Ot.getTransfer(se)===Vt?d===!1?t.has("EXT_sRGB")===!0&&ye===Mi?(L.format=Dd,L.minFilter=ui,L.generateMipmaps=!1):w=Gv.sRGBToLinear(w):(ye!==Mi||xe!==Ga)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",se)),w}this.allocateTextureUnit=j,this.resetTextureUnits=Me,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=J,this.rebindTextures=ft,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=dn,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Be}function I2(o,t,i){const s=i.isWebGL2;function l(c,h=fi){let d;const m=Ot.getTransfer(h);if(c===Ga)return o.UNSIGNED_BYTE;if(c===Lv)return o.UNSIGNED_SHORT_4_4_4_4;if(c===Uv)return o.UNSIGNED_SHORT_5_5_5_1;if(c===_M)return o.BYTE;if(c===xM)return o.SHORT;if(c===Vd)return o.UNSIGNED_SHORT;if(c===Dv)return o.INT;if(c===Pa)return o.UNSIGNED_INT;if(c===Ba)return o.FLOAT;if(c===Uo)return s?o.HALF_FLOAT:(d=t.get("OES_texture_half_float"),d!==null?d.HALF_FLOAT_OES:null);if(c===yM)return o.ALPHA;if(c===Mi)return o.RGBA;if(c===SM)return o.LUMINANCE;if(c===MM)return o.LUMINANCE_ALPHA;if(c===gs)return o.DEPTH_COMPONENT;if(c===Mr)return o.DEPTH_STENCIL;if(c===Dd)return d=t.get("EXT_sRGB"),d!==null?d.SRGB_ALPHA_EXT:null;if(c===bM)return o.RED;if(c===Ov)return o.RED_INTEGER;if(c===EM)return o.RG;if(c===zv)return o.RG_INTEGER;if(c===Pv)return o.RGBA_INTEGER;if(c===Wf||c===qf||c===Yf||c===Zf)if(m===Vt)if(d=t.get("WEBGL_compressed_texture_s3tc_srgb"),d!==null){if(c===Wf)return d.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===qf)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===Yf)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===Zf)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(d=t.get("WEBGL_compressed_texture_s3tc"),d!==null){if(c===Wf)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===qf)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===Yf)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===Zf)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===Q0||c===J0||c===$0||c===eg)if(d=t.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(c===Q0)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===J0)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===$0)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===eg)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===Bv)return d=t.get("WEBGL_compressed_texture_etc1"),d!==null?d.COMPRESSED_RGB_ETC1_WEBGL:null;if(c===tg||c===ng)if(d=t.get("WEBGL_compressed_texture_etc"),d!==null){if(c===tg)return m===Vt?d.COMPRESSED_SRGB8_ETC2:d.COMPRESSED_RGB8_ETC2;if(c===ng)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:d.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(c===ig||c===ag||c===sg||c===rg||c===og||c===lg||c===cg||c===ug||c===fg||c===dg||c===hg||c===pg||c===mg||c===gg)if(d=t.get("WEBGL_compressed_texture_astc"),d!==null){if(c===ig)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:d.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===ag)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:d.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===sg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:d.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===rg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:d.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===og)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:d.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===lg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:d.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===cg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:d.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===ug)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:d.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===fg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:d.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===dg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:d.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===hg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:d.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===pg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:d.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===mg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:d.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===gg)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:d.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===Kf||c===vg||c===_g)if(d=t.get("EXT_texture_compression_bptc"),d!==null){if(c===Kf)return m===Vt?d.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:d.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===vg)return d.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===_g)return d.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===TM||c===xg||c===yg||c===Sg)if(d=t.get("EXT_texture_compression_rgtc"),d!==null){if(c===Kf)return d.COMPRESSED_RED_RGTC1_EXT;if(c===xg)return d.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===yg)return d.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===Sg)return d.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return c===ms?s?o.UNSIGNED_INT_24_8:(d=t.get("WEBGL_depth_texture"),d!==null?d.UNSIGNED_INT_24_8_WEBGL:null):o[c]!==void 0?o[c]:null}return{convert:l}}class F2 extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class gc extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const H2={type:"move"};class Sd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){h=!0;for(const E of t.hand.values()){const y=i.getJointPose(E,s),g=this._getHandJoint(p,E);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const v=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],S=v.position.distanceTo(x.position),b=.02,A=.005;p.inputState.pinching&&S>b+A?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&S<=b-A&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(H2)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new gc;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}class G2 extends Tr{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,v=null,x=null,S=null,b=null,A=null;const E=i.getContextAttributes();let y=null,g=null;const z=[],R=[],P=new bt;let q=null;const G=new Jn;G.layers.enable(1),G.viewport=new Xt;const B=new Jn;B.layers.enable(2),B.viewport=new Xt;const ge=[G,B],N=new F2;N.layers.enable(1),N.layers.enable(2);let U=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=z[H];return Y===void 0&&(Y=new Sd,z[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=z[H];return Y===void 0&&(Y=new Sd,z[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=z[H];return Y===void 0&&(Y=new Sd,z[H]=Y),Y.getHandSpace()};function he(H){const Y=R.indexOf(H.inputSource);if(Y===-1)return;const ue=z[Y];ue!==void 0&&(ue.update(H.inputSource,H.frame,p||h),ue.dispatchEvent({type:H.type,data:H.inputSource}))}function Me(){l.removeEventListener("select",he),l.removeEventListener("selectstart",he),l.removeEventListener("selectend",he),l.removeEventListener("squeeze",he),l.removeEventListener("squeezestart",he),l.removeEventListener("squeezeend",he),l.removeEventListener("end",Me),l.removeEventListener("inputsourceschange",j);for(let H=0;H<z.length;H++){const Y=R[H];Y!==null&&(R[H]=null,z[H].disconnect(Y))}U=null,fe=null,t.setRenderTarget(y),b=null,S=null,x=null,l=null,g=null,F.stop(),s.isPresenting=!1,t.setPixelRatio(q),t.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){c=H,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){d=H,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(H){p=H},this.getBaseLayer=function(){return S!==null?S:b},this.getBinding=function(){return x},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(H){if(l=H,l!==null){if(y=t.getRenderTarget(),l.addEventListener("select",he),l.addEventListener("selectstart",he),l.addEventListener("selectend",he),l.addEventListener("squeeze",he),l.addEventListener("squeezestart",he),l.addEventListener("squeezeend",he),l.addEventListener("end",Me),l.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await i.makeXRCompatible(),q=t.getPixelRatio(),t.getSize(P),l.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const Y={antialias:l.renderState.layers===void 0?E.antialias:!0,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(l,i,Y),l.updateRenderState({baseLayer:b}),t.setPixelRatio(1),t.setSize(b.framebufferWidth,b.framebufferHeight,!1),g=new xs(b.framebufferWidth,b.framebufferHeight,{format:Mi,type:Ga,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil})}else{let Y=null,ue=null,Se=null;E.depth&&(Se=E.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Y=E.stencil?Mr:gs,ue=E.stencil?ms:Pa);const be={colorFormat:i.RGBA8,depthFormat:Se,scaleFactor:c};x=new XRWebGLBinding(l,i),S=x.createProjectionLayer(be),l.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),g=new xs(S.textureWidth,S.textureHeight,{format:Mi,type:Ga,depthTexture:new e_(S.textureWidth,S.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0});const Fe=t.properties.get(g);Fe.__ignoreDepthValues=S.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),F.setContext(l),F.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode};function j(H){for(let Y=0;Y<H.removed.length;Y++){const ue=H.removed[Y],Se=R.indexOf(ue);Se>=0&&(R[Se]=null,z[Se].disconnect(ue))}for(let Y=0;Y<H.added.length;Y++){const ue=H.added[Y];let Se=R.indexOf(ue);if(Se===-1){for(let Fe=0;Fe<z.length;Fe++)if(Fe>=R.length){R.push(ue),Se=Fe;break}else if(R[Fe]===null){R[Fe]=ue,Se=Fe;break}if(Se===-1)break}const be=z[Se];be&&be.connect(ue)}}const ne=new ee,O=new ee;function W(H,Y,ue){ne.setFromMatrixPosition(Y.matrixWorld),O.setFromMatrixPosition(ue.matrixWorld);const Se=ne.distanceTo(O),be=Y.projectionMatrix.elements,Fe=ue.projectionMatrix.elements,Oe=be[14]/(be[10]-1),We=be[14]/(be[10]+1),ft=(be[9]+1)/be[5],ie=(be[9]-1)/be[5],dn=(be[8]-1)/be[0],He=(Fe[8]+1)/Fe[0],Je=Oe*dn,Be=Oe*He,Ft=Se/(-dn+He),nt=Ft*-dn;Y.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(nt),H.translateZ(Ft),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();const L=Oe+Ft,w=We+Ft,se=Je-nt,ye=Be+(Se-nt),xe=ft*We/w*L,ve=ie*We/w*L;H.projectionMatrix.makePerspective(se,ye,xe,ve,L,w),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function $(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(l===null)return;N.near=B.near=G.near=H.near,N.far=B.far=G.far=H.far,(U!==N.near||fe!==N.far)&&(l.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,fe=N.far);const Y=H.parent,ue=N.cameras;$(N,Y);for(let Se=0;Se<ue.length;Se++)$(ue[Se],Y);ue.length===2?W(N,G,B):N.projectionMatrix.copy(G.projectionMatrix),J(H,N,Y)};function J(H,Y,ue){ue===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(ue.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ld*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(S===null&&b===null))return m},this.setFoveation=function(H){m=H,S!==null&&(S.fixedFoveation=H),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=H)};let ce=null;function D(H,Y){if(v=Y.getViewerPose(p||h),A=Y,v!==null){const ue=v.views;b!==null&&(t.setRenderTargetFramebuffer(g,b.framebuffer),t.setRenderTarget(g));let Se=!1;ue.length!==N.cameras.length&&(N.cameras.length=0,Se=!0);for(let be=0;be<ue.length;be++){const Fe=ue[be];let Oe=null;if(b!==null)Oe=b.getViewport(Fe);else{const ft=x.getViewSubImage(S,Fe);Oe=ft.viewport,be===0&&(t.setRenderTargetTextures(g,ft.colorTexture,S.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(g))}let We=ge[be];We===void 0&&(We=new Jn,We.layers.enable(be),We.viewport=new Xt,ge[be]=We),We.matrix.fromArray(Fe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Fe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),be===0&&(N.matrix.copy(We.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Se===!0&&N.cameras.push(We)}}for(let ue=0;ue<z.length;ue++){const Se=R[ue],be=z[ue];Se!==null&&be!==void 0&&be.update(Se,Y,p||h)}ce&&ce(H,Y),Y.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Y}),A=null}const F=new $v;F.setAnimationLoop(D),this.setAnimationLoop=function(H){ce=H},this.dispose=function(){}}}function V2(o,t){function i(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function s(y,g){g.color.getRGB(y.fogColor.value,Kv(o)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function l(y,g,z,R,P){g.isMeshBasicMaterial||g.isMeshLambertMaterial?c(y,g):g.isMeshToonMaterial?(c(y,g),x(y,g)):g.isMeshPhongMaterial?(c(y,g),v(y,g)):g.isMeshStandardMaterial?(c(y,g),S(y,g),g.isMeshPhysicalMaterial&&b(y,g,P)):g.isMeshMatcapMaterial?(c(y,g),A(y,g)):g.isMeshDepthMaterial?c(y,g):g.isMeshDistanceMaterial?(c(y,g),E(y,g)):g.isMeshNormalMaterial?c(y,g):g.isLineBasicMaterial?(h(y,g),g.isLineDashedMaterial&&d(y,g)):g.isPointsMaterial?m(y,g,z,R):g.isSpriteMaterial?p(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function c(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,i(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,i(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,i(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Gn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,i(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Gn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,i(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,i(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const z=t.get(g).envMap;if(z&&(y.envMap.value=z,y.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap){y.lightMap.value=g.lightMap;const R=o._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=g.lightMapIntensity*R,i(g.lightMap,y.lightMapTransform)}g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,y.aoMapTransform))}function h(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,i(g.map,y.mapTransform))}function d(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function m(y,g,z,R){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*z,y.scale.value=R*.5,g.map&&(y.map.value=g.map,i(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,i(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,i(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,i(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function v(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function x(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function S(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,y.roughnessMapTransform)),t.get(g).envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function b(y,g,z){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gn&&y.clearcoatNormalScale.value.negate())),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=z.texture,y.transmissionSamplerSize.value.set(z.width,z.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,y.specularIntensityMapTransform))}function A(y,g){g.matcap&&(y.matcap.value=g.matcap)}function E(y,g){const z=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(z.matrixWorld),y.nearDistance.value=z.shadow.camera.near,y.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function k2(o,t,i,s){let l={},c={},h=[];const d=i.isWebGL2?o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS):0;function m(z,R){const P=R.program;s.uniformBlockBinding(z,P)}function p(z,R){let P=l[z.id];P===void 0&&(A(z),P=v(z),l[z.id]=P,z.addEventListener("dispose",y));const q=R.program;s.updateUBOMapping(z,q);const G=t.render.frame;c[z.id]!==G&&(S(z),c[z.id]=G)}function v(z){const R=x();z.__bindingPointIndex=R;const P=o.createBuffer(),q=z.__size,G=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,q,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,R,P),P}function x(){for(let z=0;z<d;z++)if(h.indexOf(z)===-1)return h.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(z){const R=l[z.id],P=z.uniforms,q=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,R);for(let G=0,B=P.length;G<B;G++){const ge=Array.isArray(P[G])?P[G]:[P[G]];for(let N=0,U=ge.length;N<U;N++){const fe=ge[N];if(b(fe,G,N,q)===!0){const he=fe.__offset,Me=Array.isArray(fe.value)?fe.value:[fe.value];let j=0;for(let ne=0;ne<Me.length;ne++){const O=Me[ne],W=E(O);typeof O=="number"||typeof O=="boolean"?(fe.__data[0]=O,o.bufferSubData(o.UNIFORM_BUFFER,he+j,fe.__data)):O.isMatrix3?(fe.__data[0]=O.elements[0],fe.__data[1]=O.elements[1],fe.__data[2]=O.elements[2],fe.__data[3]=0,fe.__data[4]=O.elements[3],fe.__data[5]=O.elements[4],fe.__data[6]=O.elements[5],fe.__data[7]=0,fe.__data[8]=O.elements[6],fe.__data[9]=O.elements[7],fe.__data[10]=O.elements[8],fe.__data[11]=0):(O.toArray(fe.__data,j),j+=W.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,he,fe.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(z,R,P,q){const G=z.value,B=R+"_"+P;if(q[B]===void 0)return typeof G=="number"||typeof G=="boolean"?q[B]=G:q[B]=G.clone(),!0;{const ge=q[B];if(typeof G=="number"||typeof G=="boolean"){if(ge!==G)return q[B]=G,!0}else if(ge.equals(G)===!1)return ge.copy(G),!0}return!1}function A(z){const R=z.uniforms;let P=0;const q=16;for(let B=0,ge=R.length;B<ge;B++){const N=Array.isArray(R[B])?R[B]:[R[B]];for(let U=0,fe=N.length;U<fe;U++){const he=N[U],Me=Array.isArray(he.value)?he.value:[he.value];for(let j=0,ne=Me.length;j<ne;j++){const O=Me[j],W=E(O),$=P%q;$!==0&&q-$<W.boundary&&(P+=q-$),he.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),he.__offset=P,P+=W.storage}}}const G=P%q;return G>0&&(P+=q-G),z.__size=P,z.__cache={},this}function E(z){const R={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(R.boundary=4,R.storage=4):z.isVector2?(R.boundary=8,R.storage=8):z.isVector3||z.isColor?(R.boundary=16,R.storage=12):z.isVector4?(R.boundary=16,R.storage=16):z.isMatrix3?(R.boundary=48,R.storage=48):z.isMatrix4?(R.boundary=64,R.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),R}function y(z){const R=z.target;R.removeEventListener("dispose",y);const P=h.indexOf(R.__bindingPointIndex);h.splice(P,1),o.deleteBuffer(l[R.id]),delete l[R.id],delete c[R.id]}function g(){for(const z in l)o.deleteBuffer(l[z]);h=[],l={},c={}}return{bind:m,update:p,dispose:g}}class r_{constructor(t={}){const{canvas:i=IM(),context:s=null,depth:l=!0,stencil:c=!0,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:x=!1}=t;this.isWebGLRenderer=!0;let S;s!==null?S=s.getContextAttributes().alpha:S=h;const b=new Uint32Array(4),A=new Int32Array(4);let E=null,y=null;const g=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this._useLegacyLights=!1,this.toneMapping=Ha,this.toneMappingExposure=1;const R=this;let P=!1,q=0,G=0,B=null,ge=-1,N=null;const U=new Xt,fe=new Xt;let he=null;const Me=new Mt(0);let j=0,ne=i.width,O=i.height,W=1,$=null,J=null;const ce=new Xt(0,0,ne,O),D=new Xt(0,0,ne,O);let F=!1;const H=new jd;let Y=!1,ue=!1,Se=null;const be=new Jt,Fe=new bt,Oe=new ee,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ft(){return B===null?W:1}let ie=s;function dn(C,Z){for(let re=0;re<C.length;re++){const oe=C[re],ae=i.getContext(oe,Z);if(ae!==null)return ae}return null}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Gd}`),i.addEventListener("webglcontextlost",Ee,!1),i.addEventListener("webglcontextrestored",V,!1),i.addEventListener("webglcontextcreationerror",we,!1),ie===null){const Z=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&Z.shift(),ie=dn(Z,C),ie===null)throw dn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ie instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ie.getShaderPrecisionFormat===void 0&&(ie.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let He,Je,Be,Ft,nt,L,w,se,ye,xe,ve,Ge,Re,Ue,qe,st,_e,Et,ut,Qe,De,Ne,je,yt;function kt(){He=new $E(ie),Je=new WE(ie,He,t),He.init(Je),Ne=new I2(ie,He,Je),Be=new P2(ie,He,Je),Ft=new nT(ie),nt=new M2,L=new B2(ie,He,Be,nt,Je,Ne,Ft),w=new YE(R),se=new JE(R),ye=new cb(ie,Je),je=new jE(ie,He,ye,Je),xe=new eT(ie,ye,Ft,je),ve=new rT(ie,xe,ye,Ft),ut=new sT(ie,Je,L),st=new qE(nt),Ge=new S2(R,w,se,He,Je,je,st),Re=new V2(R,nt),Ue=new E2,qe=new N2(He,Je),Et=new kE(R,w,se,Be,ve,S,m),_e=new z2(R,ve,Je),yt=new k2(ie,Ft,Je,Be),Qe=new XE(ie,He,Ft,Je),De=new tT(ie,He,Ft,Je),Ft.programs=Ge.programs,R.capabilities=Je,R.extensions=He,R.properties=nt,R.renderLists=Ue,R.shadowMap=_e,R.state=Be,R.info=Ft}kt();const ot=new G2(R,ie);this.xr=ot,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){const C=He.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=He.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(ne,O,!1))},this.getSize=function(C){return C.set(ne,O)},this.setSize=function(C,Z,re=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=C,O=Z,i.width=Math.floor(C*W),i.height=Math.floor(Z*W),re===!0&&(i.style.width=C+"px",i.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(ne*W,O*W).floor()},this.setDrawingBufferSize=function(C,Z,re){ne=C,O=Z,W=re,i.width=Math.floor(C*re),i.height=Math.floor(Z*re),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(ce)},this.setViewport=function(C,Z,re,oe){C.isVector4?ce.set(C.x,C.y,C.z,C.w):ce.set(C,Z,re,oe),Be.viewport(U.copy(ce).multiplyScalar(W).floor())},this.getScissor=function(C){return C.copy(D)},this.setScissor=function(C,Z,re,oe){C.isVector4?D.set(C.x,C.y,C.z,C.w):D.set(C,Z,re,oe),Be.scissor(fe.copy(D).multiplyScalar(W).floor())},this.getScissorTest=function(){return F},this.setScissorTest=function(C){Be.setScissorTest(F=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(C=!0,Z=!0,re=!0){let oe=0;if(C){let ae=!1;if(B!==null){const Ce=B.texture.format;ae=Ce===Pv||Ce===zv||Ce===Ov}if(ae){const Ce=B.texture.type,ze=Ce===Ga||Ce===Pa||Ce===Vd||Ce===ms||Ce===Lv||Ce===Uv,Xe=Et.getClearColor(),Ye=Et.getClearAlpha(),Ie=Xe.r,$e=Xe.g,et=Xe.b;ze?(b[0]=Ie,b[1]=$e,b[2]=et,b[3]=Ye,ie.clearBufferuiv(ie.COLOR,0,b)):(A[0]=Ie,A[1]=$e,A[2]=et,A[3]=Ye,ie.clearBufferiv(ie.COLOR,0,A))}else oe|=ie.COLOR_BUFFER_BIT}Z&&(oe|=ie.DEPTH_BUFFER_BIT),re&&(oe|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ee,!1),i.removeEventListener("webglcontextrestored",V,!1),i.removeEventListener("webglcontextcreationerror",we,!1),Ue.dispose(),qe.dispose(),nt.dispose(),w.dispose(),se.dispose(),ve.dispose(),je.dispose(),yt.dispose(),Ge.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Zt),ot.removeEventListener("sessionend",Nt),Se&&(Se.dispose(),Se=null),hn.stop()};function Ee(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const C=Ft.autoReset,Z=_e.enabled,re=_e.autoUpdate,oe=_e.needsUpdate,ae=_e.type;kt(),Ft.autoReset=C,_e.enabled=Z,_e.autoUpdate=re,_e.needsUpdate=oe,_e.type=ae}function we(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Te(C){const Z=C.target;Z.removeEventListener("dispose",Te),Ze(Z)}function Ze(C){Ve(C),nt.remove(C)}function Ve(C){const Z=nt.get(C).programs;Z!==void 0&&(Z.forEach(function(re){Ge.releaseProgram(re)}),C.isShaderMaterial&&Ge.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,re,oe,ae,Ce){Z===null&&(Z=We);const ze=ae.isMesh&&ae.matrixWorld.determinant()<0,Xe=Mn(C,Z,re,oe,ae);Be.setMaterial(oe,ze);let Ye=re.index,Ie=1;if(oe.wireframe===!0){if(Ye=xe.getWireframeAttribute(re),Ye===void 0)return;Ie=2}const $e=re.drawRange,et=re.attributes.position;let At=$e.start*Ie,en=($e.start+$e.count)*Ie;Ce!==null&&(At=Math.max(At,Ce.start*Ie),en=Math.min(en,(Ce.start+Ce.count)*Ie)),Ye!==null?(At=Math.max(At,0),en=Math.min(en,Ye.count)):et!=null&&(At=Math.max(At,0),en=Math.min(en,et.count));const tn=en-At;if(tn<0||tn===1/0)return;je.setup(ae,oe,Xe,re,Ye);let ei,It=Qe;if(Ye!==null&&(ei=ye.get(Ye),It=De,It.setIndex(ei)),ae.isMesh)oe.wireframe===!0?(Be.setLineWidth(oe.wireframeLinewidth*ft()),It.setMode(ie.LINES)):It.setMode(ie.TRIANGLES);else if(ae.isLine){let lt=oe.linewidth;lt===void 0&&(lt=1),Be.setLineWidth(lt*ft()),ae.isLineSegments?It.setMode(ie.LINES):ae.isLineLoop?It.setMode(ie.LINE_LOOP):It.setMode(ie.LINE_STRIP)}else ae.isPoints?It.setMode(ie.POINTS):ae.isSprite&&It.setMode(ie.TRIANGLES);if(ae.isBatchedMesh)It.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)It.renderInstances(At,tn,ae.count);else if(re.isInstancedBufferGeometry){const lt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,aa=Math.min(re.instanceCount,lt);It.renderInstances(At,tn,aa)}else It.render(At,tn)};function Ct(C,Z,re){C.transparent===!0&&C.side===Ji&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,ka(C,Z,re),C.side=Va,C.needsUpdate=!0,ka(C,Z,re),C.side=Ji):ka(C,Z,re)}this.compile=function(C,Z,re=null){re===null&&(re=C),y=qe.get(re),y.init(),z.push(y),re.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(y.pushLight(ae),ae.castShadow&&y.pushShadow(ae))}),C!==re&&C.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(y.pushLight(ae),ae.castShadow&&y.pushShadow(ae))}),y.setupLights(R._useLegacyLights);const oe=new Set;return C.traverse(function(ae){const Ce=ae.material;if(Ce)if(Array.isArray(Ce))for(let ze=0;ze<Ce.length;ze++){const Xe=Ce[ze];Ct(Xe,re,ae),oe.add(Xe)}else Ct(Ce,re,ae),oe.add(Ce)}),z.pop(),y=null,oe},this.compileAsync=function(C,Z,re=null){const oe=this.compile(C,Z,re);return new Promise(ae=>{function Ce(){if(oe.forEach(function(ze){nt.get(ze).currentProgram.isReady()&&oe.delete(ze)}),oe.size===0){ae(C);return}setTimeout(Ce,10)}He.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Tt=null;function Wt(C){Tt&&Tt(C)}function Zt(){hn.stop()}function Nt(){hn.start()}const hn=new $v;hn.setAnimationLoop(Wt),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(C){Tt=C,ot.setAnimationLoop(C),C===null?hn.stop():hn.start()},ot.addEventListener("sessionstart",Zt),ot.addEventListener("sessionend",Nt),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(Z),Z=ot.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,Z,B),y=qe.get(C,z.length),y.init(),z.push(y),be.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H.setFromProjectionMatrix(be),ue=this.localClippingEnabled,Y=st.init(this.clippingPlanes,ue),E=Ue.get(C,g.length),E.init(),g.push(E),Vn(C,Z,0,R.sortObjects),E.finish(),R.sortObjects===!0&&E.sort($,J),this.info.render.frame++,Y===!0&&st.beginShadows();const re=y.state.shadowsArray;if(_e.render(re,C,Z),Y===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset(),Et.render(E,C),y.setupLights(R._useLegacyLights),Z.isArrayCamera){const oe=Z.cameras;for(let ae=0,Ce=oe.length;ae<Ce;ae++){const ze=oe[ae];wr(E,C,ze,ze.viewport)}}else wr(E,C,Z);B!==null&&(L.updateMultisampleRenderTarget(B),L.updateRenderTargetMipmap(B)),C.isScene===!0&&C.onAfterRender(R,C,Z),je.resetDefaultState(),ge=-1,N=null,z.pop(),z.length>0?y=z[z.length-1]:y=null,g.pop(),g.length>0?E=g[g.length-1]:E=null};function Vn(C,Z,re,oe){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){oe&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(be);const ze=ve.update(C),Xe=C.material;Xe.visible&&E.push(C,ze,Xe,re,Oe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){const ze=ve.update(C),Xe=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Oe.copy(ze.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4(be)),Array.isArray(Xe)){const Ye=ze.groups;for(let Ie=0,$e=Ye.length;Ie<$e;Ie++){const et=Ye[Ie],At=Xe[et.materialIndex];At&&At.visible&&E.push(C,ze,At,re,Oe.z,et)}}else Xe.visible&&E.push(C,ze,Xe,re,Oe.z,null)}}const Ce=C.children;for(let ze=0,Xe=Ce.length;ze<Xe;ze++)Vn(Ce[ze],Z,re,oe)}function wr(C,Z,re,oe){const ae=C.opaque,Ce=C.transmissive,ze=C.transparent;y.setupLightsView(re),Y===!0&&st.setGlobalState(R.clippingPlanes,re),Ce.length>0&&Rr(ae,Ce,Z,re),oe&&Be.viewport(U.copy(oe)),ae.length>0&&na(ae,Z,re),Ce.length>0&&na(Ce,Z,re),ze.length>0&&na(ze,Z,re),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Rr(C,Z,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;const Ce=Je.isWebGL2;Se===null&&(Se=new xs(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")?Uo:Ga,minFilter:Lo,samples:Ce?4:0})),R.getDrawingBufferSize(Fe),Ce?Se.setSize(Fe.x,Fe.y):Se.setSize(Ud(Fe.x),Ud(Fe.y));const ze=R.getRenderTarget();R.setRenderTarget(Se),R.getClearColor(Me),j=R.getClearAlpha(),j<1&&R.setClearColor(16777215,.5),R.clear();const Xe=R.toneMapping;R.toneMapping=Ha,na(C,re,oe),L.updateMultisampleRenderTarget(Se),L.updateRenderTargetMipmap(Se);let Ye=!1;for(let Ie=0,$e=Z.length;Ie<$e;Ie++){const et=Z[Ie],At=et.object,en=et.geometry,tn=et.material,ei=et.group;if(tn.side===Ji&&At.layers.test(oe.layers)){const It=tn.side;tn.side=Gn,tn.needsUpdate=!0,Cr(At,re,oe,en,tn,ei),tn.side=It,tn.needsUpdate=!0,Ye=!0}}Ye===!0&&(L.updateMultisampleRenderTarget(Se),L.updateRenderTargetMipmap(Se)),R.setRenderTarget(ze),R.setClearColor(Me,j),R.toneMapping=Xe}function na(C,Z,re){const oe=Z.isScene===!0?Z.overrideMaterial:null;for(let ae=0,Ce=C.length;ae<Ce;ae++){const ze=C[ae],Xe=ze.object,Ye=ze.geometry,Ie=oe===null?ze.material:oe,$e=ze.group;Xe.layers.test(re.layers)&&Cr(Xe,Z,re,Ye,Ie,$e)}}function Cr(C,Z,re,oe,ae,Ce){C.onBeforeRender(R,Z,re,oe,ae,Ce),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ae.onBeforeRender(R,Z,re,oe,C,Ce),ae.transparent===!0&&ae.side===Ji&&ae.forceSinglePass===!1?(ae.side=Gn,ae.needsUpdate=!0,R.renderBufferDirect(re,Z,oe,ae,C,Ce),ae.side=Va,ae.needsUpdate=!0,R.renderBufferDirect(re,Z,oe,ae,C,Ce),ae.side=Ji):R.renderBufferDirect(re,Z,oe,ae,C,Ce),C.onAfterRender(R,Z,re,oe,ae,Ce)}function ka(C,Z,re){Z.isScene!==!0&&(Z=We);const oe=nt.get(C),ae=y.state.lights,Ce=y.state.shadowsArray,ze=ae.state.version,Xe=Ge.getParameters(C,ae.state,Ce,Z,re),Ye=Ge.getProgramCacheKey(Xe);let Ie=oe.programs;oe.environment=C.isMeshStandardMaterial?Z.environment:null,oe.fog=Z.fog,oe.envMap=(C.isMeshStandardMaterial?se:w).get(C.envMap||oe.environment),Ie===void 0&&(C.addEventListener("dispose",Te),Ie=new Map,oe.programs=Ie);let $e=Ie.get(Ye);if($e!==void 0){if(oe.currentProgram===$e&&oe.lightsStateVersion===ze)return $t(C,Xe),$e}else Xe.uniforms=Ge.getUniforms(C),C.onBuild(re,Xe,R),C.onBeforeCompile(Xe,R),$e=Ge.acquireProgram(Xe,Ye),Ie.set(Ye,$e),oe.uniforms=Xe.uniforms;const et=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(et.clippingPlanes=st.uniform),$t(C,Xe),oe.needsLights=Nr(C),oe.lightsStateVersion=ze,oe.needsLights&&(et.ambientLightColor.value=ae.state.ambient,et.lightProbe.value=ae.state.probe,et.directionalLights.value=ae.state.directional,et.directionalLightShadows.value=ae.state.directionalShadow,et.spotLights.value=ae.state.spot,et.spotLightShadows.value=ae.state.spotShadow,et.rectAreaLights.value=ae.state.rectArea,et.ltc_1.value=ae.state.rectAreaLTC1,et.ltc_2.value=ae.state.rectAreaLTC2,et.pointLights.value=ae.state.point,et.pointLightShadows.value=ae.state.pointShadow,et.hemisphereLights.value=ae.state.hemi,et.directionalShadowMap.value=ae.state.directionalShadowMap,et.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,et.spotShadowMap.value=ae.state.spotShadowMap,et.spotLightMatrix.value=ae.state.spotLightMatrix,et.spotLightMap.value=ae.state.spotLightMap,et.pointShadowMap.value=ae.state.pointShadowMap,et.pointShadowMatrix.value=ae.state.pointShadowMatrix),oe.currentProgram=$e,oe.uniformsList=null,$e}function hi(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=yc.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function $t(C,Z){const re=nt.get(C);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}function Mn(C,Z,re,oe,ae){Z.isScene!==!0&&(Z=We),L.resetTextureUnits();const Ce=Z.fog,ze=oe.isMeshStandardMaterial?Z.environment:null,Xe=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ea,Ye=(oe.isMeshStandardMaterial?se:w).get(oe.envMap||ze),Ie=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,$e=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),et=!!re.morphAttributes.position,At=!!re.morphAttributes.normal,en=!!re.morphAttributes.color;let tn=Ha;oe.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(tn=R.toneMapping);const ei=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,It=ei!==void 0?ei.length:0,lt=nt.get(oe),aa=y.state.lights;if(Y===!0&&(ue===!0||C!==N)){const Ln=C===N&&oe.id===ge;st.setState(oe,C,Ln)}let Pt=!1;oe.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==aa.state.version||lt.outputColorSpace!==Xe||ae.isBatchedMesh&&lt.batching===!1||!ae.isBatchedMesh&&lt.batching===!0||ae.isInstancedMesh&&lt.instancing===!1||!ae.isInstancedMesh&&lt.instancing===!0||ae.isSkinnedMesh&&lt.skinning===!1||!ae.isSkinnedMesh&&lt.skinning===!0||ae.isInstancedMesh&&lt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&lt.instancingColor===!1&&ae.instanceColor!==null||lt.envMap!==Ye||oe.fog===!0&&lt.fog!==Ce||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==st.numPlanes||lt.numIntersection!==st.numIntersection)||lt.vertexAlphas!==Ie||lt.vertexTangents!==$e||lt.morphTargets!==et||lt.morphNormals!==At||lt.morphColors!==en||lt.toneMapping!==tn||Je.isWebGL2===!0&&lt.morphTargetsCount!==It)&&(Pt=!0):(Pt=!0,lt.__version=oe.version);let gn=lt.currentProgram;Pt===!0&&(gn=ka(oe,Z,ae));let wn=!1,sa=!1,Dr=!1;const nn=gn.getUniforms(),bi=lt.uniforms;if(Be.useProgram(gn.program)&&(wn=!0,sa=!0,Dr=!0),oe.id!==ge&&(ge=oe.id,sa=!0),wn||N!==C){nn.setValue(ie,"projectionMatrix",C.projectionMatrix),nn.setValue(ie,"viewMatrix",C.matrixWorldInverse);const Ln=nn.map.cameraPosition;Ln!==void 0&&Ln.setValue(ie,Oe.setFromMatrixPosition(C.matrixWorld)),Je.logarithmicDepthBuffer&&nn.setValue(ie,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&nn.setValue(ie,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,sa=!0,Dr=!0)}if(ae.isSkinnedMesh){nn.setOptional(ie,ae,"bindMatrix"),nn.setOptional(ie,ae,"bindMatrixInverse");const Ln=ae.skeleton;Ln&&(Je.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),nn.setValue(ie,"boneTexture",Ln.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ae.isBatchedMesh&&(nn.setOptional(ie,ae,"batchingTexture"),nn.setValue(ie,"batchingTexture",ae._matricesTexture,L));const ra=re.morphAttributes;if((ra.position!==void 0||ra.normal!==void 0||ra.color!==void 0&&Je.isWebGL2===!0)&&ut.update(ae,re,gn),(sa||lt.receiveShadow!==ae.receiveShadow)&&(lt.receiveShadow=ae.receiveShadow,nn.setValue(ie,"receiveShadow",ae.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(bi.envMap.value=Ye,bi.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),sa&&(nn.setValue(ie,"toneMappingExposure",R.toneMappingExposure),lt.needsLights&&ia(bi,Dr),Ce&&oe.fog===!0&&Re.refreshFogUniforms(bi,Ce),Re.refreshMaterialUniforms(bi,oe,W,O,Se),yc.upload(ie,hi(lt),bi,L)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(yc.upload(ie,hi(lt),bi,L),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&nn.setValue(ie,"center",ae.center),nn.setValue(ie,"modelViewMatrix",ae.modelViewMatrix),nn.setValue(ie,"normalMatrix",ae.normalMatrix),nn.setValue(ie,"modelMatrix",ae.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const Ln=oe.uniformsGroups;for(let bn=0,Lr=Ln.length;bn<Lr;bn++)if(Je.isWebGL2){const Ur=Ln[bn];yt.update(Ur,gn),yt.bind(Ur,gn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gn}function ia(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Nr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(C,Z,re){nt.get(C.texture).__webglTexture=Z,nt.get(C.depthTexture).__webglTexture=re;const oe=nt.get(C);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=re===void 0,oe.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Z){const re=nt.get(C);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,re=0){B=C,q=Z,G=re;let oe=!0,ae=null,Ce=!1,ze=!1;if(C){const Ye=nt.get(C);Ye.__useDefaultFramebuffer!==void 0?(Be.bindFramebuffer(ie.FRAMEBUFFER,null),oe=!1):Ye.__webglFramebuffer===void 0?L.setupRenderTarget(C):Ye.__hasExternalTextures&&L.rebindTextures(C,nt.get(C.texture).__webglTexture,nt.get(C.depthTexture).__webglTexture);const Ie=C.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ze=!0);const $e=nt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?ae=$e[Z][re]:ae=$e[Z],Ce=!0):Je.isWebGL2&&C.samples>0&&L.useMultisampledRTT(C)===!1?ae=nt.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?ae=$e[re]:ae=$e,U.copy(C.viewport),fe.copy(C.scissor),he=C.scissorTest}else U.copy(ce).multiplyScalar(W).floor(),fe.copy(D).multiplyScalar(W).floor(),he=F;if(Be.bindFramebuffer(ie.FRAMEBUFFER,ae)&&Je.drawBuffers&&oe&&Be.drawBuffers(C,ae),Be.viewport(U),Be.scissor(fe),Be.setScissorTest(he),Ce){const Ye=nt.get(C.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ye.__webglTexture,re)}else if(ze){const Ye=nt.get(C.texture),Ie=Z||0;ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Ye.__webglTexture,re||0,Ie)}ge=-1},this.readRenderTargetPixels=function(C,Z,re,oe,ae,Ce,ze){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Xe=Xe[ze]),Xe){Be.bindFramebuffer(ie.FRAMEBUFFER,Xe);try{const Ye=C.texture,Ie=Ye.format,$e=Ye.type;if(Ie!==Mi&&Ne.convert(Ie)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const et=$e===Uo&&(He.has("EXT_color_buffer_half_float")||Je.isWebGL2&&He.has("EXT_color_buffer_float"));if($e!==Ga&&Ne.convert($e)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_TYPE)&&!($e===Ba&&(Je.isWebGL2||He.has("OES_texture_float")||He.has("WEBGL_color_buffer_float")))&&!et){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-oe&&re>=0&&re<=C.height-ae&&ie.readPixels(Z,re,oe,ae,Ne.convert(Ie),Ne.convert($e),Ce)}finally{const Ye=B!==null?nt.get(B).__webglFramebuffer:null;Be.bindFramebuffer(ie.FRAMEBUFFER,Ye)}}},this.copyFramebufferToTexture=function(C,Z,re=0){const oe=Math.pow(2,-re),ae=Math.floor(Z.image.width*oe),Ce=Math.floor(Z.image.height*oe);L.setTexture2D(Z,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,re,0,0,C.x,C.y,ae,Ce),Be.unbindTexture()},this.copyTextureToTexture=function(C,Z,re,oe=0){const ae=Z.image.width,Ce=Z.image.height,ze=Ne.convert(re.format),Xe=Ne.convert(re.type);L.setTexture2D(re,0),ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,re.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,re.unpackAlignment),Z.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,oe,C.x,C.y,ae,Ce,ze,Xe,Z.image.data):Z.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,oe,C.x,C.y,Z.mipmaps[0].width,Z.mipmaps[0].height,ze,Z.mipmaps[0].data):ie.texSubImage2D(ie.TEXTURE_2D,oe,C.x,C.y,ze,Xe,Z.image),oe===0&&re.generateMipmaps&&ie.generateMipmap(ie.TEXTURE_2D),Be.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,re,oe,ae=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ce=C.max.x-C.min.x+1,ze=C.max.y-C.min.y+1,Xe=C.max.z-C.min.z+1,Ye=Ne.convert(oe.format),Ie=Ne.convert(oe.type);let $e;if(oe.isData3DTexture)L.setTexture3D(oe,0),$e=ie.TEXTURE_3D;else if(oe.isDataArrayTexture||oe.isCompressedArrayTexture)L.setTexture2DArray(oe,0),$e=ie.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,oe.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,oe.unpackAlignment);const et=ie.getParameter(ie.UNPACK_ROW_LENGTH),At=ie.getParameter(ie.UNPACK_IMAGE_HEIGHT),en=ie.getParameter(ie.UNPACK_SKIP_PIXELS),tn=ie.getParameter(ie.UNPACK_SKIP_ROWS),ei=ie.getParameter(ie.UNPACK_SKIP_IMAGES),It=re.isCompressedTexture?re.mipmaps[ae]:re.image;ie.pixelStorei(ie.UNPACK_ROW_LENGTH,It.width),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,It.height),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,C.min.x),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,C.min.y),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,C.min.z),re.isDataTexture||re.isData3DTexture?ie.texSubImage3D($e,ae,Z.x,Z.y,Z.z,Ce,ze,Xe,Ye,Ie,It.data):re.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ie.compressedTexSubImage3D($e,ae,Z.x,Z.y,Z.z,Ce,ze,Xe,Ye,It.data)):ie.texSubImage3D($e,ae,Z.x,Z.y,Z.z,Ce,ze,Xe,Ye,Ie,It),ie.pixelStorei(ie.UNPACK_ROW_LENGTH,et),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,At),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,en),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,tn),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,ei),ae===0&&oe.generateMipmaps&&ie.generateMipmap($e),Be.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Be.unbindTexture()},this.resetState=function(){q=0,G=0,B=null,Be.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=t===kd?"display-p3":"srgb",i.unpackColorSpace=Ot.workingColorSpace===Cc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Sn?vs:Iv}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===vs?Sn:ea}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class j2 extends r_{}j2.prototype.isWebGL1Renderer=!0;class X2 extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i}}class o_ extends Bo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uv=new Jt,zd=new jv,vc=new Nc,_c=new ee;class W2 extends Dn{constructor(t=new ta,i=new o_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),vc.copy(s.boundingSphere),vc.applyMatrix4(l),vc.radius+=c,t.ray.intersectsSphere(vc)===!1)return;uv.copy(l).invert(),zd.copy(t.ray).applyMatrix4(uv);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=s.index,x=s.attributes.position;if(p!==null){const S=Math.max(0,h.start),b=Math.min(p.count,h.start+h.count);for(let A=S,E=b;A<E;A++){const y=p.getX(A);_c.fromBufferAttribute(x,y),fv(_c,y,m,l,t,i,this)}}else{const S=Math.max(0,h.start),b=Math.min(x.count,h.start+h.count);for(let A=S,E=b;A<E;A++)_c.fromBufferAttribute(x,A),fv(_c,A,m,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function fv(o,t,i,s,l,c,h){const d=zd.distanceSqToPoint(o);if(d<i){const m=new ee;zd.closestPointToPoint(o,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:t,face:null,object:h})}}class l_ extends Dn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),i}}const Md=new Jt,dv=new ee,hv=new ee;class q2{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jd,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;dv.setFromMatrixPosition(t.matrixWorld),i.position.copy(dv),hv.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(hv),i.updateMatrixWorld(),Md.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Md),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Md)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const pv=new Jt,Co=new ee,bd=new ee;class Y2 extends q2{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new Xt(2,1,1,1),new Xt(0,1,1,1),new Xt(3,1,1,1),new Xt(1,1,1,1),new Xt(3,0,1,1),new Xt(1,0,1,1)],this._cubeDirections=[new ee(1,0,0),new ee(-1,0,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,1,0),new ee(0,-1,0)],this._cubeUps=[new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,0,1),new ee(0,0,-1)]}updateMatrices(t,i=0){const s=this.camera,l=this.matrix,c=t.distance||s.far;c!==s.far&&(s.far=c,s.updateProjectionMatrix()),Co.setFromMatrixPosition(t.matrixWorld),s.position.copy(Co),bd.copy(s.position),bd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(bd),s.updateMatrixWorld(),l.makeTranslation(-Co.x,-Co.y,-Co.z),pv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pv)}}class mv extends l_{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new Y2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Z2 extends l_{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gd);const K2=()=>{const o=at.useRef(null),t=at.useRef(null),i=at.useRef(null),s=at.useRef(null),l=at.useRef(null),c=at.useRef([]),h=at.useRef(0),d=at.useRef(!1),m=at.useRef(0),p=at.useRef(0),[v,x]=at.useState("BUILD"),[S,b]=at.useState(!1),[A,E]=at.useState(null),y=at.useRef();at.useEffect(()=>{if(!o.current)return;const R=new X2;R.background=new Mt(657930),t.current=R;const P=new Jn(60,window.innerWidth/window.innerHeight,.1,1e3);P.position.z=25,i.current=P;const q=new r_({antialias:!0});q.setSize(window.innerWidth,window.innerHeight),o.current.appendChild(q.domElement),s.current=q;const G=new Z2(16777215,.5);R.add(G);const B=new mv(16777215,1);B.position.set(10,10,10),R.add(B);const ge=new mv(16737894,.5);ge.position.set(-10,-10,5),R.add(ge);const N=[J2(),$2(),eA(),tA(),nA(),iA()],U=Math.max(...N.map(J=>J.length)),fe=N.map(J=>{for(;J.length<U;)J.push({...J[J.length%J.length]});return J});c.current=fe;const he=new ta,Me=new Float32Array(U*3),j=new Float32Array(U*3);for(let J=0;J<U;J++)Me[J*3]=fe[0][J].x,Me[J*3+1]=fe[0][J].y,Me[J*3+2]=fe[0][J].z,j[J*3]=1,j[J*3+1]=1,j[J*3+2]=1;he.setAttribute("position",new di(Me,3)),he.setAttribute("color",new di(j,3));const ne=new o_({size:.25,vertexColors:!0,transparent:!0,opacity:.95,sizeAttenuation:!0}),O=new W2(he,ne);R.add(O),l.current=O;const W=()=>{y.current=requestAnimationFrame(W),p.current+=.01;const J=O.geometry.attributes.position.array,ce=O.geometry.attributes.color.array;if(d.current){m.current+=.015,m.current>=1&&(m.current=0,d.current=!1,h.current=(h.current+1)%c.current.length,g());const D=(h.current+1)%c.current.length,F=c.current[h.current],H=c.current[D],Y=Q2(m.current);for(let ue=0;ue<F.length;ue++)J[ue*3]=F[ue].x+(H[ue].x-F[ue].x)*Y,J[ue*3+1]=F[ue].y+(H[ue].y-F[ue].y)*Y,J[ue*3+2]=F[ue].z+(H[ue].z-F[ue].z)*Y,D===c.current.length-1?(ce[ue*3]=1,ce[ue*3+1]=1-Y*.8,ce[ue*3+2]=1-Y*.8):h.current===c.current.length-1&&(ce[ue*3]=1,ce[ue*3+1]=.2+Y*.8,ce[ue*3+2]=.2+Y*.8);O.material.opacity=.95}else{const D=c.current[h.current];for(let F=0;F<D.length;F++){const H=Math.sin(p.current+F*.01)*.05;J[F*3]=D[F].x*(1+H),J[F*3+1]=D[F].y*(1+H),J[F*3+2]=D[F].z*(1+H)}}O.geometry.attributes.position.needsUpdate=!0,O.geometry.attributes.color.needsUpdate=!0,O.rotation.y+=.003,O.rotation.x=Math.sin(p.current*.3)*.1,q.render(R,P)};W();const $=()=>{!i.current||!s.current||(i.current.aspect=window.innerWidth/window.innerHeight,i.current.updateProjectionMatrix(),s.current.setSize(window.innerWidth,window.innerHeight))};return window.addEventListener("resize",$),()=>{window.removeEventListener("resize",$),y.current&&cancelAnimationFrame(y.current),q.dispose(),he.dispose(),ne.dispose(),o.current?.removeChild(q.domElement)}},[]);const g=()=>{x(["BUILD","DESTROY","PEDAL","FUEL","CODE","HEART"][h.current])},z=async()=>{if(!(d.current||S)){d.current=!0,m.current=0,b(!0);try{const P=await(await fetch("/api/generate-rxzz?count=1")).json();P.success&&P.rxzz&&P.rxzz.length>0?E(P.rxzz[0]):console.error("Failed to generate rxzz")}catch(R){console.error("Error generating rxzz:",R)}finally{b(!1)}}};return M.jsxs("div",{className:"w-full h-screen bg-[#0a0a0a] text-white overflow-hidden",children:[M.jsx("div",{ref:o,className:"absolute inset-0"}),h.current===5&&!d.current&&M.jsx("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none",children:M.jsx("div",{className:"font-mono text-red-600 text-center text-lg text-shadow",style:{textShadow:"0 0 10px rgb(255, 0, 0)",whiteSpace:"pre",lineHeight:"1.6"},children:`KERNEL PANIC - NOT SYNCING
FATAL EXCEPTION 0x000000ED
UNMOUNTABLE_BOOT_VOLUME

*** STOP: 0xC000021A {Fatal System Error}
The initial session process terminated unexpectedly

Technical information:
*** STOP: 0x000000ED (0x80F128D0, 0xC000009C, 0x00000000, 0x00000000)
UNMOUNTABLE_HEART_VOLUME

Beginning dump of physical memory
Physical memory dump complete.
Contact your system administrator or technical support group for further assistance.

Stack trace:
  love.sys       +0x4E4C
  feelings.dll   +0xBAD1DEA
  attachment.exe +0xC0FFEE
  emotions.sys   CRITICAL_FAILURE
  
SYSTEM HALTED`})}),M.jsx("div",{className:"fixed bottom-80 left-0 right-0 px-10 py-6 bg-black bg-opacity-92 border-t-2 border-b-2 border-red-600 z-10",style:{borderTopWidth:"3px",borderBottomWidth:"3px"},children:M.jsxs("div",{className:"flex justify-center items-center gap-10 flex-wrap",children:[M.jsxs("div",{className:"text-white text-lg font-bold tracking-widest",children:["Current: ",M.jsx("span",{className:"text-red-600",children:v})]}),M.jsx("button",{onClick:z,disabled:S,className:"px-10 py-4 text-lg font-bold uppercase tracking-widest bg-white text-black border-2 border-white rounded transition-all duration-300 hover:bg-red-600 hover:text-white hover:border-red-600 hover:shadow-lg disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed disabled:border-gray-600",style:{transition:"all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)"},onMouseEnter:R=>{S||(R.currentTarget.style.transform="scale(1.1)",R.currentTarget.style.boxShadow="0 0 30px rgba(255, 51, 51, 0.8), inset 0 0 20px rgba(255, 51, 51, 0.3)")},onMouseLeave:R=>{R.currentTarget.style.transform="scale(1)",R.currentTarget.style.boxShadow="none"},children:S?"GENERATING...":"DESTROY"})]})}),M.jsx("div",{className:"fixed bottom-0 left-0 right-0 h-80 px-10 py-8 bg-black bg-opacity-99 border-t-2 border-red-600 overflow-y-auto z-9",style:{borderTopWidth:"3px"},children:M.jsx("div",{className:"flex items-center justify-center h-full",children:S?M.jsx("div",{className:"text-red-600 text-center font-mono text-lg tracking-widest animate-pulse",children:"Generating rxzz..."}):A?M.jsxs("div",{className:"bg-gradient-to-br from-red-600 from-20% to-red-900 to-80% border-2 border-red-600 p-9 rounded text-center max-w-3xl",style:{animation:"slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",boxShadow:"0 0 20px rgba(255, 51, 51, 0.2), inset 0 0 10px rgba(255, 51, 51, 0.05)"},children:[M.jsxs("div",{className:"text-red-300 text-sm uppercase tracking-widest mb-4 font-bold opacity-95",children:["✦ ",A.category.replace(/_/g," ")," ✦"]}),M.jsxs("div",{className:"text-white text-xl italic font-light leading-relaxed",children:['"',A.rxzz,'"']})]}):M.jsx("div",{className:"text-gray-500 text-center font-mono text-lg tracking-widest",children:"Click DESTROY to generate rxzz"})})}),M.jsx("style",{children:`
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
      `})]})};function Q2(o){return o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2}function xc(o,t,i,s,l){const c=[],m={B:[{x:0,y:-.5,x2:0,y2:.5},{x:0,y:.5,x2:.3,y2:.4},{x:.3,y:.4,x2:.3,y2:.3},{x:.3,y:.3,x2:0,y2:.05},{x:0,y:.05,x2:.3,y2:-.1},{x:.3,y:-.1,x2:.3,y2:-.35},{x:.3,y:-.35,x2:0,y2:-.5}],U:[{x:0,y:.5,x2:0,y2:-.3},{x:0,y:-.3,x2:.15,y2:-.5},{x:.15,y:-.5,x2:.3,y2:-.3},{x:.3,y:-.3,x2:.3,y2:.5}],I:[{x:0,y:-.5,x2:0,y2:.5},{x:-.15,y:.5,x2:.15,y2:.5},{x:-.15,y:-.5,x2:.15,y2:-.5}],L:[{x:0,y:.5,x2:0,y2:-.5},{x:0,y:-.5,x2:.35,y2:-.5}],D:[{x:0,y:-.5,x2:0,y2:.5},{x:0,y:.5,x2:.25,y2:.4},{x:.25,y:.4,x2:.35,y2:.1},{x:.35,y:.1,x2:.35,y2:-.1},{x:.35,y:-.1,x2:.25,y2:-.4},{x:.25,y:-.4,x2:0,y2:-.5}],E:[{x:0,y:-.5,x2:0,y2:.5},{x:0,y:.5,x2:.35,y2:.5},{x:0,y:0,x2:.3,y2:0},{x:0,y:-.5,x2:.35,y2:-.5}],S:[{x:.3,y:.5,x2:0,y2:.5},{x:0,y:.5,x2:0,y2:.1},{x:0,y:.1,x2:.3,y2:.1},{x:.3,y:.1,x2:.3,y2:-.5},{x:.3,y:-.5,x2:0,y2:-.5}],T:[{x:-.25,y:.5,x2:.25,y2:.5},{x:0,y:.5,x2:0,y2:-.5}],R:[{x:0,y:-.5,x2:0,y2:.5},{x:0,y:.5,x2:.3,y2:.4},{x:.3,y:.4,x2:.3,y2:.1},{x:.3,y:.1,x2:0,y2:0},{x:0,y:0,x2:.3,y2:-.5}],O:[{x:.15,y:.5,x2:.3,y2:.3},{x:.3,y:.3,x2:.3,y2:-.3},{x:.3,y:-.3,x2:.15,y2:-.5},{x:.15,y:-.5,x2:0,y2:-.3},{x:0,y:-.3,x2:0,y2:.3},{x:0,y:.3,x2:.15,y2:.5}],Y:[{x:-.25,y:.5,x2:0,y2:.1},{x:.25,y:.5,x2:0,y2:.1},{x:0,y:.1,x2:0,y2:-.5}],"/":[{x:-.15,y:-.5,x2:.15,y2:.5}]}[o];return m&&m.forEach(p=>{for(let v=0;v<12;v++){const x=v/12,S=(p.x+(p.x2-p.x)*x)*l,b=(p.y+(p.y2-p.y)*x)*l,A=S+(Math.random()-.5)*.05,E=b+(Math.random()-.5)*.05,y=A*Math.cos(s)-E*Math.sin(s),g=A*Math.sin(s)+E*Math.cos(s);c.push({x:t+y,y:i+g,z:(Math.random()-.5)*.15})}}),c}function J2(){const o=[];for(let E=0;E<150;E++){const y=E/150;for(let g=0;g<3;g++)o.push({x:-14+y*14*2,y:14+(Math.random()-.5)*.4,z:(Math.random()-.5)*.3});for(let g=0;g<3;g++)o.push({x:-14+y*14*2,y:-14+(Math.random()-.5)*.4,z:(Math.random()-.5)*.3});for(let g=0;g<3;g++)o.push({x:-14+(Math.random()-.5)*.4,y:-14+y*14*2,z:(Math.random()-.5)*.3});for(let g=0;g<3;g++)o.push({x:14+(Math.random()-.5)*.4,y:-14+y*14*2,z:(Math.random()-.5)*.3})}const s=10;for(let E=0;E<150;E++){const y=E/150;o.push({x:-s+y*s*2,y:s,z:(Math.random()-.5)*.2}),o.push({x:-s+y*s*2,y:-s,z:(Math.random()-.5)*.2}),o.push({x:-s,y:-s+y*s*2,z:(Math.random()-.5)*.2}),o.push({x:s,y:-s+y*s*2,z:(Math.random()-.5)*.2})}const l=12.5,c=.8,h=1.3,d="BUILD/DESTROY";let m=-8.5;for(let E of d){const y=xc(E,m,l,0,c);o.push(...y),m+=E==="/"?h*.5:E==="I"?h*.4:h}m=8.5;for(let E of d){const y=xc(E,m,-l,Math.PI,c);o.push(...y),m-=E==="/"?h*.5:E==="I"?h*.4:h}let p=8.5;for(let E of d){const y=xc(E,-l-.5,p,-Math.PI/2,c);o.push(...y),p-=E==="/"?h*.5:E==="I"?h*.4:h}p=-8.5;for(let E of d){const y=xc(E,l+.5,p,Math.PI/2,c);o.push(...y),p+=E==="/"?h*.5:E==="I"?h*.4:h}const v=0,x=0,S=120,b=1.5;for(let E=0;E<S;E++){const y=Math.random()*Math.PI*2,g=Math.sqrt(Math.random())*b;o.push({x:v+Math.cos(y)*g,y:x+Math.sin(y)*g,z:(Math.random()-.5)*.6})}[{angle:2,spread:.08,length:9,width:.3,particles:70},{angle:2.15,spread:.1,length:9.5,width:.35,particles:75},{angle:.7,spread:.1,length:10,width:.4,particles:85},{angle:.9,spread:.12,length:10.5,width:.35,particles:90},{angle:6.1,spread:.2,length:9.5,width:1,particles:110},{angle:6,spread:.25,length:10,width:1.2,particles:120},{angle:5.9,spread:.2,length:9,width:.9,particles:100}].forEach(E=>{for(let y=0;y<E.particles;y++){const g=y/E.particles,z=E.angle+(Math.random()-.5)*E.spread,R=1.5+g*E.length;let P=v+Math.cos(z)*R,q=x+Math.sin(z)*R;const G=Math.sin(g*Math.PI)*E.width,B=z+Math.PI/2,ge=(Math.random()-.5)*G;P+=Math.cos(B)*ge,q+=Math.sin(B)*ge;const N=(Math.random()-.5)*(.8+g*2.5);o.push({x:P,y:q,z:N})}});for(let E=0;E<200;E++){const y=Math.random()*Math.PI*2,g=2+Math.random()*7;o.push({x:v+Math.cos(y)*g,y:x+Math.sin(y)*g,z:(Math.random()-.5)*3})}return o}function $2(){const o=[];for(let l=0;l<150;l++){const c=l/150*Math.PI*2;if(o.push({x:4+Math.cos(c)*3,y:-3+Math.sin(c)*3,z:(Math.random()-.5)*.5}),l%10===0)for(let h=0;h<15;h++){const d=h/15;o.push({x:4+Math.cos(c)*3*d,y:-3+Math.sin(c)*3*d,z:(Math.random()-.5)*.3})}}for(let l=0;l<150;l++){const c=l/150*Math.PI*2;if(o.push({x:-4+Math.cos(c)*3,y:-3+Math.sin(c)*3,z:(Math.random()-.5)*.5}),l%10===0)for(let h=0;h<15;h++){const d=h/15;o.push({x:-4+Math.cos(c)*3*d,y:-3+Math.sin(c)*3*d,z:(Math.random()-.5)*.3})}}[{x1:-4,y1:-3,x2:-2,y2:2},{x1:-2,y1:2,x2:4,y2:-3},{x1:-2,y1:2,x2:4,y2:2},{x1:4,y1:2,x2:4,y2:-3},{x1:-4,y1:-3,x2:0,y2:-3},{x1:0,y1:-3,x2:-2,y2:2}].forEach(l=>{for(let c=0;c<40;c++){const h=c/40;o.push({x:l.x1+(l.x2-l.x1)*h,y:l.y1+(l.y2-l.y1)*h,z:(Math.random()-.5)*.4})}});for(let l=0;l<30;l++){const c=l/30;o.push({x:4+(c-.5)*2,y:3,z:(Math.random()-.5)*.3})}for(let l=0;l<20;l++){const c=l/20;o.push({x:-2+(c-.5)*1,y:2.5,z:(Math.random()-.5)*.3})}return o}function eA(){const o=[];for(let i=0;i<80;i++){const s=i/80*Math.PI*2,l=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(s)*l,y:6+Math.sin(s)*l,z:(Math.random()-.5)*.6})}for(let i=0;i<30;i++){const s=i/30,c=(Math.random()-.5)*.8;o.push({x:c,y:5+s*.8,z:(Math.random()-.5)*.8})}for(let i=0;i<250;i++){const s=i/250,l=2+s*3.5;let c;s<.3?c=3.5:s<.6?c=3.2-(s-.3)*2:c=2.5;const h=(Math.random()-.5)*c,d=(Math.random()-.5)*1.8;o.push({x:h,y:l,z:d})}for(let i=0;i<50;i++){const l=(i<25?-1:1)*(.5+Math.random()*1.2);o.push({x:l,y:4.5+(Math.random()-.5)*.8,z:.5+Math.random()*.5})}for(let i=0;i<80;i++){const s=i/80,l=s<.5?.6+s*.8:.6,c=(Math.random()-.5)*l;o.push({x:-1.5-s*2.5+c*.5,y:5-s*2.5,z:c})}for(let i=0;i<80;i++){const s=i/80,l=s<.5?.6+s*.8:.6,c=(Math.random()-.5)*l;o.push({x:1.5+s*2.5+c*.5,y:5-s*2.5,z:c})}for(let i of[-1,1])for(let s=0;s<40;s++){const l=s/40,h=(Math.random()-.5)*.5;o.push({x:i*(4-l*.5)+h,y:2.5-l*.5,z:(Math.random()-.5)*.6})}for(let i=0;i<100;i++){const s=i/100,l=s<.5?1.2:.8,c=(Math.random()-.5)*l;o.push({x:-1-s*.3+c*.3,y:2-s*5,z:c})}for(let i=0;i<100;i++){const s=i/100,l=s<.5?1.2:.8,c=(Math.random()-.5)*l;o.push({x:1+s*.3+c*.3,y:2-s*5,z:c})}for(let i=0;i<150;i++){const s=i/150,c=(Math.random()-.5)*.3;o.push({x:-5.5+s*11,y:1.8+c,z:(Math.random()-.5)*.3})}for(let i of[-5,5]){for(let s=0;s<100;s++){const l=s/100*Math.PI*2,c=Math.sqrt(Math.random())*1.5;o.push({x:i+Math.cos(l)*c*.4,y:1.8+Math.sin(l)*c,z:(Math.random()-.5)*1.2})}for(let s=1;s<=2;s++)for(let l=0;l<60;l++){const c=l/60*Math.PI*2,h=Math.sqrt(Math.random())*1.4;o.push({x:i+(i>0?.3:-.3)*s+Math.cos(c)*h*.4,y:1.8+Math.sin(c)*h,z:(Math.random()-.5)*1})}}return o}function tA(){const o=[];for(let l=0;l<80;l++){const c=l/80*Math.PI*2,h=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(c)*h,y:5+Math.sin(c)*h,z:(Math.random()-.5)*.6})}for(let l=0;l<200;l++){const c=l/200,h=1+c*3.5,d=2+Math.sin(c*Math.PI)*1.5,m=(Math.random()-.5)*d;o.push({x:m,y:h,z:(Math.random()-.5)*1.5})}for(let l=0;l<50;l++){const c=l/50;o.push({x:-1.5-c*1.5,y:4-c*.5,z:(Math.random()-.5)*.5})}for(let l=0;l<50;l++){const c=l/50;o.push({x:1.5,y:4-c*2,z:(Math.random()-.5)*.5})}const i=-3,s=3.5;for(let l=0;l<80;l++){const h=l/80*Math.PI*2,d=.6,m=Math.random()*1;o.push({x:i+Math.cos(h)*d,y:s+m-.5,z:Math.sin(h)*d})}for(let l=0;l<30;l++){const c=l/30,h=Math.PI+c*Math.PI;o.push({x:i+.6+Math.cos(h)*.4,y:s+Math.sin(h)*.4,z:0})}for(let l=0;l<40;l++){const c=(Math.random()-.5)*.5,h=Math.random()*2;o.push({x:i+c,y:s+.5+h,z:(Math.random()-.5)*.3})}return o}function nA(){const o=[];for(let h=0;h<80;h++){const d=h/80*Math.PI*2,m=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(d)*m,y:3+Math.sin(d)*m,z:(Math.random()-.5)*.6})}for(let h=0;h<20;h++){const d=h/20;o.push({x:(Math.random()-.5)*.5,y:2+d,z:(Math.random()-.5)*.4})}for(let h=0;h<120;h++){const d=h/120,m=-1+d*3,p=1.8-Math.abs(d-.5)*.5,v=(Math.random()-.5)*p;o.push({x:v,y:m,z:(Math.random()-.5)*1})}for(let h=0;h<60;h++){const d=h/60;o.push({x:-.8-d*2,y:2-d*2.5,z:d*2+(Math.random()-.5)*.4})}for(let h=0;h<60;h++){const d=h/60;o.push({x:.8+d*2,y:2-d*2.5,z:d*2+(Math.random()-.5)*.4})}for(let h of[-2.5,2.5])for(let d=0;d<30;d++)o.push({x:h+(Math.random()-.5)*.6,y:-.5,z:2+(Math.random()-.5)*.3});for(let h=0;h<200;h++){const d=-7+Math.random()*14,m=0+Math.random()*4;o.push({x:d,y:-1,z:m})}for(let h=0;h<80;h++){const d=h/80;o.push({x:-7+d*14,y:-1,z:0}),o.push({x:-7+d*14,y:-1,z:4})}for(let h=0;h<200;h++){const d=Math.floor(h/40),p=-4+h%40/40*8,v=0+d/5*4,x=-2-d/5*2;o.push({x:p,y:v,z:x+(Math.random()-.5)*.2})}for(let h=0;h<60;h++){const d=h/60;o.push({x:-4+d*8,y:4,z:-2.1}),o.push({x:-4+d*8,y:0,z:-.1}),o.push({x:-4,y:d*4,z:-1-d}),o.push({x:4,y:d*4,z:-1-d})}for(let h=0;h<180;h++){const d=Math.floor(h/45),p=-4.5+h%45/45*9,v=.5+d/4*3;o.push({x:p,y:-.8,z:v})}for(let h=0;h<100;h++)o.push({x:-4+Math.random()*8,y:-.75,z:1+Math.random()*2.5});for(let h=0;h<40;h++){const d=-1+(Math.random()-.5)*2,m=3+(Math.random()-.5)*.8;o.push({x:d,y:-.8,z:m})}const i=8;for(let h=0;h<i;h++){const d=.5+h*.4,m=20+Math.random()*20;for(let p=0;p<m;p++)o.push({x:-3.5+p*.15,y:d,z:-1.05-h*.15})}const s=6,l=-.5,c=2;for(let h=0;h<60;h++){const d=h/60*Math.PI*2,m=.4,p=Math.random()*.8;o.push({x:s+Math.cos(d)*m,y:l+p,z:c+Math.sin(d)*m})}return o}function iA(){const o=[];for(let s=0;s<50;s++){const l=(s/50-.5)*8,c=1-Math.abs(l)/10;for(let h=0;h<80;h++){const d=h/80*Math.PI*2,m=16*Math.pow(Math.sin(d),3)*c,p=(13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d))*c;o.push({x:m*.4,y:p*.4-1,z:l})}}return o}const aA=({isOpen:o,onClose:t,onOpenTechStack:i,onPlayNameAudio:s})=>o?M.jsxs("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:t,children:[M.jsx("style",{children:`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.2);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #22d3ee;
          border-radius: 3px;
          box-shadow: 0 0 8px rgba(34, 211, 238, 0.8);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #06b6d4;
          box-shadow: 0 0 12px rgba(34, 211, 238, 1);
        }
      `}),M.jsxs("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:l=>l.stopPropagation(),children:[M.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),M.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden max-h-[90vh]",children:[M.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a] sticky top-0 z-10 flex-shrink-0",children:[M.jsxs("div",{className:"flex items-center gap-4",children:[M.jsxs("div",{className:"flex gap-2",children:[M.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500/80"}),M.jsx("div",{className:"w-3 h-3 rounded-full bg-yellow-500/80"}),M.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500/80"})]}),M.jsxs("div",{className:"font-mono text-xs md:text-sm flex items-center gap-2",children:[M.jsx("span",{className:"text-green-400",children:"➜"}),M.jsx("span",{className:"text-cyan-400",children:"~"}),M.jsx("span",{className:"text-white",children:"sudo whoami"}),M.jsx("span",{className:"animate-blink w-2 h-4 bg-gray-400 block"})]})]}),M.jsx("button",{onClick:t,className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white flex-shrink-0",children:M.jsx(Er,{size:20})})]}),M.jsxs("div",{className:"p-4 md:p-8 space-y-6 md:space-y-12 bg-[#0a0a0a] overflow-y-auto custom-scrollbar flex-1",children:[M.jsxs("div",{children:[M.jsxs("h3",{className:"text-lg md:text-xl font-bold mb-2 text-white",children:["I'm ajena (/ə ˈjenə/)",M.jsx("button",{onClick:s,className:"inline-flex mx-2 align-middle p-1.5 bg-white/10 rounded-full hover:bg-cyan-500/20 text-cyan-400 transition-colors flex-shrink-0",children:M.jsx(Mv,{size:16})}),M.jsx("span",{className:"block md:inline",children:", a Production Engineer based at the intersection of hardware and software."})]}),M.jsx("p",{className:"text-sm md:text-base text-gray-400 leading-relaxed",children:"My work focuses on making complex technology accessible through storytelling and interactive media. My journey in tech is fueled by curiosity, creativity, and a relentless pursuit of knowledge. I'm a passionate technologist driven by the desire to build meaningful connections and foster innovation within developer communities."})]}),M.jsxs("div",{children:[M.jsx("h4",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4",children:"Tech Stack"}),M.jsxs("div",{className:"flex flex-wrap gap-2",children:[["Python","Java","React","AWS","Docker","Kubernetes","Terraform","GitHub Actions","PostgreSQL","AI/ML"].map(l=>M.jsx("span",{className:"px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm font-medium text-gray-300",children:l},l)),M.jsx("button",{onClick:i,className:"px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs md:text-sm font-bold text-cyan-400 hover:bg-cyan-500/20 transition-colors",children:"+ View All"})]})]}),M.jsxs("div",{children:[M.jsx("h4",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-2",children:"DevRel & Sponsorships"}),M.jsx("p",{className:"text-sm md:text-base text-gray-400 leading-relaxed mb-6",children:"I partner with innovative dev tools, API platforms, and open-source projects to create technical content that drives adoption. From SDK walkthroughs to infrastructure deep-dives, I help developers build the future."}),M.jsxs("div",{className:"flex flex-col md:flex-row gap-4",children:[M.jsxs("a",{href:"mailto:collab@ajenaration.com?subject=Media%20Kit%20Request&body=Hi%20Ayana%2C%0A%0AI%27d%20like%20to%20request%20your%20media%20kit!%0A%0AThank%20you%2C",className:"flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all w-full md:w-auto text-sm",children:[M.jsx(Id,{size:18})," Download Media Kit"]}),M.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all w-full md:w-auto text-sm",children:[M.jsx(wc,{size:18})," Email Me"]})]})]})]})]})]})]}):null,sA=({isOpen:o,onClose:t,terminalInput:i,setTerminalInput:s})=>o?M.jsxs("div",{className:"fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:t,children:[M.jsx("style",{children:`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.2);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #22d3ee;
          border-radius: 3px;
          box-shadow: 0 0 8px rgba(34, 211, 238, 0.8);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #06b6d4;
          box-shadow: 0 0 12px rgba(34, 211, 238, 1);
        }
      `}),M.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:l=>l.stopPropagation(),children:M.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[M.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a] sticky top-0 z-10",children:[M.jsxs("div",{className:"flex items-center gap-4 flex-1",children:[M.jsxs("div",{className:"flex gap-2",children:[M.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500/80"}),M.jsx("div",{className:"w-3 h-3 rounded-full bg-yellow-500/80"}),M.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500/80"})]}),M.jsxs("div",{className:"font-mono text-xs md:text-sm flex items-center gap-2 flex-1 min-w-0",children:[M.jsx("span",{className:"text-cyan-400",children:"~"}),M.jsx("span",{className:"text-white",children:"/tech-stack"}),M.jsx("span",{className:"text-gray-500",children:"$"}),M.jsx("input",{type:"text",value:i,onChange:l=>s(l.target.value),onKeyDown:l=>{l.key==="Enter"&&i.trim()==="cd .."&&(s(""),t())},className:"bg-transparent border-none outline-none text-white flex-1 focus:ring-0 placeholder:text-gray-700 min-w-0",placeholder:"type 'cd ..' to go back",autoFocus:!0})]})]}),M.jsx("div",{className:"flex items-center gap-2 flex-shrink-0 ml-2",children:M.jsxs("button",{onClick:()=>{s(""),t()},className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-400 hover:text-white transition-colors",children:[M.jsx(Oy,{size:14})," Back"]})})]}),M.jsx("div",{className:"p-6 md:p-8 space-y-8 bg-[#0a0a0a] max-h-[calc(90vh-80px)] overflow-y-auto custom-scrollbar",children:Object.entries(Av).map(([l,c])=>M.jsxs("div",{children:[M.jsx("h3",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4",children:l}),M.jsx("div",{className:"flex flex-wrap gap-2 md:gap-3",children:c.map(h=>M.jsx("span",{className:"px-3 md:px-4 py-1.5 md:py-2 bg-white/5 border border-white/10 rounded-lg text-xs md:text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors",children:h},h))})]},l))})]})})]}):null,rA=({isOpen:o,onClose:t})=>{const[i,s]=at.useState(!1);return o?M.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:t,children:M.jsxs("div",{className:"relative w-full max-w-5xl h-[85vh]",onClick:l=>l.stopPropagation(),children:[M.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),M.jsxs("div",{className:"bg-[#0a0a0a] w-full h-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[M.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a]",children:[M.jsxs("div",{className:"flex items-center gap-4",children:[M.jsxs("div",{className:"flex gap-2",children:[M.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500/80"}),M.jsx("div",{className:"w-3 h-3 rounded-full bg-yellow-500/80"}),M.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500/80"})]}),M.jsxs("div",{className:"font-mono text-sm flex items-center gap-2",children:[M.jsx("span",{className:"text-cyan-400",children:"~"}),M.jsx("span",{className:"text-white",children:"/resume.pdf"})]})]}),M.jsxs("div",{className:"flex items-center gap-4",children:[M.jsxs("a",{href:"/ayana-n-resume.pdf",download:!0,className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors",children:[M.jsx(Id,{size:14})," Download PDF"]}),M.jsxs("button",{onClick:()=>{navigator.clipboard.writeText("work@ajenaration.com"),s(!0),setTimeout(()=>s(!1),2e3)},className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors",children:[i?M.jsx(Hy,{size:14}):M.jsx(Ky,{size:14}),i?"Copied!":"Copy Email"]}),M.jsx("button",{onClick:t,className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white",children:M.jsx(Er,{size:20})})]})]}),M.jsx("div",{className:"flex-1 bg-[#1a1a1a] p-1 overflow-hidden",children:M.jsx("iframe",{src:"/ayana-n-resume.pdf",className:"w-full h-full rounded-lg bg-white",title:"Resume PDF"})})]})]})}):null},oA=({project:o,isOpen:t,onClose:i})=>!t||!o?null:M.jsxs("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:i,children:[M.jsx("style",{children:`
        .detail-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .detail-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.2);
          border-radius: 3px;
        }
        .detail-scrollbar::-webkit-scrollbar-thumb {
          background: #22d3ee;
          border-radius: 3px;
          box-shadow: 0 0 8px rgba(34, 211, 238, 0.8);
        }
        .detail-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #06b6d4;
          box-shadow: 0 0 12px rgba(34, 211, 238, 1);
        }
      `}),M.jsxs("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:s=>s.stopPropagation(),children:[M.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),M.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]",children:[M.jsx("button",{onClick:i,className:"absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white",children:M.jsx(Er,{size:24})}),M.jsxs("div",{className:"relative w-full h-48 overflow-hidden bg-gradient-to-b from-cyan-500/10 to-transparent flex-shrink-0",children:[M.jsx("img",{src:o.image,alt:o.title,className:"w-full h-full object-cover"}),M.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"})]}),M.jsxs("div",{className:"p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1",children:[M.jsxs("div",{children:[M.jsx("h1",{className:"text-4xl font-bold mb-4",children:o.title}),M.jsx("p",{className:"text-lg text-gray-300 leading-relaxed",children:o.description})]}),M.jsxs("div",{className:"space-y-4",children:[M.jsx("h2",{className:"text-xl font-bold text-cyan-400",children:"Project Highlights"}),M.jsxs("ul",{className:"space-y-3 text-gray-300",children:[M.jsxs("li",{className:"flex gap-3",children:[M.jsx("span",{className:"text-cyan-400 font-bold",children:"•"}),M.jsx("span",{children:"Built with cutting-edge technologies for optimal performance and scalability"})]}),M.jsxs("li",{className:"flex gap-3",children:[M.jsx("span",{className:"text-cyan-400 font-bold",children:"•"}),M.jsx("span",{children:"Designed for real-world use cases with practical implementation"})]}),M.jsxs("li",{className:"flex gap-3",children:[M.jsx("span",{className:"text-cyan-400 font-bold",children:"•"}),M.jsx("span",{children:"Combines hardware and software expertise for innovative solutions"})]}),M.jsxs("li",{className:"flex gap-3",children:[M.jsx("span",{className:"text-cyan-400 font-bold",children:"•"}),M.jsx("span",{children:"Open-source components and community-driven development"})]})]})]}),M.jsxs("div",{children:[M.jsx("h2",{className:"text-xl font-bold text-cyan-400 mb-4",children:"Technologies Used"}),M.jsx("div",{className:"flex flex-wrap gap-3",children:o.tags.map(s=>M.jsxs("span",{className:"px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors flex items-center gap-2",children:[M.jsx(hS,{size:14}),s]},s))})]}),M.jsxs("div",{className:"pt-6 border-t border-white/10",children:[M.jsx("h2",{className:"text-xl font-bold text-cyan-400 mb-4",children:"Explore This Project"}),M.jsxs("div",{className:"flex flex-col sm:flex-row gap-4",children:[M.jsxs("a",{href:o.link||"https://github.com/ajenaration",target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all",children:[M.jsx(Hd,{size:20})," View on GitHub"]}),M.jsxs("a",{href:"#",className:"flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all",children:[M.jsx(Fd,{size:20})," Live Demo"]})]})]}),M.jsxs("div",{className:"pt-6 border-t border-white/10",children:[M.jsx("h2",{className:"text-xl font-bold text-cyan-400 mb-4",children:"Impact & Learnings"}),M.jsx("p",{className:"text-gray-300 leading-relaxed",children:"This project demonstrates my ability to bridge the gap between complex technical challenges and elegant solutions. It showcases full-stack expertise, from infrastructure design to user-facing interfaces, all while maintaining a focus on developer experience and accessibility."})]})]})]})]})]}),lA=({post:o,isOpen:t,onClose:i})=>!t||!o?null:M.jsxs("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:i,children:[M.jsx("style",{children:`
        .detail-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .detail-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.2);
          border-radius: 3px;
        }
        .detail-scrollbar::-webkit-scrollbar-thumb {
          background: #22d3ee;
          border-radius: 3px;
          box-shadow: 0 0 8px rgba(34, 211, 238, 0.8);
        }
        .detail-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #06b6d4;
          box-shadow: 0 0 12px rgba(34, 211, 238, 1);
        }
      `}),M.jsxs("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:s=>s.stopPropagation(),children:[M.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),M.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]",children:[M.jsx("button",{onClick:i,className:"absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white",children:M.jsx(Er,{size:24})}),M.jsx("div",{className:"p-8 bg-gradient-to-b from-cyan-500/10 to-transparent border-b border-white/10 flex-shrink-0",children:M.jsxs("div",{className:"space-y-4",children:[M.jsxs("div",{className:"flex flex-wrap gap-4 text-sm text-gray-400",children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx(Iy,{size:16,className:"text-cyan-400"}),o.date]}),M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx(Xy,{size:16,className:"text-cyan-400"}),o.readTime]}),M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx(vS,{size:16,className:"text-cyan-400"}),o.platform]})]}),M.jsx("h1",{className:"text-4xl font-bold leading-tight",children:o.title}),M.jsx("p",{className:"text-lg text-gray-300 leading-relaxed",children:o.excerpt})]})}),M.jsxs("div",{className:"p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1",children:[M.jsxs("section",{className:"space-y-4",children:[M.jsx("h2",{className:"text-2xl font-bold text-cyan-400",children:"Key Insights"}),M.jsxs("div",{className:"space-y-4 text-gray-300 leading-relaxed",children:[M.jsx("p",{children:"This article explores important aspects of modern development and technology trends. Whether you're a seasoned engineer or just starting your journey, there are valuable takeaways here."}),M.jsx("p",{children:"Throughout this piece, we delve into practical applications, real-world challenges, and innovative solutions that can help you stay ahead in the rapidly evolving tech landscape."}),M.jsx("p",{children:"The intersection of technology and human creativity is where the most exciting innovations happen. This article attempts to bridge that gap and provide actionable insights."})]})]}),M.jsxs("section",{className:"space-y-4",children:[M.jsx("h2",{className:"text-2xl font-bold text-cyan-400",children:"Topics Covered"}),M.jsxs("ul",{className:"space-y-3 text-gray-300",children:[M.jsxs("li",{className:"flex gap-3",children:[M.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),M.jsx("span",{children:"Understanding the fundamentals and core concepts"})]}),M.jsxs("li",{className:"flex gap-3",children:[M.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),M.jsx("span",{children:"Practical implementation strategies and best practices"})]}),M.jsxs("li",{className:"flex gap-3",children:[M.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),M.jsx("span",{children:"Real-world case studies and use cases"})]}),M.jsxs("li",{className:"flex gap-3",children:[M.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),M.jsx("span",{children:"Future trends and emerging technologies"})]}),M.jsxs("li",{className:"flex gap-3",children:[M.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),M.jsx("span",{children:"Resources and tools for further learning"})]})]})]}),M.jsxs("section",{className:"space-y-4 p-6 bg-white/5 border border-white/10 rounded-lg",children:[M.jsx("h2",{className:"text-xl font-bold text-cyan-400",children:"Main Takeaway"}),M.jsx("p",{className:"text-gray-300 leading-relaxed",children:"The key to success in technology is continuous learning and adaptation. By understanding these concepts and applying them thoughtfully to your projects, you can build more robust, scalable, and user-friendly solutions."})]}),M.jsx("div",{className:"pt-6 border-t border-white/10",children:M.jsxs("a",{href:o.url||"#",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all",children:[M.jsx(Fd,{size:20}),"Read Full Article on ",o.platform]})})]})]})]})]}),cA=()=>{const{getInitialView:o,navigateTo:t}=Bd(),[i,s]=at.useState(o()),[l,c]=at.useState(!1),[h,d]=at.useState(!1),[m,p]=at.useState(!1),[v,x]=at.useState(null),[S,b]=at.useState(null),[A,E]=at.useState("");at.useEffect(()=>{const z=()=>{s(o())};return window.addEventListener("popstate",z),()=>window.removeEventListener("popstate",z)},[o]);const y=z=>{s(z),t(z)},g=()=>{new Audio(wv).play()};return M.jsxs("div",{className:"min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-cyan-500 selection:text-white",children:[i==="dexd"?M.jsx(K2,{}):M.jsxs(M.Fragment,{children:[M.jsx("div",{className:"fixed inset-0 z-0 pointer-events-none opacity-40",children:M.jsx(Ty,{})}),M.jsxs("div",{className:"relative z-10",children:[M.jsx(bS,{currentView:i,onOpenResume:()=>p(!0)}),i==="home"&&M.jsx(LS,{onOpenAboutModal:()=>c(!0),onOpenProjectDetail:x,onOpenBlogDetail:b}),i==="about"&&M.jsx(US,{onNavigate:y}),i==="work"&&M.jsx(PS,{onOpenProjectDetail:x,onOpenBlogDetail:b}),i==="sponsorship"&&M.jsx(zS,{onNavigate:y}),M.jsx(ES,{})]})]}),M.jsx(aA,{isOpen:l,onClose:()=>c(!1),onOpenTechStack:()=>{c(!1),d(!0)},onPlayNameAudio:g}),M.jsx(sA,{isOpen:h,onClose:()=>{d(!1),c(!0)},terminalInput:A,setTerminalInput:E}),M.jsx(rA,{isOpen:m,onClose:()=>p(!1)}),M.jsx(oA,{project:v,isOpen:!!v,onClose:()=>x(null)}),M.jsx(lA,{post:S,isOpen:!!S,onClose:()=>b(null)})]})};Ey.createRoot(document.getElementById("root")).render(M.jsx(vv.StrictMode,{children:M.jsx(cA,{})}));
