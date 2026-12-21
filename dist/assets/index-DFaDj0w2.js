(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function gv(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var If={exports:{}},Mo={};var Cg;function hy(){if(Cg)return Mo;Cg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:c}}return Mo.Fragment=t,Mo.jsx=i,Mo.jsxs=i,Mo}var Ng;function py(){return Ng||(Ng=1,If.exports=hy()),If.exports}var S=py(),Ff={exports:{}},tt={};var Dg;function my(){if(Dg)return tt;Dg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),y=Symbol.iterator;function b(D){return D===null||typeof D!="object"?null:(D=y&&D[y]||D["@@iterator"],typeof D=="function"?D:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function _(D,F,H){this.props=D,this.context=F,this.refs=M,this.updater=H||w}_.prototype.isReactComponent={},_.prototype.setState=function(D,F){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,F,"setState")},_.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function z(){}z.prototype=_.prototype;function R(D,F,H){this.props=D,this.context=F,this.refs=M,this.updater=H||w}var P=R.prototype=new z;P.constructor=R,T(P,_.prototype),P.isPureReactComponent=!0;var q=Array.isArray;function k(){}var B={H:null,A:null,T:null,S:null},ge=Object.prototype.hasOwnProperty;function N(D,F,H){var Y=H.ref;return{$$typeof:o,type:D,key:F,ref:Y!==void 0?Y:null,props:H}}function U(D,F){return N(D.type,F,D.props)}function fe(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function he(D){var F={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(H){return F[H]})}var Me=/\/+/g;function j(D,F){return typeof D=="object"&&D!==null&&D.key!=null?he(""+D.key):F.toString(36)}function ne(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(k,k):(D.status="pending",D.then(function(F){D.status==="pending"&&(D.status="fulfilled",D.value=F)},function(F){D.status==="pending"&&(D.status="rejected",D.reason=F)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function O(D,F,H,Y,ue){var Se=typeof D;(Se==="undefined"||Se==="boolean")&&(D=null);var be=!1;if(D===null)be=!0;else switch(Se){case"bigint":case"string":case"number":be=!0;break;case"object":switch(D.$$typeof){case o:case t:be=!0;break;case g:return be=D._init,O(be(D._payload),F,H,Y,ue)}}if(be)return ue=ue(D),be=Y===""?"."+j(D,0):Y,q(ue)?(H="",be!=null&&(H=be.replace(Me,"$&/")+"/"),O(ue,F,H,"",function(We){return We})):ue!=null&&(fe(ue)&&(ue=U(ue,H+(ue.key==null||D&&D.key===ue.key?"":(""+ue.key).replace(Me,"$&/")+"/")+be)),F.push(ue)),1;be=0;var Fe=Y===""?".":Y+":";if(q(D))for(var Oe=0;Oe<D.length;Oe++)Y=D[Oe],Se=Fe+j(Y,Oe),be+=O(Y,F,H,Se,ue);else if(Oe=b(D),typeof Oe=="function")for(D=Oe.call(D),Oe=0;!(Y=D.next()).done;)Y=Y.value,Se=Fe+j(Y,Oe++),be+=O(Y,F,H,Se,ue);else if(Se==="object"){if(typeof D.then=="function")return O(ne(D),F,H,Y,ue);throw F=String(D),Error("Objects are not valid as a React child (found: "+(F==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":F)+"). If you meant to render a collection of children, use an array instead.")}return be}function W(D,F,H){if(D==null)return D;var Y=[],ue=0;return O(D,Y,"","",function(Se){return F.call(H,Se,ue++)}),Y}function J(D){if(D._status===-1){var F=D._result;F=F(),F.then(function(H){(D._status===0||D._status===-1)&&(D._status=1,D._result=H)},function(H){(D._status===0||D._status===-1)&&(D._status=2,D._result=H)}),D._status===-1&&(D._status=0,D._result=F)}if(D._status===1)return D._result.default;throw D._result}var $=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var F=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(F))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)},ce={map:W,forEach:function(D,F,H){W(D,function(){F.apply(this,arguments)},H)},count:function(D){var F=0;return W(D,function(){F++}),F},toArray:function(D){return W(D,function(F){return F})||[]},only:function(D){if(!fe(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return tt.Activity=x,tt.Children=ce,tt.Component=_,tt.Fragment=i,tt.Profiler=l,tt.PureComponent=R,tt.StrictMode=r,tt.Suspense=m,tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,tt.__COMPILER_RUNTIME={__proto__:null,c:function(D){return B.H.useMemoCache(D)}},tt.cache=function(D){return function(){return D.apply(null,arguments)}},tt.cacheSignal=function(){return null},tt.cloneElement=function(D,F,H){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var Y=T({},D.props),ue=D.key;if(F!=null)for(Se in F.key!==void 0&&(ue=""+F.key),F)!ge.call(F,Se)||Se==="key"||Se==="__self"||Se==="__source"||Se==="ref"&&F.ref===void 0||(Y[Se]=F[Se]);var Se=arguments.length-2;if(Se===1)Y.children=H;else if(1<Se){for(var be=Array(Se),Fe=0;Fe<Se;Fe++)be[Fe]=arguments[Fe+2];Y.children=be}return N(D.type,ue,Y)},tt.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:c,_context:D},D},tt.createElement=function(D,F,H){var Y,ue={},Se=null;if(F!=null)for(Y in F.key!==void 0&&(Se=""+F.key),F)ge.call(F,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(ue[Y]=F[Y]);var be=arguments.length-2;if(be===1)ue.children=H;else if(1<be){for(var Fe=Array(be),Oe=0;Oe<be;Oe++)Fe[Oe]=arguments[Oe+2];ue.children=Fe}if(D&&D.defaultProps)for(Y in be=D.defaultProps,be)ue[Y]===void 0&&(ue[Y]=be[Y]);return N(D,Se,ue)},tt.createRef=function(){return{current:null}},tt.forwardRef=function(D){return{$$typeof:d,render:D}},tt.isValidElement=fe,tt.lazy=function(D){return{$$typeof:g,_payload:{_status:-1,_result:D},_init:J}},tt.memo=function(D,F){return{$$typeof:p,type:D,compare:F===void 0?null:F}},tt.startTransition=function(D){var F=B.T,H={};B.T=H;try{var Y=D(),ue=B.S;ue!==null&&ue(H,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(k,$)}catch(Se){$(Se)}finally{F!==null&&H.types!==null&&(F.types=H.types),B.T=F}},tt.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},tt.use=function(D){return B.H.use(D)},tt.useActionState=function(D,F,H){return B.H.useActionState(D,F,H)},tt.useCallback=function(D,F){return B.H.useCallback(D,F)},tt.useContext=function(D){return B.H.useContext(D)},tt.useDebugValue=function(){},tt.useDeferredValue=function(D,F){return B.H.useDeferredValue(D,F)},tt.useEffect=function(D,F){return B.H.useEffect(D,F)},tt.useEffectEvent=function(D){return B.H.useEffectEvent(D)},tt.useId=function(){return B.H.useId()},tt.useImperativeHandle=function(D,F,H){return B.H.useImperativeHandle(D,F,H)},tt.useInsertionEffect=function(D,F){return B.H.useInsertionEffect(D,F)},tt.useLayoutEffect=function(D,F){return B.H.useLayoutEffect(D,F)},tt.useMemo=function(D,F){return B.H.useMemo(D,F)},tt.useOptimistic=function(D,F){return B.H.useOptimistic(D,F)},tt.useReducer=function(D,F,H){return B.H.useReducer(D,F,H)},tt.useRef=function(D){return B.H.useRef(D)},tt.useState=function(D){return B.H.useState(D)},tt.useSyncExternalStore=function(D,F,H){return B.H.useSyncExternalStore(D,F,H)},tt.useTransition=function(){return B.H.useTransition()},tt.version="19.2.4",tt}var Lg;function zd(){return Lg||(Lg=1,Ff.exports=my()),Ff.exports}var at=zd();const vv=gv(at);var Hf={exports:{}},bo={},Gf={exports:{}},Vf={};var Ug;function gy(){return Ug||(Ug=1,(function(o){function t(O,W){var J=O.length;O.push(W);e:for(;0<J;){var $=J-1>>>1,ce=O[$];if(0<l(ce,W))O[$]=W,O[J]=ce,J=$;else break e}}function i(O){return O.length===0?null:O[0]}function r(O){if(O.length===0)return null;var W=O[0],J=O.pop();if(J!==W){O[0]=J;e:for(var $=0,ce=O.length,D=ce>>>1;$<D;){var F=2*($+1)-1,H=O[F],Y=F+1,ue=O[Y];if(0>l(H,J))Y<ce&&0>l(ue,H)?(O[$]=ue,O[Y]=J,$=Y):(O[$]=H,O[F]=J,$=F);else if(Y<ce&&0>l(ue,J))O[$]=ue,O[Y]=J,$=Y;else break e}}return W}function l(O,W){var J=O.sortIndex-W.sortIndex;return J!==0?J:O.id-W.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],g=1,x=null,y=3,b=!1,w=!1,T=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function P(O){for(var W=i(p);W!==null;){if(W.callback===null)r(p);else if(W.startTime<=O)r(p),W.sortIndex=W.expirationTime,t(m,W);else break;W=i(p)}}function q(O){if(T=!1,P(O),!w)if(i(m)!==null)w=!0,k||(k=!0,he());else{var W=i(p);W!==null&&ne(q,W.startTime-O)}}var k=!1,B=-1,ge=5,N=-1;function U(){return M?!0:!(o.unstable_now()-N<ge)}function fe(){if(M=!1,k){var O=o.unstable_now();N=O;var W=!0;try{e:{w=!1,T&&(T=!1,z(B),B=-1),b=!0;var J=y;try{t:{for(P(O),x=i(m);x!==null&&!(x.expirationTime>O&&U());){var $=x.callback;if(typeof $=="function"){x.callback=null,y=x.priorityLevel;var ce=$(x.expirationTime<=O);if(O=o.unstable_now(),typeof ce=="function"){x.callback=ce,P(O),W=!0;break t}x===i(m)&&r(m),P(O)}else r(m);x=i(m)}if(x!==null)W=!0;else{var D=i(p);D!==null&&ne(q,D.startTime-O),W=!1}}break e}finally{x=null,y=J,b=!1}W=void 0}}finally{W?he():k=!1}}}var he;if(typeof R=="function")he=function(){R(fe)};else if(typeof MessageChannel<"u"){var Me=new MessageChannel,j=Me.port2;Me.port1.onmessage=fe,he=function(){j.postMessage(null)}}else he=function(){_(fe,0)};function ne(O,W){B=_(function(){O(o.unstable_now())},W)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(O){O.callback=null},o.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ge=0<O?Math.floor(1e3/O):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(O){switch(y){case 1:case 2:case 3:var W=3;break;default:W=y}var J=y;y=W;try{return O()}finally{y=J}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(O,W){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var J=y;y=O;try{return W()}finally{y=J}},o.unstable_scheduleCallback=function(O,W,J){var $=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?$+J:$):J=$,O){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=J+ce,O={id:g++,callback:W,priorityLevel:O,startTime:J,expirationTime:ce,sortIndex:-1},J>$?(O.sortIndex=J,t(p,O),i(m)===null&&O===i(p)&&(T?(z(B),B=-1):T=!0,ne(q,J-$))):(O.sortIndex=ce,t(m,O),w||b||(w=!0,k||(k=!0,he()))),O},o.unstable_shouldYield=U,o.unstable_wrapCallback=function(O){var W=y;return function(){var J=y;y=W;try{return O.apply(this,arguments)}finally{y=J}}}})(Vf)),Vf}var Og;function vy(){return Og||(Og=1,Gf.exports=gy()),Gf.exports}var kf={exports:{}},En={};var zg;function _y(){if(zg)return En;zg=1;var o=zd();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,g){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:""+x,children:m,containerInfo:p,implementation:g}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return En.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,En.createPortal=function(m,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,g)},En.flushSync=function(m){var p=h.T,g=r.p;try{if(h.T=null,r.p=2,m)return m()}finally{h.T=p,r.p=g,r.d.f()}},En.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(m,p))},En.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},En.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var g=p.as,x=d(g,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,b=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?r.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:x,integrity:y,fetchPriority:b}):g==="script"&&r.d.X(m,{crossOrigin:x,integrity:y,fetchPriority:b,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},En.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=d(p.as,p.crossOrigin);r.d.M(m,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(m)},En.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,x=d(g,p.crossOrigin);r.d.L(m,g,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},En.preloadModule=function(m,p){if(typeof m=="string")if(p){var g=d(p.as,p.crossOrigin);r.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(m)},En.requestFormReset=function(m){r.d.r(m)},En.unstable_batchedUpdates=function(m,p){return m(p)},En.useFormState=function(m,p,g){return h.H.useFormState(m,p,g)},En.useFormStatus=function(){return h.H.useHostTransitionStatus()},En.version="19.2.4",En}var Pg;function xy(){if(Pg)return kf.exports;Pg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),kf.exports=_y(),kf.exports}var Bg;function yy(){if(Bg)return bo;Bg=1;var o=vy(),t=zd(),i=xy();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(r(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),e;if(f===s)return m(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var v=!1,E=u.child;E;){if(E===a){v=!0,a=u,s=f;break}if(E===s){v=!0,s=u,a=f;break}E=E.sibling}if(!v){for(E=f.child;E;){if(E===a){v=!0,a=f,s=u;break}if(E===s){v=!0,s=f,a=u;break}E=E.sibling}if(!v)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var x=Object.assign,y=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),R=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),k=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),U=Symbol.for("react.memo_cache_sentinel"),fe=Symbol.iterator;function he(e){return e===null||typeof e!="object"?null:(e=fe&&e[fe]||e["@@iterator"],typeof e=="function"?e:null)}var Me=Symbol.for("react.client.reference");function j(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Me?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case _:return"Profiler";case M:return"StrictMode";case q:return"Suspense";case k:return"SuspenseList";case N:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case w:return"Portal";case R:return e.displayName||"Context";case z:return(e._context.displayName||"Context")+".Consumer";case P:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return n=e.displayName||null,n!==null?n:j(e.type)||"Memo";case ge:n=e._payload,e=e._init;try{return j(e(n))}catch{}}return null}var ne=Array.isArray,O=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J={pending:!1,data:null,method:null,action:null},$=[],ce=-1;function D(e){return{current:e}}function F(e){0>ce||(e.current=$[ce],$[ce]=null,ce--)}function H(e,n){ce++,$[ce]=e.current,e.current=n}var Y=D(null),ue=D(null),Se=D(null),be=D(null);function Fe(e,n){switch(H(Se,n),H(ue,e),H(Y,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Jm(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Jm(n),e=$m(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}F(Y),H(Y,e)}function Oe(){F(Y),F(ue),F(Se)}function We(e){e.memoizedState!==null&&H(be,e);var n=Y.current,a=$m(n,e.type);n!==a&&(H(ue,e),H(Y,a))}function ft(e){ue.current===e&&(F(Y),F(ue)),be.current===e&&(F(be),_o._currentValue=J)}var ie,dn;function He(e){if(ie===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ie=n&&n[1]||"",dn=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ie+e+dn}var Je=!1;function Be(e,n){if(!e||Je)return"";Je=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var me=function(){throw Error()};if(Object.defineProperty(me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(me,[])}catch(le){var te=le}Reflect.construct(e,[],me)}else{try{me.call()}catch(le){te=le}e.call(me.prototype)}}else{try{throw Error()}catch(le){te=le}(me=e())&&typeof me.catch=="function"&&me.catch(function(){})}}catch(le){if(le&&te&&typeof le.stack=="string")return[le.stack,te.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),v=f[0],E=f[1];if(v&&E){var I=v.split(`
`),Q=E.split(`
`);for(u=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(s===I.length||u===Q.length)for(s=I.length-1,u=Q.length-1;1<=s&&0<=u&&I[s]!==Q[u];)u--;for(;1<=s&&0<=u;s--,u--)if(I[s]!==Q[u]){if(s!==1||u!==1)do if(s--,u--,0>u||I[s]!==Q[u]){var de=`
`+I[s].replace(" at new "," at ");return e.displayName&&de.includes("<anonymous>")&&(de=de.replace("<anonymous>",e.displayName)),de}while(1<=s&&0<=u);break}}}finally{Je=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?He(a):""}function Ft(e,n){switch(e.tag){case 26:case 27:case 5:return He(e.type);case 16:return He("Lazy");case 13:return e.child!==n&&n!==null?He("Suspense Fallback"):He("Suspense");case 19:return He("SuspenseList");case 0:case 15:return Be(e.type,!1);case 11:return Be(e.type.render,!1);case 1:return Be(e.type,!0);case 31:return He("Activity");default:return""}}function nt(e){try{var n="",a=null;do n+=Ft(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var L=Object.prototype.hasOwnProperty,A=o.unstable_scheduleCallback,re=o.unstable_cancelCallback,ye=o.unstable_shouldYield,xe=o.unstable_requestPaint,ve=o.unstable_now,Ge=o.unstable_getCurrentPriorityLevel,Re=o.unstable_ImmediatePriority,Ue=o.unstable_UserBlockingPriority,qe=o.unstable_NormalPriority,rt=o.unstable_LowPriority,_e=o.unstable_IdlePriority,Et=o.log,ut=o.unstable_setDisableYieldValue,Qe=null,De=null;function Ne(e){if(typeof Et=="function"&&ut(e),De&&typeof De.setStrictMode=="function")try{De.setStrictMode(Qe,e)}catch{}}var je=Math.clz32?Math.clz32:ot,yt=Math.log,kt=Math.LN2;function ot(e){return e>>>=0,e===0?32:31-(yt(e)/kt|0)|0}var Ee=256,G=262144,we=4194304;function Te(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ze(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var u=0,f=e.suspendedLanes,v=e.pingedLanes;e=e.warmLanes;var E=s&134217727;return E!==0?(s=E&~f,s!==0?u=Te(s):(v&=E,v!==0?u=Te(v):a||(a=E&~e,a!==0&&(u=Te(a))))):(E=s&~f,E!==0?u=Te(E):v!==0?u=Te(v):a||(a=s&~e,a!==0&&(u=Te(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ve(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ct(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tt(){var e=we;return we<<=1,(we&62914560)===0&&(we=4194304),e}function Wt(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Zt(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Nt(e,n,a,s,u,f){var v=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var E=e.entanglements,I=e.expirationTimes,Q=e.hiddenUpdates;for(a=v&~a;0<a;){var de=31-je(a),me=1<<de;E[de]=0,I[de]=-1;var te=Q[de];if(te!==null)for(Q[de]=null,de=0;de<te.length;de++){var le=te[de];le!==null&&(le.lane&=-536870913)}a&=~me}s!==0&&hn(e,s,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(v&~n))}function hn(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-je(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function Vn(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-je(a),u=1<<s;u&n|e[s]&n&&(e[s]|=n),a&=~u}}function ws(e,n){var a=n&-n;return a=(a&42)!==0?1:Rs(a),(a&(e.suspendedLanes|n))!==0?0:a}function Rs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function na(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Cs(){var e=W.p;return e!==0?e:(e=window.event,e===void 0?32:Mg(e.type))}function ka(e,n){var a=W.p;try{return W.p=e,n()}finally{W.p=a}}var hi=Math.random().toString(36).slice(2),$t="__reactFiber$"+hi,Mn="__reactProps$"+hi,ia="__reactContainer$"+hi,Ns="__reactEvents$"+hi,C="__reactListeners$"+hi,Z="__reactHandles$"+hi,se="__reactResources$"+hi,oe="__reactMarker$"+hi;function ae(e){delete e[$t],delete e[Mn],delete e[Ns],delete e[C],delete e[Z]}function Ce(e){var n=e[$t];if(n)return n;for(var a=e.parentNode;a;){if(n=a[ia]||a[$t]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=sg(e);e!==null;){if(a=e[$t])return a;e=sg(e)}return n}e=a,a=e.parentNode}return null}function ze(e){if(e=e[$t]||e[ia]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Xe(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function Ye(e){var n=e[se];return n||(n=e[se]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ie(e){e[oe]=!0}var $e=new Set,et={};function At(e,n){en(e,n),en(e+"Capture",n)}function en(e,n){for(et[e]=n,e=0;e<n.length;e++)$e.add(n[e])}var tn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ei={},It={};function lt(e){return L.call(It,e)?!0:L.call(ei,e)?!1:tn.test(e)?It[e]=!0:(ei[e]=!0,!1)}function aa(e,n,a){if(lt(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Pt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function gn(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+s)}}function wn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ra(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ds(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function nn(e){if(!e._valueTracker){var n=ra(e)?"checked":"value";e._valueTracker=Ds(e,n,""+e[n])}}function bi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=ra(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}function sa(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Ln=/[\n"\\]/g;function bn(e){return e.replace(Ln,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ls(e,n,a,s,u,f,v,E){e.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.type=v:e.removeAttribute("type"),n!=null?v==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+wn(n)):e.value!==""+wn(n)&&(e.value=""+wn(n)):v!=="submit"&&v!=="reset"||e.removeAttribute("value"),n!=null?Lc(e,v,wn(n)):a!=null?Lc(e,v,wn(a)):s!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.name=""+wn(E):e.removeAttribute("name")}function Us(e,n,a,s,u,f,v,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){nn(e);return}a=a!=null?""+wn(a):"",n=n!=null?""+wn(n):a,E||n===e.value||(e.value=n),e.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=E?e.checked:!!s,e.defaultChecked=!!s,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(e.name=v),nn(e)}function Lc(e,n,a){n==="number"&&sa(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Sr(e,n,a,s){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&s&&(e[a].defaultSelected=!0)}else{for(a=""+wn(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,s&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function qd(e,n,a){if(n!=null&&(n=""+wn(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+wn(a):""}function Yd(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(ne(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=wn(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),nn(e)}function Mr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var l_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Zd(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||l_.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Kd(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&Zd(e,u,s)}else for(var f in n)n.hasOwnProperty(f)&&Zd(e,f,n[f])}function Uc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var c_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),u_=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fo(e){return u_.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ci(){}var Oc=null;function zc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var br=null,Er=null;function Qd(e){var n=ze(e);if(n&&(e=n.stateNode)){var a=e[Mn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Ls(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var u=s[Mn]||null;if(!u)throw Error(r(90));Ls(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&bi(s)}break e;case"textarea":qd(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Sr(e,!!a.multiple,n,!1)}}}var Pc=!1;function Jd(e,n,a){if(Pc)return e(n,a);Pc=!0;try{var s=e(n);return s}finally{if(Pc=!1,(br!==null||Er!==null)&&(Al(),br&&(n=br,e=Er,Er=br=null,Qd(n),e)))for(n=0;n<e.length;n++)Qd(e[n])}}function Os(e,n){var a=e.stateNode;if(a===null)return null;var s=a[Mn]||null;if(s===null)return null;a=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Ni=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bc=!1;if(Ni)try{var zs={};Object.defineProperty(zs,"passive",{get:function(){Bc=!0}}),window.addEventListener("test",zs,zs),window.removeEventListener("test",zs,zs)}catch{Bc=!1}var oa=null,Ic=null,Ho=null;function $d(){if(Ho)return Ho;var e,n=Ic,a=n.length,s,u="value"in oa?oa.value:oa.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var v=a-e;for(s=1;s<=v&&n[a-s]===u[f-s];s++);return Ho=u.slice(e,1<s?1-s:void 0)}function Go(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Vo(){return!0}function eh(){return!1}function Un(e){function n(a,s,u,f,v){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var E in e)e.hasOwnProperty(E)&&(a=e[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Vo:eh,this.isPropagationStopped=eh,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vo)},persist:function(){},isPersistent:Vo}),n}var ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ko=Un(ja),Ps=x({},ja,{view:0,detail:0}),f_=Un(Ps),Fc,Hc,Bs,jo=x({},Ps,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Bs&&(Bs&&e.type==="mousemove"?(Fc=e.screenX-Bs.screenX,Hc=e.screenY-Bs.screenY):Hc=Fc=0,Bs=e),Fc)},movementY:function(e){return"movementY"in e?e.movementY:Hc}}),th=Un(jo),d_=x({},jo,{dataTransfer:0}),h_=Un(d_),p_=x({},Ps,{relatedTarget:0}),Gc=Un(p_),m_=x({},ja,{animationName:0,elapsedTime:0,pseudoElement:0}),g_=Un(m_),v_=x({},ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),__=Un(v_),x_=x({},ja,{data:0}),nh=Un(x_),y_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},S_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},M_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function b_(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=M_[e])?!!n[e]:!1}function Vc(){return b_}var E_=x({},Ps,{key:function(e){if(e.key){var n=y_[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Go(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?S_[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vc,charCode:function(e){return e.type==="keypress"?Go(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Go(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),T_=Un(E_),A_=x({},jo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ih=Un(A_),w_=x({},Ps,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vc}),R_=Un(w_),C_=x({},ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),N_=Un(C_),D_=x({},jo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),L_=Un(D_),U_=x({},ja,{newState:0,oldState:0}),O_=Un(U_),z_=[9,13,27,32],kc=Ni&&"CompositionEvent"in window,Is=null;Ni&&"documentMode"in document&&(Is=document.documentMode);var P_=Ni&&"TextEvent"in window&&!Is,ah=Ni&&(!kc||Is&&8<Is&&11>=Is),rh=" ",sh=!1;function oh(e,n){switch(e){case"keyup":return z_.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Tr=!1;function B_(e,n){switch(e){case"compositionend":return lh(n);case"keypress":return n.which!==32?null:(sh=!0,rh);case"textInput":return e=n.data,e===rh&&sh?null:e;default:return null}}function I_(e,n){if(Tr)return e==="compositionend"||!kc&&oh(e,n)?(e=$d(),Ho=Ic=oa=null,Tr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ah&&n.locale!=="ko"?null:n.data;default:return null}}var F_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ch(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!F_[e.type]:n==="textarea"}function uh(e,n,a,s){br?Er?Er.push(s):Er=[s]:br=s,n=Ul(n,"onChange"),0<n.length&&(a=new ko("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var Fs=null,Hs=null;function H_(e){Wm(e,0)}function Xo(e){var n=Xe(e);if(bi(n))return e}function fh(e,n){if(e==="change")return n}var dh=!1;if(Ni){var jc;if(Ni){var Xc="oninput"in document;if(!Xc){var hh=document.createElement("div");hh.setAttribute("oninput","return;"),Xc=typeof hh.oninput=="function"}jc=Xc}else jc=!1;dh=jc&&(!document.documentMode||9<document.documentMode)}function ph(){Fs&&(Fs.detachEvent("onpropertychange",mh),Hs=Fs=null)}function mh(e){if(e.propertyName==="value"&&Xo(Hs)){var n=[];uh(n,Hs,e,zc(e)),Jd(H_,n)}}function G_(e,n,a){e==="focusin"?(ph(),Fs=n,Hs=a,Fs.attachEvent("onpropertychange",mh)):e==="focusout"&&ph()}function V_(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Xo(Hs)}function k_(e,n){if(e==="click")return Xo(n)}function j_(e,n){if(e==="input"||e==="change")return Xo(n)}function X_(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var kn=typeof Object.is=="function"?Object.is:X_;function Gs(e,n){if(kn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!L.call(n,u)||!kn(e[u],n[u]))return!1}return!0}function gh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vh(e,n){var a=gh(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=gh(a)}}function _h(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?_h(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function xh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=sa(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=sa(e.document)}return n}function Wc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var W_=Ni&&"documentMode"in document&&11>=document.documentMode,Ar=null,qc=null,Vs=null,Yc=!1;function yh(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Yc||Ar==null||Ar!==sa(s)||(s=Ar,"selectionStart"in s&&Wc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Vs&&Gs(Vs,s)||(Vs=s,s=Ul(qc,"onSelect"),0<s.length&&(n=new ko("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=Ar)))}function Xa(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var wr={animationend:Xa("Animation","AnimationEnd"),animationiteration:Xa("Animation","AnimationIteration"),animationstart:Xa("Animation","AnimationStart"),transitionrun:Xa("Transition","TransitionRun"),transitionstart:Xa("Transition","TransitionStart"),transitioncancel:Xa("Transition","TransitionCancel"),transitionend:Xa("Transition","TransitionEnd")},Zc={},Sh={};Ni&&(Sh=document.createElement("div").style,"AnimationEvent"in window||(delete wr.animationend.animation,delete wr.animationiteration.animation,delete wr.animationstart.animation),"TransitionEvent"in window||delete wr.transitionend.transition);function Wa(e){if(Zc[e])return Zc[e];if(!wr[e])return e;var n=wr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Sh)return Zc[e]=n[a];return e}var Mh=Wa("animationend"),bh=Wa("animationiteration"),Eh=Wa("animationstart"),q_=Wa("transitionrun"),Y_=Wa("transitionstart"),Z_=Wa("transitioncancel"),Th=Wa("transitionend"),Ah=new Map,Kc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Kc.push("scrollEnd");function pi(e,n){Ah.set(e,n),At(n,[e])}var Wo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ti=[],Rr=0,Qc=0;function qo(){for(var e=Rr,n=Qc=Rr=0;n<e;){var a=ti[n];ti[n++]=null;var s=ti[n];ti[n++]=null;var u=ti[n];ti[n++]=null;var f=ti[n];if(ti[n++]=null,s!==null&&u!==null){var v=s.pending;v===null?u.next=u:(u.next=v.next,v.next=u),s.pending=u}f!==0&&wh(a,u,f)}}function Yo(e,n,a,s){ti[Rr++]=e,ti[Rr++]=n,ti[Rr++]=a,ti[Rr++]=s,Qc|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function Jc(e,n,a,s){return Yo(e,n,a,s),Zo(e)}function qa(e,n){return Yo(e,null,null,n),Zo(e)}function wh(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-je(a),e=f.hiddenUpdates,s=e[u],s===null?e[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function Zo(e){if(50<uo)throw uo=0,lf=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Cr={};function K_(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(e,n,a,s){return new K_(e,n,a,s)}function $c(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Di(e,n){var a=e.alternate;return a===null?(a=jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Rh(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ko(e,n,a,s,u,f){var v=0;if(s=e,typeof e=="function")$c(e)&&(v=1);else if(typeof e=="string")v=ty(e,a,Y.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case N:return e=jn(31,a,n,u),e.elementType=N,e.lanes=f,e;case T:return Ya(a.children,u,f,n);case M:v=8,u|=24;break;case _:return e=jn(12,a,n,u|2),e.elementType=_,e.lanes=f,e;case q:return e=jn(13,a,n,u),e.elementType=q,e.lanes=f,e;case k:return e=jn(19,a,n,u),e.elementType=k,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case R:v=10;break e;case z:v=9;break e;case P:v=11;break e;case B:v=14;break e;case ge:v=16,s=null;break e}v=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=jn(v,a,n,u),n.elementType=e,n.type=s,n.lanes=f,n}function Ya(e,n,a,s){return e=jn(7,e,s,n),e.lanes=a,e}function eu(e,n,a){return e=jn(6,e,null,n),e.lanes=a,e}function Ch(e){var n=jn(18,null,null,0);return n.stateNode=e,n}function tu(e,n,a){return n=jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Nh=new WeakMap;function ni(e,n){if(typeof e=="object"&&e!==null){var a=Nh.get(e);return a!==void 0?a:(n={value:e,source:n,stack:nt(n)},Nh.set(e,n),n)}return{value:e,source:n,stack:nt(n)}}var Nr=[],Dr=0,Qo=null,ks=0,ii=[],ai=0,la=null,Ei=1,Ti="";function Li(e,n){Nr[Dr++]=ks,Nr[Dr++]=Qo,Qo=e,ks=n}function Dh(e,n,a){ii[ai++]=Ei,ii[ai++]=Ti,ii[ai++]=la,la=e;var s=Ei;e=Ti;var u=32-je(s)-1;s&=~(1<<u),a+=1;var f=32-je(n)+u;if(30<f){var v=u-u%5;f=(s&(1<<v)-1).toString(32),s>>=v,u-=v,Ei=1<<32-je(n)+u|a<<u|s,Ti=f+e}else Ei=1<<f|a<<u|s,Ti=e}function nu(e){e.return!==null&&(Li(e,1),Dh(e,1,0))}function iu(e){for(;e===Qo;)Qo=Nr[--Dr],Nr[Dr]=null,ks=Nr[--Dr],Nr[Dr]=null;for(;e===la;)la=ii[--ai],ii[ai]=null,Ti=ii[--ai],ii[ai]=null,Ei=ii[--ai],ii[ai]=null}function Lh(e,n){ii[ai++]=Ei,ii[ai++]=Ti,ii[ai++]=la,Ei=n.id,Ti=n.overflow,la=e}var vn=null,Ht=null,vt=!1,ca=null,ri=!1,au=Error(r(519));function ua(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw js(ni(n,e)),au}function Uh(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[$t]=e,n[Mn]=s,a){case"dialog":pt("cancel",n),pt("close",n);break;case"iframe":case"object":case"embed":pt("load",n);break;case"video":case"audio":for(a=0;a<ho.length;a++)pt(ho[a],n);break;case"source":pt("error",n);break;case"img":case"image":case"link":pt("error",n),pt("load",n);break;case"details":pt("toggle",n);break;case"input":pt("invalid",n),Us(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":pt("invalid",n);break;case"textarea":pt("invalid",n),Yd(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Km(n.textContent,a)?(s.popover!=null&&(pt("beforetoggle",n),pt("toggle",n)),s.onScroll!=null&&pt("scroll",n),s.onScrollEnd!=null&&pt("scrollend",n),s.onClick!=null&&(n.onclick=Ci),n=!0):n=!1,n||ua(e,!0)}function Oh(e){for(vn=e.return;vn;)switch(vn.tag){case 5:case 31:case 13:ri=!1;return;case 27:case 3:ri=!0;return;default:vn=vn.return}}function Lr(e){if(e!==vn)return!1;if(!vt)return Oh(e),vt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||bf(e.type,e.memoizedProps)),a=!a),a&&Ht&&ua(e),Oh(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ht=rg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ht=rg(e)}else n===27?(n=Ht,Ea(e.type)?(e=Rf,Rf=null,Ht=e):Ht=n):Ht=vn?oi(e.stateNode.nextSibling):null;return!0}function Za(){Ht=vn=null,vt=!1}function ru(){var e=ca;return e!==null&&(Bn===null?Bn=e:Bn.push.apply(Bn,e),ca=null),e}function js(e){ca===null?ca=[e]:ca.push(e)}var su=D(null),Ka=null,Ui=null;function fa(e,n,a){H(su,n._currentValue),n._currentValue=a}function Oi(e){e._currentValue=su.current,F(su)}function ou(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function lu(e,n,a,s){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;e:for(;f!==null;){var E=f;f=u;for(var I=0;I<n.length;I++)if(E.context===n[I]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),ou(f.return,a,e),s||(v=null);break e}f=E.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(r(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),ou(v,a,e),v=null}else v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===e){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function Ur(e,n,a,s){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(r(387));if(v=v.memoizedProps,v!==null){var E=u.type;kn(u.pendingProps.value,v.value)||(e!==null?e.push(E):e=[E])}}else if(u===be.current){if(v=u.alternate,v===null)throw Error(r(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(_o):e=[_o])}u=u.return}e!==null&&lu(n,e,a,s),n.flags|=262144}function Jo(e){for(e=e.firstContext;e!==null;){if(!kn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Qa(e){Ka=e,Ui=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _n(e){return zh(Ka,e)}function $o(e,n){return Ka===null&&Qa(e),zh(e,n)}function zh(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ui===null){if(e===null)throw Error(r(308));Ui=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ui=Ui.next=n;return a}var Q_=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},J_=o.unstable_scheduleCallback,$_=o.unstable_NormalPriority,an={$$typeof:R,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cu(){return{controller:new Q_,data:new Map,refCount:0}}function Xs(e){e.refCount--,e.refCount===0&&J_($_,function(){e.controller.abort()})}var Ws=null,uu=0,Or=0,zr=null;function ex(e,n){if(Ws===null){var a=Ws=[];uu=0,Or=pf(),zr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return uu++,n.then(Ph,Ph),n}function Ph(){if(--uu===0&&Ws!==null){zr!==null&&(zr.status="fulfilled");var e=Ws;Ws=null,Or=0,zr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function tx(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Bh=O.S;O.S=function(e,n){ym=ve(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ex(e,n),Bh!==null&&Bh(e,n)};var Ja=D(null);function fu(){var e=Ja.current;return e!==null?e:Bt.pooledCache}function el(e,n){n===null?H(Ja,Ja.current):H(Ja,n.pool)}function Ih(){var e=fu();return e===null?null:{parent:an._currentValue,pool:e}}var Pr=Error(r(460)),du=Error(r(474)),tl=Error(r(542)),nl={then:function(){}};function Fh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Hh(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Ci,Ci),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e;default:if(typeof n.status=="string")n.then(Ci,Ci);else{if(e=Bt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e}throw er=n,Pr}}function $a(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(er=a,Pr):a}}var er=null;function Gh(){if(er===null)throw Error(r(459));var e=er;return er=null,e}function Vh(e){if(e===Pr||e===tl)throw Error(r(483))}var Br=null,qs=0;function il(e){var n=qs;return qs+=1,Br===null&&(Br=[]),Hh(Br,e,n)}function Ys(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function al(e,n){throw n.$$typeof===y?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function kh(e){function n(X,V){if(e){var K=X.deletions;K===null?(X.deletions=[V],X.flags|=16):K.push(V)}}function a(X,V){if(!e)return null;for(;V!==null;)n(X,V),V=V.sibling;return null}function s(X){for(var V=new Map;X!==null;)X.key!==null?V.set(X.key,X):V.set(X.index,X),X=X.sibling;return V}function u(X,V){return X=Di(X,V),X.index=0,X.sibling=null,X}function f(X,V,K){return X.index=K,e?(K=X.alternate,K!==null?(K=K.index,K<V?(X.flags|=67108866,V):K):(X.flags|=67108866,V)):(X.flags|=1048576,V)}function v(X){return e&&X.alternate===null&&(X.flags|=67108866),X}function E(X,V,K,pe){return V===null||V.tag!==6?(V=eu(K,X.mode,pe),V.return=X,V):(V=u(V,K),V.return=X,V)}function I(X,V,K,pe){var ke=K.type;return ke===T?de(X,V,K.props.children,pe,K.key):V!==null&&(V.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===ge&&$a(ke)===V.type)?(V=u(V,K.props),Ys(V,K),V.return=X,V):(V=Ko(K.type,K.key,K.props,null,X.mode,pe),Ys(V,K),V.return=X,V)}function Q(X,V,K,pe){return V===null||V.tag!==4||V.stateNode.containerInfo!==K.containerInfo||V.stateNode.implementation!==K.implementation?(V=tu(K,X.mode,pe),V.return=X,V):(V=u(V,K.children||[]),V.return=X,V)}function de(X,V,K,pe,ke){return V===null||V.tag!==7?(V=Ya(K,X.mode,pe,ke),V.return=X,V):(V=u(V,K),V.return=X,V)}function me(X,V,K){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=eu(""+V,X.mode,K),V.return=X,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case b:return K=Ko(V.type,V.key,V.props,null,X.mode,K),Ys(K,V),K.return=X,K;case w:return V=tu(V,X.mode,K),V.return=X,V;case ge:return V=$a(V),me(X,V,K)}if(ne(V)||he(V))return V=Ya(V,X.mode,K,null),V.return=X,V;if(typeof V.then=="function")return me(X,il(V),K);if(V.$$typeof===R)return me(X,$o(X,V),K);al(X,V)}return null}function te(X,V,K,pe){var ke=V!==null?V.key:null;if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return ke!==null?null:E(X,V,""+K,pe);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case b:return K.key===ke?I(X,V,K,pe):null;case w:return K.key===ke?Q(X,V,K,pe):null;case ge:return K=$a(K),te(X,V,K,pe)}if(ne(K)||he(K))return ke!==null?null:de(X,V,K,pe,null);if(typeof K.then=="function")return te(X,V,il(K),pe);if(K.$$typeof===R)return te(X,V,$o(X,K),pe);al(X,K)}return null}function le(X,V,K,pe,ke){if(typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint")return X=X.get(K)||null,E(V,X,""+pe,ke);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case b:return X=X.get(pe.key===null?K:pe.key)||null,I(V,X,pe,ke);case w:return X=X.get(pe.key===null?K:pe.key)||null,Q(V,X,pe,ke);case ge:return pe=$a(pe),le(X,V,K,pe,ke)}if(ne(pe)||he(pe))return X=X.get(K)||null,de(V,X,pe,ke,null);if(typeof pe.then=="function")return le(X,V,K,il(pe),ke);if(pe.$$typeof===R)return le(X,V,K,$o(V,pe),ke);al(V,pe)}return null}function Le(X,V,K,pe){for(var ke=null,_t=null,Pe=V,st=V=0,gt=null;Pe!==null&&st<K.length;st++){Pe.index>st?(gt=Pe,Pe=null):gt=Pe.sibling;var xt=te(X,Pe,K[st],pe);if(xt===null){Pe===null&&(Pe=gt);break}e&&Pe&&xt.alternate===null&&n(X,Pe),V=f(xt,V,st),_t===null?ke=xt:_t.sibling=xt,_t=xt,Pe=gt}if(st===K.length)return a(X,Pe),vt&&Li(X,st),ke;if(Pe===null){for(;st<K.length;st++)Pe=me(X,K[st],pe),Pe!==null&&(V=f(Pe,V,st),_t===null?ke=Pe:_t.sibling=Pe,_t=Pe);return vt&&Li(X,st),ke}for(Pe=s(Pe);st<K.length;st++)gt=le(Pe,X,st,K[st],pe),gt!==null&&(e&&gt.alternate!==null&&Pe.delete(gt.key===null?st:gt.key),V=f(gt,V,st),_t===null?ke=gt:_t.sibling=gt,_t=gt);return e&&Pe.forEach(function(Ca){return n(X,Ca)}),vt&&Li(X,st),ke}function Ke(X,V,K,pe){if(K==null)throw Error(r(151));for(var ke=null,_t=null,Pe=V,st=V=0,gt=null,xt=K.next();Pe!==null&&!xt.done;st++,xt=K.next()){Pe.index>st?(gt=Pe,Pe=null):gt=Pe.sibling;var Ca=te(X,Pe,xt.value,pe);if(Ca===null){Pe===null&&(Pe=gt);break}e&&Pe&&Ca.alternate===null&&n(X,Pe),V=f(Ca,V,st),_t===null?ke=Ca:_t.sibling=Ca,_t=Ca,Pe=gt}if(xt.done)return a(X,Pe),vt&&Li(X,st),ke;if(Pe===null){for(;!xt.done;st++,xt=K.next())xt=me(X,xt.value,pe),xt!==null&&(V=f(xt,V,st),_t===null?ke=xt:_t.sibling=xt,_t=xt);return vt&&Li(X,st),ke}for(Pe=s(Pe);!xt.done;st++,xt=K.next())xt=le(Pe,X,st,xt.value,pe),xt!==null&&(e&&xt.alternate!==null&&Pe.delete(xt.key===null?st:xt.key),V=f(xt,V,st),_t===null?ke=xt:_t.sibling=xt,_t=xt);return e&&Pe.forEach(function(dy){return n(X,dy)}),vt&&Li(X,st),ke}function Ut(X,V,K,pe){if(typeof K=="object"&&K!==null&&K.type===T&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case b:e:{for(var ke=K.key;V!==null;){if(V.key===ke){if(ke=K.type,ke===T){if(V.tag===7){a(X,V.sibling),pe=u(V,K.props.children),pe.return=X,X=pe;break e}}else if(V.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===ge&&$a(ke)===V.type){a(X,V.sibling),pe=u(V,K.props),Ys(pe,K),pe.return=X,X=pe;break e}a(X,V);break}else n(X,V);V=V.sibling}K.type===T?(pe=Ya(K.props.children,X.mode,pe,K.key),pe.return=X,X=pe):(pe=Ko(K.type,K.key,K.props,null,X.mode,pe),Ys(pe,K),pe.return=X,X=pe)}return v(X);case w:e:{for(ke=K.key;V!==null;){if(V.key===ke)if(V.tag===4&&V.stateNode.containerInfo===K.containerInfo&&V.stateNode.implementation===K.implementation){a(X,V.sibling),pe=u(V,K.children||[]),pe.return=X,X=pe;break e}else{a(X,V);break}else n(X,V);V=V.sibling}pe=tu(K,X.mode,pe),pe.return=X,X=pe}return v(X);case ge:return K=$a(K),Ut(X,V,K,pe)}if(ne(K))return Le(X,V,K,pe);if(he(K)){if(ke=he(K),typeof ke!="function")throw Error(r(150));return K=ke.call(K),Ke(X,V,K,pe)}if(typeof K.then=="function")return Ut(X,V,il(K),pe);if(K.$$typeof===R)return Ut(X,V,$o(X,K),pe);al(X,K)}return typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint"?(K=""+K,V!==null&&V.tag===6?(a(X,V.sibling),pe=u(V,K),pe.return=X,X=pe):(a(X,V),pe=eu(K,X.mode,pe),pe.return=X,X=pe),v(X)):a(X,V)}return function(X,V,K,pe){try{qs=0;var ke=Ut(X,V,K,pe);return Br=null,ke}catch(Pe){if(Pe===Pr||Pe===tl)throw Pe;var _t=jn(29,Pe,null,X.mode);return _t.lanes=pe,_t.return=X,_t}}}var tr=kh(!0),jh=kh(!1),da=!1;function hu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ha(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function pa(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(St&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=Zo(e),wh(e,null,a),n}return Yo(e,s,n,a),Zo(e)}function Zs(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Vn(e,a)}}function mu(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var gu=!1;function Ks(){if(gu){var e=zr;if(e!==null)throw e}}function Qs(e,n,a,s){gu=!1;var u=e.updateQueue;da=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var I=E,Q=I.next;I.next=null,v===null?f=Q:v.next=Q,v=I;var de=e.alternate;de!==null&&(de=de.updateQueue,E=de.lastBaseUpdate,E!==v&&(E===null?de.firstBaseUpdate=Q:E.next=Q,de.lastBaseUpdate=I))}if(f!==null){var me=u.baseState;v=0,de=Q=I=null,E=f;do{var te=E.lane&-536870913,le=te!==E.lane;if(le?(mt&te)===te:(s&te)===te){te!==0&&te===Or&&(gu=!0),de!==null&&(de=de.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});e:{var Le=e,Ke=E;te=n;var Ut=a;switch(Ke.tag){case 1:if(Le=Ke.payload,typeof Le=="function"){me=Le.call(Ut,me,te);break e}me=Le;break e;case 3:Le.flags=Le.flags&-65537|128;case 0:if(Le=Ke.payload,te=typeof Le=="function"?Le.call(Ut,me,te):Le,te==null)break e;me=x({},me,te);break e;case 2:da=!0}}te=E.callback,te!==null&&(e.flags|=64,le&&(e.flags|=8192),le=u.callbacks,le===null?u.callbacks=[te]:le.push(te))}else le={lane:te,tag:E.tag,payload:E.payload,callback:E.callback,next:null},de===null?(Q=de=le,I=me):de=de.next=le,v|=te;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;le=E,E=le.next,le.next=null,u.lastBaseUpdate=le,u.shared.pending=null}}while(!0);de===null&&(I=me),u.baseState=I,u.firstBaseUpdate=Q,u.lastBaseUpdate=de,f===null&&(u.shared.lanes=0),xa|=v,e.lanes=v,e.memoizedState=me}}function Xh(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function Wh(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Xh(a[e],n)}var Ir=D(null),rl=D(0);function qh(e,n){e=ki,H(rl,e),H(Ir,n),ki=e|n.baseLanes}function vu(){H(rl,ki),H(Ir,Ir.current)}function _u(){ki=rl.current,F(Ir),F(rl)}var Xn=D(null),si=null;function ma(e){var n=e.alternate;H(Kt,Kt.current&1),H(Xn,e),si===null&&(n===null||Ir.current!==null||n.memoizedState!==null)&&(si=e)}function xu(e){H(Kt,Kt.current),H(Xn,e),si===null&&(si=e)}function Yh(e){e.tag===22?(H(Kt,Kt.current),H(Xn,e),si===null&&(si=e)):ga()}function ga(){H(Kt,Kt.current),H(Xn,Xn.current)}function Wn(e){F(Xn),si===e&&(si=null),F(Kt)}var Kt=D(0);function sl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Af(a)||wf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var zi=0,it=null,Dt=null,rn=null,ol=!1,Fr=!1,nr=!1,ll=0,Js=0,Hr=null,nx=0;function qt(){throw Error(r(321))}function yu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!kn(e[a],n[a]))return!1;return!0}function Su(e,n,a,s,u,f){return zi=f,it=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,O.H=e===null||e.memoizedState===null?Dp:Pu,nr=!1,f=a(s,u),nr=!1,Fr&&(f=Kh(n,a,s,u)),Zh(e),f}function Zh(e){O.H=to;var n=Dt!==null&&Dt.next!==null;if(zi=0,rn=Dt=it=null,ol=!1,Js=0,Hr=null,n)throw Error(r(300));e===null||sn||(e=e.dependencies,e!==null&&Jo(e)&&(sn=!0))}function Kh(e,n,a,s){it=e;var u=0;do{if(Fr&&(Hr=null),Js=0,Fr=!1,25<=u)throw Error(r(301));if(u+=1,rn=Dt=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}O.H=Lp,f=n(a,s)}while(Fr);return f}function ix(){var e=O.H,n=e.useState()[0];return n=typeof n.then=="function"?$s(n):n,e=e.useState()[0],(Dt!==null?Dt.memoizedState:null)!==e&&(it.flags|=1024),n}function Mu(){var e=ll!==0;return ll=0,e}function bu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Eu(e){if(ol){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ol=!1}zi=0,rn=Dt=it=null,Fr=!1,Js=ll=0,Hr=null}function Rn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?it.memoizedState=rn=e:rn=rn.next=e,rn}function Qt(){if(Dt===null){var e=it.alternate;e=e!==null?e.memoizedState:null}else e=Dt.next;var n=rn===null?it.memoizedState:rn.next;if(n!==null)rn=n,Dt=e;else{if(e===null)throw it.alternate===null?Error(r(467)):Error(r(310));Dt=e,e={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},rn===null?it.memoizedState=rn=e:rn=rn.next=e}return rn}function cl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $s(e){var n=Js;return Js+=1,Hr===null&&(Hr=[]),e=Hh(Hr,e,n),n=it,(rn===null?n.memoizedState:rn.next)===null&&(n=n.alternate,O.H=n===null||n.memoizedState===null?Dp:Pu),e}function ul(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return $s(e);if(e.$$typeof===R)return _n(e)}throw Error(r(438,String(e)))}function Tu(e){var n=null,a=it.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=it.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cl(),it.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=U;return n.index++,a}function Pi(e,n){return typeof n=="function"?n(e):n}function fl(e){var n=Qt();return Au(n,Dt,e)}function Au(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=e.baseQueue,f=s.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,s.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var E=v=null,I=null,Q=n,de=!1;do{var me=Q.lane&-536870913;if(me!==Q.lane?(mt&me)===me:(zi&me)===me){var te=Q.revertLane;if(te===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),me===Or&&(de=!0);else if((zi&te)===te){Q=Q.next,te===Or&&(de=!0);continue}else me={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=me,v=f):I=I.next=me,it.lanes|=te,xa|=te;me=Q.action,nr&&a(f,me),f=Q.hasEagerState?Q.eagerState:a(f,me)}else te={lane:me,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=te,v=f):I=I.next=te,it.lanes|=me,xa|=me;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?v=f:I.next=E,!kn(f,e.memoizedState)&&(sn=!0,de&&(a=zr,a!==null)))throw a;e.memoizedState=f,e.baseState=v,e.baseQueue=I,s.lastRenderedState=f}return u===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function wu(e){var n=Qt(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=e(f,v.action),v=v.next;while(v!==u);kn(f,n.memoizedState)||(sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Qh(e,n,a){var s=it,u=Qt(),f=vt;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var v=!kn((Dt||u).memoizedState,a);if(v&&(u.memoizedState=a,sn=!0),u=u.queue,Nu(ep.bind(null,s,u,e),[e]),u.getSnapshot!==n||v||rn!==null&&rn.memoizedState.tag&1){if(s.flags|=2048,Gr(9,{destroy:void 0},$h.bind(null,s,u,a,n),null),Bt===null)throw Error(r(349));f||(zi&127)!==0||Jh(s,n,a)}return a}function Jh(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=it.updateQueue,n===null?(n=cl(),it.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function $h(e,n,a,s){n.value=a,n.getSnapshot=s,tp(n)&&np(e)}function ep(e,n,a){return a(function(){tp(n)&&np(e)})}function tp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!kn(e,a)}catch{return!0}}function np(e){var n=qa(e,2);n!==null&&In(n,e,2)}function Ru(e){var n=Rn();if(typeof e=="function"){var a=e;if(e=a(),nr){Ne(!0);try{a()}finally{Ne(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:e},n}function ip(e,n,a,s){return e.baseState=a,Au(e,Dt,typeof s=="function"?s:Pi)}function ax(e,n,a,s,u){if(pl(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};O.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,ap(n,f)):(f.next=a.next,n.pending=a.next=f)}}function ap(e,n){var a=n.action,s=n.payload,u=e.state;if(n.isTransition){var f=O.T,v={};O.T=v;try{var E=a(u,s),I=O.S;I!==null&&I(v,E),rp(e,n,E)}catch(Q){Cu(e,n,Q)}finally{f!==null&&v.types!==null&&(f.types=v.types),O.T=f}}else try{f=a(u,s),rp(e,n,f)}catch(Q){Cu(e,n,Q)}}function rp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){sp(e,n,s)},function(s){return Cu(e,n,s)}):sp(e,n,a)}function sp(e,n,a){n.status="fulfilled",n.value=a,op(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,ap(e,a)))}function Cu(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,op(n),n=n.next;while(n!==s)}e.action=null}function op(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function lp(e,n){return n}function cp(e,n){if(vt){var a=Bt.formState;if(a!==null){e:{var s=it;if(vt){if(Ht){t:{for(var u=Ht,f=ri;u.nodeType!==8;){if(!f){u=null;break t}if(u=oi(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ht=oi(u.nextSibling),s=u.data==="F!";break e}}ua(s)}s=!1}s&&(n=a[0])}}return a=Rn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lp,lastRenderedState:n},a.queue=s,a=Rp.bind(null,it,s),s.dispatch=a,s=Ru(!1),f=zu.bind(null,it,!1,s.queue),s=Rn(),u={state:n,dispatch:null,action:e,pending:null},s.queue=u,a=ax.bind(null,it,u,f,a),u.dispatch=a,s.memoizedState=e,[n,a,!1]}function up(e){var n=Qt();return fp(n,Dt,e)}function fp(e,n,a){if(n=Au(e,n,lp)[0],e=fl(Pi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=$s(n)}catch(v){throw v===Pr?tl:v}else s=n;n=Qt();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(it.flags|=2048,Gr(9,{destroy:void 0},rx.bind(null,u,a),null)),[s,f,e]}function rx(e,n){e.action=n}function dp(e){var n=Qt(),a=Dt;if(a!==null)return fp(n,a,e);Qt(),n=n.memoizedState,a=Qt();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function Gr(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=it.updateQueue,n===null&&(n=cl(),it.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function hp(){return Qt().memoizedState}function dl(e,n,a,s){var u=Rn();it.flags|=e,u.memoizedState=Gr(1|n,{destroy:void 0},a,s===void 0?null:s)}function hl(e,n,a,s){var u=Qt();s=s===void 0?null:s;var f=u.memoizedState.inst;Dt!==null&&s!==null&&yu(s,Dt.memoizedState.deps)?u.memoizedState=Gr(n,f,a,s):(it.flags|=e,u.memoizedState=Gr(1|n,f,a,s))}function pp(e,n){dl(8390656,8,e,n)}function Nu(e,n){hl(2048,8,e,n)}function sx(e){it.flags|=4;var n=it.updateQueue;if(n===null)n=cl(),it.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function mp(e){var n=Qt().memoizedState;return sx({ref:n,nextImpl:e}),function(){if((St&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function gp(e,n){return hl(4,2,e,n)}function vp(e,n){return hl(4,4,e,n)}function _p(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function xp(e,n,a){a=a!=null?a.concat([e]):null,hl(4,4,_p.bind(null,n,e),a)}function Du(){}function yp(e,n){var a=Qt();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&yu(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function Sp(e,n){var a=Qt();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&yu(n,s[1]))return s[0];if(s=e(),nr){Ne(!0);try{e()}finally{Ne(!1)}}return a.memoizedState=[s,n],s}function Lu(e,n,a){return a===void 0||(zi&1073741824)!==0&&(mt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Mm(),it.lanes|=e,xa|=e,a)}function Mp(e,n,a,s){return kn(a,n)?a:Ir.current!==null?(e=Lu(e,a,s),kn(e,n)||(sn=!0),e):(zi&42)===0||(zi&1073741824)!==0&&(mt&261930)===0?(sn=!0,e.memoizedState=a):(e=Mm(),it.lanes|=e,xa|=e,n)}function bp(e,n,a,s,u){var f=W.p;W.p=f!==0&&8>f?f:8;var v=O.T,E={};O.T=E,zu(e,!1,n,a);try{var I=u(),Q=O.S;if(Q!==null&&Q(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var de=tx(I,s);eo(e,n,de,Zn(e))}else eo(e,n,s,Zn(e))}catch(me){eo(e,n,{then:function(){},status:"rejected",reason:me},Zn())}finally{W.p=f,v!==null&&E.types!==null&&(v.types=E.types),O.T=v}}function ox(){}function Uu(e,n,a,s){if(e.tag!==5)throw Error(r(476));var u=Ep(e).queue;bp(e,u,n,J,a===null?ox:function(){return Tp(e),a(s)})}function Ep(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:J,baseState:J,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:J},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Tp(e){var n=Ep(e);n.next===null&&(n=e.alternate.memoizedState),eo(e,n.next.queue,{},Zn())}function Ou(){return _n(_o)}function Ap(){return Qt().memoizedState}function wp(){return Qt().memoizedState}function lx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Zn();e=ha(a);var s=pa(n,e,a);s!==null&&(In(s,n,a),Zs(s,n,a)),n={cache:cu()},e.payload=n;return}n=n.return}}function cx(e,n,a){var s=Zn();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pl(e)?Cp(n,a):(a=Jc(e,n,a,s),a!==null&&(In(a,e,s),Np(a,n,s)))}function Rp(e,n,a){var s=Zn();eo(e,n,a,s)}function eo(e,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pl(e))Cp(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,E=f(v,a);if(u.hasEagerState=!0,u.eagerState=E,kn(E,v))return Yo(e,n,u,0),Bt===null&&qo(),!1}catch{}if(a=Jc(e,n,u,s),a!==null)return In(a,e,s),Np(a,n,s),!0}return!1}function zu(e,n,a,s){if(s={lane:2,revertLane:pf(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},pl(e)){if(n)throw Error(r(479))}else n=Jc(e,a,s,2),n!==null&&In(n,e,2)}function pl(e){var n=e.alternate;return e===it||n!==null&&n===it}function Cp(e,n){Fr=ol=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Np(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Vn(e,a)}}var to={readContext:_n,use:ul,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useLayoutEffect:qt,useInsertionEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useSyncExternalStore:qt,useId:qt,useHostTransitionStatus:qt,useFormState:qt,useActionState:qt,useOptimistic:qt,useMemoCache:qt,useCacheRefresh:qt};to.useEffectEvent=qt;var Dp={readContext:_n,use:ul,useCallback:function(e,n){return Rn().memoizedState=[e,n===void 0?null:n],e},useContext:_n,useEffect:pp,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,dl(4194308,4,_p.bind(null,n,e),a)},useLayoutEffect:function(e,n){return dl(4194308,4,e,n)},useInsertionEffect:function(e,n){dl(4,2,e,n)},useMemo:function(e,n){var a=Rn();n=n===void 0?null:n;var s=e();if(nr){Ne(!0);try{e()}finally{Ne(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=Rn();if(a!==void 0){var u=a(n);if(nr){Ne(!0);try{a(n)}finally{Ne(!1)}}}else u=n;return s.memoizedState=s.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},s.queue=e,e=e.dispatch=cx.bind(null,it,e),[s.memoizedState,e]},useRef:function(e){var n=Rn();return e={current:e},n.memoizedState=e},useState:function(e){e=Ru(e);var n=e.queue,a=Rp.bind(null,it,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Du,useDeferredValue:function(e,n){var a=Rn();return Lu(a,e,n)},useTransition:function(){var e=Ru(!1);return e=bp.bind(null,it,e.queue,!0,!1),Rn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=it,u=Rn();if(vt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Bt===null)throw Error(r(349));(mt&127)!==0||Jh(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,pp(ep.bind(null,s,f,e),[e]),s.flags|=2048,Gr(9,{destroy:void 0},$h.bind(null,s,f,a,n),null),a},useId:function(){var e=Rn(),n=Bt.identifierPrefix;if(vt){var a=Ti,s=Ei;a=(s&~(1<<32-je(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ll++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=nx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Ou,useFormState:cp,useActionState:cp,useOptimistic:function(e){var n=Rn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=zu.bind(null,it,!0,a),a.dispatch=n,[e,n]},useMemoCache:Tu,useCacheRefresh:function(){return Rn().memoizedState=lx.bind(null,it)},useEffectEvent:function(e){var n=Rn(),a={impl:e};return n.memoizedState=a,function(){if((St&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Pu={readContext:_n,use:ul,useCallback:yp,useContext:_n,useEffect:Nu,useImperativeHandle:xp,useInsertionEffect:gp,useLayoutEffect:vp,useMemo:Sp,useReducer:fl,useRef:hp,useState:function(){return fl(Pi)},useDebugValue:Du,useDeferredValue:function(e,n){var a=Qt();return Mp(a,Dt.memoizedState,e,n)},useTransition:function(){var e=fl(Pi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:$s(e),n]},useSyncExternalStore:Qh,useId:Ap,useHostTransitionStatus:Ou,useFormState:up,useActionState:up,useOptimistic:function(e,n){var a=Qt();return ip(a,Dt,e,n)},useMemoCache:Tu,useCacheRefresh:wp};Pu.useEffectEvent=mp;var Lp={readContext:_n,use:ul,useCallback:yp,useContext:_n,useEffect:Nu,useImperativeHandle:xp,useInsertionEffect:gp,useLayoutEffect:vp,useMemo:Sp,useReducer:wu,useRef:hp,useState:function(){return wu(Pi)},useDebugValue:Du,useDeferredValue:function(e,n){var a=Qt();return Dt===null?Lu(a,e,n):Mp(a,Dt.memoizedState,e,n)},useTransition:function(){var e=wu(Pi)[0],n=Qt().memoizedState;return[typeof e=="boolean"?e:$s(e),n]},useSyncExternalStore:Qh,useId:Ap,useHostTransitionStatus:Ou,useFormState:dp,useActionState:dp,useOptimistic:function(e,n){var a=Qt();return Dt!==null?ip(a,Dt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Tu,useCacheRefresh:wp};Lp.useEffectEvent=mp;function Bu(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:x({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Iu={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=Zn(),u=ha(s);u.payload=n,a!=null&&(u.callback=a),n=pa(e,u,s),n!==null&&(In(n,e,s),Zs(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=Zn(),u=ha(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=pa(e,u,s),n!==null&&(In(n,e,s),Zs(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Zn(),s=ha(a);s.tag=2,n!=null&&(s.callback=n),n=pa(e,s,a),n!==null&&(In(n,e,a),Zs(n,e,a))}};function Up(e,n,a,s,u,f,v){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,f,v):n.prototype&&n.prototype.isPureReactComponent?!Gs(a,s)||!Gs(u,f):!0}function Op(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&Iu.enqueueReplaceState(n,n.state,null)}function ir(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=x({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function zp(e){Wo(e)}function Pp(e){console.error(e)}function Bp(e){Wo(e)}function ml(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Ip(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Fu(e,n,a){return a=ha(a),a.tag=3,a.payload={element:null},a.callback=function(){ml(e,n)},a}function Fp(e){return e=ha(e),e.tag=3,e}function Hp(e,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;e.payload=function(){return u(f)},e.callback=function(){Ip(n,a,s)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(e.callback=function(){Ip(n,a,s),typeof u!="function"&&(ya===null?ya=new Set([this]):ya.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function ux(e,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ur(n,a,u,!0),a=Xn.current,a!==null){switch(a.tag){case 31:case 13:return si===null?wl():a.alternate===null&&Yt===0&&(Yt=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===nl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),ff(e,s,u)),!1;case 22:return a.flags|=65536,s===nl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),ff(e,s,u)),!1}throw Error(r(435,a.tag))}return ff(e,s,u),wl(),!1}if(vt)return n=Xn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==au&&(e=Error(r(422),{cause:s}),js(ni(e,a)))):(s!==au&&(n=Error(r(423),{cause:s}),js(ni(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,s=ni(s,a),u=Fu(e.stateNode,s,u),mu(e,u),Yt!==4&&(Yt=2)),!1;var f=Error(r(520),{cause:s});if(f=ni(f,a),co===null?co=[f]:co.push(f),Yt!==4&&(Yt=2),n===null)return!0;s=ni(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Fu(a.stateNode,s,e),mu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ya===null||!ya.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Fp(u),Hp(u,e,a,s),mu(a,u),!1}a=a.return}while(a!==null);return!1}var Hu=Error(r(461)),sn=!1;function xn(e,n,a,s){n.child=e===null?jh(n,null,a,s):tr(n,e.child,a,s)}function Gp(e,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var v={};for(var E in s)E!=="ref"&&(v[E]=s[E])}else v=s;return Qa(n),s=Su(e,n,a,v,f,u),E=Mu(),e!==null&&!sn?(bu(e,n,u),Bi(e,n,u)):(vt&&E&&nu(n),n.flags|=1,xn(e,n,s,u),n.child)}function Vp(e,n,a,s,u){if(e===null){var f=a.type;return typeof f=="function"&&!$c(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,kp(e,n,f,s,u)):(e=Ko(a.type,null,s,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Yu(e,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:Gs,a(v,s)&&e.ref===n.ref)return Bi(e,n,u)}return n.flags|=1,e=Di(f,s),e.ref=n.ref,e.return=n,n.child=e}function kp(e,n,a,s,u){if(e!==null){var f=e.memoizedProps;if(Gs(f,s)&&e.ref===n.ref)if(sn=!1,n.pendingProps=s=f,Yu(e,u))(e.flags&131072)!==0&&(sn=!0);else return n.lanes=e.lanes,Bi(e,n,u)}return Gu(e,n,a,s,u)}function jp(e,n,a,s){var u=s.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(s=n.child=e.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return Xp(e,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&el(n,f!==null?f.cachePool:null),f!==null?qh(n,f):vu(),Yh(n);else return s=n.lanes=536870912,Xp(e,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(el(n,f.cachePool),qh(n,f),ga(),n.memoizedState=null):(e!==null&&el(n,null),vu(),ga());return xn(e,n,u,a),n.child}function no(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Xp(e,n,a,s,u){var f=fu();return f=f===null?null:{parent:an._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&el(n,null),vu(),Yh(n),e!==null&&Ur(e,n,s,!0),n.childLanes=u,null}function gl(e,n){return n=_l({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Wp(e,n,a){return tr(n,e.child,null,a),e=gl(n,n.pendingProps),e.flags|=2,Wn(n),n.memoizedState=null,e}function fx(e,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(vt){if(s.mode==="hidden")return e=gl(n,s),n.lanes=536870912,no(null,e);if(xu(n),(e=Ht)?(e=ag(e,ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:la!==null?{id:Ei,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=Ch(e),a.return=n,n.child=a,vn=n,Ht=null)):e=null,e===null)throw ua(n);return n.lanes=536870912,null}return gl(n,s)}var f=e.memoizedState;if(f!==null){var v=f.dehydrated;if(xu(n),u)if(n.flags&256)n.flags&=-257,n=Wp(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(sn||Ur(e,n,a,!1),u=(a&e.childLanes)!==0,sn||u){if(s=Bt,s!==null&&(v=ws(s,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,qa(e,v),In(s,e,v),Hu;wl(),n=Wp(e,n,a)}else e=f.treeContext,Ht=oi(v.nextSibling),vn=n,vt=!0,ca=null,ri=!1,e!==null&&Lh(n,e),n=gl(n,s),n.flags|=4096;return n}return e=Di(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function vl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Gu(e,n,a,s,u){return Qa(n),a=Su(e,n,a,s,void 0,u),s=Mu(),e!==null&&!sn?(bu(e,n,u),Bi(e,n,u)):(vt&&s&&nu(n),n.flags|=1,xn(e,n,a,u),n.child)}function qp(e,n,a,s,u,f){return Qa(n),n.updateQueue=null,a=Kh(n,s,a,u),Zh(e),s=Mu(),e!==null&&!sn?(bu(e,n,f),Bi(e,n,f)):(vt&&s&&nu(n),n.flags|=1,xn(e,n,a,f),n.child)}function Yp(e,n,a,s,u){if(Qa(n),n.stateNode===null){var f=Cr,v=a.contextType;typeof v=="object"&&v!==null&&(f=_n(v)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Iu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},hu(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?_n(v):Cr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Bu(n,a,v,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&Iu.enqueueReplaceState(f,f.state,null),Qs(n,s,f,u),Ks(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){f=n.stateNode;var E=n.memoizedProps,I=ir(a,E);f.props=I;var Q=f.context,de=a.contextType;v=Cr,typeof de=="object"&&de!==null&&(v=_n(de));var me=a.getDerivedStateFromProps;de=typeof me=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,de||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||Q!==v)&&Op(n,f,s,v),da=!1;var te=n.memoizedState;f.state=te,Qs(n,s,f,u),Ks(),Q=n.memoizedState,E||te!==Q||da?(typeof me=="function"&&(Bu(n,a,me,s),Q=n.memoizedState),(I=da||Up(n,a,I,s,te,Q,v))?(de||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),f.props=s,f.state=Q,f.context=v,s=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,pu(e,n),v=n.memoizedProps,de=ir(a,v),f.props=de,me=n.pendingProps,te=f.context,Q=a.contextType,I=Cr,typeof Q=="object"&&Q!==null&&(I=_n(Q)),E=a.getDerivedStateFromProps,(Q=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==me||te!==I)&&Op(n,f,s,I),da=!1,te=n.memoizedState,f.state=te,Qs(n,s,f,u),Ks();var le=n.memoizedState;v!==me||te!==le||da||e!==null&&e.dependencies!==null&&Jo(e.dependencies)?(typeof E=="function"&&(Bu(n,a,E,s),le=n.memoizedState),(de=da||Up(n,a,de,s,te,le,I)||e!==null&&e.dependencies!==null&&Jo(e.dependencies))?(Q||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,le,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,le,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=le),f.props=s,f.state=le,f.context=I,s=de):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&te===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&te===e.memoizedState||(n.flags|=1024),s=!1)}return f=s,vl(e,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&s?(n.child=tr(n,e.child,null,u),n.child=tr(n,null,a,u)):xn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Bi(e,n,u),e}function Zp(e,n,a,s){return Za(),n.flags|=256,xn(e,n,a,s),n.child}var Vu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ku(e){return{baseLanes:e,cachePool:Ih()}}function ju(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Yn),e}function Kp(e,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=e!==null&&e.memoizedState===null?!1:(Kt.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,e===null){if(vt){if(u?ma(n):ga(),(e=Ht)?(e=ag(e,ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:la!==null?{id:Ei,overflow:Ti}:null,retryLane:536870912,hydrationErrors:null},a=Ch(e),a.return=n,n.child=a,vn=n,Ht=null)):e=null,e===null)throw ua(n);return wf(e)?n.lanes=32:n.lanes=536870912,null}var E=s.children;return s=s.fallback,u?(ga(),u=n.mode,E=_l({mode:"hidden",children:E},u),s=Ya(s,u,a,null),E.return=n,s.return=n,E.sibling=s,n.child=E,s=n.child,s.memoizedState=ku(a),s.childLanes=ju(e,v,a),n.memoizedState=Vu,no(null,s)):(ma(n),Xu(n,E))}var I=e.memoizedState;if(I!==null&&(E=I.dehydrated,E!==null)){if(f)n.flags&256?(ma(n),n.flags&=-257,n=Wu(e,n,a)):n.memoizedState!==null?(ga(),n.child=e.child,n.flags|=128,n=null):(ga(),E=s.fallback,u=n.mode,s=_l({mode:"visible",children:s.children},u),E=Ya(E,u,a,null),E.flags|=2,s.return=n,E.return=n,s.sibling=E,n.child=s,tr(n,e.child,null,a),s=n.child,s.memoizedState=ku(a),s.childLanes=ju(e,v,a),n.memoizedState=Vu,n=no(null,s));else if(ma(n),wf(E)){if(v=E.nextSibling&&E.nextSibling.dataset,v)var Q=v.dgst;v=Q,s=Error(r(419)),s.stack="",s.digest=v,js({value:s,source:null,stack:null}),n=Wu(e,n,a)}else if(sn||Ur(e,n,a,!1),v=(a&e.childLanes)!==0,sn||v){if(v=Bt,v!==null&&(s=ws(v,a),s!==0&&s!==I.retryLane))throw I.retryLane=s,qa(e,s),In(v,e,s),Hu;Af(E)||wl(),n=Wu(e,n,a)}else Af(E)?(n.flags|=192,n.child=e.child,n=null):(e=I.treeContext,Ht=oi(E.nextSibling),vn=n,vt=!0,ca=null,ri=!1,e!==null&&Lh(n,e),n=Xu(n,s.children),n.flags|=4096);return n}return u?(ga(),E=s.fallback,u=n.mode,I=e.child,Q=I.sibling,s=Di(I,{mode:"hidden",children:s.children}),s.subtreeFlags=I.subtreeFlags&65011712,Q!==null?E=Di(Q,E):(E=Ya(E,u,a,null),E.flags|=2),E.return=n,s.return=n,s.sibling=E,n.child=s,no(null,s),s=n.child,E=e.child.memoizedState,E===null?E=ku(a):(u=E.cachePool,u!==null?(I=an._currentValue,u=u.parent!==I?{parent:I,pool:I}:u):u=Ih(),E={baseLanes:E.baseLanes|a,cachePool:u}),s.memoizedState=E,s.childLanes=ju(e,v,a),n.memoizedState=Vu,no(e.child,s)):(ma(n),a=e.child,e=a.sibling,a=Di(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(v=n.deletions,v===null?(n.deletions=[e],n.flags|=16):v.push(e)),n.child=a,n.memoizedState=null,a)}function Xu(e,n){return n=_l({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function _l(e,n){return e=jn(22,e,null,n),e.lanes=0,e}function Wu(e,n,a){return tr(n,e.child,null,a),e=Xu(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Qp(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),ou(e.return,n,a)}function qu(e,n,a,s,u,f){var v=e.memoizedState;v===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function Jp(e,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var v=Kt.current,E=(v&2)!==0;if(E?(v=v&1|2,n.flags|=128):v&=1,H(Kt,v),xn(e,n,s,a),s=vt?ks:0,!E&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qp(e,a,n);else if(e.tag===19)Qp(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&sl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),qu(n,!1,u,a,f,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&sl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}qu(n,!0,a,null,f,s);break;case"together":qu(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function Bi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),xa|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ur(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=Di(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Di(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Yu(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Jo(e)))}function dx(e,n,a){switch(n.tag){case 3:Fe(n,n.stateNode.containerInfo),fa(n,an,e.memoizedState.cache),Za();break;case 27:case 5:We(n);break;case 4:Fe(n,n.stateNode.containerInfo);break;case 10:fa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,xu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(ma(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Kp(e,n,a):(ma(n),e=Bi(e,n,a),e!==null?e.sibling:null);ma(n);break;case 19:var u=(e.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(Ur(e,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Jp(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),H(Kt,Kt.current),s)break;return null;case 22:return n.lanes=0,jp(e,n,a,n.pendingProps);case 24:fa(n,an,e.memoizedState.cache)}return Bi(e,n,a)}function $p(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)sn=!0;else{if(!Yu(e,a)&&(n.flags&128)===0)return sn=!1,dx(e,n,a);sn=(e.flags&131072)!==0}else sn=!1,vt&&(n.flags&1048576)!==0&&Dh(n,ks,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=$a(n.elementType),n.type=e,typeof e=="function")$c(e)?(s=ir(e,s),n.tag=1,n=Yp(null,n,e,s,a)):(n.tag=0,n=Gu(null,n,e,s,a));else{if(e!=null){var u=e.$$typeof;if(u===P){n.tag=11,n=Gp(null,n,e,s,a);break e}else if(u===B){n.tag=14,n=Vp(null,n,e,s,a);break e}}throw n=j(e)||e,Error(r(306,n,""))}}return n;case 0:return Gu(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=ir(s,n.pendingProps),Yp(e,n,s,u,a);case 3:e:{if(Fe(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,pu(e,n),Qs(n,s,null,a);var v=n.memoizedState;if(s=v.cache,fa(n,an,s),s!==f.cache&&lu(n,[an],a,!0),Ks(),s=v.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Zp(e,n,s,a);break e}else if(s!==u){u=ni(Error(r(424)),n),js(u),n=Zp(e,n,s,a);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ht=oi(e.firstChild),vn=n,vt=!0,ca=null,ri=!0,a=jh(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Za(),s===u){n=Bi(e,n,a);break e}xn(e,n,s,a)}n=n.child}return n;case 26:return vl(e,n),e===null?(a=ug(n.type,null,n.pendingProps,null))?n.memoizedState=a:vt||(a=n.type,e=n.pendingProps,s=Ol(Se.current).createElement(a),s[$t]=n,s[Mn]=e,yn(s,a,e),Ie(s),n.stateNode=s):n.memoizedState=ug(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return We(n),e===null&&vt&&(s=n.stateNode=og(n.type,n.pendingProps,Se.current),vn=n,ri=!0,u=Ht,Ea(n.type)?(Rf=u,Ht=oi(s.firstChild)):Ht=u),xn(e,n,n.pendingProps.children,a),vl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&vt&&((u=s=Ht)&&(s=Vx(s,n.type,n.pendingProps,ri),s!==null?(n.stateNode=s,vn=n,Ht=oi(s.firstChild),ri=!1,u=!0):u=!1),u||ua(n)),We(n),u=n.type,f=n.pendingProps,v=e!==null?e.memoizedProps:null,s=f.children,bf(u,f)?s=null:v!==null&&bf(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=Su(e,n,ix,null,null,a),_o._currentValue=u),vl(e,n),xn(e,n,s,a),n.child;case 6:return e===null&&vt&&((e=a=Ht)&&(a=kx(a,n.pendingProps,ri),a!==null?(n.stateNode=a,vn=n,Ht=null,e=!0):e=!1),e||ua(n)),null;case 13:return Kp(e,n,a);case 4:return Fe(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=tr(n,null,s,a):xn(e,n,s,a),n.child;case 11:return Gp(e,n,n.type,n.pendingProps,a);case 7:return xn(e,n,n.pendingProps,a),n.child;case 8:return xn(e,n,n.pendingProps.children,a),n.child;case 12:return xn(e,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,fa(n,n.type,s.value),xn(e,n,s.children,a),n.child;case 9:return u=n.type._context,s=n.pendingProps.children,Qa(n),u=_n(u),s=s(u),n.flags|=1,xn(e,n,s,a),n.child;case 14:return Vp(e,n,n.type,n.pendingProps,a);case 15:return kp(e,n,n.type,n.pendingProps,a);case 19:return Jp(e,n,a);case 31:return fx(e,n,a);case 22:return jp(e,n,a,n.pendingProps);case 24:return Qa(n),s=_n(an),e===null?(u=fu(),u===null&&(u=Bt,f=cu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},hu(n),fa(n,an,u)):((e.lanes&a)!==0&&(pu(e,n),Qs(n,null,null,a),Ks()),u=e.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),fa(n,an,s)):(s=f.cache,fa(n,an,s),s!==u.cache&&lu(n,[an],a,!0))),xn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ii(e){e.flags|=4}function Zu(e,n,a,s,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Am())e.flags|=8192;else throw er=nl,du}else e.flags&=-16777217}function em(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!mg(n))if(Am())e.flags|=8192;else throw er=nl,du}function xl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Tt():536870912,e.lanes|=n,Xr|=n)}function io(e,n){if(!vt)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Gt(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&65011712,s|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function hx(e,n,a){var s=n.pendingProps;switch(iu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gt(n),null;case 1:return Gt(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Oi(an),Oe(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Lr(n)?Ii(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ru())),Gt(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ii(n),f!==null?(Gt(n),em(n,f)):(Gt(n),Zu(n,u,null,s,a))):f?f!==e.memoizedState?(Ii(n),Gt(n),em(n,f)):(Gt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&Ii(n),Gt(n),Zu(n,u,e,s,a)),null;case 27:if(ft(n),a=Se.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ii(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Gt(n),null}e=Y.current,Lr(n)?Uh(n):(e=og(u,s,a),n.stateNode=e,Ii(n))}return Gt(n),null;case 5:if(ft(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ii(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Gt(n),null}if(f=Y.current,Lr(n))Uh(n);else{var v=Ol(Se.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?v.createElement("select",{is:s.is}):v.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?v.createElement(u,{is:s.is}):v.createElement(u)}}f[$t]=n,f[Mn]=s;e:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break e;for(;v.sibling===null;){if(v.return===null||v.return===n)break e;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;e:switch(yn(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Ii(n)}}return Gt(n),Zu(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&Ii(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=Se.current,Lr(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,u=vn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}e[$t]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Km(e.nodeValue,a)),e||ua(n,!0)}else e=Ol(e).createTextNode(s),e[$t]=n,n.stateNode=e}return Gt(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=Lr(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[$t]=n}else Za(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Gt(n),e=!1}else a=ru(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Wn(n),n):(Wn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Gt(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Lr(n),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[$t]=n}else Za(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Gt(n),u=!1}else u=ru(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Wn(n),n):(Wn(n),null)}return Wn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),xl(n,n.updateQueue),Gt(n),null);case 4:return Oe(),e===null&&_f(n.stateNode.containerInfo),Gt(n),null;case 10:return Oi(n.type),Gt(n),null;case 19:if(F(Kt),s=n.memoizedState,s===null)return Gt(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)io(s,!1);else{if(Yt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=sl(e),f!==null){for(n.flags|=128,io(s,!1),e=f.updateQueue,n.updateQueue=e,xl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Rh(a,e),a=a.sibling;return H(Kt,Kt.current&1|2),vt&&Li(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&ve()>El&&(n.flags|=128,u=!0,io(s,!1),n.lanes=4194304)}else{if(!u)if(e=sl(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,xl(n,e),io(s,!0),s.tail===null&&s.tailMode==="hidden"&&!f.alternate&&!vt)return Gt(n),null}else 2*ve()-s.renderingStartTime>El&&a!==536870912&&(n.flags|=128,u=!0,io(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(e=s.last,e!==null?e.sibling=f:n.child=f,s.last=f)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=ve(),e.sibling=null,a=Kt.current,H(Kt,u?a&1|2:a&1),vt&&Li(n,s.treeForkCount),e):(Gt(n),null);case 22:case 23:return Wn(n),_u(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Gt(n),n.subtreeFlags&6&&(n.flags|=8192)):Gt(n),a=n.updateQueue,a!==null&&xl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&F(Ja),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Oi(an),Gt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function px(e,n){switch(iu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Oi(an),Oe(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return ft(n),null;case 31:if(n.memoizedState!==null){if(Wn(n),n.alternate===null)throw Error(r(340));Za()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Wn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Za()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return F(Kt),null;case 4:return Oe(),null;case 10:return Oi(n.type),null;case 22:case 23:return Wn(n),_u(),e!==null&&F(Ja),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Oi(an),null;case 25:return null;default:return null}}function tm(e,n){switch(iu(n),n.tag){case 3:Oi(an),Oe();break;case 26:case 27:case 5:ft(n);break;case 4:Oe();break;case 31:n.memoizedState!==null&&Wn(n);break;case 13:Wn(n);break;case 19:F(Kt);break;case 10:Oi(n.type);break;case 22:case 23:Wn(n),_u(),e!==null&&F(Ja);break;case 24:Oi(an)}}function ao(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&e)===e){s=void 0;var f=a.create,v=a.inst;s=f(),v.destroy=s}a=a.next}while(a!==u)}}catch(E){Rt(n,n.return,E)}}function va(e,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&e)===e){var v=s.inst,E=v.destroy;if(E!==void 0){v.destroy=void 0,u=n;var I=a,Q=E;try{Q()}catch(de){Rt(u,I,de)}}}s=s.next}while(s!==f)}}catch(de){Rt(n,n.return,de)}}function nm(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Wh(n,a)}catch(s){Rt(e,e.return,s)}}}function im(e,n,a){a.props=ir(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){Rt(e,n,s)}}function ro(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(u){Rt(e,n,u)}}function Ai(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Rt(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Rt(e,n,u)}else a.current=null}function am(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break e;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Rt(e,e.return,u)}}function Ku(e,n,a){try{var s=e.stateNode;Px(s,e.type,a,n),s[Mn]=n}catch(u){Rt(e,e.return,u)}}function rm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ea(e.type)||e.tag===4}function Qu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ea(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ju(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ci));else if(s!==4&&(s===27&&Ea(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(Ju(e,n,a),e=e.sibling;e!==null;)Ju(e,n,a),e=e.sibling}function yl(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(s!==4&&(s===27&&Ea(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(yl(e,n,a),e=e.sibling;e!==null;)yl(e,n,a),e=e.sibling}function sm(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);yn(n,s,a),n[$t]=e,n[Mn]=a}catch(f){Rt(e,e.return,f)}}var Fi=!1,on=!1,$u=!1,om=typeof WeakSet=="function"?WeakSet:Set,pn=null;function mx(e,n){if(e=e.containerInfo,Sf=Gl,e=xh(e),Wc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var u=s.anchorOffset,f=s.focusNode;s=s.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var v=0,E=-1,I=-1,Q=0,de=0,me=e,te=null;t:for(;;){for(var le;me!==a||u!==0&&me.nodeType!==3||(E=v+u),me!==f||s!==0&&me.nodeType!==3||(I=v+s),me.nodeType===3&&(v+=me.nodeValue.length),(le=me.firstChild)!==null;)te=me,me=le;for(;;){if(me===e)break t;if(te===a&&++Q===u&&(E=v),te===f&&++de===s&&(I=v),(le=me.nextSibling)!==null)break;me=te,te=me.parentNode}me=le}a=E===-1||I===-1?null:{start:E,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(Mf={focusedElem:e,selectionRange:a},Gl=!1,pn=n;pn!==null;)if(n=pn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,pn=e;else for(;pn!==null;){switch(n=pn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,s=a.stateNode;try{var Le=ir(a.type,u);e=s.getSnapshotBeforeUpdate(Le,f),s.__reactInternalSnapshotBeforeUpdate=e}catch(Ke){Rt(a,a.return,Ke)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Tf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Tf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,pn=e;break}pn=n.return}}function lm(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Gi(e,a),s&4&&ao(5,a);break;case 1:if(Gi(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(v){Rt(a,a.return,v)}else{var u=ir(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(v){Rt(a,a.return,v)}}s&64&&nm(a),s&512&&ro(a,a.return);break;case 3:if(Gi(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Wh(e,n)}catch(v){Rt(a,a.return,v)}}break;case 27:n===null&&s&4&&sm(a);case 26:case 5:Gi(e,a),n===null&&s&4&&am(a),s&512&&ro(a,a.return);break;case 12:Gi(e,a);break;case 31:Gi(e,a),s&4&&fm(e,a);break;case 13:Gi(e,a),s&4&&dm(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Ex.bind(null,a),jx(e,a))));break;case 22:if(s=a.memoizedState!==null||Fi,!s){n=n!==null&&n.memoizedState!==null||on,u=Fi;var f=on;Fi=s,(on=n)&&!f?Vi(e,a,(a.subtreeFlags&8772)!==0):Gi(e,a),Fi=u,on=f}break;case 30:break;default:Gi(e,a)}}function cm(e){var n=e.alternate;n!==null&&(e.alternate=null,cm(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ae(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var jt=null,On=!1;function Hi(e,n,a){for(a=a.child;a!==null;)um(e,n,a),a=a.sibling}function um(e,n,a){if(De&&typeof De.onCommitFiberUnmount=="function")try{De.onCommitFiberUnmount(Qe,a)}catch{}switch(a.tag){case 26:on||Ai(a,n),Hi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:on||Ai(a,n);var s=jt,u=On;Ea(a.type)&&(jt=a.stateNode,On=!1),Hi(e,n,a),mo(a.stateNode),jt=s,On=u;break;case 5:on||Ai(a,n);case 6:if(s=jt,u=On,jt=null,Hi(e,n,a),jt=s,On=u,jt!==null)if(On)try{(jt.nodeType===9?jt.body:jt.nodeName==="HTML"?jt.ownerDocument.body:jt).removeChild(a.stateNode)}catch(f){Rt(a,n,f)}else try{jt.removeChild(a.stateNode)}catch(f){Rt(a,n,f)}break;case 18:jt!==null&&(On?(e=jt,ng(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),$r(e)):ng(jt,a.stateNode));break;case 4:s=jt,u=On,jt=a.stateNode.containerInfo,On=!0,Hi(e,n,a),jt=s,On=u;break;case 0:case 11:case 14:case 15:va(2,a,n),on||va(4,a,n),Hi(e,n,a);break;case 1:on||(Ai(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&im(a,n,s)),Hi(e,n,a);break;case 21:Hi(e,n,a);break;case 22:on=(s=on)||a.memoizedState!==null,Hi(e,n,a),on=s;break;default:Hi(e,n,a)}}function fm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{$r(e)}catch(a){Rt(n,n.return,a)}}}function dm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{$r(e)}catch(a){Rt(n,n.return,a)}}function gx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new om),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new om),n;default:throw Error(r(435,e.tag))}}function Sl(e,n){var a=gx(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=Tx.bind(null,e,s);s.then(u,u)}})}function zn(e,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s],f=e,v=n,E=v;e:for(;E!==null;){switch(E.tag){case 27:if(Ea(E.type)){jt=E.stateNode,On=!1;break e}break;case 5:jt=E.stateNode,On=!1;break e;case 3:case 4:jt=E.stateNode.containerInfo,On=!0;break e}E=E.return}if(jt===null)throw Error(r(160));um(f,v,u),jt=null,On=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)hm(n,e),n=n.sibling}var mi=null;function hm(e,n){var a=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:zn(n,e),Pn(e),s&4&&(va(3,e,e.return),ao(3,e),va(5,e,e.return));break;case 1:zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),s&64&&Fi&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var u=mi;if(zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),s&4){var f=a!==null?a.memoizedState:null;if(s=e.memoizedState,a===null)if(s===null)if(e.stateNode===null){e:{s=e.type,a=e.memoizedProps,u=u.ownerDocument||u;t:switch(s){case"title":f=u.getElementsByTagName("title")[0],(!f||f[oe]||f[$t]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(s),u.head.insertBefore(f,u.querySelector("head > title"))),yn(f,s,a),f[$t]=e,Ie(f),s=f;break e;case"link":var v=hg("link","href",u).get(s+(a.href||""));if(v){for(var E=0;E<v.length;E++)if(f=v[E],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){v.splice(E,1);break t}}f=u.createElement(s),yn(f,s,a),u.head.appendChild(f);break;case"meta":if(v=hg("meta","content",u).get(s+(a.content||""))){for(E=0;E<v.length;E++)if(f=v[E],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){v.splice(E,1);break t}}f=u.createElement(s),yn(f,s,a),u.head.appendChild(f);break;default:throw Error(r(468,s))}f[$t]=e,Ie(f),s=f}e.stateNode=s}else pg(u,e.type,e.stateNode);else e.stateNode=dg(u,s,e.memoizedProps);else f!==s?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,s===null?pg(u,e.type,e.stateNode):dg(u,s,e.memoizedProps)):s===null&&e.stateNode!==null&&Ku(e,e.memoizedProps,a.memoizedProps)}break;case 27:zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),a!==null&&s&4&&Ku(e,e.memoizedProps,a.memoizedProps);break;case 5:if(zn(n,e),Pn(e),s&512&&(on||a===null||Ai(a,a.return)),e.flags&32){u=e.stateNode;try{Mr(u,"")}catch(Le){Rt(e,e.return,Le)}}s&4&&e.stateNode!=null&&(u=e.memoizedProps,Ku(e,u,a!==null?a.memoizedProps:u)),s&1024&&($u=!0);break;case 6:if(zn(n,e),Pn(e),s&4){if(e.stateNode===null)throw Error(r(162));s=e.memoizedProps,a=e.stateNode;try{a.nodeValue=s}catch(Le){Rt(e,e.return,Le)}}break;case 3:if(Bl=null,u=mi,mi=zl(n.containerInfo),zn(n,e),mi=u,Pn(e),s&4&&a!==null&&a.memoizedState.isDehydrated)try{$r(n.containerInfo)}catch(Le){Rt(e,e.return,Le)}$u&&($u=!1,pm(e));break;case 4:s=mi,mi=zl(e.stateNode.containerInfo),zn(n,e),Pn(e),mi=s;break;case 12:zn(n,e),Pn(e);break;case 31:zn(n,e),Pn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Sl(e,s)));break;case 13:zn(n,e),Pn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(bl=ve()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Sl(e,s)));break;case 22:u=e.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,Q=Fi,de=on;if(Fi=Q||u,on=de||I,zn(n,e),on=de,Fi=Q,Pn(e),s&8192)e:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||I||Fi||on||ar(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(f=I.stateNode,u)v=f.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none";else{E=I.stateNode;var me=I.memoizedProps.style,te=me!=null&&me.hasOwnProperty("display")?me.display:null;E.style.display=te==null||typeof te=="boolean"?"":(""+te).trim()}}catch(Le){Rt(I,I.return,Le)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=u?"":I.memoizedProps}catch(Le){Rt(I,I.return,Le)}}}else if(n.tag===18){if(a===null){I=n;try{var le=I.stateNode;u?ig(le,!0):ig(I.stateNode,!1)}catch(Le){Rt(I,I.return,Le)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=e.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,Sl(e,a))));break;case 19:zn(n,e),Pn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Sl(e,s)));break;case 30:break;case 21:break;default:zn(n,e),Pn(e)}}function Pn(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(rm(s)){a=s;break}s=s.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=Qu(e);yl(e,f,u);break;case 5:var v=a.stateNode;a.flags&32&&(Mr(v,""),a.flags&=-33);var E=Qu(e);yl(e,E,v);break;case 3:case 4:var I=a.stateNode.containerInfo,Q=Qu(e);Ju(e,Q,I);break;default:throw Error(r(161))}}catch(de){Rt(e,e.return,de)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function pm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;pm(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Gi(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)lm(e,n.alternate,n),n=n.sibling}function ar(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:va(4,n,n.return),ar(n);break;case 1:Ai(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&im(n,n.return,a),ar(n);break;case 27:mo(n.stateNode);case 26:case 5:Ai(n,n.return),ar(n);break;case 22:n.memoizedState===null&&ar(n);break;case 30:ar(n);break;default:ar(n)}e=e.sibling}}function Vi(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,u=e,f=n,v=f.flags;switch(f.tag){case 0:case 11:case 15:Vi(u,f,a),ao(4,f);break;case 1:if(Vi(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(Q){Rt(s,s.return,Q)}if(s=f,u=s.updateQueue,u!==null){var E=s.stateNode;try{var I=u.shared.hiddenCallbacks;if(I!==null)for(u.shared.hiddenCallbacks=null,u=0;u<I.length;u++)Xh(I[u],E)}catch(Q){Rt(s,s.return,Q)}}a&&v&64&&nm(f),ro(f,f.return);break;case 27:sm(f);case 26:case 5:Vi(u,f,a),a&&s===null&&v&4&&am(f),ro(f,f.return);break;case 12:Vi(u,f,a);break;case 31:Vi(u,f,a),a&&v&4&&fm(u,f);break;case 13:Vi(u,f,a),a&&v&4&&dm(u,f);break;case 22:f.memoizedState===null&&Vi(u,f,a),ro(f,f.return);break;case 30:break;default:Vi(u,f,a)}n=n.sibling}}function ef(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Xs(a))}function tf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xs(e))}function gi(e,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)mm(e,n,a,s),n=n.sibling}function mm(e,n,a,s){var u=n.flags;switch(n.tag){case 0:case 11:case 15:gi(e,n,a,s),u&2048&&ao(9,n);break;case 1:gi(e,n,a,s);break;case 3:gi(e,n,a,s),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xs(e)));break;case 12:if(u&2048){gi(e,n,a,s),e=n.stateNode;try{var f=n.memoizedProps,v=f.id,E=f.onPostCommit;typeof E=="function"&&E(v,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(I){Rt(n,n.return,I)}}else gi(e,n,a,s);break;case 31:gi(e,n,a,s);break;case 13:gi(e,n,a,s);break;case 23:break;case 22:f=n.stateNode,v=n.alternate,n.memoizedState!==null?f._visibility&2?gi(e,n,a,s):so(e,n):f._visibility&2?gi(e,n,a,s):(f._visibility|=2,Vr(e,n,a,s,(n.subtreeFlags&10256)!==0||!1)),u&2048&&ef(v,n);break;case 24:gi(e,n,a,s),u&2048&&tf(n.alternate,n);break;default:gi(e,n,a,s)}}function Vr(e,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,v=n,E=a,I=s,Q=v.flags;switch(v.tag){case 0:case 11:case 15:Vr(f,v,E,I,u),ao(8,v);break;case 23:break;case 22:var de=v.stateNode;v.memoizedState!==null?de._visibility&2?Vr(f,v,E,I,u):so(f,v):(de._visibility|=2,Vr(f,v,E,I,u)),u&&Q&2048&&ef(v.alternate,v);break;case 24:Vr(f,v,E,I,u),u&&Q&2048&&tf(v.alternate,v);break;default:Vr(f,v,E,I,u)}n=n.sibling}}function so(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,u=s.flags;switch(s.tag){case 22:so(a,s),u&2048&&ef(s.alternate,s);break;case 24:so(a,s),u&2048&&tf(s.alternate,s);break;default:so(a,s)}n=n.sibling}}var oo=8192;function kr(e,n,a){if(e.subtreeFlags&oo)for(e=e.child;e!==null;)gm(e,n,a),e=e.sibling}function gm(e,n,a){switch(e.tag){case 26:kr(e,n,a),e.flags&oo&&e.memoizedState!==null&&ny(a,mi,e.memoizedState,e.memoizedProps);break;case 5:kr(e,n,a);break;case 3:case 4:var s=mi;mi=zl(e.stateNode.containerInfo),kr(e,n,a),mi=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=oo,oo=16777216,kr(e,n,a),oo=s):kr(e,n,a));break;default:kr(e,n,a)}}function vm(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function lo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];pn=s,xm(s,e)}vm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_m(e),e=e.sibling}function _m(e){switch(e.tag){case 0:case 11:case 15:lo(e),e.flags&2048&&va(9,e,e.return);break;case 3:lo(e);break;case 12:lo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Ml(e)):lo(e);break;default:lo(e)}}function Ml(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];pn=s,xm(s,e)}vm(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:va(8,n,n.return),Ml(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ml(n));break;default:Ml(n)}e=e.sibling}}function xm(e,n){for(;pn!==null;){var a=pn;switch(a.tag){case 0:case 11:case 15:va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Xs(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,pn=s;else e:for(a=e;pn!==null;){s=pn;var u=s.sibling,f=s.return;if(cm(s),s===a){pn=null;break e}if(u!==null){u.return=f,pn=u;break e}pn=f}}}var vx={getCacheForType:function(e){var n=_n(an),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return _n(an).controller.signal}},_x=typeof WeakMap=="function"?WeakMap:Map,St=0,Bt=null,ht=null,mt=0,wt=0,qn=null,_a=!1,jr=!1,nf=!1,ki=0,Yt=0,xa=0,rr=0,af=0,Yn=0,Xr=0,co=null,Bn=null,rf=!1,bl=0,ym=0,El=1/0,Tl=null,ya=null,cn=0,Sa=null,Wr=null,ji=0,sf=0,of=null,Sm=null,uo=0,lf=null;function Zn(){return(St&2)!==0&&mt!==0?mt&-mt:O.T!==null?pf():Cs()}function Mm(){if(Yn===0)if((mt&536870912)===0||vt){var e=G;G<<=1,(G&3932160)===0&&(G=262144),Yn=e}else Yn=536870912;return e=Xn.current,e!==null&&(e.flags|=32),Yn}function In(e,n,a){(e===Bt&&(wt===2||wt===9)||e.cancelPendingCommit!==null)&&(qr(e,0),Ma(e,mt,Yn,!1)),Zt(e,a),((St&2)===0||e!==Bt)&&(e===Bt&&((St&2)===0&&(rr|=a),Yt===4&&Ma(e,mt,Yn,!1)),wi(e))}function bm(e,n,a){if((St&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ve(e,n),u=s?Sx(e,n):uf(e,n,!0),f=s;do{if(u===0){jr&&!s&&Ma(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!xx(a)){u=uf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var v=0;else v=e.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;e:{var E=e;u=co;var I=E.current.memoizedState.isDehydrated;if(I&&(qr(E,v).flags|=256),v=uf(E,v,!1),v!==2){if(nf&&!I){E.errorRecoveryDisabledLanes|=f,rr|=f,u=4;break e}f=Bn,Bn=u,f!==null&&(Bn===null?Bn=f:Bn.push.apply(Bn,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){qr(e,0),Ma(e,n,0,!0);break}e:{switch(s=e,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Ma(s,n,Yn,!_a);break e;case 2:Bn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=bl+300-ve(),10<u)){if(Ma(s,n,Yn,!_a),Ze(s,0,!0)!==0)break e;ji=n,s.timeoutHandle=eg(Em.bind(null,s,a,Bn,Tl,rf,n,Yn,rr,Xr,_a,f,"Throttled",-0,0),u);break e}Em(s,a,Bn,Tl,rf,n,Yn,rr,Xr,_a,f,null,-0,0)}}break}while(!0);wi(e)}function Em(e,n,a,s,u,f,v,E,I,Q,de,me,te,le){if(e.timeoutHandle=-1,me=n.subtreeFlags,me&8192||(me&16785408)===16785408){me={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ci},gm(n,f,me);var Le=(f&62914560)===f?bl-ve():(f&4194048)===f?ym-ve():0;if(Le=iy(me,Le),Le!==null){ji=f,e.cancelPendingCommit=Le(Lm.bind(null,e,n,f,a,s,u,v,E,I,de,me,null,te,le)),Ma(e,f,v,!Q);return}}Lm(e,n,f,a,s,u,v,E,I)}function xx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!kn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ma(e,n,a,s){n&=~af,n&=~rr,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var u=n;0<u;){var f=31-je(u),v=1<<f;s[f]=-1,u&=~v}a!==0&&hn(e,a,n)}function Al(){return(St&6)===0?(fo(0),!1):!0}function cf(){if(ht!==null){if(wt===0)var e=ht.return;else e=ht,Ui=Ka=null,Eu(e),Br=null,qs=0,e=ht;for(;e!==null;)tm(e.alternate,e),e=e.return;ht=null}}function qr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Fx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ji=0,cf(),Bt=e,ht=a=Di(e.current,null),mt=n,wt=0,qn=null,_a=!1,jr=Ve(e,n),nf=!1,Xr=Yn=af=rr=xa=Yt=0,Bn=co=null,rf=!1,(n&8)!==0&&(n|=n&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=n;0<s;){var u=31-je(s),f=1<<u;n|=e[u],s&=~f}return ki=n,qo(),a}function Tm(e,n){it=null,O.H=to,n===Pr||n===tl?(n=Gh(),wt=3):n===du?(n=Gh(),wt=4):wt=n===Hu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,qn=n,ht===null&&(Yt=1,ml(e,ni(n,e.current)))}function Am(){var e=Xn.current;return e===null?!0:(mt&4194048)===mt?si===null:(mt&62914560)===mt||(mt&536870912)!==0?e===si:!1}function wm(){var e=O.H;return O.H=to,e===null?to:e}function Rm(){var e=O.A;return O.A=vx,e}function wl(){Yt=4,_a||(mt&4194048)!==mt&&Xn.current!==null||(jr=!0),(xa&134217727)===0&&(rr&134217727)===0||Bt===null||Ma(Bt,mt,Yn,!1)}function uf(e,n,a){var s=St;St|=2;var u=wm(),f=Rm();(Bt!==e||mt!==n)&&(Tl=null,qr(e,n)),n=!1;var v=Yt;e:do try{if(wt!==0&&ht!==null){var E=ht,I=qn;switch(wt){case 8:cf(),v=6;break e;case 3:case 2:case 9:case 6:Xn.current===null&&(n=!0);var Q=wt;if(wt=0,qn=null,Yr(e,E,I,Q),a&&jr){v=0;break e}break;default:Q=wt,wt=0,qn=null,Yr(e,E,I,Q)}}yx(),v=Yt;break}catch(de){Tm(e,de)}while(!0);return n&&e.shellSuspendCounter++,Ui=Ka=null,St=s,O.H=u,O.A=f,ht===null&&(Bt=null,mt=0,qo()),v}function yx(){for(;ht!==null;)Cm(ht)}function Sx(e,n){var a=St;St|=2;var s=wm(),u=Rm();Bt!==e||mt!==n?(Tl=null,El=ve()+500,qr(e,n)):jr=Ve(e,n);e:do try{if(wt!==0&&ht!==null){n=ht;var f=qn;t:switch(wt){case 1:wt=0,qn=null,Yr(e,n,f,1);break;case 2:case 9:if(Fh(f)){wt=0,qn=null,Nm(n);break}n=function(){wt!==2&&wt!==9||Bt!==e||(wt=7),wi(e)},f.then(n,n);break e;case 3:wt=7;break e;case 4:wt=5;break e;case 7:Fh(f)?(wt=0,qn=null,Nm(n)):(wt=0,qn=null,Yr(e,n,f,7));break;case 5:var v=null;switch(ht.tag){case 26:v=ht.memoizedState;case 5:case 27:var E=ht;if(v?mg(v):E.stateNode.complete){wt=0,qn=null;var I=E.sibling;if(I!==null)ht=I;else{var Q=E.return;Q!==null?(ht=Q,Rl(Q)):ht=null}break t}}wt=0,qn=null,Yr(e,n,f,5);break;case 6:wt=0,qn=null,Yr(e,n,f,6);break;case 8:cf(),Yt=6;break e;default:throw Error(r(462))}}Mx();break}catch(de){Tm(e,de)}while(!0);return Ui=Ka=null,O.H=s,O.A=u,St=a,ht!==null?0:(Bt=null,mt=0,qo(),Yt)}function Mx(){for(;ht!==null&&!ye();)Cm(ht)}function Cm(e){var n=$p(e.alternate,e,ki);e.memoizedProps=e.pendingProps,n===null?Rl(e):ht=n}function Nm(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=qp(a,n,n.pendingProps,n.type,void 0,mt);break;case 11:n=qp(a,n,n.pendingProps,n.type.render,n.ref,mt);break;case 5:Eu(n);default:tm(a,n),n=ht=Rh(n,ki),n=$p(a,n,ki)}e.memoizedProps=e.pendingProps,n===null?Rl(e):ht=n}function Yr(e,n,a,s){Ui=Ka=null,Eu(n),Br=null,qs=0;var u=n.return;try{if(ux(e,u,n,a,mt)){Yt=1,ml(e,ni(a,e.current)),ht=null;return}}catch(f){if(u!==null)throw ht=u,f;Yt=1,ml(e,ni(a,e.current)),ht=null;return}n.flags&32768?(vt||s===1?e=!0:jr||(mt&536870912)!==0?e=!1:(_a=e=!0,(s===2||s===9||s===3||s===6)&&(s=Xn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Dm(n,e)):Rl(n)}function Rl(e){var n=e;do{if((n.flags&32768)!==0){Dm(n,_a);return}e=n.return;var a=hx(n.alternate,n,ki);if(a!==null){ht=a;return}if(n=n.sibling,n!==null){ht=n;return}ht=n=e}while(n!==null);Yt===0&&(Yt=5)}function Dm(e,n){do{var a=px(e.alternate,e);if(a!==null){a.flags&=32767,ht=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){ht=e;return}ht=e=a}while(e!==null);Yt=6,ht=null}function Lm(e,n,a,s,u,f,v,E,I){e.cancelPendingCommit=null;do Cl();while(cn!==0);if((St&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=Qc,Nt(e,a,f,v,E,I),e===Bt&&(ht=Bt=null,mt=0),Wr=n,Sa=e,ji=a,sf=f,of=u,Sm=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Ax(qe,function(){return Bm(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=O.T,O.T=null,u=W.p,W.p=2,v=St,St|=4;try{mx(e,n,a)}finally{St=v,W.p=u,O.T=s}}cn=1,Um(),Om(),zm()}}function Um(){if(cn===1){cn=0;var e=Sa,n=Wr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var s=W.p;W.p=2;var u=St;St|=4;try{hm(n,e);var f=Mf,v=xh(e.containerInfo),E=f.focusedElem,I=f.selectionRange;if(v!==E&&E&&E.ownerDocument&&_h(E.ownerDocument.documentElement,E)){if(I!==null&&Wc(E)){var Q=I.start,de=I.end;if(de===void 0&&(de=Q),"selectionStart"in E)E.selectionStart=Q,E.selectionEnd=Math.min(de,E.value.length);else{var me=E.ownerDocument||document,te=me&&me.defaultView||window;if(te.getSelection){var le=te.getSelection(),Le=E.textContent.length,Ke=Math.min(I.start,Le),Ut=I.end===void 0?Ke:Math.min(I.end,Le);!le.extend&&Ke>Ut&&(v=Ut,Ut=Ke,Ke=v);var X=vh(E,Ke),V=vh(E,Ut);if(X&&V&&(le.rangeCount!==1||le.anchorNode!==X.node||le.anchorOffset!==X.offset||le.focusNode!==V.node||le.focusOffset!==V.offset)){var K=me.createRange();K.setStart(X.node,X.offset),le.removeAllRanges(),Ke>Ut?(le.addRange(K),le.extend(V.node,V.offset)):(K.setEnd(V.node,V.offset),le.addRange(K))}}}}for(me=[],le=E;le=le.parentNode;)le.nodeType===1&&me.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<me.length;E++){var pe=me[E];pe.element.scrollLeft=pe.left,pe.element.scrollTop=pe.top}}Gl=!!Sf,Mf=Sf=null}finally{St=u,W.p=s,O.T=a}}e.current=n,cn=2}}function Om(){if(cn===2){cn=0;var e=Sa,n=Wr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var s=W.p;W.p=2;var u=St;St|=4;try{lm(e,n.alternate,n)}finally{St=u,W.p=s,O.T=a}}cn=3}}function zm(){if(cn===4||cn===3){cn=0,xe();var e=Sa,n=Wr,a=ji,s=Sm;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?cn=5:(cn=0,Wr=Sa=null,Pm(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(ya=null),na(a),n=n.stateNode,De&&typeof De.onCommitFiberRoot=="function")try{De.onCommitFiberRoot(Qe,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=O.T,u=W.p,W.p=2,O.T=null;try{for(var f=e.onRecoverableError,v=0;v<s.length;v++){var E=s[v];f(E.value,{componentStack:E.stack})}}finally{O.T=n,W.p=u}}(ji&3)!==0&&Cl(),wi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===lf?uo++:(uo=0,lf=e):uo=0,fo(0)}}function Pm(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Xs(n)))}function Cl(){return Um(),Om(),zm(),Bm()}function Bm(){if(cn!==5)return!1;var e=Sa,n=sf;sf=0;var a=na(ji),s=O.T,u=W.p;try{W.p=32>a?32:a,O.T=null,a=of,of=null;var f=Sa,v=ji;if(cn=0,Wr=Sa=null,ji=0,(St&6)!==0)throw Error(r(331));var E=St;if(St|=4,_m(f.current),mm(f,f.current,v,a),St=E,fo(0,!1),De&&typeof De.onPostCommitFiberRoot=="function")try{De.onPostCommitFiberRoot(Qe,f)}catch{}return!0}finally{W.p=u,O.T=s,Pm(e,n)}}function Im(e,n,a){n=ni(a,n),n=Fu(e.stateNode,n,2),e=pa(e,n,2),e!==null&&(Zt(e,2),wi(e))}function Rt(e,n,a){if(e.tag===3)Im(e,e,a);else for(;n!==null;){if(n.tag===3){Im(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ya===null||!ya.has(s))){e=ni(a,e),a=Fp(2),s=pa(n,a,2),s!==null&&(Hp(a,s,n,e),Zt(s,2),wi(s));break}}n=n.return}}function ff(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new _x;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(nf=!0,u.add(a),e=bx.bind(null,e,n,a),n.then(e,e))}function bx(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Bt===e&&(mt&a)===a&&(Yt===4||Yt===3&&(mt&62914560)===mt&&300>ve()-bl?(St&2)===0&&qr(e,0):af|=a,Xr===mt&&(Xr=0)),wi(e)}function Fm(e,n){n===0&&(n=Tt()),e=qa(e,n),e!==null&&(Zt(e,n),wi(e))}function Ex(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Fm(e,a)}function Tx(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Fm(e,a)}function Ax(e,n){return A(e,n)}var Nl=null,Zr=null,df=!1,Dl=!1,hf=!1,ba=0;function wi(e){e!==Zr&&e.next===null&&(Zr===null?Nl=Zr=e:Zr=Zr.next=e),Dl=!0,df||(df=!0,Rx())}function fo(e,n){if(!hf&&Dl){hf=!0;do for(var a=!1,s=Nl;s!==null;){if(e!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var v=s.suspendedLanes,E=s.pingedLanes;f=(1<<31-je(42|e)+1)-1,f&=u&~(v&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,km(s,f))}else f=mt,f=Ze(s,s===Bt?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Ve(s,f)||(a=!0,km(s,f));s=s.next}while(a);hf=!1}}function wx(){Hm()}function Hm(){Dl=df=!1;var e=0;ba!==0&&Ix()&&(e=ba);for(var n=ve(),a=null,s=Nl;s!==null;){var u=s.next,f=Gm(s,n);f===0?(s.next=null,a===null?Nl=u:a.next=u,u===null&&(Zr=a)):(a=s,(e!==0||(f&3)!==0)&&(Dl=!0)),s=u}cn!==0&&cn!==5||fo(e),ba!==0&&(ba=0)}function Gm(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var v=31-je(f),E=1<<v,I=u[v];I===-1?((E&a)===0||(E&s)!==0)&&(u[v]=Ct(E,n)):I<=n&&(e.expiredLanes|=E),f&=~E}if(n=Bt,a=mt,a=Ze(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(wt===2||wt===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&re(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ve(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&re(s),na(a)){case 2:case 8:a=Ue;break;case 32:a=qe;break;case 268435456:a=_e;break;default:a=qe}return s=Vm.bind(null,e),a=A(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&re(s),e.callbackPriority=2,e.callbackNode=null,2}function Vm(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Cl()&&e.callbackNode!==a)return null;var s=mt;return s=Ze(e,e===Bt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(bm(e,s,n),Gm(e,ve()),e.callbackNode!=null&&e.callbackNode===a?Vm.bind(null,e):null)}function km(e,n){if(Cl())return null;bm(e,n,!0)}function Rx(){Hx(function(){(St&6)!==0?A(Re,wx):Hm()})}function pf(){if(ba===0){var e=Or;e===0&&(e=Ee,Ee<<=1,(Ee&261888)===0&&(Ee=256)),ba=e}return ba}function jm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Fo(""+e)}function Xm(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Cx(e,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=jm((u[Mn]||null).action),v=s.submitter;v&&(n=(n=v[Mn]||null)?jm(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var E=new ko("action","action",null,s,u);e.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ba!==0){var I=v?Xm(u,v):new FormData(u);Uu(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(E.preventDefault(),I=v?Xm(u,v):new FormData(u),Uu(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var mf=0;mf<Kc.length;mf++){var gf=Kc[mf],Nx=gf.toLowerCase(),Dx=gf[0].toUpperCase()+gf.slice(1);pi(Nx,"on"+Dx)}pi(Mh,"onAnimationEnd"),pi(bh,"onAnimationIteration"),pi(Eh,"onAnimationStart"),pi("dblclick","onDoubleClick"),pi("focusin","onFocus"),pi("focusout","onBlur"),pi(q_,"onTransitionRun"),pi(Y_,"onTransitionStart"),pi(Z_,"onTransitionCancel"),pi(Th,"onTransitionEnd"),en("onMouseEnter",["mouseout","mouseover"]),en("onMouseLeave",["mouseout","mouseover"]),en("onPointerEnter",["pointerout","pointerover"]),en("onPointerLeave",["pointerout","pointerover"]),At("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),At("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),At("onBeforeInput",["compositionend","keypress","textInput","paste"]),At("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),At("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),At("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ho));function Wm(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],u=s.event;s=s.listeners;e:{var f=void 0;if(n)for(var v=s.length-1;0<=v;v--){var E=s[v],I=E.instance,Q=E.currentTarget;if(E=E.listener,I!==f&&u.isPropagationStopped())break e;f=E,u.currentTarget=Q;try{f(u)}catch(de){Wo(de)}u.currentTarget=null,f=I}else for(v=0;v<s.length;v++){if(E=s[v],I=E.instance,Q=E.currentTarget,E=E.listener,I!==f&&u.isPropagationStopped())break e;f=E,u.currentTarget=Q;try{f(u)}catch(de){Wo(de)}u.currentTarget=null,f=I}}}}function pt(e,n){var a=n[Ns];a===void 0&&(a=n[Ns]=new Set);var s=e+"__bubble";a.has(s)||(qm(n,e,2,!1),a.add(s))}function vf(e,n,a){var s=0;n&&(s|=4),qm(a,e,s,n)}var Ll="_reactListening"+Math.random().toString(36).slice(2);function _f(e){if(!e[Ll]){e[Ll]=!0,$e.forEach(function(a){a!=="selectionchange"&&(Lx.has(a)||vf(a,!1,e),vf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ll]||(n[Ll]=!0,vf("selectionchange",!1,n))}}function qm(e,n,a,s){switch(Mg(n)){case 2:var u=sy;break;case 8:u=oy;break;default:u=Uf}a=u.bind(null,n,a,e),u=void 0,!Bc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function xf(e,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var v=s.tag;if(v===3||v===4){var E=s.stateNode.containerInfo;if(E===u)break;if(v===4)for(v=s.return;v!==null;){var I=v.tag;if((I===3||I===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;E!==null;){if(v=Ce(E),v===null)return;if(I=v.tag,I===5||I===6||I===26||I===27){s=f=v;continue e}E=E.parentNode}}s=s.return}Jd(function(){var Q=f,de=zc(a),me=[];e:{var te=Ah.get(e);if(te!==void 0){var le=ko,Le=e;switch(e){case"keypress":if(Go(a)===0)break e;case"keydown":case"keyup":le=T_;break;case"focusin":Le="focus",le=Gc;break;case"focusout":Le="blur",le=Gc;break;case"beforeblur":case"afterblur":le=Gc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=th;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=h_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=R_;break;case Mh:case bh:case Eh:le=g_;break;case Th:le=N_;break;case"scroll":case"scrollend":le=f_;break;case"wheel":le=L_;break;case"copy":case"cut":case"paste":le=__;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=ih;break;case"toggle":case"beforetoggle":le=O_}var Ke=(n&4)!==0,Ut=!Ke&&(e==="scroll"||e==="scrollend"),X=Ke?te!==null?te+"Capture":null:te;Ke=[];for(var V=Q,K;V!==null;){var pe=V;if(K=pe.stateNode,pe=pe.tag,pe!==5&&pe!==26&&pe!==27||K===null||X===null||(pe=Os(V,X),pe!=null&&Ke.push(po(V,pe,K))),Ut)break;V=V.return}0<Ke.length&&(te=new le(te,Le,null,a,de),me.push({event:te,listeners:Ke}))}}if((n&7)===0){e:{if(te=e==="mouseover"||e==="pointerover",le=e==="mouseout"||e==="pointerout",te&&a!==Oc&&(Le=a.relatedTarget||a.fromElement)&&(Ce(Le)||Le[ia]))break e;if((le||te)&&(te=de.window===de?de:(te=de.ownerDocument)?te.defaultView||te.parentWindow:window,le?(Le=a.relatedTarget||a.toElement,le=Q,Le=Le?Ce(Le):null,Le!==null&&(Ut=c(Le),Ke=Le.tag,Le!==Ut||Ke!==5&&Ke!==27&&Ke!==6)&&(Le=null)):(le=null,Le=Q),le!==Le)){if(Ke=th,pe="onMouseLeave",X="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(Ke=ih,pe="onPointerLeave",X="onPointerEnter",V="pointer"),Ut=le==null?te:Xe(le),K=Le==null?te:Xe(Le),te=new Ke(pe,V+"leave",le,a,de),te.target=Ut,te.relatedTarget=K,pe=null,Ce(de)===Q&&(Ke=new Ke(X,V+"enter",Le,a,de),Ke.target=K,Ke.relatedTarget=Ut,pe=Ke),Ut=pe,le&&Le)t:{for(Ke=Ux,X=le,V=Le,K=0,pe=X;pe;pe=Ke(pe))K++;pe=0;for(var ke=V;ke;ke=Ke(ke))pe++;for(;0<K-pe;)X=Ke(X),K--;for(;0<pe-K;)V=Ke(V),pe--;for(;K--;){if(X===V||V!==null&&X===V.alternate){Ke=X;break t}X=Ke(X),V=Ke(V)}Ke=null}else Ke=null;le!==null&&Ym(me,te,le,Ke,!1),Le!==null&&Ut!==null&&Ym(me,Ut,Le,Ke,!0)}}e:{if(te=Q?Xe(Q):window,le=te.nodeName&&te.nodeName.toLowerCase(),le==="select"||le==="input"&&te.type==="file")var _t=fh;else if(ch(te))if(dh)_t=j_;else{_t=V_;var Pe=G_}else le=te.nodeName,!le||le.toLowerCase()!=="input"||te.type!=="checkbox"&&te.type!=="radio"?Q&&Uc(Q.elementType)&&(_t=fh):_t=k_;if(_t&&(_t=_t(e,Q))){uh(me,_t,a,de);break e}Pe&&Pe(e,te,Q),e==="focusout"&&Q&&te.type==="number"&&Q.memoizedProps.value!=null&&Lc(te,"number",te.value)}switch(Pe=Q?Xe(Q):window,e){case"focusin":(ch(Pe)||Pe.contentEditable==="true")&&(Ar=Pe,qc=Q,Vs=null);break;case"focusout":Vs=qc=Ar=null;break;case"mousedown":Yc=!0;break;case"contextmenu":case"mouseup":case"dragend":Yc=!1,yh(me,a,de);break;case"selectionchange":if(W_)break;case"keydown":case"keyup":yh(me,a,de)}var st;if(kc)e:{switch(e){case"compositionstart":var gt="onCompositionStart";break e;case"compositionend":gt="onCompositionEnd";break e;case"compositionupdate":gt="onCompositionUpdate";break e}gt=void 0}else Tr?oh(e,a)&&(gt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(gt="onCompositionStart");gt&&(ah&&a.locale!=="ko"&&(Tr||gt!=="onCompositionStart"?gt==="onCompositionEnd"&&Tr&&(st=$d()):(oa=de,Ic="value"in oa?oa.value:oa.textContent,Tr=!0)),Pe=Ul(Q,gt),0<Pe.length&&(gt=new nh(gt,e,null,a,de),me.push({event:gt,listeners:Pe}),st?gt.data=st:(st=lh(a),st!==null&&(gt.data=st)))),(st=P_?B_(e,a):I_(e,a))&&(gt=Ul(Q,"onBeforeInput"),0<gt.length&&(Pe=new nh("onBeforeInput","beforeinput",null,a,de),me.push({event:Pe,listeners:gt}),Pe.data=st)),Cx(me,e,Q,a,de)}Wm(me,n)})}function po(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Ul(e,n){for(var a=n+"Capture",s=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Os(e,a),u!=null&&s.unshift(po(e,u,f)),u=Os(e,n),u!=null&&s.push(po(e,u,f))),e.tag===3)return s;e=e.return}return[]}function Ux(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ym(e,n,a,s,u){for(var f=n._reactName,v=[];a!==null&&a!==s;){var E=a,I=E.alternate,Q=E.stateNode;if(E=E.tag,I!==null&&I===s)break;E!==5&&E!==26&&E!==27||Q===null||(I=Q,u?(Q=Os(a,f),Q!=null&&v.unshift(po(a,Q,I))):u||(Q=Os(a,f),Q!=null&&v.push(po(a,Q,I)))),a=a.return}v.length!==0&&e.push({event:n,listeners:v})}var Ox=/\r\n?/g,zx=/\u0000|\uFFFD/g;function Zm(e){return(typeof e=="string"?e:""+e).replace(Ox,`
`).replace(zx,"")}function Km(e,n){return n=Zm(n),Zm(e)===n}function Lt(e,n,a,s,u,f){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||Mr(e,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&Mr(e,""+s);break;case"className":Pt(e,"class",s);break;case"tabIndex":Pt(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Pt(e,a,s);break;case"style":Kd(e,s,f);break;case"data":if(n!=="object"){Pt(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Fo(""+s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Lt(e,n,"name",u.name,u,null),Lt(e,n,"formEncType",u.formEncType,u,null),Lt(e,n,"formMethod",u.formMethod,u,null),Lt(e,n,"formTarget",u.formTarget,u,null)):(Lt(e,n,"encType",u.encType,u,null),Lt(e,n,"method",u.method,u,null),Lt(e,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Fo(""+s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=Ci);break;case"onScroll":s!=null&&pt("scroll",e);break;case"onScrollEnd":s!=null&&pt("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=Fo(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""+s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":pt("beforetoggle",e),pt("toggle",e),aa(e,"popover",s);break;case"xlinkActuate":gn(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":gn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":gn(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":gn(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":gn(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":gn(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":gn(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":gn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":gn(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":aa(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=c_.get(a)||a,aa(e,a,s))}}function yf(e,n,a,s,u,f){switch(a){case"style":Kd(e,s,f);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"children":typeof s=="string"?Mr(e,s):(typeof s=="number"||typeof s=="bigint")&&Mr(e,""+s);break;case"onScroll":s!=null&&pt("scroll",e);break;case"onScrollEnd":s!=null&&pt("scrollend",e);break;case"onClick":s!=null&&(e.onclick=Ci);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!et.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[Mn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof s=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,s,u);break e}a in e?e[a]=s:s===!0?e.setAttribute(a,""):aa(e,a,s)}}}function yn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pt("error",e),pt("load",e);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Lt(e,n,f,v,a,null)}}u&&Lt(e,n,"srcSet",a.srcSet,a,null),s&&Lt(e,n,"src",a.src,a,null);return;case"input":pt("invalid",e);var E=f=v=u=null,I=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var de=a[s];if(de!=null)switch(s){case"name":u=de;break;case"type":v=de;break;case"checked":I=de;break;case"defaultChecked":Q=de;break;case"value":f=de;break;case"defaultValue":E=de;break;case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(r(137,n));break;default:Lt(e,n,s,de,a,null)}}Us(e,f,E,I,Q,v,u,!1);return;case"select":pt("invalid",e),s=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":v=E;break;case"multiple":s=E;default:Lt(e,n,u,E,a,null)}n=f,a=v,e.multiple=!!s,n!=null?Sr(e,!!s,n,!1):a!=null&&Sr(e,!!s,a,!0);return;case"textarea":pt("invalid",e),f=u=s=null;for(v in a)if(a.hasOwnProperty(v)&&(E=a[v],E!=null))switch(v){case"value":s=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Lt(e,n,v,E,a,null)}Yd(e,s,u,f);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?e.selected=s&&typeof s!="function"&&typeof s!="symbol":Lt(e,n,I,s,a,null));return;case"dialog":pt("beforetoggle",e),pt("toggle",e),pt("cancel",e),pt("close",e);break;case"iframe":case"object":pt("load",e);break;case"video":case"audio":for(s=0;s<ho.length;s++)pt(ho[s],e);break;case"image":pt("error",e),pt("load",e);break;case"details":pt("toggle",e);break;case"embed":case"source":case"link":pt("error",e),pt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Lt(e,n,Q,s,a,null)}return;default:if(Uc(n)){for(de in a)a.hasOwnProperty(de)&&(s=a[de],s!==void 0&&yf(e,n,de,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Lt(e,n,E,s,a,null))}function Px(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,E=null,I=null,Q=null,de=null;for(le in a){var me=a[le];if(a.hasOwnProperty(le)&&me!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":I=me;default:s.hasOwnProperty(le)||Lt(e,n,le,null,s,me)}}for(var te in s){var le=s[te];if(me=a[te],s.hasOwnProperty(te)&&(le!=null||me!=null))switch(te){case"type":f=le;break;case"name":u=le;break;case"checked":Q=le;break;case"defaultChecked":de=le;break;case"value":v=le;break;case"defaultValue":E=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(r(137,n));break;default:le!==me&&Lt(e,n,te,le,s,me)}}Ls(e,v,E,I,Q,de,f,u);return;case"select":le=v=E=te=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":le=I;default:s.hasOwnProperty(f)||Lt(e,n,f,null,s,I)}for(u in s)if(f=s[u],I=a[u],s.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":te=f;break;case"defaultValue":E=f;break;case"multiple":v=f;default:f!==I&&Lt(e,n,u,f,s,I)}n=E,a=v,s=le,te!=null?Sr(e,!!a,te,!1):!!s!=!!a&&(n!=null?Sr(e,!!a,n,!0):Sr(e,!!a,a?[]:"",!1));return;case"textarea":le=te=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Lt(e,n,E,null,s,u)}for(v in s)if(u=s[v],f=a[v],s.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":te=u;break;case"defaultValue":le=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Lt(e,n,v,u,s,f)}qd(e,te,le);return;case"option":for(var Le in a)te=a[Le],a.hasOwnProperty(Le)&&te!=null&&!s.hasOwnProperty(Le)&&(Le==="selected"?e.selected=!1:Lt(e,n,Le,null,s,te));for(I in s)te=s[I],le=a[I],s.hasOwnProperty(I)&&te!==le&&(te!=null||le!=null)&&(I==="selected"?e.selected=te&&typeof te!="function"&&typeof te!="symbol":Lt(e,n,I,te,s,le));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ke in a)te=a[Ke],a.hasOwnProperty(Ke)&&te!=null&&!s.hasOwnProperty(Ke)&&Lt(e,n,Ke,null,s,te);for(Q in s)if(te=s[Q],le=a[Q],s.hasOwnProperty(Q)&&te!==le&&(te!=null||le!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(te!=null)throw Error(r(137,n));break;default:Lt(e,n,Q,te,s,le)}return;default:if(Uc(n)){for(var Ut in a)te=a[Ut],a.hasOwnProperty(Ut)&&te!==void 0&&!s.hasOwnProperty(Ut)&&yf(e,n,Ut,void 0,s,te);for(de in s)te=s[de],le=a[de],!s.hasOwnProperty(de)||te===le||te===void 0&&le===void 0||yf(e,n,de,te,s,le);return}}for(var X in a)te=a[X],a.hasOwnProperty(X)&&te!=null&&!s.hasOwnProperty(X)&&Lt(e,n,X,null,s,te);for(me in s)te=s[me],le=a[me],!s.hasOwnProperty(me)||te===le||te==null&&le==null||Lt(e,n,me,te,s,le)}function Qm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Bx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,v=u.initiatorType,E=u.duration;if(f&&E&&Qm(v)){for(v=0,E=u.responseEnd,s+=1;s<a.length;s++){var I=a[s],Q=I.startTime;if(Q>E)break;var de=I.transferSize,me=I.initiatorType;de&&Qm(me)&&(I=I.responseEnd,v+=de*(I<E?1:(E-Q)/(I-Q)))}if(--s,n+=8*(f+v)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Sf=null,Mf=null;function Ol(e){return e.nodeType===9?e:e.ownerDocument}function Jm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function $m(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function bf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ef=null;function Ix(){var e=window.event;return e&&e.type==="popstate"?e===Ef?!1:(Ef=e,!0):(Ef=null,!1)}var eg=typeof setTimeout=="function"?setTimeout:void 0,Fx=typeof clearTimeout=="function"?clearTimeout:void 0,tg=typeof Promise=="function"?Promise:void 0,Hx=typeof queueMicrotask=="function"?queueMicrotask:typeof tg<"u"?function(e){return tg.resolve(null).then(e).catch(Gx)}:eg;function Gx(e){setTimeout(function(){throw e})}function Ea(e){return e==="head"}function ng(e,n){var a=n,s=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(u),$r(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")mo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,mo(a);for(var f=a.firstChild;f;){var v=f.nextSibling,E=f.nodeName;f[oe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&mo(e.ownerDocument.body);a=u}while(a);$r(n)}function ig(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function Tf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Tf(a),ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Vx(e,n,a,s){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[oe])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=oi(e.nextSibling),e===null)break}return null}function kx(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=oi(e.nextSibling),e===null))return null;return e}function ag(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=oi(e.nextSibling),e===null))return null;return e}function Af(e){return e.data==="$?"||e.data==="$~"}function wf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function jx(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function oi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Rf=null;function rg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return oi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function sg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function og(e,n,a){switch(n=Ol(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function mo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ae(e)}var li=new Map,lg=new Set;function zl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Xi=W.d;W.d={f:Xx,r:Wx,D:qx,C:Yx,L:Zx,m:Kx,X:Jx,S:Qx,M:$x};function Xx(){var e=Xi.f(),n=Al();return e||n}function Wx(e){var n=ze(e);n!==null&&n.tag===5&&n.type==="form"?Tp(n):Xi.r(e)}var Kr=typeof document>"u"?null:document;function cg(e,n,a){var s=Kr;if(s&&typeof n=="string"&&n){var u=bn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),lg.has(u)||(lg.add(u),e={rel:e,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),yn(n,"link",e),Ie(n),s.head.appendChild(n)))}}function qx(e){Xi.D(e),cg("dns-prefetch",e,null)}function Yx(e,n){Xi.C(e,n),cg("preconnect",e,n)}function Zx(e,n,a){Xi.L(e,n,a);var s=Kr;if(s&&e&&n){var u='link[rel="preload"][as="'+bn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+bn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+bn(a.imageSizes)+'"]')):u+='[href="'+bn(e)+'"]';var f=u;switch(n){case"style":f=Qr(e);break;case"script":f=Jr(e)}li.has(f)||(e=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),li.set(f,e),s.querySelector(u)!==null||n==="style"&&s.querySelector(go(f))||n==="script"&&s.querySelector(vo(f))||(n=s.createElement("link"),yn(n,"link",e),Ie(n),s.head.appendChild(n)))}}function Kx(e,n){Xi.m(e,n);var a=Kr;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+bn(s)+'"][href="'+bn(e)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Jr(e)}if(!li.has(f)&&(e=x({rel:"modulepreload",href:e},n),li.set(f,e),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(vo(f)))return}s=a.createElement("link"),yn(s,"link",e),Ie(s),a.head.appendChild(s)}}}function Qx(e,n,a){Xi.S(e,n,a);var s=Kr;if(s&&e){var u=Ye(s).hoistableStyles,f=Qr(e);n=n||"default";var v=u.get(f);if(!v){var E={loading:0,preload:null};if(v=s.querySelector(go(f)))E.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":n},a),(a=li.get(f))&&Cf(e,a);var I=v=s.createElement("link");Ie(I),yn(I,"link",e),I._p=new Promise(function(Q,de){I.onload=Q,I.onerror=de}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Pl(v,n,s)}v={type:"stylesheet",instance:v,count:1,state:E},u.set(f,v)}}}function Jx(e,n){Xi.X(e,n);var a=Kr;if(a&&e){var s=Ye(a).hoistableScripts,u=Jr(e),f=s.get(u);f||(f=a.querySelector(vo(u)),f||(e=x({src:e,async:!0},n),(n=li.get(u))&&Nf(e,n),f=a.createElement("script"),Ie(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function $x(e,n){Xi.M(e,n);var a=Kr;if(a&&e){var s=Ye(a).hoistableScripts,u=Jr(e),f=s.get(u);f||(f=a.querySelector(vo(u)),f||(e=x({src:e,async:!0,type:"module"},n),(n=li.get(u))&&Nf(e,n),f=a.createElement("script"),Ie(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function ug(e,n,a,s){var u=(u=Se.current)?zl(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Qr(a.href),a=Ye(u).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Qr(a.href);var f=Ye(u).hoistableStyles,v=f.get(e);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,v),(f=u.querySelector(go(e)))&&!f._p&&(v.instance=f,v.state.loading=5),li.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},li.set(e,a),f||ey(u,e,a,v.state))),n&&s===null)throw Error(r(528,""));return v}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Jr(a),a=Ye(u).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Qr(e){return'href="'+bn(e)+'"'}function go(e){return'link[rel="stylesheet"]['+e+"]"}function fg(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function ey(e,n,a,s){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=e.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),yn(n,"link",a),Ie(n),e.head.appendChild(n))}function Jr(e){return'[src="'+bn(e)+'"]'}function vo(e){return"script[async]"+e}function dg(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+bn(a.href)+'"]');if(s)return n.instance=s,Ie(s),s;var u=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Ie(s),yn(s,"style",u),Pl(s,a.precedence,e),n.instance=s;case"stylesheet":u=Qr(a.href);var f=e.querySelector(go(u));if(f)return n.state.loading|=4,n.instance=f,Ie(f),f;s=fg(a),(u=li.get(u))&&Cf(s,u),f=(e.ownerDocument||e).createElement("link"),Ie(f);var v=f;return v._p=new Promise(function(E,I){v.onload=E,v.onerror=I}),yn(f,"link",s),n.state.loading|=4,Pl(f,a.precedence,e),n.instance=f;case"script":return f=Jr(a.src),(u=e.querySelector(vo(f)))?(n.instance=u,Ie(u),u):(s=a,(u=li.get(f))&&(s=x({},a),Nf(s,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ie(u),yn(u,"link",s),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Pl(s,a.precedence,e));return n.instance}function Pl(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,v=0;v<s.length;v++){var E=s[v];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Cf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Nf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Bl=null;function hg(e,n,a){if(Bl===null){var s=new Map,u=Bl=new Map;u.set(a,s)}else u=Bl,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[oe]||f[$t]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=e+v;var E=s.get(v);E?E.push(f):s.set(v,[f])}}return s}function pg(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function ty(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function mg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ny(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Qr(s.href),f=n.querySelector(go(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Il.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Ie(f);return}f=n.ownerDocument||n,s=fg(s),(u=li.get(u))&&Cf(s,u),f=f.createElement("link"),Ie(f);var v=f;v._p=new Promise(function(E,I){v.onload=E,v.onerror=I}),yn(f,"link",s),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Il.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Df=0;function iy(e,n){return e.stylesheets&&e.count===0&&Hl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&Hl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Df===0&&(Df=62500*Bx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Hl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Df?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function Il(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Hl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Fl=null;function Hl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Fl=new Map,n.forEach(ay,e),Fl=null,Il.call(e))}function ay(e,n){if(!(n.state.loading&4)){var a=Fl.get(e);if(a)var s=a.get(null);else{a=new Map,Fl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),s=v)}s&&a.set(null,s)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||s,f===s&&a.set(null,u),a.set(v,u),this.count++,s=Il.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var _o={$$typeof:R,Provider:null,Consumer:null,_currentValue:J,_currentValue2:J,_threadCount:0};function ry(e,n,a,s,u,f,v,E,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Wt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wt(0),this.hiddenUpdates=Wt(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function gg(e,n,a,s,u,f,v,E,I,Q,de,me){return e=new ry(e,n,a,v,I,Q,de,me,E),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),e.current=f,f.stateNode=e,n=cu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},hu(f),e}function vg(e){return e?(e=Cr,e):Cr}function _g(e,n,a,s,u,f){u=vg(u),s.context===null?s.context=u:s.pendingContext=u,s=ha(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=pa(e,s,n),a!==null&&(In(a,e,n),Zs(a,e,n))}function xg(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Lf(e,n){xg(e,n),(e=e.alternate)&&xg(e,n)}function yg(e){if(e.tag===13||e.tag===31){var n=qa(e,67108864);n!==null&&In(n,e,67108864),Lf(e,67108864)}}function Sg(e){if(e.tag===13||e.tag===31){var n=Zn();n=Rs(n);var a=qa(e,n);a!==null&&In(a,e,n),Lf(e,n)}}var Gl=!0;function sy(e,n,a,s){var u=O.T;O.T=null;var f=W.p;try{W.p=2,Uf(e,n,a,s)}finally{W.p=f,O.T=u}}function oy(e,n,a,s){var u=O.T;O.T=null;var f=W.p;try{W.p=8,Uf(e,n,a,s)}finally{W.p=f,O.T=u}}function Uf(e,n,a,s){if(Gl){var u=Of(s);if(u===null)xf(e,n,s,Vl,a),bg(e,s);else if(cy(u,e,n,a,s))s.stopPropagation();else if(bg(e,s),n&4&&-1<ly.indexOf(e)){for(;u!==null;){var f=ze(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=Te(f.pendingLanes);if(v!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;v;){var I=1<<31-je(v);E.entanglements[1]|=I,v&=~I}wi(f),(St&6)===0&&(El=ve()+500,fo(0))}}break;case 31:case 13:E=qa(f,2),E!==null&&In(E,f,2),Al(),Lf(f,2)}if(f=Of(s),f===null&&xf(e,n,s,Vl,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else xf(e,n,s,null,a)}}function Of(e){return e=zc(e),zf(e)}var Vl=null;function zf(e){if(Vl=null,e=Ce(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Vl=e,null}function Mg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ge()){case Re:return 2;case Ue:return 8;case qe:case rt:return 32;case _e:return 268435456;default:return 32}default:return 32}}var Pf=!1,Ta=null,Aa=null,wa=null,xo=new Map,yo=new Map,Ra=[],ly="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bg(e,n){switch(e){case"focusin":case"focusout":Ta=null;break;case"dragenter":case"dragleave":Aa=null;break;case"mouseover":case"mouseout":wa=null;break;case"pointerover":case"pointerout":xo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":yo.delete(n.pointerId)}}function So(e,n,a,s,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ze(n),n!==null&&yg(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function cy(e,n,a,s,u){switch(n){case"focusin":return Ta=So(Ta,e,n,a,s,u),!0;case"dragenter":return Aa=So(Aa,e,n,a,s,u),!0;case"mouseover":return wa=So(wa,e,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return xo.set(f,So(xo.get(f)||null,e,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,yo.set(f,So(yo.get(f)||null,e,n,a,s,u)),!0}return!1}function Eg(e){var n=Ce(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,ka(e.priority,function(){Sg(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,ka(e.priority,function(){Sg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function kl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Of(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);Oc=s,a.target.dispatchEvent(s),Oc=null}else return n=ze(a),n!==null&&yg(n),e.blockedOn=a,!1;n.shift()}return!0}function Tg(e,n,a){kl(e)&&a.delete(n)}function uy(){Pf=!1,Ta!==null&&kl(Ta)&&(Ta=null),Aa!==null&&kl(Aa)&&(Aa=null),wa!==null&&kl(wa)&&(wa=null),xo.forEach(Tg),yo.forEach(Tg)}function jl(e,n){e.blockedOn===n&&(e.blockedOn=null,Pf||(Pf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,uy)))}var Xl=null;function Ag(e){Xl!==e&&(Xl=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Xl===e&&(Xl=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],u=e[n+2];if(typeof s!="function"){if(zf(s||a)===null)continue;break}var f=ze(a);f!==null&&(e.splice(n,3),n-=3,Uu(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function $r(e){function n(I){return jl(I,e)}Ta!==null&&jl(Ta,e),Aa!==null&&jl(Aa,e),wa!==null&&jl(wa,e),xo.forEach(n),yo.forEach(n);for(var a=0;a<Ra.length;a++){var s=Ra[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<Ra.length&&(a=Ra[0],a.blockedOn===null);)Eg(a),a.blockedOn===null&&Ra.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],v=u[Mn]||null;if(typeof f=="function")v||Ag(a);else if(v){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Mn]||null)E=v.formAction;else if(zf(u)!==null)continue}else E=v.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),Ag(a)}}}function wg(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Bf(e){this._internalRoot=e}Wl.prototype.render=Bf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=Zn();_g(a,s,e,n,null,null)},Wl.prototype.unmount=Bf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;_g(e.current,2,null,e,null,null),Al(),n[ia]=null}};function Wl(e){this._internalRoot=e}Wl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Cs();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Ra.length&&n!==0&&n<Ra[a].priority;a++);Ra.splice(a,0,e),a===0&&Eg(e)}};var Rg=t.version;if(Rg!=="19.2.4")throw Error(r(527,Rg,"19.2.4"));W.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var fy={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{Qe=ql.inject(fy),De=ql}catch{}}return bo.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,s="",u=zp,f=Pp,v=Bp;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=gg(e,1,!1,null,null,a,s,null,u,f,v,wg),e[ia]=n.current,_f(e),new Bf(n)},bo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var s=!1,u="",f=zp,v=Pp,E=Bp,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=gg(e,1,!0,n,a??null,s,u,I,f,v,E,wg),n.context=vg(null),a=n.current,s=Zn(),s=Rs(s),u=ha(s),u.callback=null,pa(a,u,s),a=s,n.current.lanes=a,Zt(n,a),wi(n),e[ia]=n.current,_f(e),new Wl(n)},bo.version="19.2.4",bo}var Ig;function Sy(){if(Ig)return Hf.exports;Ig=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Hf.exports=yy(),Hf.exports}var My=Sy();const by=gv(My),Ey=()=>{const o=at.useRef(null);return at.useEffect(()=>{const t=o.current;if(!t)return;const i=t.getContext("2d");if(!i)return;class r{constructor(){this.x=Math.random()*t.clientWidth,this.y=Math.random()*t.clientHeight,this.vx=(Math.random()-.5)*1.5,this.vy=(Math.random()-.5)*1.5,this.size=Math.random()*2+1}update(){this.x+=this.vx,this.y+=this.vy,(this.x<0||this.x>t.clientWidth)&&(this.vx*=-1),(this.y<0||this.y>t.clientHeight)&&(this.vy*=-1)}draw(){i&&(i.beginPath(),i.arc(this.x,this.y,this.size,0,Math.PI*2),i.fillStyle="#22d3ee",i.fill())}}let l,c=[];const h=60,d=()=>{const y=window.devicePixelRatio||1,b=t.getBoundingClientRect();t.width=b.width*y,t.height=b.height*y,i.scale(y,y)},m=()=>{d(),c=[];for(let y=0;y<h;y++)c.push(new r)},p=()=>{i.clearRect(0,0,t.clientWidth,t.clientHeight),i.fillStyle="rgba(10, 10, 10, 0.1)",i.fillRect(0,0,t.clientWidth,t.clientHeight),window.scrollY>50&&c.forEach((b,w)=>{b.update(),b.draw();for(let T=w+1;T<c.length;T++){const M=b.x-c[T].x,_=b.y-c[T].y,z=Math.sqrt(M*M+_*_);z<100&&(i.beginPath(),i.strokeStyle=`rgba(34, 211, 238, ${1-z/100})`,i.lineWidth=.5,i.moveTo(b.x,b.y),i.lineTo(c[T].x,c[T].y),i.stroke())}}),l=requestAnimationFrame(p)};let g;const x=()=>{window.cancelAnimationFrame(l),clearTimeout(g),g=window.setTimeout(()=>{m(),p()},250)};return window.addEventListener("resize",x),m(),p(),()=>{cancelAnimationFrame(l),window.removeEventListener("resize",x)}},[]),S.jsx("canvas",{ref:o,className:"w-full h-full"})},Pd=()=>{const o=at.useCallback(r=>{window.history.pushState({},"",r==="home"?"/":`/${r}`),window.dispatchEvent(new PopStateEvent("popstate")),window.scrollTo(0,0)},[]),t=at.useCallback(r=>{setTimeout(()=>{document.getElementById(r)?.scrollIntoView({behavior:"smooth"})},100)},[]),i=at.useCallback(()=>{const r=window.location.pathname;return r==="/about"?"about":r==="/work"?"work":r==="/sponsorship"?"sponsorship":r==="/atom"?"atom":"home"},[]);return{navigateTo:o,scrollToSection:t,getInitialView:i}},No=({size:o=24,className:t=""})=>S.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,fill:"currentColor",viewBox:"0 0 16 16",className:t,children:S.jsx("path",{d:"M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"})}),Ty=({size:o=24,className:t=""})=>S.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,fill:"currentColor",viewBox:"0 0 24 24",className:t,children:S.jsx("path",{d:"M12 10.8c-1.6-3.6-5.3-5.4-8.4-5.4-1 0-1.8.1-2.3.3-.6.2-1 .8-.9 1.5.1 1.4 1.1 5.1 4.8 8.8-3.4 1.3-6.1 4.2-5.1 8.3.1.4.5.7.9.7h.1c3.5 0 7.3-3.3 10.9-9.1 3.6 5.8 7.4 9.1 10.9 9.1h.1c.4 0 .8-.3.9-.7 1-4.1-1.7-7-5.1-8.3 3.7-3.7 4.7-7.4 4.8-8.8.1-.7-.3-1.3-.9-1.5-.5-.2-1.3-.3-2.3-.3-3.1 0-6.8 1.8-8.4 5.4z"})}),Ay=({size:o=24,className:t=""})=>S.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,viewBox:"0 0 24 24",fill:"none",className:t,stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:[S.jsx("path",{d:"M2 15c3-6 8-9 12-7 3 1.8 3.5 4 6 4 1.5 0 2.5-0.8 3.5-1.8"}),S.jsx("path",{d:"M6 13c1.5-1.6 3-2 5-1.2 1.8.7 2.8 2 5 2.6"}),S.jsx("path",{d:"M9 17c2-1 4-2 7-1.5",opacity:"0.9"})]});const wy=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ry=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,r)=>r?r.toUpperCase():i.toLowerCase()),Fg=o=>{const t=Ry(o);return t.charAt(0).toUpperCase()+t.slice(1)},_v=(...o)=>o.filter((t,i,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===i).join(" ").trim(),Cy=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};var Ny={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Dy=at.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:h,...d},m)=>at.createElement("svg",{ref:m,...Ny,width:t,height:t,stroke:o,strokeWidth:r?Number(i)*24/Number(t):i,className:_v("lucide",l),...!c&&!Cy(d)&&{"aria-hidden":"true"},...d},[...h.map(([p,g])=>at.createElement(p,g)),...Array.isArray(c)?c:[c]]));const zt=(o,t)=>{const i=at.forwardRef(({className:r,...l},c)=>at.createElement(Dy,{ref:c,iconNode:t,className:_v(`lucide-${wy(Fg(o))}`,`lucide-${o}`,r),...l}));return i.displayName=Fg(o),i};const Ly=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Uy=zt("arrow-left",Ly);const Oy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Hg=zt("arrow-right",Oy);const zy=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],xv=zt("book-open",zy);const Py=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],By=zt("calendar",Py);const Iy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Fy=zt("check",Iy);const Hy=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Gy=zt("chevron-left",Hy);const Vy=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Bd=zt("chevron-right",Vy);const ky=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],jy=zt("clock",ky);const Xy=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],bd=zt("code-xml",Xy);const Wy=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],qy=zt("coffee",Wy);const Yy=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Zy=zt("copy",Yy);const Ky=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Id=zt("download",Ky);const Qy=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Fd=zt("external-link",Qy);const Jy=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Hd=zt("github",Jy);const $y=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],eS=zt("instagram",$y);const tS=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],nS=zt("linkedin",tS);const iS=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Ac=zt("mail",iS);const aS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],rS=zt("map-pin",aS);const sS=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],oS=zt("menu",sS);const lS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],cS=zt("play",lS);const uS=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],yv=zt("star",uS);const fS=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],dS=zt("tag",fS);const hS=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],pS=zt("twitter",hS);const mS=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],gS=zt("user",mS);const vS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Sv=zt("volume-2",vS);const _S=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Es=zt("x",_S);const xS=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],Mv=zt("youtube",xS);const yS=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],SS=zt("zap",yS),MS=({currentView:o,onOpenResume:t})=>{const{navigateTo:i}=Pd(),[r,l]=at.useState(!1);vv.useEffect(()=>{const h=()=>{l(!1)};if(r)return window.addEventListener("scroll",h),()=>window.removeEventListener("scroll",h)},[r]);const c=h=>{h(),l(!1)};return S.jsxs("nav",{className:"fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10",children:[S.jsxs("div",{className:"max-w-6xl mx-auto px-6 h-16 flex items-center justify-between",children:[S.jsxs("a",{href:"/",onClick:h=>{h.preventDefault(),i("home")},className:"flex items-center gap-2 font-bold text-xl tracking-tighter",children:[S.jsx(Ay,{size:28,className:"text-cyan-400"}),S.jsx("span",{className:"font-accent font-normal text-2xl",children:"ajenaration"})]}),S.jsxs("div",{className:"hidden md:flex items-center gap-8 text-sm font-medium text-gray-400",children:[S.jsx("button",{onClick:()=>i("home"),className:`hover:text-cyan-400 transition-colors ${o==="home"?"text-cyan-400":""}`,children:"Home"}),S.jsx("button",{onClick:()=>i("about"),className:`hover:text-cyan-400 transition-colors ${o==="about"?"text-cyan-400":""}`,children:"About"}),S.jsx("button",{onClick:()=>i("work"),className:`hover:text-cyan-400 transition-colors ${o==="work"?"text-cyan-400":""}`,children:"Work"}),S.jsx("button",{onClick:()=>i("sponsorship"),className:`hover:text-cyan-400 transition-colors ${o==="sponsorship"?"text-cyan-400":""}`,children:"Sponsorship"}),S.jsx("button",{onClick:t,className:"bg-white text-black px-4 py-2 rounded-full hover:bg-cyan-400 transition-all duration-300",children:"Hire Me"})]}),S.jsx("button",{className:"md:hidden p-2 text-gray-400 hover:text-cyan-400 transition-colors",onClick:()=>l(!r),"aria-label":r?"Close navigation menu":"Open navigation menu","aria-expanded":r,"aria-controls":"mobile-navigation",children:r?S.jsx(Es,{size:24}):S.jsx(oS,{size:24})})]}),r&&S.jsx("div",{id:"mobile-navigation",className:"md:hidden bg-[#0a0a0a]/95 border-t border-white/10",children:S.jsxs("div",{className:"px-6 py-4 space-y-4 flex flex-col",children:[S.jsx("button",{onClick:()=>c(()=>i("home")),className:`text-left py-2 transition-colors ${o==="home"?"text-cyan-400":"text-gray-400 hover:text-cyan-400"}`,children:"Home"}),S.jsx("button",{onClick:()=>c(()=>i("about")),className:`text-left py-2 transition-colors ${o==="about"?"text-cyan-400":"text-gray-400 hover:text-cyan-400"}`,children:"About"}),S.jsx("button",{onClick:()=>c(()=>i("work")),className:`text-left py-2 transition-colors ${o==="work"?"text-cyan-400":"text-gray-400 hover:text-cyan-400"}`,children:"Work"}),S.jsx("button",{onClick:()=>c(()=>i("sponsorship")),className:`text-left py-2 transition-colors ${o==="sponsorship"?"text-cyan-400":"text-gray-400 hover:text-cyan-400"}`,children:"Sponsorship"}),S.jsx("button",{onClick:()=>{c(t)},className:"bg-white text-black px-4 py-2 rounded-full hover:bg-cyan-400 transition-all duration-300 font-medium w-full",children:"Hire Me"})]})})]})},bS=()=>S.jsx("footer",{className:"py-10 border-t border-white/10 text-center text-gray-500 text-sm",children:S.jsxs("p",{children:["© 2026 ",S.jsx("span",{className:"font-accent",children:"ajenaration"}),"."]})}),sr={github:"https://github.com/ajenaration",twitter:"https://twitter.com/ajenaration",instagram:"https://instagram.com/ajenaration",tiktok:"https://tiktok.com/@ajenaration",youtube:"https://youtube.com/@ajenaration",bluesky:"https://bsky.app/profile/ajenaration.bsky.social",linkedin:"https://linkedin.com/in/ayana-n/"},za=["TECHGEAR","ROGERS","FIDO","A&CO","LOGIC","MLH","TAIT"],ES="/assets/ajenaration-main-DeU9qA05.jpg",TS=({onOpenAboutModal:o})=>S.jsx("section",{id:"home",className:"pt-32 pb-20 px-6",children:S.jsxs("div",{className:"max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center",children:[S.jsxs("div",{children:[S.jsxs("button",{onClick:o,className:"flex flex-row items-start md:items-start gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-6 uppercase tracking-widest hover:bg-cyan-500/20 transition-colors cursor-pointer w-fit",children:[S.jsx(SS,{size:12,className:"flex-shrink-0 mt-0.5"}),S.jsx("span",{className:"text-left",children:"Available for Developer Advocate and Backend Roles"})]}),S.jsxs("h1",{className:"text-5xl md:text-7xl font-bold leading-tight mb-6",children:["Backend engineer. ",S.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500",children:"Developer advocate."})]}),S.jsx("p",{className:"text-xl text-gray-400 mb-8 leading-relaxed",children:"I turn complex technology into clear, useful experiences through engineering, education, and storytelling."}),S.jsxs("div",{className:"flex flex-col sm:flex-row gap-3 mb-8",children:[S.jsxs("a",{href:"#work",className:"inline-flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 text-black font-bold rounded-xl hover:bg-cyan-400 transition-colors",children:["View My Work ",S.jsx(Bd,{size:18})]}),S.jsx("a",{href:"/ayana-n-resume.pdf",download:!0,className:"inline-flex items-center justify-center px-6 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:border-cyan-400/50 hover:text-cyan-400 transition-colors",children:"Download Resume"})]}),S.jsxs("div",{className:"grid grid-cols-7 md:flex md:items-center gap-2 md:gap-2 px-0",children:[S.jsx("a",{href:sr.github,target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:S.jsx(Hd,{size:24})}),S.jsx("a",{href:sr.twitter,target:"_blank",rel:"noopener noreferrer","aria-label":"Twitter",className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:S.jsx(pS,{size:24})}),S.jsx("a",{href:sr.linkedin,target:"_blank",rel:"noopener noreferrer","aria-label":"LinkedIn",className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:S.jsx(nS,{size:24})}),S.jsx("a",{href:sr.instagram,target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:S.jsx(eS,{size:24})}),S.jsx("a",{href:sr.youtube,target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:S.jsx(Mv,{size:24})}),S.jsx("a",{href:sr.tiktok,target:"_blank",rel:"noopener noreferrer","aria-label":"TikTok",className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:S.jsx(No,{size:24})}),S.jsx("a",{href:sr.bluesky,target:"_blank",rel:"noopener noreferrer","aria-label":"Bluesky",className:"p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center",children:S.jsx(Ty,{size:24})})]})]}),S.jsxs("div",{className:"flex flex-col items-center max-w-lg mx-auto",children:[S.jsxs("div",{className:"relative w-full",children:[S.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),S.jsx("img",{src:ES,alt:"Ayana smiling in a four-photo collage",className:"relative rounded-2xl border border-white/10 shadow-2xl w-full h-[280px] md:h-[450px] object-cover object-top"})]}),S.jsxs("div",{className:"flex items-center gap-2 mt-8 text-gray-400",children:[S.jsx(rS,{size:16,className:"text-cyan-400"}),S.jsx("span",{className:"text-sm font-medium",children:"Toronto & New York"})]})]})]})}),AS=[{id:1,title:"Atom — Generative Particle Study",description:"A creative-coding experiment built while learning Claude: procedural Three.js particles morph through six forms, with Claude generating short reflections on the visuals.",tags:["Three.js","React","TypeScript","Claude API","Generative Art"],image:"/images/atom-particles.svg",link:"",demoUrl:"/atom"},{id:2,title:"Pokéview",description:"Built a community data platform for Pokémon trainers with collection analytics, trainer profiles, and searchable in-game data.",tags:["PHP","AWS","MySQL","JavaScript"],image:"/images/pv-01.gif",link:"https://github.com/ajenaration/pokeview"},{id:3,title:"Mobile/Web Inventory Upgrade @ Rogers/Fido",description:"Contributed to a Rogers/Fido inventory upgrade focused on dependable tracking, reconciliation, and order processing across web and mobile workflows.",tags:["React","Node.js","Supply Chain","Full Stack","Enterprise Systems"],image:"/images/r-01.gif",link:""}],wS=[{id:13,title:"Think Like a Lead Engineer: System Design for Beginners",excerpt:"Demystifying system design through three mental models refined from 100+ production engineering interviews. Learn the Sprocky Checklist, think about what others miss, and apply the Grandma Test to solve any system design problem with confidence.",date:"January 18, 2026",readTime:"15 min read",platform:"Medium",url:"#"},{id:1,title:"AI Tools & Workflows: Building Your Development Stack in 2025",excerpt:"Explore essential AI tools and workflows that are transforming development. From code generation to automation, discover how to integrate these tools into your development process.",date:"January 18, 2026",readTime:"13 min read",platform:"Medium",url:"#"},{id:2,title:"Documenting AI: Best Practices for AI Tool Integration",excerpt:"Learn how to document and standardize AI tool usage across your team. Create workflows that maximize efficiency while maintaining code quality and team collaboration.",date:"January 16, 2026",readTime:"11 min read",platform:"Dev.to",url:"#"}],bv=({project:o,onClick:t})=>S.jsxs("button",{type:"button",onClick:t,className:"group relative w-full text-left bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all cursor-pointer",children:[S.jsxs("div",{className:"h-48 overflow-hidden",children:[S.jsx("div",{className:"absolute inset-0 bg-cyan-500/10 group-hover:bg-cyan-500/0 transition-colors z-10"}),S.jsx("img",{src:o.image,alt:o.title,className:"w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"})]}),S.jsxs("div",{className:"p-6",children:[S.jsx("div",{className:"flex flex-wrap gap-2 mb-4",children:o.tags.map(i=>S.jsx("span",{className:"text-xs font-bold px-2 py-1 bg-white/5 rounded text-cyan-400",children:i},i))}),S.jsxs("h3",{className:"text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors flex items-center gap-2",children:[o.title," ",S.jsx(Fd,{size:16,className:"opacity-0 group-hover:opacity-100 transition-opacity"})]}),S.jsx("p",{className:"text-gray-400 text-sm leading-relaxed",children:o.description})]})]}),Ev=({post:o,onClick:t})=>S.jsxs("button",{type:"button",onClick:t,className:"block w-full text-left group p-6 bg-[#1a1a1a] border border-white/10 rounded-2xl hover:border-cyan-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all cursor-pointer",children:[S.jsxs("div",{className:"flex justify-between items-start mb-4",children:[S.jsx("span",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:o.platform}),S.jsxs("span",{className:"text-xs text-gray-500",children:[o.date," • ",o.readTime]})]}),S.jsx("h3",{className:"text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors",children:o.title}),S.jsx("p",{className:"text-gray-400 text-sm mb-4",children:o.excerpt}),S.jsxs("div",{className:"flex items-center gap-2 text-sm font-bold text-white group-hover:text-cyan-400 transition-colors",children:["Read Article ",S.jsx(Bd,{size:16})]})]}),RS=({onOpenProjectDetail:o,onOpenBlogDetail:t})=>{const{navigateTo:i}=Pd(),[r,l]=at.useState("projects");return S.jsx("section",{id:"work",className:"py-20 px-6",children:S.jsxs("div",{className:"max-w-6xl mx-auto",children:[S.jsx("div",{className:"flex justify-center mb-16",children:S.jsxs("div",{role:"tablist","aria-label":"Featured content",className:"inline-flex p-1 bg-white/5 rounded-2xl border border-white/10",children:[S.jsxs("button",{role:"tab",id:"projects-tab","aria-controls":"projects-panel","aria-selected":r==="projects",onClick:()=>l("projects"),className:`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${r==="projects"?"bg-cyan-500 text-black shadow-lg shadow-cyan-500/20":"text-gray-400 hover:text-white"}`,children:[S.jsx(bd,{size:18})," Projects"]}),S.jsxs("button",{role:"tab",id:"blog-tab","aria-controls":"blog-panel","aria-selected":r==="blog",onClick:()=>l("blog"),className:`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${r==="blog"?"bg-cyan-500 text-black shadow-lg shadow-cyan-500/20":"text-gray-400 hover:text-white"}`,children:[S.jsx(xv,{size:18})," Blog Posts"]})]})}),r==="projects"?S.jsxs("div",{role:"tabpanel",id:"projects-panel","aria-labelledby":"projects-tab",children:[S.jsx("div",{className:"grid md:grid-cols-3 gap-8 mb-12",children:AS.map(c=>S.jsx(bv,{project:c,onClick:()=>o(c)},c.id))}),S.jsx("div",{className:"flex justify-center",children:S.jsxs("button",{onClick:()=>i("work"),className:"flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold rounded-xl transition-all transform hover:scale-105",children:["View All Projects ",S.jsx(Hg,{size:20})]})})]}):S.jsxs("div",{role:"tabpanel",id:"blog-panel","aria-labelledby":"blog-tab",children:[S.jsx("div",{className:"max-w-3xl mx-auto space-y-6 mb-12",children:wS.map(c=>S.jsx(Ev,{post:c,onClick:()=>t(c)},c.id))}),S.jsx("div",{className:"flex justify-center",children:S.jsxs("button",{onClick:()=>i("work"),className:"flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold rounded-xl transition-all transform hover:scale-105",children:["View All Articles ",S.jsx(Hg,{size:20})]})})]})]})})},CS=()=>S.jsxs("section",{id:"sponsorship",className:"py-12 border-t-2 border-b-2 border-cyan-500/60 relative overflow-hidden shadow-[0_0_20px_rgba(34,211,238,0.3),inset_0_0_20px_rgba(34,211,238,0.1)]",children:[S.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-blue-500/5 pointer-events-none"}),S.jsxs("div",{className:"max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8",children:[S.jsxs("div",{className:"flex items-center gap-4 shrink-0",children:[S.jsx(yv,{className:"text-yellow-400 fill-yellow-400"}),S.jsx("p",{className:"text-lg font-medium",children:"Trusted by industry leaders for hardware reviews & technical advocacy."})]}),S.jsx("div",{className:"w-full md:w-1/2 overflow-hidden relative marquee-mask",children:S.jsx("div",{className:"flex gap-8 animate-scroll whitespace-nowrap w-max opacity-50 grayscale hover:grayscale-0 transition-all",children:[...za,...za,...za,...za].map((o,t)=>S.jsx("span",{className:"font-semibold text-sm tracking-wider",children:o},t))})})]})]}),NS=()=>S.jsx("section",{className:"py-20 px-6 bg-gradient-to-b from-transparent to-cyan-950/20",children:S.jsxs("div",{className:"max-w-4xl mx-auto text-center",children:[S.jsx("h2",{className:"text-4xl font-bold mb-6",children:"Let's build something legendary."}),S.jsx("p",{className:"text-xl text-gray-400 mb-10",children:"Looking for a technical speaker, hardware reviewer, or a developer advocate to grow your community?"}),S.jsxs("div",{className:"flex flex-col md:flex-row justify-center gap-4",children:[S.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center justify-center gap-2 bg-white text-black font-bold px-8 py-4 rounded-xl hover:bg-cyan-400 transition-all",children:[S.jsx(Ac,{size:20})," Let's collab"]}),S.jsxs("a",{href:"https://buymeacoffee.com/ajena",target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 bg-white/10 border border-white/10 text-gray-100 font-bold px-8 py-4 rounded-xl hover:bg-white/20 transition-all",children:[S.jsx(qy,{size:20})," Support me"]})]})]})}),DS=({onOpenAboutModal:o,onOpenProjectDetail:t,onOpenBlogDetail:i})=>S.jsxs(S.Fragment,{children:[S.jsx(TS,{onOpenAboutModal:o}),S.jsx(CS,{}),S.jsx(RS,{onOpenProjectDetail:t,onOpenBlogDetail:i}),S.jsx(NS,{})]}),Tv={"Languages & Frameworks":["Python","C#",".NET","Swift","Bash","Java","AngularJS","PHP","Spring Boot"],"Cloud & DevOps":["AWS","Azure","Docker","Kubernetes","GitHub Actions","Terraform"],Databases:["MySQL","PostgreSQL","MongoDB","ELK Stack","Oracle SQL"],"Tools & Observability":["Git","Postman","Linux","Dynatrace","JIRA","Grafana","Datadog","Splunk"],Security:["VPN","PKI","SSL","Vault","Incident Management"],"AI & ML":["TensorFlow","PyTorch","Scikit-learn","MLOps","Predictive Analytics"]},Av="/assets/fullname-DrKbOSlP.mp3",LS=({onNavigate:o})=>{const t=()=>{new Audio(Av).play()};return S.jsx("div",{className:"pt-32 pb-20 px-6 min-h-screen",children:S.jsxs("div",{className:"relative w-full max-w-6xl mx-auto",children:[S.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),S.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[S.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a]",children:[S.jsxs("div",{className:"flex items-center gap-4",children:[S.jsxs("div",{className:"flex gap-2",children:[S.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500/80"}),S.jsx("div",{className:"w-3 h-3 rounded-full bg-yellow-500/80"}),S.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500/80"})]}),S.jsxs("div",{className:"font-mono text-sm flex items-center gap-2",children:[S.jsx("span",{className:"text-green-400",children:"➜"}),S.jsx("span",{className:"text-cyan-400",children:"~"}),S.jsx("span",{className:"text-white",children:"sudo whoami"}),S.jsx("span",{className:"animate-blink w-2 h-4 bg-gray-400 block"})]})]}),S.jsx("button",{onClick:()=>o("home"),className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white",children:S.jsx(Es,{size:20})})]}),S.jsxs("div",{className:"p-8 space-y-12 bg-[#0a0a0a]",children:[S.jsxs("div",{children:[S.jsxs("h3",{className:"text-xl font-bold mb-2 text-white",children:["I'm ajena (/ə ˈjenə/)",S.jsx("button",{onClick:t,className:"inline-flex mx-2 align-middle p-1.5 bg-white/10 rounded-full hover:bg-cyan-500/20 text-cyan-400 transition-colors",title:"Play pronunciation",children:S.jsx(Sv,{size:16})}),", a Production Engineer based at the intersection of hardware and software."]}),S.jsx("p",{className:"text-gray-400 leading-relaxed",children:"My work focuses on making complex technology accessible through storytelling and interactive media. My journey in tech is fueled by curiosity, creativity, and a relentless pursuit of knowledge. I'm a passionate technologist driven by the desire to build meaningful connections and foster innovation within developer communities."})]}),S.jsxs("div",{children:[S.jsx("h4",{className:"text-sm font-bold uppercase tracking-wider text-cyan-400 mb-6",children:"Tech Stack"}),S.jsx("div",{className:"grid md:grid-cols-2 gap-8",children:Object.entries(Tv).map(([i,r])=>S.jsxs("div",{children:[S.jsx("h5",{className:"text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider",children:i}),S.jsx("div",{className:"flex flex-wrap gap-2",children:r.map(l=>S.jsx("span",{className:"px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-gray-300",children:l},l))})]},i))})]}),S.jsxs("div",{children:[S.jsx("h4",{className:"text-sm font-bold uppercase tracking-wider text-cyan-400 mb-2",children:"DevRel & Sponsorships"}),S.jsx("p",{className:"text-gray-400 leading-relaxed mb-6",children:"I partner with innovative dev tools, API platforms, and open-source projects to create technical content that drives adoption. From SDK walkthroughs to infrastructure deep-dives, I help developers build the future."}),S.jsxs("div",{className:"flex flex-col md:flex-row gap-4",children:[S.jsxs("a",{href:"mailto:collab@ajenaration.com?subject=Media%20Kit%20Request&body=Hi%20Ayana%2C%0A%0AI%27d%20like%20to%20request%20your%20media%20kit!%0A%0AThank%20you%2C",className:"flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all w-full md:w-auto justify-center",children:[S.jsx(Id,{size:18})," Download Media Kit"]}),S.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all w-full md:w-auto justify-center",children:[S.jsx(Ac,{size:18})," Email Me"]})]})]})]})]})]})})},US=[{platform:"YouTube",icon:S.jsx(Mv,{size:20}),url:"https://www.youtube.com/watch?v=8m58xF2bnI8",views:"12.5K",title:"FlixList Project Walkthrough",image:"https://img.youtube.com/vi/8m58xF2bnI8/maxresdefault.jpg"},{platform:"TikTok",icon:S.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7563638573807766814",views:"45.2K",title:"What I Do When us-east-1 is Down",image:"/images/r-01.gif"},{platform:"TikTok",icon:S.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7563720367739505951",views:"82.1K",title:"Day in the Life ft. PagerDuty",image:"/images/r-02.gif"},{platform:"TikTok",icon:S.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7574134173900885279",views:"28.4K",title:"Working Hard When Cloudflare is Down",image:"/images/r-03.png"},{platform:"TikTok",icon:S.jsx(No,{size:20}),url:"https://www.tiktok.com/@ajenaration/video/7574331979953474846",views:"156K",title:"Work vs Personal: Another Cloudflare Outage",image:"/images/hello-2.jpg"}],OS=({onNavigate:o})=>S.jsx("div",{className:"pt-32 pb-20 px-6 min-h-screen",children:S.jsxs("div",{className:"max-w-6xl mx-auto",children:[S.jsxs("div",{className:"text-center mb-16",children:[S.jsxs("h1",{className:"text-5xl font-bold mb-6",children:["Sponsorships & ",S.jsx("span",{className:"text-cyan-400",children:"Collaborations"})]}),S.jsx("p",{className:"text-xl text-gray-400 max-w-2xl mx-auto",children:"Partnering with brands to tell compelling technical stories. From hardware reviews to developer advocacy, I help bridge the gap between product and community."})]}),S.jsxs("div",{className:"mb-20 py-12 border-t-2 border-b-2 border-cyan-500/60 relative overflow-hidden shadow-[0_0_20px_rgba(34,211,238,0.3),inset_0_0_20px_rgba(34,211,238,0.1)]",children:[S.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-blue-500/5 pointer-events-none"}),S.jsxs("div",{className:"max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8",children:[S.jsxs("div",{className:"flex items-center gap-4 shrink-0",children:[S.jsx(yv,{className:"text-yellow-400 fill-yellow-400"}),S.jsx("p",{className:"text-lg font-medium",children:"Trusted by industry leaders for hardware reviews & technical advocacy."})]}),S.jsx("div",{className:"w-full md:w-1/2 overflow-hidden relative marquee-mask",children:S.jsx("div",{className:"flex gap-8 animate-scroll whitespace-nowrap w-max opacity-50 grayscale hover:grayscale-0 transition-all",children:[...za,...za,...za,...za].map((t,i)=>S.jsx("span",{className:"font-semibold text-sm tracking-wider",children:t},i))})})]})]}),S.jsxs("h2",{className:"text-3xl font-bold mb-8 flex items-center gap-3",children:[S.jsx(cS,{className:"text-cyan-400"})," Content Showcase"]}),S.jsx("div",{className:"grid md:grid-cols-2 lg:grid-cols-3 gap-6",children:US.map((t,i)=>S.jsxs("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:"block group relative overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a] hover:border-cyan-500/50 transition-all",children:[S.jsxs("div",{className:"aspect-video overflow-hidden",children:[S.jsx("img",{src:t.image,alt:t.title,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"}),S.jsx("div",{className:"absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors flex items-center justify-center",children:S.jsx("div",{className:"w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform",children:t.icon})})]}),S.jsxs("div",{className:"p-4",children:[S.jsxs("div",{className:"flex justify-between items-start mb-2",children:[S.jsx("span",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:t.platform}),S.jsxs("span",{className:"text-xs text-gray-400 flex items-center gap-1",children:[t.views," views"]})]}),S.jsx("h3",{className:"font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1",children:t.title})]})]},i))})]})}),Gg=({children:o,title:t,className:i=""})=>{const r=at.useRef(null),[l,c]=at.useState(!1),[h,d]=at.useState(!1),[m,p]=at.useState(0),[g,x]=at.useState(0),y=z=>{d(!0),p(z.pageX-(r.current?.offsetLeft||0)),x(r.current?.scrollLeft||0)},b=()=>{d(!1)},w=z=>{if(!h||!r.current)return;z.preventDefault();const P=(z.pageX-(r.current?.offsetLeft||0)-m)*2;r.current.scrollLeft=g-P},T=()=>{c(!0)},M=()=>{c(!1),d(!1)},_=z=>{r.current&&r.current.scrollBy({left:z==="left"?-400:400,behavior:"smooth"})};return S.jsx("section",{className:`py-20 px-6 ${i}`,children:S.jsxs("div",{className:"max-w-7xl mx-auto",children:[S.jsxs("div",{className:"mb-12 flex items-end justify-between",children:[S.jsxs("div",{children:[S.jsx("h2",{className:"text-4xl md:text-5xl font-bold",children:t}),S.jsx("div",{className:"h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mt-4 rounded-full"})]}),S.jsx("p",{className:"text-sm text-gray-400 hidden md:block",children:h?"Release to stop":"Drag to explore"})]}),S.jsxs("div",{className:"relative group",onMouseEnter:T,onMouseLeave:M,children:[S.jsx("div",{className:"absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#0a0a0a] to-transparent z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"}),S.jsx("div",{className:"absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0a0a0a] to-transparent z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"}),S.jsxs("div",{ref:r,onMouseDown:y,onMouseUp:b,onMouseMove:w,className:`flex gap-6 overflow-x-auto scroll-smooth pb-6 -mb-6 transition-all ${h?"cursor-grabbing":"cursor-grab"}`,style:{scrollBehavior:"smooth",userSelect:"none",scrollbarWidth:"none",msOverflowStyle:"none"},children:[S.jsx("style",{children:`
              div::-webkit-scrollbar {
                display: none;
              }
            `}),o]}),l&&S.jsxs(S.Fragment,{children:[S.jsx("button",{onClick:()=>_("left"),className:"absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-30 p-3 bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-blue-400 text-black rounded-full transition-all transform hover:scale-125 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50","aria-label":"Scroll left",children:S.jsx(Gy,{size:24,strokeWidth:3})}),S.jsx("button",{onClick:()=>_("right"),className:"absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-30 p-3 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black rounded-full transition-all transform hover:scale-125 shadow-lg shadow-blue-500/30 hover:shadow-blue-400/50","aria-label":"Scroll right",children:S.jsx(Bd,{size:24,strokeWidth:3})})]})]}),S.jsx("p",{className:"text-xs text-gray-500 mt-6 text-center md:hidden",children:"Swipe left or right to explore"})]})})},Vg=[{id:1,title:"Atom — Generative Particle Study",description:"A creative-coding experiment built while learning Claude. Three.js positions and morphs particles through an atom, a fixed-gear bicycle, a deadlift, coffee, code, and a heart. Claude generates short reflections; the particle geometry itself is calculated in the app.",tags:["Three.js","React","TypeScript","Claude API","Generative Art","Mathematical Visualization"],image:"/images/atom-particles.svg",link:"",demoUrl:"/atom"},{id:2,title:"Pokéview",description:"Built a community data platform for Pokémon trainers with collection analytics, trainer profiles, and searchable in-game data.",tags:["PHP","AWS","MySQL","JavaScript","Data Analytics"],image:"/images/pv-01.gif",link:"https://github.com/ajenaration/pokeview"},{id:3,title:"Mobile/Web Inventory Upgrade @ Rogers/Fido",description:"Contributed to a Rogers/Fido inventory upgrade focused on dependable tracking, reconciliation, and order processing across web and mobile workflows.",tags:["React","Node.js","Supply Chain","Full Stack","Enterprise Systems"],image:"/images/r-01.gif",link:""},{id:4,title:"Processing @ Brain",description:"Created generative visuals that combine Processing, sound reactivity, and interactive motion for immersive art and music experiences.",tags:["Processing","Generative Art","Creative Coding","Sound Reactivity"],image:"/images/fl-01.gif",link:"https://github.com/ajenaration/visuals"},{id:5,title:"WarZone",description:"Built a Python and Jupyter model for exploring the likelihood of conflict between countries, pairing analytical methods with clear visualizations.",tags:["Python","Jupyter Notebooks","Data Science"],image:"/images/r-03.png",link:"https://github.com/ajenaration/warzone"},{id:6,title:"OverTheLuna",description:"Built a Shopify storefront for handmade products with AJAX-powered browsing and a responsive purchase experience.",tags:["Shopify","AJAX","jQuery","JavaScript","PowerBI"],image:"/images/otl-01.gif",link:"https://github.com/ajenaration/overtheluna"},{id:7,title:"Learn2Code",description:"A hackathon project designed to help learners develop technical, empathetic, and mental well-being skills through multimedia.",tags:["Python","Flask","HTML","JavaScript","Angular"],image:"/images/ltc-01.gif",link:"https://github.com/ajenaration/hackTheMountain"},{id:8,title:"5G Network Integration @ Rogers",description:"Contributed to seamless 5G network infrastructure integration with focus on optimization, reliability, and security. Developed automation scripts for deployment and monitoring.",tags:["5G","Network Engineering","Automation","DevOps","Infrastructure"],image:"/images/r-02.gif",link:""},{id:9,title:"FlixList",description:"A robust media tracking platform built at MLH hackathon with Python, Flask, Docker, and monitoring with Prometheus & Grafana.",tags:["Python","Flask","Docker","AWS","PostgreSQL"],image:"/images/fl-02.jpg",link:"https://github.com/ajenaration/flixlist"},{id:10,title:"YouTubify",description:"A Python app that leverages YouTube and Spotify APIs to create curated playlists using NLP and recommendation algorithms.",tags:["Python","ML/AI","YouTube API","Spotify API"],image:"/images/mr-01.gif",link:"https://github.com/ajenaration/youtubify"},{id:11,title:"Daily Report",description:"A Python automation script that sends daily email reports using SMTP, demonstrating mail automation and scheduled tasks.",tags:["Python","SMTP","HTML","Automation"],image:"/images/hello-2.jpg",link:"https://github.com/ajenaration/daily-report"},{id:12,title:"The Detailed Friend",description:"A personal diary application that helps users keep track of life's important moments with Django and React.",tags:["Python","Django","JavaScript","React"],image:"/images/fl-03.png",link:"https://github.com/ajenaration/the-detailed-friend"},{id:13,title:"Eater",description:"A fun collaborative app that helps friends decide what to eat together using React.",tags:["JavaScript","React"],image:"/images/otl-04.png",link:"https://github.com/ajenaration/eater"},{id:14,title:"BirthYay!",description:"An automated birthday reminder system using Google Sheets and App Scripts with email notifications.",tags:["Google Sheets","App Scripts","Automation"],image:"/images/hello.jpg",link:"https://github.com/ajenaration/birthyay"},{id:15,title:"Multiplication & Me",description:"An educational app built with Elm to help grade 2 students learn multiplication through design thinking.",tags:["Elm","Functional Programming","Design Thinking"],image:"/images/ltc-02.png",link:"https://github.com/ajenaration/mult-and-me"},{id:16,title:"Portfolio for Derya",description:"A professional portfolio website showcasing skills and work experience, built at MLH hackathon.",tags:["Python","HTML","CSS","JavaScript"],image:"/images/f-03.png",link:"https://github.com/ajenaration/Portfolio"},{id:17,title:"Meal Randomizer Mobile App",description:"A fun and intuitive mobile application that helps users discover new meal ideas with customizable dietary filters and ingredient preferences.",tags:["Mobile Development","React Native","API Integration","UX Design"],image:"/images/mr-02.png",link:""}],kg=[{id:13,title:"Think Like a Lead Engineer: System Design for Beginners",excerpt:"Demystifying system design through three mental models refined from 100+ production engineering interviews. Learn the Sprocky Checklist, think about what others miss, and apply the Grandma Test to solve any system design problem with confidence.",date:"January 18, 2026",readTime:"15 min read",platform:"Medium",url:"#"},{id:1,title:"AI Tools & Workflows: Building Your Development Stack in 2025",excerpt:"Explore essential AI tools and workflows that are transforming development. From code generation to automation, discover how to integrate these tools into your development process.",date:"January 18, 2026",readTime:"13 min read",platform:"Medium",url:"#"},{id:2,title:"Documenting AI: Best Practices for AI Tool Integration",excerpt:"Learn how to document and standardize AI tool usage across your team. Create workflows that maximize efficiency while maintaining code quality and team collaboration.",date:"January 16, 2026",readTime:"11 min read",platform:"Dev.to",url:"#"},{id:3,title:"AI in Everyday Life: How Algorithms Shape Our World",excerpt:"Artificial Intelligence isn't just a futuristic concept confined to sci-fi movies. It's an integral part of our daily lives, shaping our experiences from morning routines to work productivity.",date:"July 18, 2025",readTime:"10 min read",platform:"Medium",url:"#"},{id:4,title:"Beyond Frameworks: The Power of Vanilla JavaScript",excerpt:"While modern frameworks are powerful, there's incredible strength in understanding vanilla JavaScript fundamentals. Explore why going framework-less can be liberating and efficient.",date:"July 10, 2025",readTime:"9 min read",platform:"Dev.to",url:"#"},{id:5,title:"Ethical AI: Building Responsible Technology",excerpt:"As AI becomes more prevalent, the importance of building ethical AI systems cannot be overstated. This article explores responsibility in technology development.",date:"June 28, 2025",readTime:"11 min read",platform:"Medium",url:"#"},{id:6,title:"Demystifying Cloud Computing: A Beginner's Guide",excerpt:"Cloud computing has revolutionized how we deploy and scale applications. A comprehensive guide to understanding the cloud and its various models.",date:"June 15, 2025",readTime:"8 min read",platform:"Dev.to",url:"#"},{id:7,title:"The Art of Debugging: A Developer's Essential Skill",excerpt:"Debugging isn't just about fixing bugs—it's about understanding your code deeply. Learn strategies and techniques that make you a more effective developer.",date:"May 30, 2025",readTime:"12 min read",platform:"Medium",url:"#"},{id:8,title:"Beyond Aesthetics: Designing for User Experience",excerpt:"Good design goes beyond beauty. Discover how UX design principles can create products that are both beautiful and functional.",date:"May 12, 2025",readTime:"7 min read",platform:"Dev.to",url:"#"},{id:9,title:"Mastering Markdown for Developers and Documentarians",excerpt:"Markdown is a powerful tool for documentation and communication. Learn how to write clear, professional documentation using Markdown.",date:"April 25, 2025",readTime:"6 min read",platform:"Medium",url:"#"},{id:10,title:"The Evolution of Dark Mode: More Than Just a Trend",excerpt:"Dark mode has evolved from a niche feature to a standard expectation. Explore its history, benefits, and implementation best practices.",date:"April 10, 2025",readTime:"8 min read",platform:"Dev.to",url:"#"},{id:11,title:"Navigating Burnout: Strategies for Sustainable Development",excerpt:"Developer burnout is real. Learn practical strategies to maintain a sustainable pace and keep your passion for coding alive.",date:"March 28, 2025",readTime:"10 min read",platform:"Medium",url:"#"},{id:12,title:"Cultivating Creativity in a Tech-Driven World",excerpt:"In a world of algorithms and data, how do we maintain our creative edge? Explore the intersection of technology and creativity.",date:"March 15, 2025",readTime:"9 min read",platform:"Dev.to",url:"#"}],zS=({onOpenProjectDetail:o,onOpenBlogDetail:t})=>S.jsxs("main",{className:"min-h-screen",children:[S.jsx("div",{className:"pt-32 pb-16 px-6 bg-gradient-to-b from-cyan-500/5 to-transparent",children:S.jsxs("div",{className:"max-w-7xl mx-auto",children:[S.jsx("div",{className:"mb-8",children:S.jsxs("div",{className:"inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-6",children:[S.jsx(bd,{size:16}),S.jsx("span",{className:"text-sm font-bold",children:"MY PORTFOLIO"})]})}),S.jsxs("h1",{className:"text-5xl md:text-7xl font-bold leading-tight mb-6",children:["Creative & Technical ",S.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500",children:"Excellence"})]}),S.jsx("p",{className:"text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed mb-8",children:"Explore my projects and articles where I blend hardware, software, and storytelling. Each piece represents a learning journey and a step toward making technology more accessible."}),S.jsxs("div",{className:"flex flex-col md:flex-row gap-4",children:[S.jsxs("div",{className:"flex items-center gap-3 px-6 py-3 bg-white/5 rounded-lg border border-white/10",children:[S.jsx(bd,{className:"text-cyan-400",size:20}),S.jsxs("div",{children:[S.jsx("p",{className:"text-xs text-gray-400",children:"Projects"}),S.jsx("p",{className:"text-lg font-bold",children:Vg.length})]})]}),S.jsxs("div",{className:"flex items-center gap-3 px-6 py-3 bg-white/5 rounded-lg border border-white/10",children:[S.jsx(xv,{className:"text-cyan-400",size:20}),S.jsxs("div",{children:[S.jsx("p",{className:"text-xs text-gray-400",children:"Articles"}),S.jsx("p",{className:"text-lg font-bold",children:kg.length})]})]})]})]})}),S.jsx(Gg,{title:"Featured Projects",children:Vg.map(i=>S.jsx("div",{className:"flex-shrink-0 w-full md:w-[400px]",children:S.jsx(bv,{project:i,onClick:()=>o(i)})},i.id))}),S.jsx(Gg,{title:"Blog Posts & Articles",children:kg.map(i=>S.jsx("div",{className:"flex-shrink-0 w-full md:w-[500px]",children:S.jsx(Ev,{post:i,onClick:()=>t(i)})},i.id))}),S.jsx("section",{className:"py-24 px-6 bg-gradient-to-t from-cyan-500/5 to-transparent",children:S.jsx("div",{className:"max-w-6xl mx-auto",children:S.jsxs("div",{className:"rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center backdrop-blur-sm",children:[S.jsx("h2",{className:"text-3xl md:text-4xl font-bold mb-4",children:"Let's collaborate"}),S.jsx("p",{className:"text-gray-300 mb-8 max-w-2xl mx-auto",children:"Whether you're looking for a technical speaker, content creator, or developer advocate partnership, I'd love to hear from you."}),S.jsxs("div",{className:"flex flex-col sm:flex-row gap-4 justify-center",children:[S.jsxs("a",{href:"https://github.com/ajenaration",target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all",children:[S.jsx(Hd,{size:20})," GitHub"]}),S.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center justify-center gap-2 px-8 py-3 bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold rounded-xl hover:bg-cyan-500/30 transition-all",children:[S.jsx(Ac,{size:20})," Get in Touch"]})]})]})})})]});const Gd="160",PS=0,jg=1,BS=2,wv=1,IS=2,Qi=3,Va=0,Gn=1,Ji=2,Fa=0,_s=1,Xg=2,Wg=3,qg=4,FS=5,hr=100,HS=101,GS=102,Yg=103,Zg=104,VS=200,kS=201,jS=202,XS=203,Ed=204,Td=205,WS=206,qS=207,YS=208,ZS=209,KS=210,QS=211,JS=212,$S=213,eM=214,tM=0,nM=1,iM=2,yc=3,aM=4,rM=5,sM=6,oM=7,Rv=0,lM=1,cM=2,Ha=0,uM=1,fM=2,dM=3,hM=4,pM=5,mM=6,Cv=300,ys=301,Ss=302,Ad=303,wd=304,wc=306,Rd=1e3,Si=1001,Cd=1002,Nn=1003,Kg=1004,jf=1005,ui=1006,gM=1007,Lo=1008,Ga=1009,vM=1010,_M=1011,Vd=1012,Nv=1013,Pa=1014,Ba=1015,Uo=1016,Dv=1017,Lv=1018,mr=1020,xM=1021,Mi=1023,yM=1024,SM=1025,gr=1026,Ms=1027,MM=1028,Uv=1029,bM=1030,Ov=1031,zv=1033,Xf=33776,Wf=33777,qf=33778,Yf=33779,Qg=35840,Jg=35841,$g=35842,e0=35843,Pv=36196,t0=37492,n0=37496,i0=37808,a0=37809,r0=37810,s0=37811,o0=37812,l0=37813,c0=37814,u0=37815,f0=37816,d0=37817,h0=37818,p0=37819,m0=37820,g0=37821,Zf=36492,v0=36494,_0=36495,EM=36283,x0=36284,y0=36285,S0=36286,Bv=3e3,vr=3001,TM=3200,AM=3201,wM=0,RM=1,fi="",Sn="srgb",ea="srgb-linear",kd="display-p3",Rc="display-p3-linear",Sc="linear",Vt="srgb",Mc="rec709",bc="p3",es=7680,M0=519,CM=512,NM=513,DM=514,Iv=515,LM=516,UM=517,OM=518,zM=519,b0=35044,E0="300 es",Nd=1035,$i=2e3,Ec=2001;class Ts{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const r=this._listeners[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kf=Math.PI/180,Dd=180/Math.PI;function Oo(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Tn[o&255]+Tn[o>>8&255]+Tn[o>>16&255]+Tn[o>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[i&63|128]+Tn[i>>8&255]+"-"+Tn[i>>16&255]+Tn[i>>24&255]+Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]).toLowerCase()}function Hn(o,t,i){return Math.max(t,Math.min(i,o))}function PM(o,t){return(o%t+t)%t}function Qf(o,t,i){return(1-i)*o+i*t}function T0(o){return(o&o-1)===0&&o!==0}function Ld(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Eo(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Fn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class bt{constructor(t=0,i=0){bt.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Hn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*r-h*l+t.x,this.y=c*l+h*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(t,i,r,l,c,h,d,m,p){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,h,d,m,p)}set(t,i,r,l,c,h,d,m,p){const g=this.elements;return g[0]=t,g[1]=l,g[2]=d,g[3]=i,g[4]=c,g[5]=m,g[6]=r,g[7]=h,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],m=r[6],p=r[1],g=r[4],x=r[7],y=r[2],b=r[5],w=r[8],T=l[0],M=l[3],_=l[6],z=l[1],R=l[4],P=l[7],q=l[2],k=l[5],B=l[8];return c[0]=h*T+d*z+m*q,c[3]=h*M+d*R+m*k,c[6]=h*_+d*P+m*B,c[1]=p*T+g*z+x*q,c[4]=p*M+g*R+x*k,c[7]=p*_+g*P+x*B,c[2]=y*T+b*z+w*q,c[5]=y*M+b*R+w*k,c[8]=y*_+b*P+w*B,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],g=t[8];return i*h*g-i*d*p-r*c*g+r*d*m+l*c*p-l*h*m}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],g=t[8],x=g*h-d*p,y=d*m-g*c,b=p*c-h*m,w=i*x+r*y+l*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=x*T,t[1]=(l*p-g*r)*T,t[2]=(d*r-l*h)*T,t[3]=y*T,t[4]=(g*i-l*m)*T,t[5]=(l*c-d*i)*T,t[6]=b*T,t[7]=(r*m-p*i)*T,t[8]=(h*i-r*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*h+p*d)+h+t,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(Jf.makeScale(t,i)),this}rotate(t){return this.premultiply(Jf.makeRotation(-t)),this}translate(t,i){return this.premultiply(Jf.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jf=new dt;function Fv(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Tc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function BM(){const o=Tc("canvas");return o.style.display="block",o}const A0={};function Do(o){o in A0||(A0[o]=!0,console.warn(o))}const w0=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),R0=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Yl={[ea]:{transfer:Sc,primaries:Mc,toReference:o=>o,fromReference:o=>o},[Sn]:{transfer:Vt,primaries:Mc,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[Rc]:{transfer:Sc,primaries:bc,toReference:o=>o.applyMatrix3(R0),fromReference:o=>o.applyMatrix3(w0)},[kd]:{transfer:Vt,primaries:bc,toReference:o=>o.convertSRGBToLinear().applyMatrix3(R0),fromReference:o=>o.applyMatrix3(w0).convertLinearToSRGB()}},IM=new Set([ea,Rc]),Ot={enabled:!0,_workingColorSpace:ea,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!IM.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,t,i){if(this.enabled===!1||t===i||!t||!i)return o;const r=Yl[t].toReference,l=Yl[i].fromReference;return l(r(o))},fromWorkingColorSpace:function(o,t){return this.convert(o,this._workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this._workingColorSpace)},getPrimaries:function(o){return Yl[o].primaries},getTransfer:function(o){return o===fi?Sc:Yl[o].transfer}};function xs(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function $f(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ts;class Hv{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ts===void 0&&(ts=Tc("canvas")),ts.width=t.width,ts.height=t.height;const r=ts.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ts}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Tc("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=xs(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(xs(i[r]/255)*255):i[r]=xs(i[r]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let FM=0;class Gv{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:FM++}),this.uuid=Oo(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(ed(l[h].image)):c.push(ed(l[h]))}else c=ed(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function ed(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Hv.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let HM=0;class $n extends Ts{constructor(t=$n.DEFAULT_IMAGE,i=$n.DEFAULT_MAPPING,r=Si,l=Si,c=ui,h=Lo,d=Mi,m=Ga,p=$n.DEFAULT_ANISOTROPY,g=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=Oo(),this.name="",this.source=new Gv(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof g=="string"?this.colorSpace=g:(Do("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=g===vr?Sn:fi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rd:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Cd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rd:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Cd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Do("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Sn?vr:Bv}set encoding(t){Do("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===vr?Sn:fi}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Cv;$n.DEFAULT_ANISOTROPY=1;class Xt{constructor(t=0,i=0,r=0,l=1){Xt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const m=t.elements,p=m[0],g=m[4],x=m[8],y=m[1],b=m[5],w=m[9],T=m[2],M=m[6],_=m[10];if(Math.abs(g-y)<.01&&Math.abs(x-T)<.01&&Math.abs(w-M)<.01){if(Math.abs(g+y)<.1&&Math.abs(x+T)<.1&&Math.abs(w+M)<.1&&Math.abs(p+b+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const R=(p+1)/2,P=(b+1)/2,q=(_+1)/2,k=(g+y)/4,B=(x+T)/4,ge=(w+M)/4;return R>P&&R>q?R<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(R),l=k/r,c=B/r):P>q?P<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(P),r=k/l,c=ge/l):q<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(q),r=B/c,l=ge/c),this.set(r,l,c,i),this}let z=Math.sqrt((M-w)*(M-w)+(x-T)*(x-T)+(y-g)*(y-g));return Math.abs(z)<.001&&(z=1),this.x=(M-w)/z,this.y=(x-T)/z,this.z=(y-g)/z,this.w=Math.acos((p+b+_-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class GM extends Ts{constructor(t=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Xt(0,0,t,i),this.scissorTest=!1,this.viewport=new Xt(0,0,t,i);const l={width:t,height:i,depth:1};r.encoding!==void 0&&(Do("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===vr?Sn:fi),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new $n(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(t,i,r=1){(this.width!==t||this.height!==i||this.depth!==r)&&(this.width=t,this.height=i,this.depth=r,this.texture.image.width=t,this.texture.image.height=i,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new Gv(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xr extends GM{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class Vv extends $n{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class VM extends $n{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zo{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,h,d){let m=r[l+0],p=r[l+1],g=r[l+2],x=r[l+3];const y=c[h+0],b=c[h+1],w=c[h+2],T=c[h+3];if(d===0){t[i+0]=m,t[i+1]=p,t[i+2]=g,t[i+3]=x;return}if(d===1){t[i+0]=y,t[i+1]=b,t[i+2]=w,t[i+3]=T;return}if(x!==T||m!==y||p!==b||g!==w){let M=1-d;const _=m*y+p*b+g*w+x*T,z=_>=0?1:-1,R=1-_*_;if(R>Number.EPSILON){const q=Math.sqrt(R),k=Math.atan2(q,_*z);M=Math.sin(M*k)/q,d=Math.sin(d*k)/q}const P=d*z;if(m=m*M+y*P,p=p*M+b*P,g=g*M+w*P,x=x*M+T*P,M===1-d){const q=1/Math.sqrt(m*m+p*p+g*g+x*x);m*=q,p*=q,g*=q,x*=q}}t[i]=m,t[i+1]=p,t[i+2]=g,t[i+3]=x}static multiplyQuaternionsFlat(t,i,r,l,c,h){const d=r[l],m=r[l+1],p=r[l+2],g=r[l+3],x=c[h],y=c[h+1],b=c[h+2],w=c[h+3];return t[i]=d*w+g*x+m*b-p*y,t[i+1]=m*w+g*y+p*x-d*b,t[i+2]=p*w+g*b+d*y-m*x,t[i+3]=g*w-d*x-m*y-p*b,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,m=Math.sin,p=d(r/2),g=d(l/2),x=d(c/2),y=m(r/2),b=m(l/2),w=m(c/2);switch(h){case"XYZ":this._x=y*g*x+p*b*w,this._y=p*b*x-y*g*w,this._z=p*g*w+y*b*x,this._w=p*g*x-y*b*w;break;case"YXZ":this._x=y*g*x+p*b*w,this._y=p*b*x-y*g*w,this._z=p*g*w-y*b*x,this._w=p*g*x+y*b*w;break;case"ZXY":this._x=y*g*x-p*b*w,this._y=p*b*x+y*g*w,this._z=p*g*w+y*b*x,this._w=p*g*x-y*b*w;break;case"ZYX":this._x=y*g*x-p*b*w,this._y=p*b*x+y*g*w,this._z=p*g*w-y*b*x,this._w=p*g*x+y*b*w;break;case"YZX":this._x=y*g*x+p*b*w,this._y=p*b*x+y*g*w,this._z=p*g*w-y*b*x,this._w=p*g*x-y*b*w;break;case"XZY":this._x=y*g*x-p*b*w,this._y=p*b*x-y*g*w,this._z=p*g*w+y*b*x,this._w=p*g*x+y*b*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],g=i[6],x=i[10],y=r+d+x;if(y>0){const b=.5/Math.sqrt(y+1);this._w=.25/b,this._x=(g-m)*b,this._y=(c-p)*b,this._z=(h-l)*b}else if(r>d&&r>x){const b=2*Math.sqrt(1+r-d-x);this._w=(g-m)/b,this._x=.25*b,this._y=(l+h)/b,this._z=(c+p)/b}else if(d>x){const b=2*Math.sqrt(1+d-r-x);this._w=(c-p)/b,this._x=(l+h)/b,this._y=.25*b,this._z=(m+g)/b}else{const b=2*Math.sqrt(1+x-r-d);this._w=(h-l)/b,this._x=(c+p)/b,this._y=(m+g)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,h=t._w,d=i._x,m=i._y,p=i._z,g=i._w;return this._x=r*g+h*d+l*p-c*m,this._y=l*g+h*m+c*d-r*p,this._z=c*g+h*p+r*m-l*d,this._w=h*g-r*d-l*m-c*p,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+r*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const b=1-i;return this._w=b*h+i*this._w,this._x=b*r+i*this._x,this._y=b*l+i*this._y,this._z=b*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),g=Math.atan2(p,d),x=Math.sin((1-i)*g)/p,y=Math.sin(i*g)/p;return this._w=h*x+this._w*y,this._x=r*x+this._x*y,this._y=l*x+this._y*y,this._z=c*x+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=Math.random(),i=Math.sqrt(1-t),r=Math.sqrt(t),l=2*Math.PI*Math.random(),c=2*Math.PI*Math.random();return this.set(i*Math.cos(l),r*Math.sin(c),r*Math.cos(c),i*Math.sin(l))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(t=0,i=0,r=0){ee.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(C0.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(C0.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,h=t.y,d=t.z,m=t.w,p=2*(h*l-d*r),g=2*(d*i-c*l),x=2*(c*r-h*i);return this.x=i+m*p+h*x-d*g,this.y=r+m*g+d*p-c*x,this.z=l+m*x+c*g-h*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-r*m,this.z=r*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return td.copy(this).projectOnVector(t),this.sub(td)}reflect(t){return this.sub(td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Hn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,r=Math.sqrt(1-t**2);return this.x=r*Math.cos(i),this.y=r*Math.sin(i),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const td=new ee,C0=new zo;class Po{constructor(t=new ee(1/0,1/0,1/0),i=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(vi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(vi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=vi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,vi):vi.fromBufferAttribute(c,h),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zl.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zl.copy(r.boundingBox)),Zl.applyMatrix4(t.matrixWorld),this.union(Zl)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),Kl.subVectors(this.max,To),ns.subVectors(t.a,To),is.subVectors(t.b,To),as.subVectors(t.c,To),Na.subVectors(is,ns),Da.subVectors(as,is),or.subVectors(ns,as);let i=[0,-Na.z,Na.y,0,-Da.z,Da.y,0,-or.z,or.y,Na.z,0,-Na.x,Da.z,0,-Da.x,or.z,0,-or.x,-Na.y,Na.x,0,-Da.y,Da.x,0,-or.y,or.x,0];return!nd(i,ns,is,as,Kl)||(i=[1,0,0,0,1,0,0,0,1],!nd(i,ns,is,as,Kl))?!1:(Ql.crossVectors(Na,Da),i=[Ql.x,Ql.y,Ql.z],nd(i,ns,is,as,Kl))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],vi=new ee,Zl=new Po,ns=new ee,is=new ee,as=new ee,Na=new ee,Da=new ee,or=new ee,To=new ee,Kl=new ee,Ql=new ee,lr=new ee;function nd(o,t,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){lr.fromArray(o,c);const d=l.x*Math.abs(lr.x)+l.y*Math.abs(lr.y)+l.z*Math.abs(lr.z),m=t.dot(lr),p=i.dot(lr),g=r.dot(lr);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>d)return!1}return!0}const kM=new Po,Ao=new ee,id=new ee;class Cc{constructor(t=new ee,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):kM.setFromPoints(t).getCenter(r);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);const i=Ao.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Ao,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(id.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(id)),this.expandByPoint(Ao.copy(t.center).sub(id))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new ee,ad=new ee,Jl=new ee,La=new ee,rd=new ee,$l=new ee,sd=new ee;class kv{constructor(t=new ee,i=new ee(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=qi.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,i),qi.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){ad.copy(t).add(i).multiplyScalar(.5),Jl.copy(i).sub(t).normalize(),La.copy(this.origin).sub(ad);const c=t.distanceTo(i)*.5,h=-this.direction.dot(Jl),d=La.dot(this.direction),m=-La.dot(Jl),p=La.lengthSq(),g=Math.abs(1-h*h);let x,y,b,w;if(g>0)if(x=h*m-d,y=h*d-m,w=c*g,x>=0)if(y>=-w)if(y<=w){const T=1/g;x*=T,y*=T,b=x*(x+h*y+2*d)+y*(h*x+y+2*m)+p}else y=c,x=Math.max(0,-(h*y+d)),b=-x*x+y*(y+2*m)+p;else y=-c,x=Math.max(0,-(h*y+d)),b=-x*x+y*(y+2*m)+p;else y<=-w?(x=Math.max(0,-(-h*c+d)),y=x>0?-c:Math.min(Math.max(-c,-m),c),b=-x*x+y*(y+2*m)+p):y<=w?(x=0,y=Math.min(Math.max(-c,-m),c),b=y*(y+2*m)+p):(x=Math.max(0,-(h*c+d)),y=x>0?c:Math.min(Math.max(-c,-m),c),b=-x*x+y*(y+2*m)+p);else y=h>0?-c:c,x=Math.max(0,-(h*y+d)),b=-x*x+y*(y+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,x),l&&l.copy(ad).addScaledVector(Jl,y),b}intersectSphere(t,i){qi.subVectors(t.center,this.origin);const r=qi.dot(this.direction),l=qi.dot(qi)-r*r,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,m=r+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,h,d,m;const p=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,y=this.origin;return p>=0?(r=(t.min.x-y.x)*p,l=(t.max.x-y.x)*p):(r=(t.max.x-y.x)*p,l=(t.min.x-y.x)*p),g>=0?(c=(t.min.y-y.y)*g,h=(t.max.y-y.y)*g):(c=(t.max.y-y.y)*g,h=(t.min.y-y.y)*g),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),x>=0?(d=(t.min.z-y.z)*x,m=(t.max.z-y.z)*x):(d=(t.max.z-y.z)*x,m=(t.min.z-y.z)*x),r>m||d>l)||((d>r||r!==r)&&(r=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,i,r,l,c){rd.subVectors(i,t),$l.subVectors(r,t),sd.crossVectors(rd,$l);let h=this.direction.dot(sd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;La.subVectors(this.origin,t);const m=d*this.direction.dot($l.crossVectors(La,$l));if(m<0)return null;const p=d*this.direction.dot(rd.cross(La));if(p<0||m+p>h)return null;const g=-d*La.dot(sd);return g<0?null:this.at(g/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,i,r,l,c,h,d,m,p,g,x,y,b,w,T,M){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,h,d,m,p,g,x,y,b,w,T,M)}set(t,i,r,l,c,h,d,m,p,g,x,y,b,w,T,M){const _=this.elements;return _[0]=t,_[4]=i,_[8]=r,_[12]=l,_[1]=c,_[5]=h,_[9]=d,_[13]=m,_[2]=p,_[6]=g,_[10]=x,_[14]=y,_[3]=b,_[7]=w,_[11]=T,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,r=t.elements,l=1/rs.setFromMatrixColumn(t,0).length(),c=1/rs.setFromMatrixColumn(t,1).length(),h=1/rs.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,h=Math.cos(r),d=Math.sin(r),m=Math.cos(l),p=Math.sin(l),g=Math.cos(c),x=Math.sin(c);if(t.order==="XYZ"){const y=h*g,b=h*x,w=d*g,T=d*x;i[0]=m*g,i[4]=-m*x,i[8]=p,i[1]=b+w*p,i[5]=y-T*p,i[9]=-d*m,i[2]=T-y*p,i[6]=w+b*p,i[10]=h*m}else if(t.order==="YXZ"){const y=m*g,b=m*x,w=p*g,T=p*x;i[0]=y+T*d,i[4]=w*d-b,i[8]=h*p,i[1]=h*x,i[5]=h*g,i[9]=-d,i[2]=b*d-w,i[6]=T+y*d,i[10]=h*m}else if(t.order==="ZXY"){const y=m*g,b=m*x,w=p*g,T=p*x;i[0]=y-T*d,i[4]=-h*x,i[8]=w+b*d,i[1]=b+w*d,i[5]=h*g,i[9]=T-y*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(t.order==="ZYX"){const y=h*g,b=h*x,w=d*g,T=d*x;i[0]=m*g,i[4]=w*p-b,i[8]=y*p+T,i[1]=m*x,i[5]=T*p+y,i[9]=b*p-w,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(t.order==="YZX"){const y=h*m,b=h*p,w=d*m,T=d*p;i[0]=m*g,i[4]=T-y*x,i[8]=w*x+b,i[1]=x,i[5]=h*g,i[9]=-d*g,i[2]=-p*g,i[6]=b*x+w,i[10]=y-T*x}else if(t.order==="XZY"){const y=h*m,b=h*p,w=d*m,T=d*p;i[0]=m*g,i[4]=-x,i[8]=p*g,i[1]=y*x+T,i[5]=h*g,i[9]=b*x-w,i[2]=w*x-b,i[6]=d*g,i[10]=T*x+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jM,t,XM)}lookAt(t,i,r){const l=this.elements;return Kn.subVectors(t,i),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ua.crossVectors(r,Kn),Ua.lengthSq()===0&&(Math.abs(r.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ua.crossVectors(r,Kn)),Ua.normalize(),ec.crossVectors(Kn,Ua),l[0]=Ua.x,l[4]=ec.x,l[8]=Kn.x,l[1]=Ua.y,l[5]=ec.y,l[9]=Kn.y,l[2]=Ua.z,l[6]=ec.z,l[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],m=r[8],p=r[12],g=r[1],x=r[5],y=r[9],b=r[13],w=r[2],T=r[6],M=r[10],_=r[14],z=r[3],R=r[7],P=r[11],q=r[15],k=l[0],B=l[4],ge=l[8],N=l[12],U=l[1],fe=l[5],he=l[9],Me=l[13],j=l[2],ne=l[6],O=l[10],W=l[14],J=l[3],$=l[7],ce=l[11],D=l[15];return c[0]=h*k+d*U+m*j+p*J,c[4]=h*B+d*fe+m*ne+p*$,c[8]=h*ge+d*he+m*O+p*ce,c[12]=h*N+d*Me+m*W+p*D,c[1]=g*k+x*U+y*j+b*J,c[5]=g*B+x*fe+y*ne+b*$,c[9]=g*ge+x*he+y*O+b*ce,c[13]=g*N+x*Me+y*W+b*D,c[2]=w*k+T*U+M*j+_*J,c[6]=w*B+T*fe+M*ne+_*$,c[10]=w*ge+T*he+M*O+_*ce,c[14]=w*N+T*Me+M*W+_*D,c[3]=z*k+R*U+P*j+q*J,c[7]=z*B+R*fe+P*ne+q*$,c[11]=z*ge+R*he+P*O+q*ce,c[15]=z*N+R*Me+P*W+q*D,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],h=t[1],d=t[5],m=t[9],p=t[13],g=t[2],x=t[6],y=t[10],b=t[14],w=t[3],T=t[7],M=t[11],_=t[15];return w*(+c*m*x-l*p*x-c*d*y+r*p*y+l*d*b-r*m*b)+T*(+i*m*b-i*p*y+c*h*y-l*h*b+l*p*g-c*m*g)+M*(+i*p*x-i*d*b-c*h*x+r*h*b+c*d*g-r*p*g)+_*(-l*d*g-i*m*x+i*d*y+l*h*x-r*h*y+r*m*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],g=t[8],x=t[9],y=t[10],b=t[11],w=t[12],T=t[13],M=t[14],_=t[15],z=x*M*p-T*y*p+T*m*b-d*M*b-x*m*_+d*y*_,R=w*y*p-g*M*p-w*m*b+h*M*b+g*m*_-h*y*_,P=g*T*p-w*x*p+w*d*b-h*T*b-g*d*_+h*x*_,q=w*x*m-g*T*m-w*d*y+h*T*y+g*d*M-h*x*M,k=i*z+r*R+l*P+c*q;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/k;return t[0]=z*B,t[1]=(T*y*c-x*M*c-T*l*b+r*M*b+x*l*_-r*y*_)*B,t[2]=(d*M*c-T*m*c+T*l*p-r*M*p-d*l*_+r*m*_)*B,t[3]=(x*m*c-d*y*c-x*l*p+r*y*p+d*l*b-r*m*b)*B,t[4]=R*B,t[5]=(g*M*c-w*y*c+w*l*b-i*M*b-g*l*_+i*y*_)*B,t[6]=(w*m*c-h*M*c-w*l*p+i*M*p+h*l*_-i*m*_)*B,t[7]=(h*y*c-g*m*c+g*l*p-i*y*p-h*l*b+i*m*b)*B,t[8]=P*B,t[9]=(w*x*c-g*T*c-w*r*b+i*T*b+g*r*_-i*x*_)*B,t[10]=(h*T*c-w*d*c+w*r*p-i*T*p-h*r*_+i*d*_)*B,t[11]=(g*d*c-h*x*c-g*r*p+i*x*p+h*r*b-i*d*b)*B,t[12]=q*B,t[13]=(g*T*l-w*x*l+w*r*y-i*T*y-g*r*M+i*x*M)*B,t[14]=(w*d*l-h*T*l-w*r*m+i*T*m+h*r*M-i*d*M)*B,t[15]=(h*x*l-g*d*l+g*r*m-i*x*m-h*r*y+i*d*y)*B,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=t.x,d=t.y,m=t.z,p=c*h,g=c*d;return this.set(p*h+r,p*d-l*m,p*m+l*d,0,p*d+l*m,g*d+r,g*m-l*h,0,p*m-l*d,g*m+l*h,c*m*m+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,h){return this.set(1,r,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,g=h+h,x=d+d,y=c*p,b=c*g,w=c*x,T=h*g,M=h*x,_=d*x,z=m*p,R=m*g,P=m*x,q=r.x,k=r.y,B=r.z;return l[0]=(1-(T+_))*q,l[1]=(b+P)*q,l[2]=(w-R)*q,l[3]=0,l[4]=(b-P)*k,l[5]=(1-(y+_))*k,l[6]=(M+z)*k,l[7]=0,l[8]=(w+R)*B,l[9]=(M-z)*B,l[10]=(1-(y+T))*B,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;let c=rs.set(l[0],l[1],l[2]).length();const h=rs.set(l[4],l[5],l[6]).length(),d=rs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],_i.copy(this);const p=1/c,g=1/h,x=1/d;return _i.elements[0]*=p,_i.elements[1]*=p,_i.elements[2]*=p,_i.elements[4]*=g,_i.elements[5]*=g,_i.elements[6]*=g,_i.elements[8]*=x,_i.elements[9]*=x,_i.elements[10]*=x,i.setFromRotationMatrix(_i),r.x=c,r.y=h,r.z=d,this}makePerspective(t,i,r,l,c,h,d=$i){const m=this.elements,p=2*c/(i-t),g=2*c/(r-l),x=(i+t)/(i-t),y=(r+l)/(r-l);let b,w;if(d===$i)b=-(h+c)/(h-c),w=-2*h*c/(h-c);else if(d===Ec)b=-h/(h-c),w=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=p,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=w,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,r,l,c,h,d=$i){const m=this.elements,p=1/(i-t),g=1/(r-l),x=1/(h-c),y=(i+t)*p,b=(r+l)*g;let w,T;if(d===$i)w=(h+c)*x,T=-2*x;else if(d===Ec)w=c*x,T=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-y,m[1]=0,m[5]=2*g,m[9]=0,m[13]=-b,m[2]=0,m[6]=0,m[10]=T,m[14]=-w,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}}const rs=new ee,_i=new Jt,jM=new ee(0,0,0),XM=new ee(1,1,1),Ua=new ee,ec=new ee,Kn=new ee,N0=new Jt,D0=new zo;class Nc{constructor(t=0,i=0,r=0,l=Nc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],g=l[9],x=l[2],y=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,b),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,b),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-x,c),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-x,b),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Hn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(y,b),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Hn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-x,c)):(this._x=0,this._y=Math.atan2(d,b));break;case"XZY":this._z=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-g,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return N0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(N0,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return D0.setFromEuler(this),this.setFromQuaternion(D0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nc.DEFAULT_ORDER="XYZ";class jv{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let WM=0;const L0=new ee,ss=new zo,Yi=new Jt,tc=new ee,wo=new ee,qM=new ee,YM=new zo,U0=new ee(1,0,0),O0=new ee(0,1,0),z0=new ee(0,0,1),ZM={type:"added"},KM={type:"removed"};class Dn extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WM++}),this.uuid=Oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dn.DEFAULT_UP.clone();const t=new ee,i=new Nc,r=new zo,l=new ee(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Jt},normalMatrix:{value:new dt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ss.setFromAxisAngle(t,i),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,i){return ss.setFromAxisAngle(t,i),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(U0,t)}rotateY(t){return this.rotateOnAxis(O0,t)}rotateZ(t){return this.rotateOnAxis(z0,t)}translateOnAxis(t,i){return L0.copy(t).applyQuaternion(this.quaternion),this.position.add(L0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(U0,t)}translateY(t){return this.translateOnAxis(O0,t)}translateZ(t){return this.translateOnAxis(z0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?tc.copy(t):tc.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(wo,tc,this.up):Yi.lookAt(tc,wo,this.up),this.quaternion.setFromRotationMatrix(Yi),l&&(Yi.extractRotation(l.matrixWorld),ss.setFromRotationMatrix(Yi),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ZM)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(KM)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,qM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,YM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++){const c=i[r];(c.matrixWorldAutoUpdate===!0||t===!0)&&c.updateMatrixWorld(t)}}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++){const d=l[c];d.matrixWorldAutoUpdate===!0&&d.updateWorldMatrix(!1,!0)}}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxGeometryCount=this._maxGeometryCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const x=m[p];c(t.shapes,x)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(t.materials,this.material[m]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(t.animations,m))}}if(i){const d=h(t.geometries),m=h(t.materials),p=h(t.textures),g=h(t.images),x=h(t.shapes),y=h(t.skeletons),b=h(t.animations),w=h(t.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),x.length>0&&(r.shapes=x),y.length>0&&(r.skeletons=y),b.length>0&&(r.animations=b),w.length>0&&(r.nodes=w)}return r.object=l,r;function h(d){const m=[];for(const p in d){const g=d[p];delete g.metadata,m.push(g)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}Dn.DEFAULT_UP=new ee(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new ee,Zi=new ee,od=new ee,Ki=new ee,os=new ee,ls=new ee,P0=new ee,ld=new ee,cd=new ee,ud=new ee;let nc=!1;class yi{constructor(t=new ee,i=new ee,r=new ee){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),xi.subVectors(t,i),l.cross(xi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){xi.subVectors(l,i),Zi.subVectors(r,i),od.subVectors(t,i);const h=xi.dot(xi),d=xi.dot(Zi),m=xi.dot(od),p=Zi.dot(Zi),g=Zi.dot(od),x=h*p-d*d;if(x===0)return c.set(0,0,0),null;const y=1/x,b=(p*m-d*g)*y,w=(h*g-d*m)*y;return c.set(1-b-w,w,b)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getUV(t,i,r,l,c,h,d,m){return nc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),nc=!0),this.getInterpolation(t,i,r,l,c,h,d,m)}static getInterpolation(t,i,r,l,c,h,d,m){return this.getBarycoord(t,i,r,l,Ki)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ki.x),m.addScaledVector(h,Ki.y),m.addScaledVector(d,Ki.z),m)}static isFrontFacing(t,i,r,l){return xi.subVectors(r,i),Zi.subVectors(t,i),xi.cross(Zi).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return yi.getBarycoord(t,this.a,this.b,this.c,i)}getUV(t,i,r,l,c){return nc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),nc=!0),yi.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}getInterpolation(t,i,r,l,c){return yi.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let h,d;os.subVectors(l,r),ls.subVectors(c,r),ld.subVectors(t,r);const m=os.dot(ld),p=ls.dot(ld);if(m<=0&&p<=0)return i.copy(r);cd.subVectors(t,l);const g=os.dot(cd),x=ls.dot(cd);if(g>=0&&x<=g)return i.copy(l);const y=m*x-g*p;if(y<=0&&m>=0&&g<=0)return h=m/(m-g),i.copy(r).addScaledVector(os,h);ud.subVectors(t,c);const b=os.dot(ud),w=ls.dot(ud);if(w>=0&&b<=w)return i.copy(c);const T=b*p-m*w;if(T<=0&&p>=0&&w<=0)return d=p/(p-w),i.copy(r).addScaledVector(ls,d);const M=g*w-b*x;if(M<=0&&x-g>=0&&b-w>=0)return P0.subVectors(c,l),d=(x-g)/(x-g+(b-w)),i.copy(l).addScaledVector(P0,d);const _=1/(M+T+y);return h=T*_,d=y*_,i.copy(r).addScaledVector(os,h).addScaledVector(ls,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oa={h:0,s:0,l:0},ic={h:0,s:0,l:0};function fd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Mt{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ot.toWorkingColorSpace(this,i),this}setRGB(t,i,r,l=Ot.workingColorSpace){return this.r=t,this.g=i,this.b=r,Ot.toWorkingColorSpace(this,l),this}setHSL(t,i,r,l=Ot.workingColorSpace){if(t=PM(t,1),i=Hn(i,0,1),r=Hn(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=fd(h,c,t+1/3),this.g=fd(h,c,t),this.b=fd(h,c,t-1/3)}return Ot.toWorkingColorSpace(this,l),this}setStyle(t,i=Sn){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Sn){const r=Xv[t.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=$f(t.r),this.g=$f(t.g),this.b=$f(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Ot.fromWorkingColorSpace(An.copy(this),t),Math.round(Hn(An.r*255,0,255))*65536+Math.round(Hn(An.g*255,0,255))*256+Math.round(Hn(An.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ot.workingColorSpace){Ot.fromWorkingColorSpace(An.copy(this),i);const r=An.r,l=An.g,c=An.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let m,p;const g=(d+h)/2;if(d===h)m=0,p=0;else{const x=h-d;switch(p=g<=.5?x/(h+d):x/(2-h-d),h){case r:m=(l-c)/x+(l<c?6:0);break;case l:m=(c-r)/x+2;break;case c:m=(r-l)/x+4;break}m/=6}return t.h=m,t.s=p,t.l=g,t}getRGB(t,i=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(An.copy(this),i),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Sn){Ot.fromWorkingColorSpace(An.copy(this),t);const i=An.r,r=An.g,l=An.b;return t!==Sn?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(Oa),this.setHSL(Oa.h+t,Oa.s+i,Oa.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(Oa),t.getHSL(ic);const r=Qf(Oa.h,ic.h,i),l=Qf(Oa.s,ic.s,i),c=Qf(Oa.l,ic.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Mt;Mt.NAMES=Xv;let QM=0;class Bo extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=Oo(),this.name="",this.type="Material",this.blending=_s,this.side=Va,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=Td,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=yc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(r.blending=this.blending),this.side!==Va&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ed&&(r.blendSrc=this.blendSrc),this.blendDst!==Td&&(r.blendDst=this.blendDst),this.blendEquation!==hr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==yc&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==M0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(r.stencilFail=this.stencilFail),this.stencilZFail!==es&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Wv extends Bo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ln=new ee,ac=new bt;class di{constructor(t,i,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=b0,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ba,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ac.fromBufferAttribute(this,i),ac.applyMatrix3(t),this.setXY(i,ac.x,ac.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix3(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix4(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyNormalMatrix(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.transformDirection(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=Eo(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Fn(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Eo(i,this.array)),i}setX(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Eo(i,this.array)),i}setY(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Eo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Eo(i,this.array)),i}setW(t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),r=Fn(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),r=Fn(r,this.array),l=Fn(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=Fn(i,this.array),r=Fn(r,this.array),l=Fn(l,this.array),c=Fn(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==b0&&(t.usage=this.usage),t}}class qv extends di{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Yv extends di{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class _r extends di{constructor(t,i,r){super(new Float32Array(t),i,r)}}let JM=0;const ci=new Jt,dd=new Dn,cs=new ee,Qn=new Po,Ro=new Po,mn=new ee;class ta extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:JM++}),this.uuid=Oo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fv(t)?Yv:qv)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new dt().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,i,r){return ci.makeTranslation(t,i,r),this.applyMatrix4(ci),this}scale(t,i,r){return ci.makeScale(t,i,r),this.applyMatrix4(ci),this}lookAt(t){return dd.lookAt(t),dd.updateMatrix(),this.applyMatrix4(dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const i=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];i.push(c.x,c.y,c.z||0)}return this.setAttribute("position",new _r(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Po);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];Qn.setFromBufferAttribute(c),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cc);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ee,1/0);return}if(t){const r=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Ro.setFromBufferAttribute(d),this.morphTargetsRelative?(mn.addVectors(Qn.min,Ro.min),Qn.expandByPoint(mn),mn.addVectors(Qn.max,Ro.max),Qn.expandByPoint(mn)):(Qn.expandByPoint(Ro.min),Qn.expandByPoint(Ro.max))}Qn.getCenter(r);let l=0;for(let c=0,h=t.count;c<h;c++)mn.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(mn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)mn.fromBufferAttribute(d,p),m&&(cs.fromBufferAttribute(t,p),mn.add(cs)),l=Math.max(l,r.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.array,l=i.position.array,c=i.normal.array,h=i.uv.array,d=l.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*d),4));const m=this.getAttribute("tangent").array,p=[],g=[];for(let U=0;U<d;U++)p[U]=new ee,g[U]=new ee;const x=new ee,y=new ee,b=new ee,w=new bt,T=new bt,M=new bt,_=new ee,z=new ee;function R(U,fe,he){x.fromArray(l,U*3),y.fromArray(l,fe*3),b.fromArray(l,he*3),w.fromArray(h,U*2),T.fromArray(h,fe*2),M.fromArray(h,he*2),y.sub(x),b.sub(x),T.sub(w),M.sub(w);const Me=1/(T.x*M.y-M.x*T.y);isFinite(Me)&&(_.copy(y).multiplyScalar(M.y).addScaledVector(b,-T.y).multiplyScalar(Me),z.copy(b).multiplyScalar(T.x).addScaledVector(y,-M.x).multiplyScalar(Me),p[U].add(_),p[fe].add(_),p[he].add(_),g[U].add(z),g[fe].add(z),g[he].add(z))}let P=this.groups;P.length===0&&(P=[{start:0,count:r.length}]);for(let U=0,fe=P.length;U<fe;++U){const he=P[U],Me=he.start,j=he.count;for(let ne=Me,O=Me+j;ne<O;ne+=3)R(r[ne+0],r[ne+1],r[ne+2])}const q=new ee,k=new ee,B=new ee,ge=new ee;function N(U){B.fromArray(c,U*3),ge.copy(B);const fe=p[U];q.copy(fe),q.sub(B.multiplyScalar(B.dot(fe))).normalize(),k.crossVectors(ge,fe);const Me=k.dot(g[U])<0?-1:1;m[U*4]=q.x,m[U*4+1]=q.y,m[U*4+2]=q.z,m[U*4+3]=Me}for(let U=0,fe=P.length;U<fe;++U){const he=P[U],Me=he.start,j=he.count;for(let ne=Me,O=Me+j;ne<O;ne+=3)N(r[ne+0]),N(r[ne+1]),N(r[ne+2])}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new di(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,b=r.count;y<b;y++)r.setXYZ(y,0,0,0);const l=new ee,c=new ee,h=new ee,d=new ee,m=new ee,p=new ee,g=new ee,x=new ee;if(t)for(let y=0,b=t.count;y<b;y+=3){const w=t.getX(y+0),T=t.getX(y+1),M=t.getX(y+2);l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),g.subVectors(h,c),x.subVectors(l,c),g.cross(x),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),d.add(g),m.add(g),p.add(g),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(T,m.x,m.y,m.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let y=0,b=i.count;y<b;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),g.subVectors(h,c),x.subVectors(l,c),g.cross(x),r.setXYZ(y+0,g.x,g.y,g.z),r.setXYZ(y+1,g.x,g.y,g.z),r.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)mn.fromBufferAttribute(t,i),mn.normalize(),t.setXYZ(i,mn.x,mn.y,mn.z)}toNonIndexed(){function t(d,m){const p=d.array,g=d.itemSize,x=d.normalized,y=new p.constructor(m.length*g);let b=0,w=0;for(let T=0,M=m.length;T<M;T++){d.isInterleavedBufferAttribute?b=m[T]*d.data.stride+d.offset:b=m[T]*g;for(let _=0;_<g;_++)y[w++]=p[b++]}return new di(y,g,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ta,r=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=t(m,r);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let g=0,x=p.length;g<x;g++){const y=p[g],b=t(y,r);m.push(b)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let x=0,y=p.length;x<y;x++){const b=p[x];g.push(b.toJSON(t.data))}g.length>0&&(l[m]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(i));const l=t.attributes;for(const p in l){const g=l[p];this.setAttribute(p,g.clone(i))}const c=t.morphAttributes;for(const p in c){const g=[],x=c[p];for(let y=0,b=x.length;y<b;y++)g.push(x[y].clone(i));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let p=0,g=h.length;p<g;p++){const x=h[p];this.addGroup(x.start,x.count,x.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const B0=new Jt,cr=new kv,rc=new Cc,I0=new ee,us=new ee,fs=new ee,ds=new ee,hd=new ee,sc=new ee,oc=new bt,lc=new bt,cc=new bt,F0=new ee,H0=new ee,G0=new ee,uc=new ee,fc=new ee;class Ia extends Dn{constructor(t=new ta,i=new Wv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){sc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const g=d[m],x=c[m];g!==0&&(hd.fromBufferAttribute(x,t),h?sc.addScaledVector(hd,g):sc.addScaledVector(hd.sub(i),g))}i.add(sc)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),rc.copy(r.boundingSphere),rc.applyMatrix4(c),cr.copy(t.ray).recast(t.near),!(rc.containsPoint(cr.origin)===!1&&(cr.intersectSphere(rc,I0)===null||cr.origin.distanceToSquared(I0)>(t.far-t.near)**2))&&(B0.copy(c).invert(),cr.copy(t.ray).applyMatrix4(B0),!(r.boundingBox!==null&&cr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,cr)))}_computeIntersections(t,i,r){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,x=c.attributes.normal,y=c.groups,b=c.drawRange;if(d!==null)if(Array.isArray(h))for(let w=0,T=y.length;w<T;w++){const M=y[w],_=h[M.materialIndex],z=Math.max(M.start,b.start),R=Math.min(d.count,Math.min(M.start+M.count,b.start+b.count));for(let P=z,q=R;P<q;P+=3){const k=d.getX(P),B=d.getX(P+1),ge=d.getX(P+2);l=dc(this,_,t,r,p,g,x,k,B,ge),l&&(l.faceIndex=Math.floor(P/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const w=Math.max(0,b.start),T=Math.min(d.count,b.start+b.count);for(let M=w,_=T;M<_;M+=3){const z=d.getX(M),R=d.getX(M+1),P=d.getX(M+2);l=dc(this,h,t,r,p,g,x,z,R,P),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let w=0,T=y.length;w<T;w++){const M=y[w],_=h[M.materialIndex],z=Math.max(M.start,b.start),R=Math.min(m.count,Math.min(M.start+M.count,b.start+b.count));for(let P=z,q=R;P<q;P+=3){const k=P,B=P+1,ge=P+2;l=dc(this,_,t,r,p,g,x,k,B,ge),l&&(l.faceIndex=Math.floor(P/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const w=Math.max(0,b.start),T=Math.min(m.count,b.start+b.count);for(let M=w,_=T;M<_;M+=3){const z=M,R=M+1,P=M+2;l=dc(this,h,t,r,p,g,x,z,R,P),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function $M(o,t,i,r,l,c,h,d){let m;if(t.side===Gn?m=r.intersectTriangle(h,c,l,!0,d):m=r.intersectTriangle(l,c,h,t.side===Va,d),m===null)return null;fc.copy(d),fc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(fc);return p<i.near||p>i.far?null:{distance:p,point:fc.clone(),object:o}}function dc(o,t,i,r,l,c,h,d,m,p){o.getVertexPosition(d,us),o.getVertexPosition(m,fs),o.getVertexPosition(p,ds);const g=$M(o,t,i,r,us,fs,ds,uc);if(g){l&&(oc.fromBufferAttribute(l,d),lc.fromBufferAttribute(l,m),cc.fromBufferAttribute(l,p),g.uv=yi.getInterpolation(uc,us,fs,ds,oc,lc,cc,new bt)),c&&(oc.fromBufferAttribute(c,d),lc.fromBufferAttribute(c,m),cc.fromBufferAttribute(c,p),g.uv1=yi.getInterpolation(uc,us,fs,ds,oc,lc,cc,new bt),g.uv2=g.uv1),h&&(F0.fromBufferAttribute(h,d),H0.fromBufferAttribute(h,m),G0.fromBufferAttribute(h,p),g.normal=yi.getInterpolation(uc,us,fs,ds,F0,H0,G0,new ee),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:m,c:p,normal:new ee,materialIndex:0};yi.getNormal(us,fs,ds,x.normal),g.face=x}return g}class Io extends ta{constructor(t=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],g=[],x=[];let y=0,b=0;w("z","y","x",-1,-1,r,i,t,h,c,0),w("z","y","x",1,-1,r,i,-t,h,c,1),w("x","z","y",1,1,t,r,i,l,h,2),w("x","z","y",1,-1,t,r,-i,l,h,3),w("x","y","z",1,-1,t,i,r,l,c,4),w("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new _r(p,3)),this.setAttribute("normal",new _r(g,3)),this.setAttribute("uv",new _r(x,2));function w(T,M,_,z,R,P,q,k,B,ge,N){const U=P/B,fe=q/ge,he=P/2,Me=q/2,j=k/2,ne=B+1,O=ge+1;let W=0,J=0;const $=new ee;for(let ce=0;ce<O;ce++){const D=ce*fe-Me;for(let F=0;F<ne;F++){const H=F*U-he;$[T]=H*z,$[M]=D*R,$[_]=j,p.push($.x,$.y,$.z),$[T]=0,$[M]=0,$[_]=k>0?1:-1,g.push($.x,$.y,$.z),x.push(F/B),x.push(1-ce/ge),W+=1}}for(let ce=0;ce<ge;ce++)for(let D=0;D<B;D++){const F=y+D+ne*ce,H=y+D+ne*(ce+1),Y=y+(D+1)+ne*(ce+1),ue=y+(D+1)+ne*ce;m.push(F,H,ue),m.push(H,Y,ue),J+=6}d.addGroup(b,J,N),b+=J,y+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bs(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone():Array.isArray(l)?t[i][r]=l.slice():t[i][r]=l}}return t}function Cn(o){const t={};for(let i=0;i<o.length;i++){const r=bs(o[i]);for(const l in r)t[l]=r[l]}return t}function eb(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Zv(o){return o.getRenderTarget()===null?o.outputColorSpace:Ot.workingColorSpace}const tb={clone:bs,merge:Cn};var nb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ib=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yr extends Bo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nb,this.fragmentShader=ib,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=eb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Kv extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=$i}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Jn extends Kv{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Dd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Kf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dd*2*Math.atan(Math.tan(Kf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,i,r,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Kf*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*r/p,l*=h.width/m,r*=h.height/p}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const hs=-90,ps=1;class ab extends Dn{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Jn(hs,ps,t,i);l.layers=this.layers,this.add(l);const c=new Jn(hs,ps,t,i);c.layers=this.layers,this.add(c);const h=new Jn(hs,ps,t,i);h.layers=this.layers,this.add(h);const d=new Jn(hs,ps,t,i);d.layers=this.layers,this.add(d);const m=new Jn(hs,ps,t,i);m.layers=this.layers,this.add(m);const p=new Jn(hs,ps,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(t===$i)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Ec)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,g]=this.children,x=t.getRenderTarget(),y=t.getActiveCubeFace(),b=t.getActiveMipmapLevel(),w=t.xr.enabled;t.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,l),t.render(i,c),t.setRenderTarget(r,1,l),t.render(i,h),t.setRenderTarget(r,2,l),t.render(i,d),t.setRenderTarget(r,3,l),t.render(i,m),t.setRenderTarget(r,4,l),t.render(i,p),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,l),t.render(i,g),t.setRenderTarget(x,y,b),t.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class Qv extends $n{constructor(t,i,r,l,c,h,d,m,p,g){t=t!==void 0?t:[],i=i!==void 0?i:ys,super(t,i,r,l,c,h,d,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rb extends xr{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];i.encoding!==void 0&&(Do("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===vr?Sn:fi),this.texture=new Qv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ui}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Io(5,5,5),c=new yr({name:"CubemapFromEquirect",uniforms:bs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Gn,blending:Fa});c.uniforms.tEquirect.value=i;const h=new Ia(l,c),d=i.minFilter;return i.minFilter===Lo&&(i.minFilter=ui),new ab(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,r,l){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,r,l);t.setRenderTarget(c)}}const pd=new ee,sb=new ee,ob=new dt;class fr{constructor(t=new ee(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=pd.subVectors(r,i).cross(sb.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const r=t.delta(pd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||ob.getNormalMatrix(t),l=this.coplanarPoint(pd).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ur=new Cc,hc=new ee;class jd{constructor(t=new fr,i=new fr,r=new fr,l=new fr,c=new fr,h=new fr){this.planes=[t,i,r,l,c,h]}set(t,i,r,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=$i){const r=this.planes,l=t.elements,c=l[0],h=l[1],d=l[2],m=l[3],p=l[4],g=l[5],x=l[6],y=l[7],b=l[8],w=l[9],T=l[10],M=l[11],_=l[12],z=l[13],R=l[14],P=l[15];if(r[0].setComponents(m-c,y-p,M-b,P-_).normalize(),r[1].setComponents(m+c,y+p,M+b,P+_).normalize(),r[2].setComponents(m+h,y+g,M+w,P+z).normalize(),r[3].setComponents(m-h,y-g,M-w,P-z).normalize(),r[4].setComponents(m-d,y-x,M-T,P-R).normalize(),i===$i)r[5].setComponents(m+d,y+x,M+T,P+R).normalize();else if(i===Ec)r[5].setComponents(d,x,T,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(hc.x=l.normal.x>0?t.max.x:t.min.x,hc.y=l.normal.y>0?t.max.y:t.min.y,hc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jv(){let o=null,t=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(r=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function lb(o,t){const i=t.isWebGL2,r=new WeakMap;function l(p,g){const x=p.array,y=p.usage,b=x.byteLength,w=o.createBuffer();o.bindBuffer(g,w),o.bufferData(g,x,y),p.onUploadCallback();let T;if(x instanceof Float32Array)T=o.FLOAT;else if(x instanceof Uint16Array)if(p.isFloat16BufferAttribute)if(i)T=o.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else T=o.UNSIGNED_SHORT;else if(x instanceof Int16Array)T=o.SHORT;else if(x instanceof Uint32Array)T=o.UNSIGNED_INT;else if(x instanceof Int32Array)T=o.INT;else if(x instanceof Int8Array)T=o.BYTE;else if(x instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:w,type:T,bytesPerElement:x.BYTES_PER_ELEMENT,version:p.version,size:b}}function c(p,g,x){const y=g.array,b=g._updateRange,w=g.updateRanges;if(o.bindBuffer(x,p),b.count===-1&&w.length===0&&o.bufferSubData(x,0,y),w.length!==0){for(let T=0,M=w.length;T<M;T++){const _=w[T];i?o.bufferSubData(x,_.start*y.BYTES_PER_ELEMENT,y,_.start,_.count):o.bufferSubData(x,_.start*y.BYTES_PER_ELEMENT,y.subarray(_.start,_.start+_.count))}g.clearUpdateRanges()}b.count!==-1&&(i?o.bufferSubData(x,b.offset*y.BYTES_PER_ELEMENT,y,b.offset,b.count):o.bufferSubData(x,b.offset*y.BYTES_PER_ELEMENT,y.subarray(b.offset,b.offset+b.count)),b.count=-1),g.onUploadCallback()}function h(p){return p.isInterleavedBufferAttribute&&(p=p.data),r.get(p)}function d(p){p.isInterleavedBufferAttribute&&(p=p.data);const g=r.get(p);g&&(o.deleteBuffer(g.buffer),r.delete(p))}function m(p,g){if(p.isGLBufferAttribute){const y=r.get(p);(!y||y.version<p.version)&&r.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}p.isInterleavedBufferAttribute&&(p=p.data);const x=r.get(p);if(x===void 0)r.set(p,l(p,g));else if(x.version<p.version){if(x.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");c(x.buffer,p,g),x.version=p.version}}return{get:h,remove:d,update:m}}class Xd extends ta{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(r),m=Math.floor(l),p=d+1,g=m+1,x=t/d,y=i/m,b=[],w=[],T=[],M=[];for(let _=0;_<g;_++){const z=_*y-h;for(let R=0;R<p;R++){const P=R*x-c;w.push(P,-z,0),T.push(0,0,1),M.push(R/d),M.push(1-_/m)}}for(let _=0;_<m;_++)for(let z=0;z<d;z++){const R=z+p*_,P=z+p*(_+1),q=z+1+p*(_+1),k=z+1+p*_;b.push(R,P,k),b.push(P,q,k)}this.setIndex(b),this.setAttribute("position",new _r(w,3)),this.setAttribute("normal",new _r(T,3)),this.setAttribute("uv",new _r(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xd(t.width,t.height,t.widthSegments,t.heightSegments)}}var cb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ub=`#ifdef USE_ALPHAHASH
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
#endif`,fb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,db=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hb=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mb=`#ifdef USE_AOMAP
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
#endif`,gb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vb=`#ifdef USE_BATCHING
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
#endif`,_b=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,xb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mb=`#ifdef USE_IRIDESCENCE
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
#endif`,bb=`#ifdef USE_BUMPMAP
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
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Lb=`#define PI 3.141592653589793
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
} // validated`,Ub=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ob=`vec3 transformedNormal = objectNormal;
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
#endif`,zb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hb=`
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
}`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kb=`#ifdef USE_ENVMAP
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
#endif`,jb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,Wb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kb=`#ifdef USE_GRADIENTMAP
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
}`,Qb=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Jb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o1=`PhysicalMaterial material;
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
#endif`,l1=`struct PhysicalMaterial {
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
}`,c1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x1=`#if defined( USE_POINTS_UV )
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
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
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
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nE=`#ifdef USE_TRANSMISSION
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
#endif`,iE=`#ifdef USE_TRANSMISSION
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
#endif`,aE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cE=`uniform sampler2D t2D;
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
}`,uE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pE=`#include <common>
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
}`,mE=`#if DEPTH_PACKING == 3200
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
}`,gE=`#define DISTANCE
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
}`,vE=`#define DISTANCE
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
}`,_E=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yE=`uniform float scale;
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
}`,SE=`uniform vec3 diffuse;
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
}`,ME=`#include <common>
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
}`,bE=`uniform vec3 diffuse;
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
}`,EE=`#define LAMBERT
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
}`,TE=`#define LAMBERT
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
}`,AE=`#define MATCAP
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
}`,wE=`#define MATCAP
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
}`,RE=`#define NORMAL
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
}`,CE=`#define NORMAL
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
}`,NE=`#define PHONG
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
}`,DE=`#define PHONG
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
}`,LE=`#define STANDARD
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
}`,UE=`#define STANDARD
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
}`,OE=`#define TOON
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
}`,zE=`#define TOON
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
}`,PE=`uniform float size;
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
}`,BE=`uniform vec3 diffuse;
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
}`,IE=`#include <common>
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
}`,FE=`uniform vec3 color;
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
}`,HE=`uniform float rotation;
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
}`,GE=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:cb,alphahash_pars_fragment:ub,alphamap_fragment:fb,alphamap_pars_fragment:db,alphatest_fragment:hb,alphatest_pars_fragment:pb,aomap_fragment:mb,aomap_pars_fragment:gb,batching_pars_vertex:vb,batching_vertex:_b,begin_vertex:xb,beginnormal_vertex:yb,bsdfs:Sb,iridescence_fragment:Mb,bumpmap_pars_fragment:bb,clipping_planes_fragment:Eb,clipping_planes_pars_fragment:Tb,clipping_planes_pars_vertex:Ab,clipping_planes_vertex:wb,color_fragment:Rb,color_pars_fragment:Cb,color_pars_vertex:Nb,color_vertex:Db,common:Lb,cube_uv_reflection_fragment:Ub,defaultnormal_vertex:Ob,displacementmap_pars_vertex:zb,displacementmap_vertex:Pb,emissivemap_fragment:Bb,emissivemap_pars_fragment:Ib,colorspace_fragment:Fb,colorspace_pars_fragment:Hb,envmap_fragment:Gb,envmap_common_pars_fragment:Vb,envmap_pars_fragment:kb,envmap_pars_vertex:jb,envmap_physical_pars_fragment:n1,envmap_vertex:Xb,fog_vertex:Wb,fog_pars_vertex:qb,fog_fragment:Yb,fog_pars_fragment:Zb,gradientmap_pars_fragment:Kb,lightmap_fragment:Qb,lightmap_pars_fragment:Jb,lights_lambert_fragment:$b,lights_lambert_pars_fragment:e1,lights_pars_begin:t1,lights_toon_fragment:i1,lights_toon_pars_fragment:a1,lights_phong_fragment:r1,lights_phong_pars_fragment:s1,lights_physical_fragment:o1,lights_physical_pars_fragment:l1,lights_fragment_begin:c1,lights_fragment_maps:u1,lights_fragment_end:f1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:g1,map_pars_fragment:v1,map_particle_fragment:_1,map_particle_pars_fragment:x1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:S1,morphcolor_vertex:M1,morphnormal_vertex:b1,morphtarget_pars_vertex:E1,morphtarget_vertex:T1,normal_fragment_begin:A1,normal_fragment_maps:w1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:N1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:z1,opaque_fragment:P1,packing:B1,premultiplied_alpha_fragment:I1,project_vertex:F1,dithering_fragment:H1,dithering_pars_fragment:G1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:X1,shadowmap_vertex:W1,shadowmask_pars_fragment:q1,skinbase_vertex:Y1,skinning_pars_vertex:Z1,skinning_vertex:K1,skinnormal_vertex:Q1,specularmap_fragment:J1,specularmap_pars_fragment:$1,tonemapping_fragment:eE,tonemapping_pars_fragment:tE,transmission_fragment:nE,transmission_pars_fragment:iE,uv_pars_fragment:aE,uv_pars_vertex:rE,uv_vertex:sE,worldpos_vertex:oE,background_vert:lE,background_frag:cE,backgroundCube_vert:uE,backgroundCube_frag:fE,cube_vert:dE,cube_frag:hE,depth_vert:pE,depth_frag:mE,distanceRGBA_vert:gE,distanceRGBA_frag:vE,equirect_vert:_E,equirect_frag:xE,linedashed_vert:yE,linedashed_frag:SE,meshbasic_vert:ME,meshbasic_frag:bE,meshlambert_vert:EE,meshlambert_frag:TE,meshmatcap_vert:AE,meshmatcap_frag:wE,meshnormal_vert:RE,meshnormal_frag:CE,meshphong_vert:NE,meshphong_frag:DE,meshphysical_vert:LE,meshphysical_frag:UE,meshtoon_vert:OE,meshtoon_frag:zE,points_vert:PE,points_frag:BE,shadow_vert:IE,shadow_frag:FE,sprite_vert:HE,sprite_frag:GE},Ae={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ri={basic:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Cn([Ae.points,Ae.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Cn([Ae.common,Ae.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Cn([Ae.sprite,Ae.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Cn([Ae.lights,Ae.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ri.physical={uniforms:Cn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const pc={r:0,b:0,g:0};function VE(o,t,i,r,l,c,h){const d=new Mt(0);let m=c===!0?0:1,p,g,x=null,y=0,b=null;function w(M,_){let z=!1,R=_.isScene===!0?_.background:null;R&&R.isTexture&&(R=(_.backgroundBlurriness>0?i:t).get(R)),R===null?T(d,m):R&&R.isColor&&(T(R,1),z=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?r.buffers.color.setClear(0,0,0,1,h):P==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||z)&&o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil),R&&(R.isCubeTexture||R.mapping===wc)?(g===void 0&&(g=new Ia(new Io(1,1,1),new yr({name:"BackgroundCubeMaterial",uniforms:bs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(q,k,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),g.material.uniforms.envMap.value=R,g.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,g.material.toneMapped=Ot.getTransfer(R.colorSpace)!==Vt,(x!==R||y!==R.version||b!==o.toneMapping)&&(g.material.needsUpdate=!0,x=R,y=R.version,b=o.toneMapping),g.layers.enableAll(),M.unshift(g,g.geometry,g.material,0,0,null)):R&&R.isTexture&&(p===void 0&&(p=new Ia(new Xd(2,2),new yr({name:"BackgroundMaterial",uniforms:bs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Va,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,p.material.toneMapped=Ot.getTransfer(R.colorSpace)!==Vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),p.material.uniforms.uvTransform.value.copy(R.matrix),(x!==R||y!==R.version||b!==o.toneMapping)&&(p.material.needsUpdate=!0,x=R,y=R.version,b=o.toneMapping),p.layers.enableAll(),M.unshift(p,p.geometry,p.material,0,0,null))}function T(M,_){M.getRGB(pc,Zv(o)),r.buffers.color.setClear(pc.r,pc.g,pc.b,_,h)}return{getClearColor:function(){return d},setClearColor:function(M,_=1){d.set(M),m=_,T(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(M){m=M,T(d,m)},render:w}}function kE(o,t,i,r){const l=o.getParameter(o.MAX_VERTEX_ATTRIBS),c=r.isWebGL2?null:t.get("OES_vertex_array_object"),h=r.isWebGL2||c!==null,d={},m=M(null);let p=m,g=!1;function x(j,ne,O,W,J){let $=!1;if(h){const ce=T(W,O,ne);p!==ce&&(p=ce,b(p.object)),$=_(j,W,O,J),$&&z(j,W,O,J)}else{const ce=ne.wireframe===!0;(p.geometry!==W.id||p.program!==O.id||p.wireframe!==ce)&&(p.geometry=W.id,p.program=O.id,p.wireframe=ce,$=!0)}J!==null&&i.update(J,o.ELEMENT_ARRAY_BUFFER),($||g)&&(g=!1,ge(j,ne,O,W),J!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,i.get(J).buffer))}function y(){return r.isWebGL2?o.createVertexArray():c.createVertexArrayOES()}function b(j){return r.isWebGL2?o.bindVertexArray(j):c.bindVertexArrayOES(j)}function w(j){return r.isWebGL2?o.deleteVertexArray(j):c.deleteVertexArrayOES(j)}function T(j,ne,O){const W=O.wireframe===!0;let J=d[j.id];J===void 0&&(J={},d[j.id]=J);let $=J[ne.id];$===void 0&&($={},J[ne.id]=$);let ce=$[W];return ce===void 0&&(ce=M(y()),$[W]=ce),ce}function M(j){const ne=[],O=[],W=[];for(let J=0;J<l;J++)ne[J]=0,O[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:O,attributeDivisors:W,object:j,attributes:{},index:null}}function _(j,ne,O,W){const J=p.attributes,$=ne.attributes;let ce=0;const D=O.getAttributes();for(const F in D)if(D[F].location>=0){const Y=J[F];let ue=$[F];if(ue===void 0&&(F==="instanceMatrix"&&j.instanceMatrix&&(ue=j.instanceMatrix),F==="instanceColor"&&j.instanceColor&&(ue=j.instanceColor)),Y===void 0||Y.attribute!==ue||ue&&Y.data!==ue.data)return!0;ce++}return p.attributesNum!==ce||p.index!==W}function z(j,ne,O,W){const J={},$=ne.attributes;let ce=0;const D=O.getAttributes();for(const F in D)if(D[F].location>=0){let Y=$[F];Y===void 0&&(F==="instanceMatrix"&&j.instanceMatrix&&(Y=j.instanceMatrix),F==="instanceColor"&&j.instanceColor&&(Y=j.instanceColor));const ue={};ue.attribute=Y,Y&&Y.data&&(ue.data=Y.data),J[F]=ue,ce++}p.attributes=J,p.attributesNum=ce,p.index=W}function R(){const j=p.newAttributes;for(let ne=0,O=j.length;ne<O;ne++)j[ne]=0}function P(j){q(j,0)}function q(j,ne){const O=p.newAttributes,W=p.enabledAttributes,J=p.attributeDivisors;O[j]=1,W[j]===0&&(o.enableVertexAttribArray(j),W[j]=1),J[j]!==ne&&((r.isWebGL2?o:t.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](j,ne),J[j]=ne)}function k(){const j=p.newAttributes,ne=p.enabledAttributes;for(let O=0,W=ne.length;O<W;O++)ne[O]!==j[O]&&(o.disableVertexAttribArray(O),ne[O]=0)}function B(j,ne,O,W,J,$,ce){ce===!0?o.vertexAttribIPointer(j,ne,O,J,$):o.vertexAttribPointer(j,ne,O,W,J,$)}function ge(j,ne,O,W){if(r.isWebGL2===!1&&(j.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;R();const J=W.attributes,$=O.getAttributes(),ce=ne.defaultAttributeValues;for(const D in $){const F=$[D];if(F.location>=0){let H=J[D];if(H===void 0&&(D==="instanceMatrix"&&j.instanceMatrix&&(H=j.instanceMatrix),D==="instanceColor"&&j.instanceColor&&(H=j.instanceColor)),H!==void 0){const Y=H.normalized,ue=H.itemSize,Se=i.get(H);if(Se===void 0)continue;const be=Se.buffer,Fe=Se.type,Oe=Se.bytesPerElement,We=r.isWebGL2===!0&&(Fe===o.INT||Fe===o.UNSIGNED_INT||H.gpuType===Nv);if(H.isInterleavedBufferAttribute){const ft=H.data,ie=ft.stride,dn=H.offset;if(ft.isInstancedInterleavedBuffer){for(let He=0;He<F.locationSize;He++)q(F.location+He,ft.meshPerAttribute);j.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let He=0;He<F.locationSize;He++)P(F.location+He);o.bindBuffer(o.ARRAY_BUFFER,be);for(let He=0;He<F.locationSize;He++)B(F.location+He,ue/F.locationSize,Fe,Y,ie*Oe,(dn+ue/F.locationSize*He)*Oe,We)}else{if(H.isInstancedBufferAttribute){for(let ft=0;ft<F.locationSize;ft++)q(F.location+ft,H.meshPerAttribute);j.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ft=0;ft<F.locationSize;ft++)P(F.location+ft);o.bindBuffer(o.ARRAY_BUFFER,be);for(let ft=0;ft<F.locationSize;ft++)B(F.location+ft,ue/F.locationSize,Fe,Y,ue*Oe,ue/F.locationSize*ft*Oe,We)}}else if(ce!==void 0){const Y=ce[D];if(Y!==void 0)switch(Y.length){case 2:o.vertexAttrib2fv(F.location,Y);break;case 3:o.vertexAttrib3fv(F.location,Y);break;case 4:o.vertexAttrib4fv(F.location,Y);break;default:o.vertexAttrib1fv(F.location,Y)}}}}k()}function N(){he();for(const j in d){const ne=d[j];for(const O in ne){const W=ne[O];for(const J in W)w(W[J].object),delete W[J];delete ne[O]}delete d[j]}}function U(j){if(d[j.id]===void 0)return;const ne=d[j.id];for(const O in ne){const W=ne[O];for(const J in W)w(W[J].object),delete W[J];delete ne[O]}delete d[j.id]}function fe(j){for(const ne in d){const O=d[ne];if(O[j.id]===void 0)continue;const W=O[j.id];for(const J in W)w(W[J].object),delete W[J];delete O[j.id]}}function he(){Me(),g=!0,p!==m&&(p=m,b(p.object))}function Me(){m.geometry=null,m.program=null,m.wireframe=!1}return{setup:x,reset:he,resetDefaultState:Me,dispose:N,releaseStatesOfGeometry:U,releaseStatesOfProgram:fe,initAttributes:R,enableAttribute:P,disableUnusedAttributes:k}}function jE(o,t,i,r){const l=r.isWebGL2;let c;function h(g){c=g}function d(g,x){o.drawArrays(c,g,x),i.update(x,c,1)}function m(g,x,y){if(y===0)return;let b,w;if(l)b=o,w="drawArraysInstanced";else if(b=t.get("ANGLE_instanced_arrays"),w="drawArraysInstancedANGLE",b===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}b[w](c,g,x,y),i.update(x,c,y)}function p(g,x,y){if(y===0)return;const b=t.get("WEBGL_multi_draw");if(b===null)for(let w=0;w<y;w++)this.render(g[w],x[w]);else{b.multiDrawArraysWEBGL(c,g,0,x,0,y);let w=0;for(let T=0;T<y;T++)w+=x[T];i.update(w,c,1)}}this.setMode=h,this.render=d,this.renderInstances=m,this.renderMultiDraw=p}function XE(o,t,i){let r;function l(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");r=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function c(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const h=typeof WebGL2RenderingContext<"u"&&o.constructor.name==="WebGL2RenderingContext";let d=i.precision!==void 0?i.precision:"highp";const m=c(d);m!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);const p=h||t.has("WEBGL_draw_buffers"),g=i.logarithmicDepthBuffer===!0,x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),y=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),w=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),T=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),_=o.getParameter(o.MAX_VARYING_VECTORS),z=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=y>0,P=h||t.has("OES_texture_float"),q=R&&P,k=h?o.getParameter(o.MAX_SAMPLES):0;return{isWebGL2:h,drawBuffers:p,getMaxAnisotropy:l,getMaxPrecision:c,precision:d,logarithmicDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:w,maxAttributes:T,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:z,vertexTextures:R,floatFragmentTextures:P,floatVertexTextures:q,maxSamples:k}}function WE(o){const t=this;let i=null,r=0,l=!1,c=!1;const h=new fr,d=new dt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(x,y){const b=x.length!==0||y||r!==0||l;return l=y,r=x.length,b},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(x,y){i=g(x,y,0)},this.setState=function(x,y,b){const w=x.clippingPlanes,T=x.clipIntersection,M=x.clipShadows,_=o.get(x);if(!l||w===null||w.length===0||c&&!M)c?g(null):p();else{const z=c?0:r,R=z*4;let P=_.clippingState||null;m.value=P,P=g(w,y,R,b);for(let q=0;q!==R;++q)P[q]=i[q];_.clippingState=P,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=z}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function g(x,y,b,w){const T=x!==null?x.length:0;let M=null;if(T!==0){if(M=m.value,w!==!0||M===null){const _=b+T*4,z=y.matrixWorldInverse;d.getNormalMatrix(z),(M===null||M.length<_)&&(M=new Float32Array(_));for(let R=0,P=b;R!==T;++R,P+=4)h.copy(x[R]).applyMatrix4(z,d),h.normal.toArray(M,P),M[P+3]=h.constant}m.value=M,m.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function qE(o){let t=new WeakMap;function i(h,d){return d===Ad?h.mapping=ys:d===wd&&(h.mapping=Ss),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Ad||d===wd)if(t.has(h)){const m=t.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new rb(m.height/2);return p.fromEquirectangularTexture(o,h),t.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}class YE extends Kv{constructor(t=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,h=r+t,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=g*this.view.offsetY,m=d-g*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const gs=4,V0=[.125,.215,.35,.446,.526,.582],pr=20,md=new YE,k0=new Mt;let gd=null,vd=0,_d=0;const dr=(1+Math.sqrt(5))/2,ms=1/dr,j0=[new ee(1,1,1),new ee(-1,1,1),new ee(1,1,-1),new ee(-1,1,-1),new ee(0,dr,ms),new ee(0,dr,-ms),new ee(ms,0,dr),new ee(-ms,0,dr),new ee(dr,ms,0),new ee(-dr,ms,0)];class X0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,r=.1,l=100){gd=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gd,vd,_d),t.scissorTest=!1,mc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===ys||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gd=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel();const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Uo,format:Mi,colorSpace:ea,depthBuffer:!1},l=W0(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=W0(t,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ZE(c)),this._blurMaterial=KE(c,t,i)}return l}_compileMaterial(t){const i=new Ia(this._lodPlanes[0],t);this._renderer.compile(i,md)}_sceneToCubeUV(t,i,r,l){const d=new Jn(90,1,i,r),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,y=g.toneMapping;g.getClearColor(k0),g.toneMapping=Ha,g.autoClear=!1;const b=new Wv({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),w=new Ia(new Io,b);let T=!1;const M=t.background;M?M.isColor&&(b.color.copy(M),t.background=null,T=!0):(b.color.copy(k0),T=!0);for(let _=0;_<6;_++){const z=_%3;z===0?(d.up.set(0,m[_],0),d.lookAt(p[_],0,0)):z===1?(d.up.set(0,0,m[_]),d.lookAt(0,p[_],0)):(d.up.set(0,m[_],0),d.lookAt(0,0,p[_]));const R=this._cubeSize;mc(l,z*R,_>2?R:0,R,R),g.setRenderTarget(l),T&&g.render(w,d),g.render(t,d)}w.geometry.dispose(),w.material.dispose(),g.toneMapping=y,g.autoClear=x,t.background=M}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===ys||t.mapping===Ss;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q0());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Ia(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const m=this._cubeSize;mc(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(h,md)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;for(let l=1;l<this._lodPlanes.length;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=j0[(l-1)%j0.length];this._blur(t,l-1,l,c,h)}i.autoClear=r}_blur(t,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,r,l,"latitudinal",c),this._halfBlur(h,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,x=new Ia(this._lodPlanes[l],p),y=p.uniforms,b=this._sizeLods[r]-1,w=isFinite(c)?Math.PI/(2*b):2*Math.PI/(2*pr-1),T=c/w,M=isFinite(c)?1+Math.floor(g*T):pr;M>pr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${pr}`);const _=[];let z=0;for(let B=0;B<pr;++B){const ge=B/T,N=Math.exp(-ge*ge/2);_.push(N),B===0?z+=N:B<M&&(z+=2*N)}for(let B=0;B<_.length;B++)_[B]=_[B]/z;y.envMap.value=t.texture,y.samples.value=M,y.weights.value=_,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:R}=this;y.dTheta.value=w,y.mipInt.value=R-r;const P=this._sizeLods[l],q=3*P*(l>R-gs?l-R+gs:0),k=4*(this._cubeSize-P);mc(i,q,k,3*P,2*P),m.setRenderTarget(i),m.render(x,md)}}function ZE(o){const t=[],i=[],r=[];let l=o;const c=o-gs+1+V0.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-gs?m=V0[h-o+gs-1]:h===0&&(m=0),r.push(m);const p=1/(d-2),g=-p,x=1+p,y=[g,g,x,g,x,x,g,g,x,x,g,x],b=6,w=6,T=3,M=2,_=1,z=new Float32Array(T*w*b),R=new Float32Array(M*w*b),P=new Float32Array(_*w*b);for(let k=0;k<b;k++){const B=k%3*2/3-1,ge=k>2?0:-1,N=[B,ge,0,B+2/3,ge,0,B+2/3,ge+1,0,B,ge,0,B+2/3,ge+1,0,B,ge+1,0];z.set(N,T*w*k),R.set(y,M*w*k);const U=[k,k,k,k,k,k];P.set(U,_*w*k)}const q=new ta;q.setAttribute("position",new di(z,T)),q.setAttribute("uv",new di(R,M)),q.setAttribute("faceIndex",new di(P,_)),t.push(q),l>gs&&l--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function W0(o,t,i){const r=new xr(o,t,i);return r.texture.mapping=wc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function mc(o,t,i,r,l){o.viewport.set(t,i,r,l),o.scissor.set(t,i,r,l)}function KE(o,t,i){const r=new Float32Array(pr),l=new ee(0,1,0);return new yr({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function q0(){return new yr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Y0(){return new yr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wd(),fragmentShader:`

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
	`}function QE(o){let t=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const m=d.mapping,p=m===Ad||m===wd,g=m===ys||m===Ss;if(p||g)if(d.isRenderTargetTexture&&d.needsPMREMUpdate===!0){d.needsPMREMUpdate=!1;let x=t.get(d);return i===null&&(i=new X0(o)),x=p?i.fromEquirectangular(d,x):i.fromCubemap(d,x),t.set(d,x),x.texture}else{if(t.has(d))return t.get(d).texture;{const x=d.image;if(p&&x&&x.height>0||g&&x&&l(x)){i===null&&(i=new X0(o));const y=p?i.fromEquirectangular(d):i.fromCubemap(d);return t.set(d,y),d.addEventListener("dispose",c),y.texture}else return null}}}return d}function l(d){let m=0;const p=6;for(let g=0;g<p;g++)d[g]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function JE(o){const t={};function i(r){if(t[r]!==void 0)return t[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){const l=i(r);return l===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function $E(o,t,i,r){const l={},c=new WeakMap;function h(x){const y=x.target;y.index!==null&&t.remove(y.index);for(const w in y.attributes)t.remove(y.attributes[w]);for(const w in y.morphAttributes){const T=y.morphAttributes[w];for(let M=0,_=T.length;M<_;M++)t.remove(T[M])}y.removeEventListener("dispose",h),delete l[y.id];const b=c.get(y);b&&(t.remove(b),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(x,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function m(x){const y=x.attributes;for(const w in y)t.update(y[w],o.ARRAY_BUFFER);const b=x.morphAttributes;for(const w in b){const T=b[w];for(let M=0,_=T.length;M<_;M++)t.update(T[M],o.ARRAY_BUFFER)}}function p(x){const y=[],b=x.index,w=x.attributes.position;let T=0;if(b!==null){const z=b.array;T=b.version;for(let R=0,P=z.length;R<P;R+=3){const q=z[R+0],k=z[R+1],B=z[R+2];y.push(q,k,k,B,B,q)}}else if(w!==void 0){const z=w.array;T=w.version;for(let R=0,P=z.length/3-1;R<P;R+=3){const q=R+0,k=R+1,B=R+2;y.push(q,k,k,B,B,q)}}else return;const M=new(Fv(y)?Yv:qv)(y,1);M.version=T;const _=c.get(x);_&&t.remove(_),c.set(x,M)}function g(x){const y=c.get(x);if(y){const b=x.index;b!==null&&y.version<b.version&&p(x)}else p(x);return c.get(x)}return{get:d,update:m,getWireframeAttribute:g}}function eT(o,t,i,r){const l=r.isWebGL2;let c;function h(b){c=b}let d,m;function p(b){d=b.type,m=b.bytesPerElement}function g(b,w){o.drawElements(c,w,d,b*m),i.update(w,c,1)}function x(b,w,T){if(T===0)return;let M,_;if(l)M=o,_="drawElementsInstanced";else if(M=t.get("ANGLE_instanced_arrays"),_="drawElementsInstancedANGLE",M===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}M[_](c,w,d,b*m,T),i.update(w,c,T)}function y(b,w,T){if(T===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let _=0;_<T;_++)this.render(b[_]/m,w[_]);else{M.multiDrawElementsWEBGL(c,w,0,d,b,0,T);let _=0;for(let z=0;z<T;z++)_+=w[z];i.update(_,c,1)}}this.setMode=h,this.setIndex=p,this.render=g,this.renderInstances=x,this.renderMultiDraw=y}function tT(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function nT(o,t){return o[0]-t[0]}function iT(o,t){return Math.abs(t[1])-Math.abs(o[1])}function aT(o,t,i){const r={},l=new Float32Array(8),c=new WeakMap,h=new Xt,d=[];for(let p=0;p<8;p++)d[p]=[p,0];function m(p,g,x){const y=p.morphTargetInfluences;if(t.isWebGL2===!0){const w=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,T=w!==void 0?w.length:0;let M=c.get(g);if(M===void 0||M.count!==T){let ne=function(){Me.dispose(),c.delete(g),g.removeEventListener("dispose",ne)};var b=ne;M!==void 0&&M.texture.dispose();const R=g.morphAttributes.position!==void 0,P=g.morphAttributes.normal!==void 0,q=g.morphAttributes.color!==void 0,k=g.morphAttributes.position||[],B=g.morphAttributes.normal||[],ge=g.morphAttributes.color||[];let N=0;R===!0&&(N=1),P===!0&&(N=2),q===!0&&(N=3);let U=g.attributes.position.count*N,fe=1;U>t.maxTextureSize&&(fe=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const he=new Float32Array(U*fe*4*T),Me=new Vv(he,U,fe,T);Me.type=Ba,Me.needsUpdate=!0;const j=N*4;for(let O=0;O<T;O++){const W=k[O],J=B[O],$=ge[O],ce=U*fe*4*O;for(let D=0;D<W.count;D++){const F=D*j;R===!0&&(h.fromBufferAttribute(W,D),he[ce+F+0]=h.x,he[ce+F+1]=h.y,he[ce+F+2]=h.z,he[ce+F+3]=0),P===!0&&(h.fromBufferAttribute(J,D),he[ce+F+4]=h.x,he[ce+F+5]=h.y,he[ce+F+6]=h.z,he[ce+F+7]=0),q===!0&&(h.fromBufferAttribute($,D),he[ce+F+8]=h.x,he[ce+F+9]=h.y,he[ce+F+10]=h.z,he[ce+F+11]=$.itemSize===4?h.w:1)}}M={count:T,texture:Me,size:new bt(U,fe)},c.set(g,M),g.addEventListener("dispose",ne)}let _=0;for(let R=0;R<y.length;R++)_+=y[R];const z=g.morphTargetsRelative?1:1-_;x.getUniforms().setValue(o,"morphTargetBaseInfluence",z),x.getUniforms().setValue(o,"morphTargetInfluences",y),x.getUniforms().setValue(o,"morphTargetsTexture",M.texture,i),x.getUniforms().setValue(o,"morphTargetsTextureSize",M.size)}else{const w=y===void 0?0:y.length;let T=r[g.id];if(T===void 0||T.length!==w){T=[];for(let P=0;P<w;P++)T[P]=[P,0];r[g.id]=T}for(let P=0;P<w;P++){const q=T[P];q[0]=P,q[1]=y[P]}T.sort(iT);for(let P=0;P<8;P++)P<w&&T[P][1]?(d[P][0]=T[P][0],d[P][1]=T[P][1]):(d[P][0]=Number.MAX_SAFE_INTEGER,d[P][1]=0);d.sort(nT);const M=g.morphAttributes.position,_=g.morphAttributes.normal;let z=0;for(let P=0;P<8;P++){const q=d[P],k=q[0],B=q[1];k!==Number.MAX_SAFE_INTEGER&&B?(M&&g.getAttribute("morphTarget"+P)!==M[k]&&g.setAttribute("morphTarget"+P,M[k]),_&&g.getAttribute("morphNormal"+P)!==_[k]&&g.setAttribute("morphNormal"+P,_[k]),l[P]=B,z+=B):(M&&g.hasAttribute("morphTarget"+P)===!0&&g.deleteAttribute("morphTarget"+P),_&&g.hasAttribute("morphNormal"+P)===!0&&g.deleteAttribute("morphNormal"+P),l[P]=0)}const R=g.morphTargetsRelative?1:1-z;x.getUniforms().setValue(o,"morphTargetBaseInfluence",R),x.getUniforms().setValue(o,"morphTargetInfluences",l)}}return{update:m}}function rT(o,t,i,r){let l=new WeakMap;function c(m){const p=r.render.frame,g=m.geometry,x=t.get(m,g);if(l.get(x)!==p&&(t.update(x),l.set(x,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const y=m.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return x}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}class $v extends $n{constructor(t,i,r,l,c,h,d,m,p,g){if(g=g!==void 0?g:gr,g!==gr&&g!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===gr&&(r=Pa),r===void 0&&g===Ms&&(r=mr),super(null,l,c,h,d,m,g,r,p),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Nn,this.minFilter=m!==void 0?m:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const e_=new $n,t_=new $v(1,1);t_.compareFunction=Iv;const n_=new Vv,i_=new VM,a_=new Qv,Z0=[],K0=[],Q0=new Float32Array(16),J0=new Float32Array(9),$0=new Float32Array(4);function As(o,t,i){const r=o[0];if(r<=0||r>0)return o;const l=t*i;let c=Z0[l];if(c===void 0&&(c=new Float32Array(l),Z0[l]=c),t!==0){r.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function un(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function fn(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function Dc(o,t){let i=K0[t];i===void 0&&(i=new Int32Array(t),K0[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function sT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function oT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2fv(this.addr,t),fn(i,t)}}function lT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(un(i,t))return;o.uniform3fv(this.addr,t),fn(i,t)}}function cT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4fv(this.addr,t),fn(i,t)}}function uT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;$0.set(r),o.uniformMatrix2fv(this.addr,!1,$0),fn(i,r)}}function fT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;J0.set(r),o.uniformMatrix3fv(this.addr,!1,J0),fn(i,r)}}function dT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(un(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),fn(i,t)}else{if(un(i,r))return;Q0.set(r),o.uniformMatrix4fv(this.addr,!1,Q0),fn(i,r)}}function hT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function pT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2iv(this.addr,t),fn(i,t)}}function mT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3iv(this.addr,t),fn(i,t)}}function gT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4iv(this.addr,t),fn(i,t)}}function vT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function _T(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2uiv(this.addr,t),fn(i,t)}}function xT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3uiv(this.addr,t),fn(i,t)}}function yT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4uiv(this.addr,t),fn(i,t)}}function ST(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);const c=this.type===o.SAMPLER_2D_SHADOW?t_:e_;i.setTexture2D(t||c,l)}function MT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||i_,l)}function bT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||a_,l)}function ET(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||n_,l)}function TT(o){switch(o){case 5126:return sT;case 35664:return oT;case 35665:return lT;case 35666:return cT;case 35674:return uT;case 35675:return fT;case 35676:return dT;case 5124:case 35670:return hT;case 35667:case 35671:return pT;case 35668:case 35672:return mT;case 35669:case 35673:return gT;case 5125:return vT;case 36294:return _T;case 36295:return xT;case 36296:return yT;case 35678:case 36198:case 36298:case 36306:case 35682:return ST;case 35679:case 36299:case 36307:return MT;case 35680:case 36300:case 36308:case 36293:return bT;case 36289:case 36303:case 36311:case 36292:return ET}}function AT(o,t){o.uniform1fv(this.addr,t)}function wT(o,t){const i=As(t,this.size,2);o.uniform2fv(this.addr,i)}function RT(o,t){const i=As(t,this.size,3);o.uniform3fv(this.addr,i)}function CT(o,t){const i=As(t,this.size,4);o.uniform4fv(this.addr,i)}function NT(o,t){const i=As(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function DT(o,t){const i=As(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function LT(o,t){const i=As(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function UT(o,t){o.uniform1iv(this.addr,t)}function OT(o,t){o.uniform2iv(this.addr,t)}function zT(o,t){o.uniform3iv(this.addr,t)}function PT(o,t){o.uniform4iv(this.addr,t)}function BT(o,t){o.uniform1uiv(this.addr,t)}function IT(o,t){o.uniform2uiv(this.addr,t)}function FT(o,t){o.uniform3uiv(this.addr,t)}function HT(o,t){o.uniform4uiv(this.addr,t)}function GT(o,t,i){const r=this.cache,l=t.length,c=Dc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||e_,c[h])}function VT(o,t,i){const r=this.cache,l=t.length,c=Dc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||i_,c[h])}function kT(o,t,i){const r=this.cache,l=t.length,c=Dc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||a_,c[h])}function jT(o,t,i){const r=this.cache,l=t.length,c=Dc(i,l);un(r,c)||(o.uniform1iv(this.addr,c),fn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||n_,c[h])}function XT(o){switch(o){case 5126:return AT;case 35664:return wT;case 35665:return RT;case 35666:return CT;case 35674:return NT;case 35675:return DT;case 35676:return LT;case 5124:case 35670:return UT;case 35667:case 35671:return OT;case 35668:case 35672:return zT;case 35669:case 35673:return PT;case 5125:return BT;case 36294:return IT;case 36295:return FT;case 36296:return HT;case 35678:case 36198:case 36298:case 36306:case 35682:return GT;case 35679:case 36299:case 36307:return VT;case 35680:case 36300:case 36308:case 36293:return kT;case 36289:case 36303:case 36311:case 36292:return jT}}class WT{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=TT(i.type)}}class qT{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=XT(i.type)}}class YT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],r)}}}const xd=/(\w+)(\])?(\[|\.)?/g;function ev(o,t){o.seq.push(t),o.map[t.id]=t}function ZT(o,t,i){const r=o.name,l=r.length;for(xd.lastIndex=0;;){const c=xd.exec(r),h=xd.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){ev(i,p===void 0?new WT(d,o,t):new qT(d,o,t));break}else{let x=i.map[d];x===void 0&&(x=new YT(d),ev(i,x)),i=x}}}class xc{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);ZT(c,h,this)}}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=r[d.id];m.needsUpdate!==!1&&d.setValue(t,m.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&r.push(h)}return r}}function tv(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const KT=37297;let QT=0;function JT(o,t){const i=o.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}function $T(o){const t=Ot.getPrimaries(Ot.workingColorSpace),i=Ot.getPrimaries(o);let r;switch(t===i?r="":t===bc&&i===Mc?r="LinearDisplayP3ToLinearSRGB":t===Mc&&i===bc&&(r="LinearSRGBToLinearDisplayP3"),o){case ea:case Rc:return[r,"LinearTransferOETF"];case Sn:case kd:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[r,"LinearTransferOETF"]}}function nv(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+JT(o.getShaderSource(t),h)}else return l}function eA(o,t){const i=$T(t);return`vec4 ${o}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function tA(o,t){let i;switch(t){case uM:i="Linear";break;case fM:i="Reinhard";break;case dM:i="OptimizedCineon";break;case hM:i="ACESFilmic";break;case mM:i="AgX";break;case pM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function nA(o){return[o.extensionDerivatives||o.envMapCubeUVHeight||o.bumpMap||o.normalMapTangentSpace||o.clearcoatNormalMap||o.flatShading||o.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(o.extensionFragDepth||o.logarithmicDepthBuffer)&&o.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",o.extensionDrawBuffers&&o.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(o.extensionShaderTextureLOD||o.envMap||o.transmission)&&o.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vs).join(`
`)}function iA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vs).join(`
`)}function aA(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function rA(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function vs(o){return o!==""}function iv(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function av(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(o){return o.replace(sA,lA)}const oA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function lA(o,t){let i=ct[t];if(i===void 0){const r=oA.get(t);if(r!==void 0)i=ct[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Ud(i)}const cA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rv(o){return o.replace(cA,uA)}function uA(o,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function sv(o){let t="precision "+o.precision+` float;
precision `+o.precision+" int;";return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fA(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===wv?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===IS?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function dA(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ys:case Ss:t="ENVMAP_TYPE_CUBE";break;case wc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hA(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function pA(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Rv:t="ENVMAP_BLENDING_MULTIPLY";break;case lM:t="ENVMAP_BLENDING_MIX";break;case cM:t="ENVMAP_BLENDING_ADD";break}return t}function mA(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function gA(o,t,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=fA(i),p=dA(i),g=hA(i),x=pA(i),y=mA(i),b=i.isWebGL2?"":nA(i),w=iA(i),T=aA(c),M=l.createProgram();let _,z,R=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vs).join(`
`),_.length>0&&(_+=`
`),z=[b,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vs).join(`
`),z.length>0&&(z+=`
`)):(_=[sv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),z=[b,sv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMap?"#define "+x:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ha?"#define TONE_MAPPING":"",i.toneMapping!==Ha?ct.tonemapping_pars_fragment:"",i.toneMapping!==Ha?tA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,eA("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vs).join(`
`)),h=Ud(h),h=iv(h,i),h=av(h,i),d=Ud(d),d=iv(d,i),d=av(d,i),h=rv(h),d=rv(d),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,_=[w,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,z=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===E0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===E0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+z);const P=R+_+h,q=R+z+d,k=tv(l,l.VERTEX_SHADER,P),B=tv(l,l.FRAGMENT_SHADER,q);l.attachShader(M,k),l.attachShader(M,B),i.index0AttributeName!==void 0?l.bindAttribLocation(M,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(M,0,"position"),l.linkProgram(M);function ge(he){if(o.debug.checkShaderErrors){const Me=l.getProgramInfoLog(M).trim(),j=l.getShaderInfoLog(k).trim(),ne=l.getShaderInfoLog(B).trim();let O=!0,W=!0;if(l.getProgramParameter(M,l.LINK_STATUS)===!1)if(O=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,M,k,B);else{const J=nv(l,k,"vertex"),$=nv(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(M,l.VALIDATE_STATUS)+`

Program Info Log: `+Me+`
`+J+`
`+$)}else Me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Me):(j===""||ne==="")&&(W=!1);W&&(he.diagnostics={runnable:O,programLog:Me,vertexShader:{log:j,prefix:_},fragmentShader:{log:ne,prefix:z}})}l.deleteShader(k),l.deleteShader(B),N=new xc(l,M),U=rA(l,M)}let N;this.getUniforms=function(){return N===void 0&&ge(this),N};let U;this.getAttributes=function(){return U===void 0&&ge(this),U};let fe=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return fe===!1&&(fe=l.getProgramParameter(M,KT)),fe},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(M),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=QT++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=k,this.fragmentShader=B,this}let vA=0;class _A{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new xA(t),i.set(t,r)),r}}class xA{constructor(t){this.id=vA++,this.code=t,this.usedTimes=0}}function yA(o,t,i,r,l,c,h){const d=new jv,m=new _A,p=[],g=l.isWebGL2,x=l.logarithmicDepthBuffer,y=l.vertexTextures;let b=l.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return N===0?"uv":`uv${N}`}function M(N,U,fe,he,Me){const j=he.fog,ne=Me.geometry,O=N.isMeshStandardMaterial?he.environment:null,W=(N.isMeshStandardMaterial?i:t).get(N.envMap||O),J=W&&W.mapping===wc?W.image.height:null,$=w[N.type];N.precision!==null&&(b=l.getMaxPrecision(N.precision),b!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",b,"instead."));const ce=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,D=ce!==void 0?ce.length:0;let F=0;ne.morphAttributes.position!==void 0&&(F=1),ne.morphAttributes.normal!==void 0&&(F=2),ne.morphAttributes.color!==void 0&&(F=3);let H,Y,ue,Se;if($){const Zt=Ri[$];H=Zt.vertexShader,Y=Zt.fragmentShader}else H=N.vertexShader,Y=N.fragmentShader,m.update(N),ue=m.getVertexShaderID(N),Se=m.getFragmentShaderID(N);const be=o.getRenderTarget(),Fe=Me.isInstancedMesh===!0,Oe=Me.isBatchedMesh===!0,We=!!N.map,ft=!!N.matcap,ie=!!W,dn=!!N.aoMap,He=!!N.lightMap,Je=!!N.bumpMap,Be=!!N.normalMap,Ft=!!N.displacementMap,nt=!!N.emissiveMap,L=!!N.metalnessMap,A=!!N.roughnessMap,re=N.anisotropy>0,ye=N.clearcoat>0,xe=N.iridescence>0,ve=N.sheen>0,Ge=N.transmission>0,Re=re&&!!N.anisotropyMap,Ue=ye&&!!N.clearcoatMap,qe=ye&&!!N.clearcoatNormalMap,rt=ye&&!!N.clearcoatRoughnessMap,_e=xe&&!!N.iridescenceMap,Et=xe&&!!N.iridescenceThicknessMap,ut=ve&&!!N.sheenColorMap,Qe=ve&&!!N.sheenRoughnessMap,De=!!N.specularMap,Ne=!!N.specularColorMap,je=!!N.specularIntensityMap,yt=Ge&&!!N.transmissionMap,kt=Ge&&!!N.thicknessMap,ot=!!N.gradientMap,Ee=!!N.alphaMap,G=N.alphaTest>0,we=!!N.alphaHash,Te=!!N.extensions,Ze=!!ne.attributes.uv1,Ve=!!ne.attributes.uv2,Ct=!!ne.attributes.uv3;let Tt=Ha;return N.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Tt=o.toneMapping),{isWebGL2:g,shaderID:$,shaderType:N.type,shaderName:N.name,vertexShader:H,fragmentShader:Y,defines:N.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:b,batching:Oe,instancing:Fe,instancingColor:Fe&&Me.instanceColor!==null,supportsVertexTextures:y,outputColorSpace:be===null?o.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ea,map:We,matcap:ft,envMap:ie,envMapMode:ie&&W.mapping,envMapCubeUVHeight:J,aoMap:dn,lightMap:He,bumpMap:Je,normalMap:Be,displacementMap:y&&Ft,emissiveMap:nt,normalMapObjectSpace:Be&&N.normalMapType===RM,normalMapTangentSpace:Be&&N.normalMapType===wM,metalnessMap:L,roughnessMap:A,anisotropy:re,anisotropyMap:Re,clearcoat:ye,clearcoatMap:Ue,clearcoatNormalMap:qe,clearcoatRoughnessMap:rt,iridescence:xe,iridescenceMap:_e,iridescenceThicknessMap:Et,sheen:ve,sheenColorMap:ut,sheenRoughnessMap:Qe,specularMap:De,specularColorMap:Ne,specularIntensityMap:je,transmission:Ge,transmissionMap:yt,thicknessMap:kt,gradientMap:ot,opaque:N.transparent===!1&&N.blending===_s,alphaMap:Ee,alphaTest:G,alphaHash:we,combine:N.combine,mapUv:We&&T(N.map.channel),aoMapUv:dn&&T(N.aoMap.channel),lightMapUv:He&&T(N.lightMap.channel),bumpMapUv:Je&&T(N.bumpMap.channel),normalMapUv:Be&&T(N.normalMap.channel),displacementMapUv:Ft&&T(N.displacementMap.channel),emissiveMapUv:nt&&T(N.emissiveMap.channel),metalnessMapUv:L&&T(N.metalnessMap.channel),roughnessMapUv:A&&T(N.roughnessMap.channel),anisotropyMapUv:Re&&T(N.anisotropyMap.channel),clearcoatMapUv:Ue&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:qe&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&T(N.sheenRoughnessMap.channel),specularMapUv:De&&T(N.specularMap.channel),specularColorMapUv:Ne&&T(N.specularColorMap.channel),specularIntensityMapUv:je&&T(N.specularIntensityMap.channel),transmissionMapUv:yt&&T(N.transmissionMap.channel),thicknessMapUv:kt&&T(N.thicknessMap.channel),alphaMapUv:Ee&&T(N.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Be||re),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,vertexUv1s:Ze,vertexUv2s:Ve,vertexUv3s:Ct,pointsUvs:Me.isPoints===!0&&!!ne.attributes.uv&&(We||Ee),fog:!!j,useFog:N.fog===!0,fogExp2:j&&j.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:x,skinning:Me.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:F,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&fe.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,useLegacyLights:o._useLegacyLights,decodeVideoTexture:We&&N.map.isVideoTexture===!0&&Ot.getTransfer(N.map.colorSpace)===Vt,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Ji,flipSided:N.side===Gn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionDerivatives:Te&&N.extensions.derivatives===!0,extensionFragDepth:Te&&N.extensions.fragDepth===!0,extensionDrawBuffers:Te&&N.extensions.drawBuffers===!0,extensionShaderTextureLOD:Te&&N.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Te&&N.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:g||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:g||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:g||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()}}function _(N){const U=[];if(N.shaderID?U.push(N.shaderID):(U.push(N.customVertexShaderID),U.push(N.customFragmentShaderID)),N.defines!==void 0)for(const fe in N.defines)U.push(fe),U.push(N.defines[fe]);return N.isRawShaderMaterial===!1&&(z(U,N),R(U,N),U.push(o.outputColorSpace)),U.push(N.customProgramCacheKey),U.join()}function z(N,U){N.push(U.precision),N.push(U.outputColorSpace),N.push(U.envMapMode),N.push(U.envMapCubeUVHeight),N.push(U.mapUv),N.push(U.alphaMapUv),N.push(U.lightMapUv),N.push(U.aoMapUv),N.push(U.bumpMapUv),N.push(U.normalMapUv),N.push(U.displacementMapUv),N.push(U.emissiveMapUv),N.push(U.metalnessMapUv),N.push(U.roughnessMapUv),N.push(U.anisotropyMapUv),N.push(U.clearcoatMapUv),N.push(U.clearcoatNormalMapUv),N.push(U.clearcoatRoughnessMapUv),N.push(U.iridescenceMapUv),N.push(U.iridescenceThicknessMapUv),N.push(U.sheenColorMapUv),N.push(U.sheenRoughnessMapUv),N.push(U.specularMapUv),N.push(U.specularColorMapUv),N.push(U.specularIntensityMapUv),N.push(U.transmissionMapUv),N.push(U.thicknessMapUv),N.push(U.combine),N.push(U.fogExp2),N.push(U.sizeAttenuation),N.push(U.morphTargetsCount),N.push(U.morphAttributeCount),N.push(U.numDirLights),N.push(U.numPointLights),N.push(U.numSpotLights),N.push(U.numSpotLightMaps),N.push(U.numHemiLights),N.push(U.numRectAreaLights),N.push(U.numDirLightShadows),N.push(U.numPointLightShadows),N.push(U.numSpotLightShadows),N.push(U.numSpotLightShadowsWithMaps),N.push(U.numLightProbes),N.push(U.shadowMapType),N.push(U.toneMapping),N.push(U.numClippingPlanes),N.push(U.numClipIntersection),N.push(U.depthPacking)}function R(N,U){d.disableAll(),U.isWebGL2&&d.enable(0),U.supportsVertexTextures&&d.enable(1),U.instancing&&d.enable(2),U.instancingColor&&d.enable(3),U.matcap&&d.enable(4),U.envMap&&d.enable(5),U.normalMapObjectSpace&&d.enable(6),U.normalMapTangentSpace&&d.enable(7),U.clearcoat&&d.enable(8),U.iridescence&&d.enable(9),U.alphaTest&&d.enable(10),U.vertexColors&&d.enable(11),U.vertexAlphas&&d.enable(12),U.vertexUv1s&&d.enable(13),U.vertexUv2s&&d.enable(14),U.vertexUv3s&&d.enable(15),U.vertexTangents&&d.enable(16),U.anisotropy&&d.enable(17),U.alphaHash&&d.enable(18),U.batching&&d.enable(19),N.push(d.mask),d.disableAll(),U.fog&&d.enable(0),U.useFog&&d.enable(1),U.flatShading&&d.enable(2),U.logarithmicDepthBuffer&&d.enable(3),U.skinning&&d.enable(4),U.morphTargets&&d.enable(5),U.morphNormals&&d.enable(6),U.morphColors&&d.enable(7),U.premultipliedAlpha&&d.enable(8),U.shadowMapEnabled&&d.enable(9),U.useLegacyLights&&d.enable(10),U.doubleSided&&d.enable(11),U.flipSided&&d.enable(12),U.useDepthPacking&&d.enable(13),U.dithering&&d.enable(14),U.transmission&&d.enable(15),U.sheen&&d.enable(16),U.opaque&&d.enable(17),U.pointsUvs&&d.enable(18),U.decodeVideoTexture&&d.enable(19),N.push(d.mask)}function P(N){const U=w[N.type];let fe;if(U){const he=Ri[U];fe=tb.clone(he.uniforms)}else fe=N.uniforms;return fe}function q(N,U){let fe;for(let he=0,Me=p.length;he<Me;he++){const j=p[he];if(j.cacheKey===U){fe=j,++fe.usedTimes;break}}return fe===void 0&&(fe=new gA(o,U,N,c),p.push(fe)),fe}function k(N){if(--N.usedTimes===0){const U=p.indexOf(N);p[U]=p[p.length-1],p.pop(),N.destroy()}}function B(N){m.remove(N)}function ge(){m.dispose()}return{getParameters:M,getProgramCacheKey:_,getUniforms:P,acquireProgram:q,releaseProgram:k,releaseShaderCache:B,programs:p,dispose:ge}}function SA(){let o=new WeakMap;function t(c){let h=o.get(c);return h===void 0&&(h={},o.set(c,h)),h}function i(c){o.delete(c)}function r(c,h,d){o.get(c)[h]=d}function l(){o=new WeakMap}return{get:t,remove:i,update:r,dispose:l}}function MA(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function ov(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function lv(){const o=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function h(x,y,b,w,T,M){let _=o[t];return _===void 0?(_={id:x.id,object:x,geometry:y,material:b,groupOrder:w,renderOrder:x.renderOrder,z:T,group:M},o[t]=_):(_.id=x.id,_.object=x,_.geometry=y,_.material=b,_.groupOrder=w,_.renderOrder=x.renderOrder,_.z=T,_.group=M),t++,_}function d(x,y,b,w,T,M){const _=h(x,y,b,w,T,M);b.transmission>0?r.push(_):b.transparent===!0?l.push(_):i.push(_)}function m(x,y,b,w,T,M){const _=h(x,y,b,w,T,M);b.transmission>0?r.unshift(_):b.transparent===!0?l.unshift(_):i.unshift(_)}function p(x,y){i.length>1&&i.sort(x||MA),r.length>1&&r.sort(y||ov),l.length>1&&l.sort(y||ov)}function g(){for(let x=t,y=o.length;x<y;x++){const b=o[x];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:m,finish:g,sort:p}}function bA(){let o=new WeakMap;function t(r,l){const c=o.get(r);let h;return c===void 0?(h=new lv,o.set(r,[h])):l>=c.length?(h=new lv,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function EA(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new ee,color:new Mt};break;case"SpotLight":i={position:new ee,direction:new ee,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ee,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ee,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":i={color:new Mt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return o[t.id]=i,i}}}function TA(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let AA=0;function wA(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function RA(o,t){const i=new EA,r=TA(),l={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)l.probe.push(new ee);const c=new ee,h=new Jt,d=new Jt;function m(g,x){let y=0,b=0,w=0;for(let he=0;he<9;he++)l.probe[he].set(0,0,0);let T=0,M=0,_=0,z=0,R=0,P=0,q=0,k=0,B=0,ge=0,N=0;g.sort(wA);const U=x===!0?Math.PI:1;for(let he=0,Me=g.length;he<Me;he++){const j=g[he],ne=j.color,O=j.intensity,W=j.distance,J=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)y+=ne.r*O*U,b+=ne.g*O*U,w+=ne.b*O*U;else if(j.isLightProbe){for(let $=0;$<9;$++)l.probe[$].addScaledVector(j.sh.coefficients[$],O);N++}else if(j.isDirectionalLight){const $=i.get(j);if($.color.copy(j.color).multiplyScalar(j.intensity*U),j.castShadow){const ce=j.shadow,D=r.get(j);D.shadowBias=ce.bias,D.shadowNormalBias=ce.normalBias,D.shadowRadius=ce.radius,D.shadowMapSize=ce.mapSize,l.directionalShadow[T]=D,l.directionalShadowMap[T]=J,l.directionalShadowMatrix[T]=j.shadow.matrix,P++}l.directional[T]=$,T++}else if(j.isSpotLight){const $=i.get(j);$.position.setFromMatrixPosition(j.matrixWorld),$.color.copy(ne).multiplyScalar(O*U),$.distance=W,$.coneCos=Math.cos(j.angle),$.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),$.decay=j.decay,l.spot[_]=$;const ce=j.shadow;if(j.map&&(l.spotLightMap[B]=j.map,B++,ce.updateMatrices(j),j.castShadow&&ge++),l.spotLightMatrix[_]=ce.matrix,j.castShadow){const D=r.get(j);D.shadowBias=ce.bias,D.shadowNormalBias=ce.normalBias,D.shadowRadius=ce.radius,D.shadowMapSize=ce.mapSize,l.spotShadow[_]=D,l.spotShadowMap[_]=J,k++}_++}else if(j.isRectAreaLight){const $=i.get(j);$.color.copy(ne).multiplyScalar(O),$.halfWidth.set(j.width*.5,0,0),$.halfHeight.set(0,j.height*.5,0),l.rectArea[z]=$,z++}else if(j.isPointLight){const $=i.get(j);if($.color.copy(j.color).multiplyScalar(j.intensity*U),$.distance=j.distance,$.decay=j.decay,j.castShadow){const ce=j.shadow,D=r.get(j);D.shadowBias=ce.bias,D.shadowNormalBias=ce.normalBias,D.shadowRadius=ce.radius,D.shadowMapSize=ce.mapSize,D.shadowCameraNear=ce.camera.near,D.shadowCameraFar=ce.camera.far,l.pointShadow[M]=D,l.pointShadowMap[M]=J,l.pointShadowMatrix[M]=j.shadow.matrix,q++}l.point[M]=$,M++}else if(j.isHemisphereLight){const $=i.get(j);$.skyColor.copy(j.color).multiplyScalar(O*U),$.groundColor.copy(j.groundColor).multiplyScalar(O*U),l.hemi[R]=$,R++}}z>0&&(t.isWebGL2?o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_FLOAT_1,l.rectAreaLTC2=Ae.LTC_FLOAT_2):(l.rectAreaLTC1=Ae.LTC_HALF_1,l.rectAreaLTC2=Ae.LTC_HALF_2):o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_FLOAT_1,l.rectAreaLTC2=Ae.LTC_FLOAT_2):o.has("OES_texture_half_float_linear")===!0?(l.rectAreaLTC1=Ae.LTC_HALF_1,l.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),l.ambient[0]=y,l.ambient[1]=b,l.ambient[2]=w;const fe=l.hash;(fe.directionalLength!==T||fe.pointLength!==M||fe.spotLength!==_||fe.rectAreaLength!==z||fe.hemiLength!==R||fe.numDirectionalShadows!==P||fe.numPointShadows!==q||fe.numSpotShadows!==k||fe.numSpotMaps!==B||fe.numLightProbes!==N)&&(l.directional.length=T,l.spot.length=_,l.rectArea.length=z,l.point.length=M,l.hemi.length=R,l.directionalShadow.length=P,l.directionalShadowMap.length=P,l.pointShadow.length=q,l.pointShadowMap.length=q,l.spotShadow.length=k,l.spotShadowMap.length=k,l.directionalShadowMatrix.length=P,l.pointShadowMatrix.length=q,l.spotLightMatrix.length=k+B-ge,l.spotLightMap.length=B,l.numSpotLightShadowsWithMaps=ge,l.numLightProbes=N,fe.directionalLength=T,fe.pointLength=M,fe.spotLength=_,fe.rectAreaLength=z,fe.hemiLength=R,fe.numDirectionalShadows=P,fe.numPointShadows=q,fe.numSpotShadows=k,fe.numSpotMaps=B,fe.numLightProbes=N,l.version=AA++)}function p(g,x){let y=0,b=0,w=0,T=0,M=0;const _=x.matrixWorldInverse;for(let z=0,R=g.length;z<R;z++){const P=g[z];if(P.isDirectionalLight){const q=l.directional[y];q.direction.setFromMatrixPosition(P.matrixWorld),c.setFromMatrixPosition(P.target.matrixWorld),q.direction.sub(c),q.direction.transformDirection(_),y++}else if(P.isSpotLight){const q=l.spot[w];q.position.setFromMatrixPosition(P.matrixWorld),q.position.applyMatrix4(_),q.direction.setFromMatrixPosition(P.matrixWorld),c.setFromMatrixPosition(P.target.matrixWorld),q.direction.sub(c),q.direction.transformDirection(_),w++}else if(P.isRectAreaLight){const q=l.rectArea[T];q.position.setFromMatrixPosition(P.matrixWorld),q.position.applyMatrix4(_),d.identity(),h.copy(P.matrixWorld),h.premultiply(_),d.extractRotation(h),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),q.halfWidth.applyMatrix4(d),q.halfHeight.applyMatrix4(d),T++}else if(P.isPointLight){const q=l.point[b];q.position.setFromMatrixPosition(P.matrixWorld),q.position.applyMatrix4(_),b++}else if(P.isHemisphereLight){const q=l.hemi[M];q.direction.setFromMatrixPosition(P.matrixWorld),q.direction.transformDirection(_),M++}}}return{setup:m,setupView:p,state:l}}function cv(o,t){const i=new RA(o,t),r=[],l=[];function c(){r.length=0,l.length=0}function h(x){r.push(x)}function d(x){l.push(x)}function m(x){i.setup(r,x)}function p(x){i.setupView(r,x)}return{init:c,state:{lightsArray:r,shadowsArray:l,lights:i},setupLights:m,setupLightsView:p,pushLight:h,pushShadow:d}}function CA(o,t){let i=new WeakMap;function r(c,h=0){const d=i.get(c);let m;return d===void 0?(m=new cv(o,t),i.set(c,[m])):h>=d.length?(m=new cv(o,t),d.push(m)):m=d[h],m}function l(){i=new WeakMap}return{get:r,dispose:l}}class NA extends Bo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=TM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class DA extends Bo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const LA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UA=`uniform sampler2D shadow_pass;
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
}`;function OA(o,t,i){let r=new jd;const l=new bt,c=new bt,h=new Xt,d=new NA({depthPacking:AM}),m=new DA,p={},g=i.maxTextureSize,x={[Va]:Gn,[Gn]:Va,[Ji]:Ji},y=new yr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:LA,fragmentShader:UA}),b=y.clone();b.defines.HORIZONTAL_PASS=1;const w=new ta;w.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Ia(w,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wv;let _=this.type;this.render=function(k,B,ge){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||k.length===0)return;const N=o.getRenderTarget(),U=o.getActiveCubeFace(),fe=o.getActiveMipmapLevel(),he=o.state;he.setBlending(Fa),he.buffers.color.setClear(1,1,1,1),he.buffers.depth.setTest(!0),he.setScissorTest(!1);const Me=_!==Qi&&this.type===Qi,j=_===Qi&&this.type!==Qi;for(let ne=0,O=k.length;ne<O;ne++){const W=k[ne],J=W.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;l.copy(J.mapSize);const $=J.getFrameExtents();if(l.multiply($),c.copy(J.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/$.x),l.x=c.x*$.x,J.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/$.y),l.y=c.y*$.y,J.mapSize.y=c.y)),J.map===null||Me===!0||j===!0){const D=this.type!==Qi?{minFilter:Nn,magFilter:Nn}:{};J.map!==null&&J.map.dispose(),J.map=new xr(l.x,l.y,D),J.map.texture.name=W.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const ce=J.getViewportCount();for(let D=0;D<ce;D++){const F=J.getViewport(D);h.set(c.x*F.x,c.y*F.y,c.x*F.z,c.y*F.w),he.viewport(h),J.updateMatrices(W,D),r=J.getFrustum(),P(B,ge,J.camera,W,this.type)}J.isPointLightShadow!==!0&&this.type===Qi&&z(J,ge),J.needsUpdate=!1}_=this.type,M.needsUpdate=!1,o.setRenderTarget(N,U,fe)};function z(k,B){const ge=t.update(T);y.defines.VSM_SAMPLES!==k.blurSamples&&(y.defines.VSM_SAMPLES=k.blurSamples,b.defines.VSM_SAMPLES=k.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new xr(l.x,l.y)),y.uniforms.shadow_pass.value=k.map.texture,y.uniforms.resolution.value=k.mapSize,y.uniforms.radius.value=k.radius,o.setRenderTarget(k.mapPass),o.clear(),o.renderBufferDirect(B,null,ge,y,T,null),b.uniforms.shadow_pass.value=k.mapPass.texture,b.uniforms.resolution.value=k.mapSize,b.uniforms.radius.value=k.radius,o.setRenderTarget(k.map),o.clear(),o.renderBufferDirect(B,null,ge,b,T,null)}function R(k,B,ge,N){let U=null;const fe=ge.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(fe!==void 0)U=fe;else if(U=ge.isPointLight===!0?m:d,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const he=U.uuid,Me=B.uuid;let j=p[he];j===void 0&&(j={},p[he]=j);let ne=j[Me];ne===void 0&&(ne=U.clone(),j[Me]=ne,B.addEventListener("dispose",q)),U=ne}if(U.visible=B.visible,U.wireframe=B.wireframe,N===Qi?U.side=B.shadowSide!==null?B.shadowSide:B.side:U.side=B.shadowSide!==null?B.shadowSide:x[B.side],U.alphaMap=B.alphaMap,U.alphaTest=B.alphaTest,U.map=B.map,U.clipShadows=B.clipShadows,U.clippingPlanes=B.clippingPlanes,U.clipIntersection=B.clipIntersection,U.displacementMap=B.displacementMap,U.displacementScale=B.displacementScale,U.displacementBias=B.displacementBias,U.wireframeLinewidth=B.wireframeLinewidth,U.linewidth=B.linewidth,ge.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const he=o.properties.get(U);he.light=ge}return U}function P(k,B,ge,N,U){if(k.visible===!1)return;if(k.layers.test(B.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&U===Qi)&&(!k.frustumCulled||r.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,k.matrixWorld);const Me=t.update(k),j=k.material;if(Array.isArray(j)){const ne=Me.groups;for(let O=0,W=ne.length;O<W;O++){const J=ne[O],$=j[J.materialIndex];if($&&$.visible){const ce=R(k,$,N,U);k.onBeforeShadow(o,k,B,ge,Me,ce,J),o.renderBufferDirect(ge,null,Me,ce,k,J),k.onAfterShadow(o,k,B,ge,Me,ce,J)}}}else if(j.visible){const ne=R(k,j,N,U);k.onBeforeShadow(o,k,B,ge,Me,ne,null),o.renderBufferDirect(ge,null,Me,ne,k,null),k.onAfterShadow(o,k,B,ge,Me,ne,null)}}const he=k.children;for(let Me=0,j=he.length;Me<j;Me++)P(he[Me],B,ge,N,U)}function q(k){k.target.removeEventListener("dispose",q);for(const ge in p){const N=p[ge],U=k.target.uuid;U in N&&(N[U].dispose(),delete N[U])}}}function zA(o,t,i){const r=i.isWebGL2;function l(){let G=!1;const we=new Xt;let Te=null;const Ze=new Xt(0,0,0,0);return{setMask:function(Ve){Te!==Ve&&!G&&(o.colorMask(Ve,Ve,Ve,Ve),Te=Ve)},setLocked:function(Ve){G=Ve},setClear:function(Ve,Ct,Tt,Wt,Zt){Zt===!0&&(Ve*=Wt,Ct*=Wt,Tt*=Wt),we.set(Ve,Ct,Tt,Wt),Ze.equals(we)===!1&&(o.clearColor(Ve,Ct,Tt,Wt),Ze.copy(we))},reset:function(){G=!1,Te=null,Ze.set(-1,0,0,0)}}}function c(){let G=!1,we=null,Te=null,Ze=null;return{setTest:function(Ve){Ve?Oe(o.DEPTH_TEST):We(o.DEPTH_TEST)},setMask:function(Ve){we!==Ve&&!G&&(o.depthMask(Ve),we=Ve)},setFunc:function(Ve){if(Te!==Ve){switch(Ve){case tM:o.depthFunc(o.NEVER);break;case nM:o.depthFunc(o.ALWAYS);break;case iM:o.depthFunc(o.LESS);break;case yc:o.depthFunc(o.LEQUAL);break;case aM:o.depthFunc(o.EQUAL);break;case rM:o.depthFunc(o.GEQUAL);break;case sM:o.depthFunc(o.GREATER);break;case oM:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Te=Ve}},setLocked:function(Ve){G=Ve},setClear:function(Ve){Ze!==Ve&&(o.clearDepth(Ve),Ze=Ve)},reset:function(){G=!1,we=null,Te=null,Ze=null}}}function h(){let G=!1,we=null,Te=null,Ze=null,Ve=null,Ct=null,Tt=null,Wt=null,Zt=null;return{setTest:function(Nt){G||(Nt?Oe(o.STENCIL_TEST):We(o.STENCIL_TEST))},setMask:function(Nt){we!==Nt&&!G&&(o.stencilMask(Nt),we=Nt)},setFunc:function(Nt,hn,Vn){(Te!==Nt||Ze!==hn||Ve!==Vn)&&(o.stencilFunc(Nt,hn,Vn),Te=Nt,Ze=hn,Ve=Vn)},setOp:function(Nt,hn,Vn){(Ct!==Nt||Tt!==hn||Wt!==Vn)&&(o.stencilOp(Nt,hn,Vn),Ct=Nt,Tt=hn,Wt=Vn)},setLocked:function(Nt){G=Nt},setClear:function(Nt){Zt!==Nt&&(o.clearStencil(Nt),Zt=Nt)},reset:function(){G=!1,we=null,Te=null,Ze=null,Ve=null,Ct=null,Tt=null,Wt=null,Zt=null}}}const d=new l,m=new c,p=new h,g=new WeakMap,x=new WeakMap;let y={},b={},w=new WeakMap,T=[],M=null,_=!1,z=null,R=null,P=null,q=null,k=null,B=null,ge=null,N=new Mt(0,0,0),U=0,fe=!1,he=null,Me=null,j=null,ne=null,O=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,$=0;const ce=o.getParameter(o.VERSION);ce.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(ce)[1]),J=$>=1):ce.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),J=$>=2);let D=null,F={};const H=o.getParameter(o.SCISSOR_BOX),Y=o.getParameter(o.VIEWPORT),ue=new Xt().fromArray(H),Se=new Xt().fromArray(Y);function be(G,we,Te,Ze){const Ve=new Uint8Array(4),Ct=o.createTexture();o.bindTexture(G,Ct),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Tt=0;Tt<Te;Tt++)r&&(G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY)?o.texImage3D(we,0,o.RGBA,1,1,Ze,0,o.RGBA,o.UNSIGNED_BYTE,Ve):o.texImage2D(we+Tt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ve);return Ct}const Fe={};Fe[o.TEXTURE_2D]=be(o.TEXTURE_2D,o.TEXTURE_2D,1),Fe[o.TEXTURE_CUBE_MAP]=be(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Fe[o.TEXTURE_2D_ARRAY]=be(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Fe[o.TEXTURE_3D]=be(o.TEXTURE_3D,o.TEXTURE_3D,1,1)),d.setClear(0,0,0,1),m.setClear(1),p.setClear(0),Oe(o.DEPTH_TEST),m.setFunc(yc),nt(!1),L(jg),Oe(o.CULL_FACE),Be(Fa);function Oe(G){y[G]!==!0&&(o.enable(G),y[G]=!0)}function We(G){y[G]!==!1&&(o.disable(G),y[G]=!1)}function ft(G,we){return b[G]!==we?(o.bindFramebuffer(G,we),b[G]=we,r&&(G===o.DRAW_FRAMEBUFFER&&(b[o.FRAMEBUFFER]=we),G===o.FRAMEBUFFER&&(b[o.DRAW_FRAMEBUFFER]=we)),!0):!1}function ie(G,we){let Te=T,Ze=!1;if(G)if(Te=w.get(we),Te===void 0&&(Te=[],w.set(we,Te)),G.isWebGLMultipleRenderTargets){const Ve=G.texture;if(Te.length!==Ve.length||Te[0]!==o.COLOR_ATTACHMENT0){for(let Ct=0,Tt=Ve.length;Ct<Tt;Ct++)Te[Ct]=o.COLOR_ATTACHMENT0+Ct;Te.length=Ve.length,Ze=!0}}else Te[0]!==o.COLOR_ATTACHMENT0&&(Te[0]=o.COLOR_ATTACHMENT0,Ze=!0);else Te[0]!==o.BACK&&(Te[0]=o.BACK,Ze=!0);Ze&&(i.isWebGL2?o.drawBuffers(Te):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Te))}function dn(G){return M!==G?(o.useProgram(G),M=G,!0):!1}const He={[hr]:o.FUNC_ADD,[HS]:o.FUNC_SUBTRACT,[GS]:o.FUNC_REVERSE_SUBTRACT};if(r)He[Yg]=o.MIN,He[Zg]=o.MAX;else{const G=t.get("EXT_blend_minmax");G!==null&&(He[Yg]=G.MIN_EXT,He[Zg]=G.MAX_EXT)}const Je={[VS]:o.ZERO,[kS]:o.ONE,[jS]:o.SRC_COLOR,[Ed]:o.SRC_ALPHA,[KS]:o.SRC_ALPHA_SATURATE,[YS]:o.DST_COLOR,[WS]:o.DST_ALPHA,[XS]:o.ONE_MINUS_SRC_COLOR,[Td]:o.ONE_MINUS_SRC_ALPHA,[ZS]:o.ONE_MINUS_DST_COLOR,[qS]:o.ONE_MINUS_DST_ALPHA,[QS]:o.CONSTANT_COLOR,[JS]:o.ONE_MINUS_CONSTANT_COLOR,[$S]:o.CONSTANT_ALPHA,[eM]:o.ONE_MINUS_CONSTANT_ALPHA};function Be(G,we,Te,Ze,Ve,Ct,Tt,Wt,Zt,Nt){if(G===Fa){_===!0&&(We(o.BLEND),_=!1);return}if(_===!1&&(Oe(o.BLEND),_=!0),G!==FS){if(G!==z||Nt!==fe){if((R!==hr||k!==hr)&&(o.blendEquation(o.FUNC_ADD),R=hr,k=hr),Nt)switch(G){case _s:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Xg:o.blendFunc(o.ONE,o.ONE);break;case Wg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case qg:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case _s:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Xg:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Wg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case qg:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}P=null,q=null,B=null,ge=null,N.set(0,0,0),U=0,z=G,fe=Nt}return}Ve=Ve||we,Ct=Ct||Te,Tt=Tt||Ze,(we!==R||Ve!==k)&&(o.blendEquationSeparate(He[we],He[Ve]),R=we,k=Ve),(Te!==P||Ze!==q||Ct!==B||Tt!==ge)&&(o.blendFuncSeparate(Je[Te],Je[Ze],Je[Ct],Je[Tt]),P=Te,q=Ze,B=Ct,ge=Tt),(Wt.equals(N)===!1||Zt!==U)&&(o.blendColor(Wt.r,Wt.g,Wt.b,Zt),N.copy(Wt),U=Zt),z=G,fe=!1}function Ft(G,we){G.side===Ji?We(o.CULL_FACE):Oe(o.CULL_FACE);let Te=G.side===Gn;we&&(Te=!Te),nt(Te),G.blending===_s&&G.transparent===!1?Be(Fa):Be(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),m.setFunc(G.depthFunc),m.setTest(G.depthTest),m.setMask(G.depthWrite),d.setMask(G.colorWrite);const Ze=G.stencilWrite;p.setTest(Ze),Ze&&(p.setMask(G.stencilWriteMask),p.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),p.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),re(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Oe(o.SAMPLE_ALPHA_TO_COVERAGE):We(o.SAMPLE_ALPHA_TO_COVERAGE)}function nt(G){he!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),he=G)}function L(G){G!==PS?(Oe(o.CULL_FACE),G!==Me&&(G===jg?o.cullFace(o.BACK):G===BS?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):We(o.CULL_FACE),Me=G}function A(G){G!==j&&(J&&o.lineWidth(G),j=G)}function re(G,we,Te){G?(Oe(o.POLYGON_OFFSET_FILL),(ne!==we||O!==Te)&&(o.polygonOffset(we,Te),ne=we,O=Te)):We(o.POLYGON_OFFSET_FILL)}function ye(G){G?Oe(o.SCISSOR_TEST):We(o.SCISSOR_TEST)}function xe(G){G===void 0&&(G=o.TEXTURE0+W-1),D!==G&&(o.activeTexture(G),D=G)}function ve(G,we,Te){Te===void 0&&(D===null?Te=o.TEXTURE0+W-1:Te=D);let Ze=F[Te];Ze===void 0&&(Ze={type:void 0,texture:void 0},F[Te]=Ze),(Ze.type!==G||Ze.texture!==we)&&(D!==Te&&(o.activeTexture(Te),D=Te),o.bindTexture(G,we||Fe[G]),Ze.type=G,Ze.texture=we)}function Ge(){const G=F[D];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Re(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qe(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function je(G){ue.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),ue.copy(G))}function yt(G){Se.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),Se.copy(G))}function kt(G,we){let Te=x.get(we);Te===void 0&&(Te=new WeakMap,x.set(we,Te));let Ze=Te.get(G);Ze===void 0&&(Ze=o.getUniformBlockIndex(we,G.name),Te.set(G,Ze))}function ot(G,we){const Ze=x.get(we).get(G);g.get(we)!==Ze&&(o.uniformBlockBinding(we,Ze,G.__bindingPointIndex),g.set(we,Ze))}function Ee(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),r===!0&&(o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null)),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),y={},D=null,F={},b={},w=new WeakMap,T=[],M=null,_=!1,z=null,R=null,P=null,q=null,k=null,B=null,ge=null,N=new Mt(0,0,0),U=0,fe=!1,he=null,Me=null,j=null,ne=null,O=null,ue.set(0,0,o.canvas.width,o.canvas.height),Se.set(0,0,o.canvas.width,o.canvas.height),d.reset(),m.reset(),p.reset()}return{buffers:{color:d,depth:m,stencil:p},enable:Oe,disable:We,bindFramebuffer:ft,drawBuffers:ie,useProgram:dn,setBlending:Be,setMaterial:Ft,setFlipSided:nt,setCullFace:L,setLineWidth:A,setPolygonOffset:re,setScissorTest:ye,activeTexture:xe,bindTexture:ve,unbindTexture:Ge,compressedTexImage2D:Re,compressedTexImage3D:Ue,texImage2D:De,texImage3D:Ne,updateUBOMapping:kt,uniformBlockBinding:ot,texStorage2D:ut,texStorage3D:Qe,texSubImage2D:qe,texSubImage3D:rt,compressedTexSubImage2D:_e,compressedTexSubImage3D:Et,scissor:je,viewport:yt,reset:Ee}}function PA(o,t,i,r,l,c,h){const d=l.isWebGL2,m=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let x;const y=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(L,A){return b?new OffscreenCanvas(L,A):Tc("canvas")}function T(L,A,re,ye){let xe=1;if((L.width>ye||L.height>ye)&&(xe=ye/Math.max(L.width,L.height)),xe<1||A===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const ve=A?Ld:Math.floor,Ge=ve(xe*L.width),Re=ve(xe*L.height);x===void 0&&(x=w(Ge,Re));const Ue=re?w(Ge,Re):x;return Ue.width=Ge,Ue.height=Re,Ue.getContext("2d").drawImage(L,0,0,Ge,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Ge+"x"+Re+")."),Ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function M(L){return T0(L.width)&&T0(L.height)}function _(L){return d?!1:L.wrapS!==Si||L.wrapT!==Si||L.minFilter!==Nn&&L.minFilter!==ui}function z(L,A){return L.generateMipmaps&&A&&L.minFilter!==Nn&&L.minFilter!==ui}function R(L){o.generateMipmap(L)}function P(L,A,re,ye,xe=!1){if(d===!1)return A;if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ve=A;if(A===o.RED&&(re===o.FLOAT&&(ve=o.R32F),re===o.HALF_FLOAT&&(ve=o.R16F),re===o.UNSIGNED_BYTE&&(ve=o.R8)),A===o.RED_INTEGER&&(re===o.UNSIGNED_BYTE&&(ve=o.R8UI),re===o.UNSIGNED_SHORT&&(ve=o.R16UI),re===o.UNSIGNED_INT&&(ve=o.R32UI),re===o.BYTE&&(ve=o.R8I),re===o.SHORT&&(ve=o.R16I),re===o.INT&&(ve=o.R32I)),A===o.RG&&(re===o.FLOAT&&(ve=o.RG32F),re===o.HALF_FLOAT&&(ve=o.RG16F),re===o.UNSIGNED_BYTE&&(ve=o.RG8)),A===o.RGBA){const Ge=xe?Sc:Ot.getTransfer(ye);re===o.FLOAT&&(ve=o.RGBA32F),re===o.HALF_FLOAT&&(ve=o.RGBA16F),re===o.UNSIGNED_BYTE&&(ve=Ge===Vt?o.SRGB8_ALPHA8:o.RGBA8),re===o.UNSIGNED_SHORT_4_4_4_4&&(ve=o.RGBA4),re===o.UNSIGNED_SHORT_5_5_5_1&&(ve=o.RGB5_A1)}return(ve===o.R16F||ve===o.R32F||ve===o.RG16F||ve===o.RG32F||ve===o.RGBA16F||ve===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ve}function q(L,A,re){return z(L,re)===!0||L.isFramebufferTexture&&L.minFilter!==Nn&&L.minFilter!==ui?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function k(L){return L===Nn||L===Kg||L===jf?o.NEAREST:o.LINEAR}function B(L){const A=L.target;A.removeEventListener("dispose",B),N(A),A.isVideoTexture&&g.delete(A)}function ge(L){const A=L.target;A.removeEventListener("dispose",ge),fe(A)}function N(L){const A=r.get(L);if(A.__webglInit===void 0)return;const re=L.source,ye=y.get(re);if(ye){const xe=ye[A.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&U(L),Object.keys(ye).length===0&&y.delete(re)}r.remove(L)}function U(L){const A=r.get(L);o.deleteTexture(A.__webglTexture);const re=L.source,ye=y.get(re);delete ye[A.__cacheKey],h.memory.textures--}function fe(L){const A=L.texture,re=r.get(L),ye=r.get(A);if(ye.__webglTexture!==void 0&&(o.deleteTexture(ye.__webglTexture),h.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(re.__webglFramebuffer[xe]))for(let ve=0;ve<re.__webglFramebuffer[xe].length;ve++)o.deleteFramebuffer(re.__webglFramebuffer[xe][ve]);else o.deleteFramebuffer(re.__webglFramebuffer[xe]);re.__webglDepthbuffer&&o.deleteRenderbuffer(re.__webglDepthbuffer[xe])}else{if(Array.isArray(re.__webglFramebuffer))for(let xe=0;xe<re.__webglFramebuffer.length;xe++)o.deleteFramebuffer(re.__webglFramebuffer[xe]);else o.deleteFramebuffer(re.__webglFramebuffer);if(re.__webglDepthbuffer&&o.deleteRenderbuffer(re.__webglDepthbuffer),re.__webglMultisampledFramebuffer&&o.deleteFramebuffer(re.__webglMultisampledFramebuffer),re.__webglColorRenderbuffer)for(let xe=0;xe<re.__webglColorRenderbuffer.length;xe++)re.__webglColorRenderbuffer[xe]&&o.deleteRenderbuffer(re.__webglColorRenderbuffer[xe]);re.__webglDepthRenderbuffer&&o.deleteRenderbuffer(re.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let xe=0,ve=A.length;xe<ve;xe++){const Ge=r.get(A[xe]);Ge.__webglTexture&&(o.deleteTexture(Ge.__webglTexture),h.memory.textures--),r.remove(A[xe])}r.remove(A),r.remove(L)}let he=0;function Me(){he=0}function j(){const L=he;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),he+=1,L}function ne(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function O(L,A){const re=r.get(L);if(L.isVideoTexture&&Ft(L),L.isRenderTargetTexture===!1&&L.version>0&&re.__version!==L.version){const ye=L.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(re,L,A);return}}i.bindTexture(o.TEXTURE_2D,re.__webglTexture,o.TEXTURE0+A)}function W(L,A){const re=r.get(L);if(L.version>0&&re.__version!==L.version){ue(re,L,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,re.__webglTexture,o.TEXTURE0+A)}function J(L,A){const re=r.get(L);if(L.version>0&&re.__version!==L.version){ue(re,L,A);return}i.bindTexture(o.TEXTURE_3D,re.__webglTexture,o.TEXTURE0+A)}function $(L,A){const re=r.get(L);if(L.version>0&&re.__version!==L.version){Se(re,L,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,re.__webglTexture,o.TEXTURE0+A)}const ce={[Rd]:o.REPEAT,[Si]:o.CLAMP_TO_EDGE,[Cd]:o.MIRRORED_REPEAT},D={[Nn]:o.NEAREST,[Kg]:o.NEAREST_MIPMAP_NEAREST,[jf]:o.NEAREST_MIPMAP_LINEAR,[ui]:o.LINEAR,[gM]:o.LINEAR_MIPMAP_NEAREST,[Lo]:o.LINEAR_MIPMAP_LINEAR},F={[CM]:o.NEVER,[zM]:o.ALWAYS,[NM]:o.LESS,[Iv]:o.LEQUAL,[DM]:o.EQUAL,[OM]:o.GEQUAL,[LM]:o.GREATER,[UM]:o.NOTEQUAL};function H(L,A,re){if(re?(o.texParameteri(L,o.TEXTURE_WRAP_S,ce[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,ce[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,ce[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,D[A.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,D[A.minFilter])):(o.texParameteri(L,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(L,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,o.CLAMP_TO_EDGE),(A.wrapS!==Si||A.wrapT!==Si)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),o.texParameteri(L,o.TEXTURE_MAG_FILTER,k(A.magFilter)),o.texParameteri(L,o.TEXTURE_MIN_FILTER,k(A.minFilter)),A.minFilter!==Nn&&A.minFilter!==ui&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,F[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ye=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===Nn||A.minFilter!==jf&&A.minFilter!==Lo||A.type===Ba&&t.has("OES_texture_float_linear")===!1||d===!1&&A.type===Uo&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||r.get(A).__currentAnisotropy)&&(o.texParameterf(L,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy)}}function Y(L,A){let re=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",B));const ye=A.source;let xe=y.get(ye);xe===void 0&&(xe={},y.set(ye,xe));const ve=ne(A);if(ve!==L.__cacheKey){xe[ve]===void 0&&(xe[ve]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,re=!0),xe[ve].usedTimes++;const Ge=xe[L.__cacheKey];Ge!==void 0&&(xe[L.__cacheKey].usedTimes--,Ge.usedTimes===0&&U(A)),L.__cacheKey=ve,L.__webglTexture=xe[ve].texture}return re}function ue(L,A,re){let ye=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=o.TEXTURE_3D);const xe=Y(L,A),ve=A.source;i.bindTexture(ye,L.__webglTexture,o.TEXTURE0+re);const Ge=r.get(ve);if(ve.version!==Ge.__version||xe===!0){i.activeTexture(o.TEXTURE0+re);const Re=Ot.getPrimaries(Ot.workingColorSpace),Ue=A.colorSpace===fi?null:Ot.getPrimaries(A.colorSpace),qe=A.colorSpace===fi||Re===Ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);const rt=_(A)&&M(A.image)===!1;let _e=T(A.image,rt,!1,l.maxTextureSize);_e=nt(A,_e);const Et=M(_e)||d,ut=c.convert(A.format,A.colorSpace);let Qe=c.convert(A.type),De=P(A.internalFormat,ut,Qe,A.colorSpace,A.isVideoTexture);H(ye,A,Et);let Ne;const je=A.mipmaps,yt=d&&A.isVideoTexture!==!0&&De!==Pv,kt=Ge.__version===void 0||xe===!0,ot=q(A,_e,Et);if(A.isDepthTexture)De=o.DEPTH_COMPONENT,d?A.type===Ba?De=o.DEPTH_COMPONENT32F:A.type===Pa?De=o.DEPTH_COMPONENT24:A.type===mr?De=o.DEPTH24_STENCIL8:De=o.DEPTH_COMPONENT16:A.type===Ba&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===gr&&De===o.DEPTH_COMPONENT&&A.type!==Vd&&A.type!==Pa&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Pa,Qe=c.convert(A.type)),A.format===Ms&&De===o.DEPTH_COMPONENT&&(De=o.DEPTH_STENCIL,A.type!==mr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=mr,Qe=c.convert(A.type))),kt&&(yt?i.texStorage2D(o.TEXTURE_2D,1,De,_e.width,_e.height):i.texImage2D(o.TEXTURE_2D,0,De,_e.width,_e.height,0,ut,Qe,null));else if(A.isDataTexture)if(je.length>0&&Et){yt&&kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,je[0].width,je[0].height);for(let Ee=0,G=je.length;Ee<G;Ee++)Ne=je[Ee],yt?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,ut,Qe,Ne.data):i.texImage2D(o.TEXTURE_2D,Ee,De,Ne.width,Ne.height,0,ut,Qe,Ne.data);A.generateMipmaps=!1}else yt?(kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,_e.width,_e.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,_e.width,_e.height,ut,Qe,_e.data)):i.texImage2D(o.TEXTURE_2D,0,De,_e.width,_e.height,0,ut,Qe,_e.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){yt&&kt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ot,De,je[0].width,je[0].height,_e.depth);for(let Ee=0,G=je.length;Ee<G;Ee++)Ne=je[Ee],A.format!==Mi?ut!==null?yt?i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,_e.depth,ut,Ne.data,0,0):i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ee,De,Ne.width,Ne.height,_e.depth,0,Ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,_e.depth,ut,Qe,Ne.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ee,De,Ne.width,Ne.height,_e.depth,0,ut,Qe,Ne.data)}else{yt&&kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,je[0].width,je[0].height);for(let Ee=0,G=je.length;Ee<G;Ee++)Ne=je[Ee],A.format!==Mi?ut!==null?yt?i.compressedTexSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,ut,Ne.data):i.compressedTexImage2D(o.TEXTURE_2D,Ee,De,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,ut,Qe,Ne.data):i.texImage2D(o.TEXTURE_2D,Ee,De,Ne.width,Ne.height,0,ut,Qe,Ne.data)}else if(A.isDataArrayTexture)yt?(kt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ot,De,_e.width,_e.height,_e.depth),i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ut,Qe,_e.data)):i.texImage3D(o.TEXTURE_2D_ARRAY,0,De,_e.width,_e.height,_e.depth,0,ut,Qe,_e.data);else if(A.isData3DTexture)yt?(kt&&i.texStorage3D(o.TEXTURE_3D,ot,De,_e.width,_e.height,_e.depth),i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ut,Qe,_e.data)):i.texImage3D(o.TEXTURE_3D,0,De,_e.width,_e.height,_e.depth,0,ut,Qe,_e.data);else if(A.isFramebufferTexture){if(kt)if(yt)i.texStorage2D(o.TEXTURE_2D,ot,De,_e.width,_e.height);else{let Ee=_e.width,G=_e.height;for(let we=0;we<ot;we++)i.texImage2D(o.TEXTURE_2D,we,De,Ee,G,0,ut,Qe,null),Ee>>=1,G>>=1}}else if(je.length>0&&Et){yt&&kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,je[0].width,je[0].height);for(let Ee=0,G=je.length;Ee<G;Ee++)Ne=je[Ee],yt?i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,ut,Qe,Ne):i.texImage2D(o.TEXTURE_2D,Ee,De,ut,Qe,Ne);A.generateMipmaps=!1}else yt?(kt&&i.texStorage2D(o.TEXTURE_2D,ot,De,_e.width,_e.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,ut,Qe,_e)):i.texImage2D(o.TEXTURE_2D,0,De,ut,Qe,_e);z(A,Et)&&R(ye),Ge.__version=ve.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Se(L,A,re){if(A.image.length!==6)return;const ye=Y(L,A),xe=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+re);const ve=r.get(xe);if(xe.version!==ve.__version||ye===!0){i.activeTexture(o.TEXTURE0+re);const Ge=Ot.getPrimaries(Ot.workingColorSpace),Re=A.colorSpace===fi?null:Ot.getPrimaries(A.colorSpace),Ue=A.colorSpace===fi||Ge===Re?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const qe=A.isCompressedTexture||A.image[0].isCompressedTexture,rt=A.image[0]&&A.image[0].isDataTexture,_e=[];for(let Ee=0;Ee<6;Ee++)!qe&&!rt?_e[Ee]=T(A.image[Ee],!1,!0,l.maxCubemapSize):_e[Ee]=rt?A.image[Ee].image:A.image[Ee],_e[Ee]=nt(A,_e[Ee]);const Et=_e[0],ut=M(Et)||d,Qe=c.convert(A.format,A.colorSpace),De=c.convert(A.type),Ne=P(A.internalFormat,Qe,De,A.colorSpace),je=d&&A.isVideoTexture!==!0,yt=ve.__version===void 0||ye===!0;let kt=q(A,Et,ut);H(o.TEXTURE_CUBE_MAP,A,ut);let ot;if(qe){je&&yt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ne,Et.width,Et.height);for(let Ee=0;Ee<6;Ee++){ot=_e[Ee].mipmaps;for(let G=0;G<ot.length;G++){const we=ot[G];A.format!==Mi?Qe!==null?je?i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G,0,0,we.width,we.height,Qe,we.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G,Ne,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G,0,0,we.width,we.height,Qe,De,we.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G,Ne,we.width,we.height,0,Qe,De,we.data)}}}else{ot=A.mipmaps,je&&yt&&(ot.length>0&&kt++,i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ne,_e[0].width,_e[0].height));for(let Ee=0;Ee<6;Ee++)if(rt){je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,_e[Ee].width,_e[Ee].height,Qe,De,_e[Ee].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ne,_e[Ee].width,_e[Ee].height,0,Qe,De,_e[Ee].data);for(let G=0;G<ot.length;G++){const Te=ot[G].image[Ee].image;je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G+1,0,0,Te.width,Te.height,Qe,De,Te.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G+1,Ne,Te.width,Te.height,0,Qe,De,Te.data)}}else{je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Qe,De,_e[Ee]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ne,Qe,De,_e[Ee]);for(let G=0;G<ot.length;G++){const we=ot[G];je?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G+1,0,0,Qe,De,we.image[Ee]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,G+1,Ne,Qe,De,we.image[Ee])}}}z(A,ut)&&R(o.TEXTURE_CUBE_MAP),ve.__version=xe.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function be(L,A,re,ye,xe,ve){const Ge=c.convert(re.format,re.colorSpace),Re=c.convert(re.type),Ue=P(re.internalFormat,Ge,Re,re.colorSpace);if(!r.get(A).__hasExternalTextures){const rt=Math.max(1,A.width>>ve),_e=Math.max(1,A.height>>ve);xe===o.TEXTURE_3D||xe===o.TEXTURE_2D_ARRAY?i.texImage3D(xe,ve,Ue,rt,_e,A.depth,0,Ge,Re,null):i.texImage2D(xe,ve,Ue,rt,_e,0,Ge,Re,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Be(A)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ye,xe,r.get(re).__webglTexture,0,Je(A)):(xe===o.TEXTURE_2D||xe>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ye,xe,r.get(re).__webglTexture,ve),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Fe(L,A,re){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer&&!A.stencilBuffer){let ye=d===!0?o.DEPTH_COMPONENT24:o.DEPTH_COMPONENT16;if(re||Be(A)){const xe=A.depthTexture;xe&&xe.isDepthTexture&&(xe.type===Ba?ye=o.DEPTH_COMPONENT32F:xe.type===Pa&&(ye=o.DEPTH_COMPONENT24));const ve=Je(A);Be(A)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,ye,A.width,A.height):o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,ye,A.width,A.height)}else o.renderbufferStorage(o.RENDERBUFFER,ye,A.width,A.height);o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,L)}else if(A.depthBuffer&&A.stencilBuffer){const ye=Je(A);re&&Be(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ye,o.DEPTH24_STENCIL8,A.width,A.height):Be(A)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ye,o.DEPTH24_STENCIL8,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_STENCIL,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.RENDERBUFFER,L)}else{const ye=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let xe=0;xe<ye.length;xe++){const ve=ye[xe],Ge=c.convert(ve.format,ve.colorSpace),Re=c.convert(ve.type),Ue=P(ve.internalFormat,Ge,Re,ve.colorSpace),qe=Je(A);re&&Be(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,qe,Ue,A.width,A.height):Be(A)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,qe,Ue,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Ue,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Oe(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);const ye=r.get(A.depthTexture).__webglTexture,xe=Je(A);if(A.depthTexture.format===gr)Be(A)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0);else if(A.depthTexture.format===Ms)Be(A)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function We(L){const A=r.get(L),re=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");Oe(A.__webglFramebuffer,L)}else if(re){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]=o.createRenderbuffer(),Fe(A.__webglDepthbuffer[ye],L,!1)}else i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=o.createRenderbuffer(),Fe(A.__webglDepthbuffer,L,!1);i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(L,A,re){const ye=r.get(L);A!==void 0&&be(ye.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),re!==void 0&&We(L)}function ie(L){const A=L.texture,re=r.get(L),ye=r.get(A);L.addEventListener("dispose",ge),L.isWebGLMultipleRenderTargets!==!0&&(ye.__webglTexture===void 0&&(ye.__webglTexture=o.createTexture()),ye.__version=A.version,h.memory.textures++);const xe=L.isWebGLCubeRenderTarget===!0,ve=L.isWebGLMultipleRenderTargets===!0,Ge=M(L)||d;if(xe){re.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(d&&A.mipmaps&&A.mipmaps.length>0){re.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<A.mipmaps.length;Ue++)re.__webglFramebuffer[Re][Ue]=o.createFramebuffer()}else re.__webglFramebuffer[Re]=o.createFramebuffer()}else{if(d&&A.mipmaps&&A.mipmaps.length>0){re.__webglFramebuffer=[];for(let Re=0;Re<A.mipmaps.length;Re++)re.__webglFramebuffer[Re]=o.createFramebuffer()}else re.__webglFramebuffer=o.createFramebuffer();if(ve)if(l.drawBuffers){const Re=L.texture;for(let Ue=0,qe=Re.length;Ue<qe;Ue++){const rt=r.get(Re[Ue]);rt.__webglTexture===void 0&&(rt.__webglTexture=o.createTexture(),h.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(d&&L.samples>0&&Be(L)===!1){const Re=ve?A:[A];re.__webglMultisampledFramebuffer=o.createFramebuffer(),re.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Re.length;Ue++){const qe=Re[Ue];re.__webglColorRenderbuffer[Ue]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,re.__webglColorRenderbuffer[Ue]);const rt=c.convert(qe.format,qe.colorSpace),_e=c.convert(qe.type),Et=P(qe.internalFormat,rt,_e,qe.colorSpace,L.isXRRenderTarget===!0),ut=Je(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,ut,Et,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.RENDERBUFFER,re.__webglColorRenderbuffer[Ue])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(re.__webglDepthRenderbuffer=o.createRenderbuffer(),Fe(re.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(xe){i.bindTexture(o.TEXTURE_CUBE_MAP,ye.__webglTexture),H(o.TEXTURE_CUBE_MAP,A,Ge);for(let Re=0;Re<6;Re++)if(d&&A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)be(re.__webglFramebuffer[Re][Ue],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else be(re.__webglFramebuffer[Re],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);z(A,Ge)&&R(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ve){const Re=L.texture;for(let Ue=0,qe=Re.length;Ue<qe;Ue++){const rt=Re[Ue],_e=r.get(rt);i.bindTexture(o.TEXTURE_2D,_e.__webglTexture),H(o.TEXTURE_2D,rt,Ge),be(re.__webglFramebuffer,L,rt,o.COLOR_ATTACHMENT0+Ue,o.TEXTURE_2D,0),z(rt,Ge)&&R(o.TEXTURE_2D)}i.unbindTexture()}else{let Re=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(d?Re=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(Re,ye.__webglTexture),H(Re,A,Ge),d&&A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)be(re.__webglFramebuffer[Ue],L,A,o.COLOR_ATTACHMENT0,Re,Ue);else be(re.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,Re,0);z(A,Ge)&&R(Re),i.unbindTexture()}L.depthBuffer&&We(L)}function dn(L){const A=M(L)||d,re=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let ye=0,xe=re.length;ye<xe;ye++){const ve=re[ye];if(z(ve,A)){const Ge=L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,Re=r.get(ve).__webglTexture;i.bindTexture(Ge,Re),R(Ge),i.unbindTexture()}}}function He(L){if(d&&L.samples>0&&Be(L)===!1){const A=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],re=L.width,ye=L.height;let xe=o.COLOR_BUFFER_BIT;const ve=[],Ge=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=r.get(L),Ue=L.isWebGLMultipleRenderTargets===!0;if(Ue)for(let qe=0;qe<A.length;qe++)i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let qe=0;qe<A.length;qe++){ve.push(o.COLOR_ATTACHMENT0+qe),L.depthBuffer&&ve.push(Ge);const rt=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(rt===!1&&(L.depthBuffer&&(xe|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&(xe|=o.STENCIL_BUFFER_BIT)),Ue&&o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Re.__webglColorRenderbuffer[qe]),rt===!0&&(o.invalidateFramebuffer(o.READ_FRAMEBUFFER,[Ge]),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[Ge])),Ue){const _e=r.get(A[qe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_e,0)}o.blitFramebuffer(0,0,re,ye,0,0,re,ye,xe,o.NEAREST),p&&o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ve)}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ue)for(let qe=0;qe<A.length;qe++){i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.RENDERBUFFER,Re.__webglColorRenderbuffer[qe]);const rt=r.get(A[qe]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Re.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+qe,o.TEXTURE_2D,rt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function Je(L){return Math.min(l.maxSamples,L.samples)}function Be(L){const A=r.get(L);return d&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ft(L){const A=h.render.frame;g.get(L)!==A&&(g.set(L,A),L.update())}function nt(L,A){const re=L.colorSpace,ye=L.format,xe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Nd||re!==ea&&re!==fi&&(Ot.getTransfer(re)===Vt?d===!1?t.has("EXT_sRGB")===!0&&ye===Mi?(L.format=Nd,L.minFilter=ui,L.generateMipmaps=!1):A=Hv.sRGBToLinear(A):(ye!==Mi||xe!==Ga)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),A}this.allocateTextureUnit=j,this.resetTextureUnits=Me,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=$,this.rebindTextures=ft,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=dn,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Be}function BA(o,t,i){const r=i.isWebGL2;function l(c,h=fi){let d;const m=Ot.getTransfer(h);if(c===Ga)return o.UNSIGNED_BYTE;if(c===Dv)return o.UNSIGNED_SHORT_4_4_4_4;if(c===Lv)return o.UNSIGNED_SHORT_5_5_5_1;if(c===vM)return o.BYTE;if(c===_M)return o.SHORT;if(c===Vd)return o.UNSIGNED_SHORT;if(c===Nv)return o.INT;if(c===Pa)return o.UNSIGNED_INT;if(c===Ba)return o.FLOAT;if(c===Uo)return r?o.HALF_FLOAT:(d=t.get("OES_texture_half_float"),d!==null?d.HALF_FLOAT_OES:null);if(c===xM)return o.ALPHA;if(c===Mi)return o.RGBA;if(c===yM)return o.LUMINANCE;if(c===SM)return o.LUMINANCE_ALPHA;if(c===gr)return o.DEPTH_COMPONENT;if(c===Ms)return o.DEPTH_STENCIL;if(c===Nd)return d=t.get("EXT_sRGB"),d!==null?d.SRGB_ALPHA_EXT:null;if(c===MM)return o.RED;if(c===Uv)return o.RED_INTEGER;if(c===bM)return o.RG;if(c===Ov)return o.RG_INTEGER;if(c===zv)return o.RGBA_INTEGER;if(c===Xf||c===Wf||c===qf||c===Yf)if(m===Vt)if(d=t.get("WEBGL_compressed_texture_s3tc_srgb"),d!==null){if(c===Xf)return d.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===Wf)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===qf)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===Yf)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(d=t.get("WEBGL_compressed_texture_s3tc"),d!==null){if(c===Xf)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===Wf)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===qf)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===Yf)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===Qg||c===Jg||c===$g||c===e0)if(d=t.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(c===Qg)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===Jg)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===$g)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===e0)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===Pv)return d=t.get("WEBGL_compressed_texture_etc1"),d!==null?d.COMPRESSED_RGB_ETC1_WEBGL:null;if(c===t0||c===n0)if(d=t.get("WEBGL_compressed_texture_etc"),d!==null){if(c===t0)return m===Vt?d.COMPRESSED_SRGB8_ETC2:d.COMPRESSED_RGB8_ETC2;if(c===n0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:d.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(c===i0||c===a0||c===r0||c===s0||c===o0||c===l0||c===c0||c===u0||c===f0||c===d0||c===h0||c===p0||c===m0||c===g0)if(d=t.get("WEBGL_compressed_texture_astc"),d!==null){if(c===i0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:d.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===a0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:d.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===r0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:d.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===s0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:d.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===o0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:d.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===l0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:d.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===c0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:d.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===u0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:d.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===f0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:d.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===d0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:d.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===h0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:d.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===p0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:d.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===m0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:d.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===g0)return m===Vt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:d.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===Zf||c===v0||c===_0)if(d=t.get("EXT_texture_compression_bptc"),d!==null){if(c===Zf)return m===Vt?d.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:d.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===v0)return d.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===_0)return d.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===EM||c===x0||c===y0||c===S0)if(d=t.get("EXT_texture_compression_rgtc"),d!==null){if(c===Zf)return d.COMPRESSED_RED_RGTC1_EXT;if(c===x0)return d.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===y0)return d.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===S0)return d.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return c===mr?r?o.UNSIGNED_INT_24_8:(d=t.get("WEBGL_depth_texture"),d!==null?d.UNSIGNED_INT_24_8_WEBGL:null):o[c]!==void 0?o[c]:null}return{convert:l}}class IA extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class gc extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const FA={type:"move"};class yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){h=!0;for(const T of t.hand.values()){const M=i.getJointPose(T,r),_=this._getHandJoint(p,T);M!==null&&(_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius),_.visible=M!==null}const g=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],y=g.position.distanceTo(x.position),b=.02,w=.005;p.inputState.pinching&&y>b+w?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&y<=b-w&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(FA)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new gc;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}class HA extends Ts{constructor(t,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,g=null,x=null,y=null,b=null,w=null;const T=i.getContextAttributes();let M=null,_=null;const z=[],R=[],P=new bt;let q=null;const k=new Jn;k.layers.enable(1),k.viewport=new Xt;const B=new Jn;B.layers.enable(2),B.viewport=new Xt;const ge=[k,B],N=new IA;N.layers.enable(1),N.layers.enable(2);let U=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=z[H];return Y===void 0&&(Y=new yd,z[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=z[H];return Y===void 0&&(Y=new yd,z[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=z[H];return Y===void 0&&(Y=new yd,z[H]=Y),Y.getHandSpace()};function he(H){const Y=R.indexOf(H.inputSource);if(Y===-1)return;const ue=z[Y];ue!==void 0&&(ue.update(H.inputSource,H.frame,p||h),ue.dispatchEvent({type:H.type,data:H.inputSource}))}function Me(){l.removeEventListener("select",he),l.removeEventListener("selectstart",he),l.removeEventListener("selectend",he),l.removeEventListener("squeeze",he),l.removeEventListener("squeezestart",he),l.removeEventListener("squeezeend",he),l.removeEventListener("end",Me),l.removeEventListener("inputsourceschange",j);for(let H=0;H<z.length;H++){const Y=R[H];Y!==null&&(R[H]=null,z[H].disconnect(Y))}U=null,fe=null,t.setRenderTarget(M),b=null,y=null,x=null,l=null,_=null,F.stop(),r.isPresenting=!1,t.setPixelRatio(q),t.setSize(P.width,P.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){c=H,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){d=H,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(H){p=H},this.getBaseLayer=function(){return y!==null?y:b},this.getBinding=function(){return x},this.getFrame=function(){return w},this.getSession=function(){return l},this.setSession=async function(H){if(l=H,l!==null){if(M=t.getRenderTarget(),l.addEventListener("select",he),l.addEventListener("selectstart",he),l.addEventListener("selectend",he),l.addEventListener("squeeze",he),l.addEventListener("squeezestart",he),l.addEventListener("squeezeend",he),l.addEventListener("end",Me),l.addEventListener("inputsourceschange",j),T.xrCompatible!==!0&&await i.makeXRCompatible(),q=t.getPixelRatio(),t.getSize(P),l.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const Y={antialias:l.renderState.layers===void 0?T.antialias:!0,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(l,i,Y),l.updateRenderState({baseLayer:b}),t.setPixelRatio(1),t.setSize(b.framebufferWidth,b.framebufferHeight,!1),_=new xr(b.framebufferWidth,b.framebufferHeight,{format:Mi,type:Ga,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil})}else{let Y=null,ue=null,Se=null;T.depth&&(Se=T.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Y=T.stencil?Ms:gr,ue=T.stencil?mr:Pa);const be={colorFormat:i.RGBA8,depthFormat:Se,scaleFactor:c};x=new XRWebGLBinding(l,i),y=x.createProjectionLayer(be),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),_=new xr(y.textureWidth,y.textureHeight,{format:Mi,type:Ga,depthTexture:new $v(y.textureWidth,y.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0});const Fe=t.properties.get(_);Fe.__ignoreDepthValues=y.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),F.setContext(l),F.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode};function j(H){for(let Y=0;Y<H.removed.length;Y++){const ue=H.removed[Y],Se=R.indexOf(ue);Se>=0&&(R[Se]=null,z[Se].disconnect(ue))}for(let Y=0;Y<H.added.length;Y++){const ue=H.added[Y];let Se=R.indexOf(ue);if(Se===-1){for(let Fe=0;Fe<z.length;Fe++)if(Fe>=R.length){R.push(ue),Se=Fe;break}else if(R[Fe]===null){R[Fe]=ue,Se=Fe;break}if(Se===-1)break}const be=z[Se];be&&be.connect(ue)}}const ne=new ee,O=new ee;function W(H,Y,ue){ne.setFromMatrixPosition(Y.matrixWorld),O.setFromMatrixPosition(ue.matrixWorld);const Se=ne.distanceTo(O),be=Y.projectionMatrix.elements,Fe=ue.projectionMatrix.elements,Oe=be[14]/(be[10]-1),We=be[14]/(be[10]+1),ft=(be[9]+1)/be[5],ie=(be[9]-1)/be[5],dn=(be[8]-1)/be[0],He=(Fe[8]+1)/Fe[0],Je=Oe*dn,Be=Oe*He,Ft=Se/(-dn+He),nt=Ft*-dn;Y.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(nt),H.translateZ(Ft),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();const L=Oe+Ft,A=We+Ft,re=Je-nt,ye=Be+(Se-nt),xe=ft*We/A*L,ve=ie*We/A*L;H.projectionMatrix.makePerspective(re,ye,xe,ve,L,A),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function J(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(l===null)return;N.near=B.near=k.near=H.near,N.far=B.far=k.far=H.far,(U!==N.near||fe!==N.far)&&(l.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,fe=N.far);const Y=H.parent,ue=N.cameras;J(N,Y);for(let Se=0;Se<ue.length;Se++)J(ue[Se],Y);ue.length===2?W(N,k,B):N.projectionMatrix.copy(k.projectionMatrix),$(H,N,Y)};function $(H,Y,ue){ue===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(ue.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Dd*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(y===null&&b===null))return m},this.setFoveation=function(H){m=H,y!==null&&(y.fixedFoveation=H),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=H)};let ce=null;function D(H,Y){if(g=Y.getViewerPose(p||h),w=Y,g!==null){const ue=g.views;b!==null&&(t.setRenderTargetFramebuffer(_,b.framebuffer),t.setRenderTarget(_));let Se=!1;ue.length!==N.cameras.length&&(N.cameras.length=0,Se=!0);for(let be=0;be<ue.length;be++){const Fe=ue[be];let Oe=null;if(b!==null)Oe=b.getViewport(Fe);else{const ft=x.getViewSubImage(y,Fe);Oe=ft.viewport,be===0&&(t.setRenderTargetTextures(_,ft.colorTexture,y.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(_))}let We=ge[be];We===void 0&&(We=new Jn,We.layers.enable(be),We.viewport=new Xt,ge[be]=We),We.matrix.fromArray(Fe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Fe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),be===0&&(N.matrix.copy(We.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Se===!0&&N.cameras.push(We)}}for(let ue=0;ue<z.length;ue++){const Se=R[ue],be=z[ue];Se!==null&&be!==void 0&&be.update(Se,Y,p||h)}ce&&ce(H,Y),Y.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Y}),w=null}const F=new Jv;F.setAnimationLoop(D),this.setAnimationLoop=function(H){ce=H},this.dispose=function(){}}}function GA(o,t){function i(M,_){M.matrixAutoUpdate===!0&&M.updateMatrix(),_.value.copy(M.matrix)}function r(M,_){_.color.getRGB(M.fogColor.value,Zv(o)),_.isFog?(M.fogNear.value=_.near,M.fogFar.value=_.far):_.isFogExp2&&(M.fogDensity.value=_.density)}function l(M,_,z,R,P){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(M,_):_.isMeshToonMaterial?(c(M,_),x(M,_)):_.isMeshPhongMaterial?(c(M,_),g(M,_)):_.isMeshStandardMaterial?(c(M,_),y(M,_),_.isMeshPhysicalMaterial&&b(M,_,P)):_.isMeshMatcapMaterial?(c(M,_),w(M,_)):_.isMeshDepthMaterial?c(M,_):_.isMeshDistanceMaterial?(c(M,_),T(M,_)):_.isMeshNormalMaterial?c(M,_):_.isLineBasicMaterial?(h(M,_),_.isLineDashedMaterial&&d(M,_)):_.isPointsMaterial?m(M,_,z,R):_.isSpriteMaterial?p(M,_):_.isShadowMaterial?(M.color.value.copy(_.color),M.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(M,_){M.opacity.value=_.opacity,_.color&&M.diffuse.value.copy(_.color),_.emissive&&M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.bumpMap&&(M.bumpMap.value=_.bumpMap,i(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===Gn&&(M.bumpScale.value*=-1)),_.normalMap&&(M.normalMap.value=_.normalMap,i(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===Gn&&M.normalScale.value.negate()),_.displacementMap&&(M.displacementMap.value=_.displacementMap,i(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias),_.emissiveMap&&(M.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,M.emissiveMapTransform)),_.specularMap&&(M.specularMap.value=_.specularMap,i(_.specularMap,M.specularMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest);const z=t.get(_).envMap;if(z&&(M.envMap.value=z,M.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio),_.lightMap){M.lightMap.value=_.lightMap;const R=o._useLegacyLights===!0?Math.PI:1;M.lightMapIntensity.value=_.lightMapIntensity*R,i(_.lightMap,M.lightMapTransform)}_.aoMap&&(M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,M.aoMapTransform))}function h(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform))}function d(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function m(M,_,z,R){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*z,M.scale.value=R*.5,_.map&&(M.map.value=_.map,i(_.map,M.uvTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function p(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function g(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,1e-4)}function x(M,_){_.gradientMap&&(M.gradientMap.value=_.gradientMap)}function y(M,_){M.metalness.value=_.metalness,_.metalnessMap&&(M.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,M.metalnessMapTransform)),M.roughness.value=_.roughness,_.roughnessMap&&(M.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,M.roughnessMapTransform)),t.get(_).envMap&&(M.envMapIntensity.value=_.envMapIntensity)}function b(M,_,z){M.ior.value=_.ior,_.sheen>0&&(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(M.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,M.sheenColorMapTransform)),_.sheenRoughnessMap&&(M.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,M.sheenRoughnessMapTransform))),_.clearcoat>0&&(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(M.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,M.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(M.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Gn&&M.clearcoatNormalScale.value.negate())),_.iridescence>0&&(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(M.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,M.iridescenceMapTransform)),_.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),_.transmission>0&&(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=z.texture,M.transmissionSamplerSize.value.set(z.width,z.height),_.transmissionMap&&(M.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,M.transmissionMapTransform)),M.thickness.value=_.thickness,_.thicknessMap&&(M.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(M.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap&&(M.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,M.specularColorMapTransform)),_.specularIntensityMap&&(M.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,M.specularIntensityMapTransform))}function w(M,_){_.matcap&&(M.matcap.value=_.matcap)}function T(M,_){const z=t.get(_).light;M.referencePosition.value.setFromMatrixPosition(z.matrixWorld),M.nearDistance.value=z.shadow.camera.near,M.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function VA(o,t,i,r){let l={},c={},h=[];const d=i.isWebGL2?o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS):0;function m(z,R){const P=R.program;r.uniformBlockBinding(z,P)}function p(z,R){let P=l[z.id];P===void 0&&(w(z),P=g(z),l[z.id]=P,z.addEventListener("dispose",M));const q=R.program;r.updateUBOMapping(z,q);const k=t.render.frame;c[z.id]!==k&&(y(z),c[z.id]=k)}function g(z){const R=x();z.__bindingPointIndex=R;const P=o.createBuffer(),q=z.__size,k=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,q,k),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,R,P),P}function x(){for(let z=0;z<d;z++)if(h.indexOf(z)===-1)return h.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(z){const R=l[z.id],P=z.uniforms,q=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,R);for(let k=0,B=P.length;k<B;k++){const ge=Array.isArray(P[k])?P[k]:[P[k]];for(let N=0,U=ge.length;N<U;N++){const fe=ge[N];if(b(fe,k,N,q)===!0){const he=fe.__offset,Me=Array.isArray(fe.value)?fe.value:[fe.value];let j=0;for(let ne=0;ne<Me.length;ne++){const O=Me[ne],W=T(O);typeof O=="number"||typeof O=="boolean"?(fe.__data[0]=O,o.bufferSubData(o.UNIFORM_BUFFER,he+j,fe.__data)):O.isMatrix3?(fe.__data[0]=O.elements[0],fe.__data[1]=O.elements[1],fe.__data[2]=O.elements[2],fe.__data[3]=0,fe.__data[4]=O.elements[3],fe.__data[5]=O.elements[4],fe.__data[6]=O.elements[5],fe.__data[7]=0,fe.__data[8]=O.elements[6],fe.__data[9]=O.elements[7],fe.__data[10]=O.elements[8],fe.__data[11]=0):(O.toArray(fe.__data,j),j+=W.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,he,fe.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(z,R,P,q){const k=z.value,B=R+"_"+P;if(q[B]===void 0)return typeof k=="number"||typeof k=="boolean"?q[B]=k:q[B]=k.clone(),!0;{const ge=q[B];if(typeof k=="number"||typeof k=="boolean"){if(ge!==k)return q[B]=k,!0}else if(ge.equals(k)===!1)return ge.copy(k),!0}return!1}function w(z){const R=z.uniforms;let P=0;const q=16;for(let B=0,ge=R.length;B<ge;B++){const N=Array.isArray(R[B])?R[B]:[R[B]];for(let U=0,fe=N.length;U<fe;U++){const he=N[U],Me=Array.isArray(he.value)?he.value:[he.value];for(let j=0,ne=Me.length;j<ne;j++){const O=Me[j],W=T(O),J=P%q;J!==0&&q-J<W.boundary&&(P+=q-J),he.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),he.__offset=P,P+=W.storage}}}const k=P%q;return k>0&&(P+=q-k),z.__size=P,z.__cache={},this}function T(z){const R={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(R.boundary=4,R.storage=4):z.isVector2?(R.boundary=8,R.storage=8):z.isVector3||z.isColor?(R.boundary=16,R.storage=12):z.isVector4?(R.boundary=16,R.storage=16):z.isMatrix3?(R.boundary=48,R.storage=48):z.isMatrix4?(R.boundary=64,R.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),R}function M(z){const R=z.target;R.removeEventListener("dispose",M);const P=h.indexOf(R.__bindingPointIndex);h.splice(P,1),o.deleteBuffer(l[R.id]),delete l[R.id],delete c[R.id]}function _(){for(const z in l)o.deleteBuffer(l[z]);h=[],l={},c={}}return{bind:m,update:p,dispose:_}}class r_{constructor(t={}){const{canvas:i=BM(),context:r=null,depth:l=!0,stencil:c=!0,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:x=!1}=t;this.isWebGLRenderer=!0;let y;r!==null?y=r.getContextAttributes().alpha:y=h;const b=new Uint32Array(4),w=new Int32Array(4);let T=null,M=null;const _=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this._useLegacyLights=!1,this.toneMapping=Ha,this.toneMappingExposure=1;const R=this;let P=!1,q=0,k=0,B=null,ge=-1,N=null;const U=new Xt,fe=new Xt;let he=null;const Me=new Mt(0);let j=0,ne=i.width,O=i.height,W=1,J=null,$=null;const ce=new Xt(0,0,ne,O),D=new Xt(0,0,ne,O);let F=!1;const H=new jd;let Y=!1,ue=!1,Se=null;const be=new Jt,Fe=new bt,Oe=new ee,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ft(){return B===null?W:1}let ie=r;function dn(C,Z){for(let se=0;se<C.length;se++){const oe=C[se],ae=i.getContext(oe,Z);if(ae!==null)return ae}return null}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Gd}`),i.addEventListener("webglcontextlost",Ee,!1),i.addEventListener("webglcontextrestored",G,!1),i.addEventListener("webglcontextcreationerror",we,!1),ie===null){const Z=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&Z.shift(),ie=dn(Z,C),ie===null)throw dn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ie instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ie.getShaderPrecisionFormat===void 0&&(ie.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let He,Je,Be,Ft,nt,L,A,re,ye,xe,ve,Ge,Re,Ue,qe,rt,_e,Et,ut,Qe,De,Ne,je,yt;function kt(){He=new JE(ie),Je=new XE(ie,He,t),He.init(Je),Ne=new BA(ie,He,Je),Be=new zA(ie,He,Je),Ft=new tT(ie),nt=new SA,L=new PA(ie,He,Be,nt,Je,Ne,Ft),A=new qE(R),re=new QE(R),ye=new lb(ie,Je),je=new kE(ie,He,ye,Je),xe=new $E(ie,ye,Ft,je),ve=new rT(ie,xe,ye,Ft),ut=new aT(ie,Je,L),rt=new WE(nt),Ge=new yA(R,A,re,He,Je,je,rt),Re=new GA(R,nt),Ue=new bA,qe=new CA(He,Je),Et=new VE(R,A,re,Be,ve,y,m),_e=new OA(R,ve,Je),yt=new VA(ie,Ft,Je,Be),Qe=new jE(ie,He,Ft,Je),De=new eT(ie,He,Ft,Je),Ft.programs=Ge.programs,R.capabilities=Je,R.extensions=He,R.properties=nt,R.renderLists=Ue,R.shadowMap=_e,R.state=Be,R.info=Ft}kt();const ot=new HA(R,ie);this.xr=ot,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){const C=He.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=He.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(ne,O,!1))},this.getSize=function(C){return C.set(ne,O)},this.setSize=function(C,Z,se=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=C,O=Z,i.width=Math.floor(C*W),i.height=Math.floor(Z*W),se===!0&&(i.style.width=C+"px",i.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(ne*W,O*W).floor()},this.setDrawingBufferSize=function(C,Z,se){ne=C,O=Z,W=se,i.width=Math.floor(C*se),i.height=Math.floor(Z*se),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(ce)},this.setViewport=function(C,Z,se,oe){C.isVector4?ce.set(C.x,C.y,C.z,C.w):ce.set(C,Z,se,oe),Be.viewport(U.copy(ce).multiplyScalar(W).floor())},this.getScissor=function(C){return C.copy(D)},this.setScissor=function(C,Z,se,oe){C.isVector4?D.set(C.x,C.y,C.z,C.w):D.set(C,Z,se,oe),Be.scissor(fe.copy(D).multiplyScalar(W).floor())},this.getScissorTest=function(){return F},this.setScissorTest=function(C){Be.setScissorTest(F=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){$=C},this.getClearColor=function(C){return C.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(C=!0,Z=!0,se=!0){let oe=0;if(C){let ae=!1;if(B!==null){const Ce=B.texture.format;ae=Ce===zv||Ce===Ov||Ce===Uv}if(ae){const Ce=B.texture.type,ze=Ce===Ga||Ce===Pa||Ce===Vd||Ce===mr||Ce===Dv||Ce===Lv,Xe=Et.getClearColor(),Ye=Et.getClearAlpha(),Ie=Xe.r,$e=Xe.g,et=Xe.b;ze?(b[0]=Ie,b[1]=$e,b[2]=et,b[3]=Ye,ie.clearBufferuiv(ie.COLOR,0,b)):(w[0]=Ie,w[1]=$e,w[2]=et,w[3]=Ye,ie.clearBufferiv(ie.COLOR,0,w))}else oe|=ie.COLOR_BUFFER_BIT}Z&&(oe|=ie.DEPTH_BUFFER_BIT),se&&(oe|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ee,!1),i.removeEventListener("webglcontextrestored",G,!1),i.removeEventListener("webglcontextcreationerror",we,!1),Ue.dispose(),qe.dispose(),nt.dispose(),A.dispose(),re.dispose(),ve.dispose(),je.dispose(),yt.dispose(),Ge.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Zt),ot.removeEventListener("sessionend",Nt),Se&&(Se.dispose(),Se=null),hn.stop()};function Ee(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const C=Ft.autoReset,Z=_e.enabled,se=_e.autoUpdate,oe=_e.needsUpdate,ae=_e.type;kt(),Ft.autoReset=C,_e.enabled=Z,_e.autoUpdate=se,_e.needsUpdate=oe,_e.type=ae}function we(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Te(C){const Z=C.target;Z.removeEventListener("dispose",Te),Ze(Z)}function Ze(C){Ve(C),nt.remove(C)}function Ve(C){const Z=nt.get(C).programs;Z!==void 0&&(Z.forEach(function(se){Ge.releaseProgram(se)}),C.isShaderMaterial&&Ge.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,se,oe,ae,Ce){Z===null&&(Z=We);const ze=ae.isMesh&&ae.matrixWorld.determinant()<0,Xe=Mn(C,Z,se,oe,ae);Be.setMaterial(oe,ze);let Ye=se.index,Ie=1;if(oe.wireframe===!0){if(Ye=xe.getWireframeAttribute(se),Ye===void 0)return;Ie=2}const $e=se.drawRange,et=se.attributes.position;let At=$e.start*Ie,en=($e.start+$e.count)*Ie;Ce!==null&&(At=Math.max(At,Ce.start*Ie),en=Math.min(en,(Ce.start+Ce.count)*Ie)),Ye!==null?(At=Math.max(At,0),en=Math.min(en,Ye.count)):et!=null&&(At=Math.max(At,0),en=Math.min(en,et.count));const tn=en-At;if(tn<0||tn===1/0)return;je.setup(ae,oe,Xe,se,Ye);let ei,It=Qe;if(Ye!==null&&(ei=ye.get(Ye),It=De,It.setIndex(ei)),ae.isMesh)oe.wireframe===!0?(Be.setLineWidth(oe.wireframeLinewidth*ft()),It.setMode(ie.LINES)):It.setMode(ie.TRIANGLES);else if(ae.isLine){let lt=oe.linewidth;lt===void 0&&(lt=1),Be.setLineWidth(lt*ft()),ae.isLineSegments?It.setMode(ie.LINES):ae.isLineLoop?It.setMode(ie.LINE_LOOP):It.setMode(ie.LINE_STRIP)}else ae.isPoints?It.setMode(ie.POINTS):ae.isSprite&&It.setMode(ie.TRIANGLES);if(ae.isBatchedMesh)It.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)It.renderInstances(At,tn,ae.count);else if(se.isInstancedBufferGeometry){const lt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,aa=Math.min(se.instanceCount,lt);It.renderInstances(At,tn,aa)}else It.render(At,tn)};function Ct(C,Z,se){C.transparent===!0&&C.side===Ji&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,ka(C,Z,se),C.side=Va,C.needsUpdate=!0,ka(C,Z,se),C.side=Ji):ka(C,Z,se)}this.compile=function(C,Z,se=null){se===null&&(se=C),M=qe.get(se),M.init(),z.push(M),se.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),C!==se&&C.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),M.setupLights(R._useLegacyLights);const oe=new Set;return C.traverse(function(ae){const Ce=ae.material;if(Ce)if(Array.isArray(Ce))for(let ze=0;ze<Ce.length;ze++){const Xe=Ce[ze];Ct(Xe,se,ae),oe.add(Xe)}else Ct(Ce,se,ae),oe.add(Ce)}),z.pop(),M=null,oe},this.compileAsync=function(C,Z,se=null){const oe=this.compile(C,Z,se);return new Promise(ae=>{function Ce(){if(oe.forEach(function(ze){nt.get(ze).currentProgram.isReady()&&oe.delete(ze)}),oe.size===0){ae(C);return}setTimeout(Ce,10)}He.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Tt=null;function Wt(C){Tt&&Tt(C)}function Zt(){hn.stop()}function Nt(){hn.start()}const hn=new Jv;hn.setAnimationLoop(Wt),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(C){Tt=C,ot.setAnimationLoop(C),C===null?hn.stop():hn.start()},ot.addEventListener("sessionstart",Zt),ot.addEventListener("sessionend",Nt),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(Z),Z=ot.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,Z,B),M=qe.get(C,z.length),M.init(),z.push(M),be.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H.setFromProjectionMatrix(be),ue=this.localClippingEnabled,Y=rt.init(this.clippingPlanes,ue),T=Ue.get(C,_.length),T.init(),_.push(T),Vn(C,Z,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort(J,$),this.info.render.frame++,Y===!0&&rt.beginShadows();const se=M.state.shadowsArray;if(_e.render(se,C,Z),Y===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Et.render(T,C),M.setupLights(R._useLegacyLights),Z.isArrayCamera){const oe=Z.cameras;for(let ae=0,Ce=oe.length;ae<Ce;ae++){const ze=oe[ae];ws(T,C,ze,ze.viewport)}}else ws(T,C,Z);B!==null&&(L.updateMultisampleRenderTarget(B),L.updateRenderTargetMipmap(B)),C.isScene===!0&&C.onAfterRender(R,C,Z),je.resetDefaultState(),ge=-1,N=null,z.pop(),z.length>0?M=z[z.length-1]:M=null,_.pop(),_.length>0?T=_[_.length-1]:T=null};function Vn(C,Z,se,oe){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){oe&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(be);const ze=ve.update(C),Xe=C.material;Xe.visible&&T.push(C,ze,Xe,se,Oe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){const ze=ve.update(C),Xe=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Oe.copy(ze.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4(be)),Array.isArray(Xe)){const Ye=ze.groups;for(let Ie=0,$e=Ye.length;Ie<$e;Ie++){const et=Ye[Ie],At=Xe[et.materialIndex];At&&At.visible&&T.push(C,ze,At,se,Oe.z,et)}}else Xe.visible&&T.push(C,ze,Xe,se,Oe.z,null)}}const Ce=C.children;for(let ze=0,Xe=Ce.length;ze<Xe;ze++)Vn(Ce[ze],Z,se,oe)}function ws(C,Z,se,oe){const ae=C.opaque,Ce=C.transmissive,ze=C.transparent;M.setupLightsView(se),Y===!0&&rt.setGlobalState(R.clippingPlanes,se),Ce.length>0&&Rs(ae,Ce,Z,se),oe&&Be.viewport(U.copy(oe)),ae.length>0&&na(ae,Z,se),Ce.length>0&&na(Ce,Z,se),ze.length>0&&na(ze,Z,se),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Rs(C,Z,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;const Ce=Je.isWebGL2;Se===null&&(Se=new xr(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")?Uo:Ga,minFilter:Lo,samples:Ce?4:0})),R.getDrawingBufferSize(Fe),Ce?Se.setSize(Fe.x,Fe.y):Se.setSize(Ld(Fe.x),Ld(Fe.y));const ze=R.getRenderTarget();R.setRenderTarget(Se),R.getClearColor(Me),j=R.getClearAlpha(),j<1&&R.setClearColor(16777215,.5),R.clear();const Xe=R.toneMapping;R.toneMapping=Ha,na(C,se,oe),L.updateMultisampleRenderTarget(Se),L.updateRenderTargetMipmap(Se);let Ye=!1;for(let Ie=0,$e=Z.length;Ie<$e;Ie++){const et=Z[Ie],At=et.object,en=et.geometry,tn=et.material,ei=et.group;if(tn.side===Ji&&At.layers.test(oe.layers)){const It=tn.side;tn.side=Gn,tn.needsUpdate=!0,Cs(At,se,oe,en,tn,ei),tn.side=It,tn.needsUpdate=!0,Ye=!0}}Ye===!0&&(L.updateMultisampleRenderTarget(Se),L.updateRenderTargetMipmap(Se)),R.setRenderTarget(ze),R.setClearColor(Me,j),R.toneMapping=Xe}function na(C,Z,se){const oe=Z.isScene===!0?Z.overrideMaterial:null;for(let ae=0,Ce=C.length;ae<Ce;ae++){const ze=C[ae],Xe=ze.object,Ye=ze.geometry,Ie=oe===null?ze.material:oe,$e=ze.group;Xe.layers.test(se.layers)&&Cs(Xe,Z,se,Ye,Ie,$e)}}function Cs(C,Z,se,oe,ae,Ce){C.onBeforeRender(R,Z,se,oe,ae,Ce),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ae.onBeforeRender(R,Z,se,oe,C,Ce),ae.transparent===!0&&ae.side===Ji&&ae.forceSinglePass===!1?(ae.side=Gn,ae.needsUpdate=!0,R.renderBufferDirect(se,Z,oe,ae,C,Ce),ae.side=Va,ae.needsUpdate=!0,R.renderBufferDirect(se,Z,oe,ae,C,Ce),ae.side=Ji):R.renderBufferDirect(se,Z,oe,ae,C,Ce),C.onAfterRender(R,Z,se,oe,ae,Ce)}function ka(C,Z,se){Z.isScene!==!0&&(Z=We);const oe=nt.get(C),ae=M.state.lights,Ce=M.state.shadowsArray,ze=ae.state.version,Xe=Ge.getParameters(C,ae.state,Ce,Z,se),Ye=Ge.getProgramCacheKey(Xe);let Ie=oe.programs;oe.environment=C.isMeshStandardMaterial?Z.environment:null,oe.fog=Z.fog,oe.envMap=(C.isMeshStandardMaterial?re:A).get(C.envMap||oe.environment),Ie===void 0&&(C.addEventListener("dispose",Te),Ie=new Map,oe.programs=Ie);let $e=Ie.get(Ye);if($e!==void 0){if(oe.currentProgram===$e&&oe.lightsStateVersion===ze)return $t(C,Xe),$e}else Xe.uniforms=Ge.getUniforms(C),C.onBuild(se,Xe,R),C.onBeforeCompile(Xe,R),$e=Ge.acquireProgram(Xe,Ye),Ie.set(Ye,$e),oe.uniforms=Xe.uniforms;const et=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(et.clippingPlanes=rt.uniform),$t(C,Xe),oe.needsLights=Ns(C),oe.lightsStateVersion=ze,oe.needsLights&&(et.ambientLightColor.value=ae.state.ambient,et.lightProbe.value=ae.state.probe,et.directionalLights.value=ae.state.directional,et.directionalLightShadows.value=ae.state.directionalShadow,et.spotLights.value=ae.state.spot,et.spotLightShadows.value=ae.state.spotShadow,et.rectAreaLights.value=ae.state.rectArea,et.ltc_1.value=ae.state.rectAreaLTC1,et.ltc_2.value=ae.state.rectAreaLTC2,et.pointLights.value=ae.state.point,et.pointLightShadows.value=ae.state.pointShadow,et.hemisphereLights.value=ae.state.hemi,et.directionalShadowMap.value=ae.state.directionalShadowMap,et.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,et.spotShadowMap.value=ae.state.spotShadowMap,et.spotLightMatrix.value=ae.state.spotLightMatrix,et.spotLightMap.value=ae.state.spotLightMap,et.pointShadowMap.value=ae.state.pointShadowMap,et.pointShadowMatrix.value=ae.state.pointShadowMatrix),oe.currentProgram=$e,oe.uniformsList=null,$e}function hi(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=xc.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function $t(C,Z){const se=nt.get(C);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function Mn(C,Z,se,oe,ae){Z.isScene!==!0&&(Z=We),L.resetTextureUnits();const Ce=Z.fog,ze=oe.isMeshStandardMaterial?Z.environment:null,Xe=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ea,Ye=(oe.isMeshStandardMaterial?re:A).get(oe.envMap||ze),Ie=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,$e=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),et=!!se.morphAttributes.position,At=!!se.morphAttributes.normal,en=!!se.morphAttributes.color;let tn=Ha;oe.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(tn=R.toneMapping);const ei=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,It=ei!==void 0?ei.length:0,lt=nt.get(oe),aa=M.state.lights;if(Y===!0&&(ue===!0||C!==N)){const Ln=C===N&&oe.id===ge;rt.setState(oe,C,Ln)}let Pt=!1;oe.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==aa.state.version||lt.outputColorSpace!==Xe||ae.isBatchedMesh&&lt.batching===!1||!ae.isBatchedMesh&&lt.batching===!0||ae.isInstancedMesh&&lt.instancing===!1||!ae.isInstancedMesh&&lt.instancing===!0||ae.isSkinnedMesh&&lt.skinning===!1||!ae.isSkinnedMesh&&lt.skinning===!0||ae.isInstancedMesh&&lt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&lt.instancingColor===!1&&ae.instanceColor!==null||lt.envMap!==Ye||oe.fog===!0&&lt.fog!==Ce||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==rt.numPlanes||lt.numIntersection!==rt.numIntersection)||lt.vertexAlphas!==Ie||lt.vertexTangents!==$e||lt.morphTargets!==et||lt.morphNormals!==At||lt.morphColors!==en||lt.toneMapping!==tn||Je.isWebGL2===!0&&lt.morphTargetsCount!==It)&&(Pt=!0):(Pt=!0,lt.__version=oe.version);let gn=lt.currentProgram;Pt===!0&&(gn=ka(oe,Z,ae));let wn=!1,ra=!1,Ds=!1;const nn=gn.getUniforms(),bi=lt.uniforms;if(Be.useProgram(gn.program)&&(wn=!0,ra=!0,Ds=!0),oe.id!==ge&&(ge=oe.id,ra=!0),wn||N!==C){nn.setValue(ie,"projectionMatrix",C.projectionMatrix),nn.setValue(ie,"viewMatrix",C.matrixWorldInverse);const Ln=nn.map.cameraPosition;Ln!==void 0&&Ln.setValue(ie,Oe.setFromMatrixPosition(C.matrixWorld)),Je.logarithmicDepthBuffer&&nn.setValue(ie,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&nn.setValue(ie,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,ra=!0,Ds=!0)}if(ae.isSkinnedMesh){nn.setOptional(ie,ae,"bindMatrix"),nn.setOptional(ie,ae,"bindMatrixInverse");const Ln=ae.skeleton;Ln&&(Je.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),nn.setValue(ie,"boneTexture",Ln.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ae.isBatchedMesh&&(nn.setOptional(ie,ae,"batchingTexture"),nn.setValue(ie,"batchingTexture",ae._matricesTexture,L));const sa=se.morphAttributes;if((sa.position!==void 0||sa.normal!==void 0||sa.color!==void 0&&Je.isWebGL2===!0)&&ut.update(ae,se,gn),(ra||lt.receiveShadow!==ae.receiveShadow)&&(lt.receiveShadow=ae.receiveShadow,nn.setValue(ie,"receiveShadow",ae.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(bi.envMap.value=Ye,bi.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),ra&&(nn.setValue(ie,"toneMappingExposure",R.toneMappingExposure),lt.needsLights&&ia(bi,Ds),Ce&&oe.fog===!0&&Re.refreshFogUniforms(bi,Ce),Re.refreshMaterialUniforms(bi,oe,W,O,Se),xc.upload(ie,hi(lt),bi,L)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(xc.upload(ie,hi(lt),bi,L),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&nn.setValue(ie,"center",ae.center),nn.setValue(ie,"modelViewMatrix",ae.modelViewMatrix),nn.setValue(ie,"normalMatrix",ae.normalMatrix),nn.setValue(ie,"modelMatrix",ae.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const Ln=oe.uniformsGroups;for(let bn=0,Ls=Ln.length;bn<Ls;bn++)if(Je.isWebGL2){const Us=Ln[bn];yt.update(Us,gn),yt.bind(Us,gn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gn}function ia(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Ns(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(C,Z,se){nt.get(C.texture).__webglTexture=Z,nt.get(C.depthTexture).__webglTexture=se;const oe=nt.get(C);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Z){const se=nt.get(C);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,se=0){B=C,q=Z,k=se;let oe=!0,ae=null,Ce=!1,ze=!1;if(C){const Ye=nt.get(C);Ye.__useDefaultFramebuffer!==void 0?(Be.bindFramebuffer(ie.FRAMEBUFFER,null),oe=!1):Ye.__webglFramebuffer===void 0?L.setupRenderTarget(C):Ye.__hasExternalTextures&&L.rebindTextures(C,nt.get(C.texture).__webglTexture,nt.get(C.depthTexture).__webglTexture);const Ie=C.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ze=!0);const $e=nt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?ae=$e[Z][se]:ae=$e[Z],Ce=!0):Je.isWebGL2&&C.samples>0&&L.useMultisampledRTT(C)===!1?ae=nt.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?ae=$e[se]:ae=$e,U.copy(C.viewport),fe.copy(C.scissor),he=C.scissorTest}else U.copy(ce).multiplyScalar(W).floor(),fe.copy(D).multiplyScalar(W).floor(),he=F;if(Be.bindFramebuffer(ie.FRAMEBUFFER,ae)&&Je.drawBuffers&&oe&&Be.drawBuffers(C,ae),Be.viewport(U),Be.scissor(fe),Be.setScissorTest(he),Ce){const Ye=nt.get(C.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ye.__webglTexture,se)}else if(ze){const Ye=nt.get(C.texture),Ie=Z||0;ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Ye.__webglTexture,se||0,Ie)}ge=-1},this.readRenderTargetPixels=function(C,Z,se,oe,ae,Ce,ze){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Xe=Xe[ze]),Xe){Be.bindFramebuffer(ie.FRAMEBUFFER,Xe);try{const Ye=C.texture,Ie=Ye.format,$e=Ye.type;if(Ie!==Mi&&Ne.convert(Ie)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const et=$e===Uo&&(He.has("EXT_color_buffer_half_float")||Je.isWebGL2&&He.has("EXT_color_buffer_float"));if($e!==Ga&&Ne.convert($e)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_TYPE)&&!($e===Ba&&(Je.isWebGL2||He.has("OES_texture_float")||He.has("WEBGL_color_buffer_float")))&&!et){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-oe&&se>=0&&se<=C.height-ae&&ie.readPixels(Z,se,oe,ae,Ne.convert(Ie),Ne.convert($e),Ce)}finally{const Ye=B!==null?nt.get(B).__webglFramebuffer:null;Be.bindFramebuffer(ie.FRAMEBUFFER,Ye)}}},this.copyFramebufferToTexture=function(C,Z,se=0){const oe=Math.pow(2,-se),ae=Math.floor(Z.image.width*oe),Ce=Math.floor(Z.image.height*oe);L.setTexture2D(Z,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,se,0,0,C.x,C.y,ae,Ce),Be.unbindTexture()},this.copyTextureToTexture=function(C,Z,se,oe=0){const ae=Z.image.width,Ce=Z.image.height,ze=Ne.convert(se.format),Xe=Ne.convert(se.type);L.setTexture2D(se,0),ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,se.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,se.unpackAlignment),Z.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,oe,C.x,C.y,ae,Ce,ze,Xe,Z.image.data):Z.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,oe,C.x,C.y,Z.mipmaps[0].width,Z.mipmaps[0].height,ze,Z.mipmaps[0].data):ie.texSubImage2D(ie.TEXTURE_2D,oe,C.x,C.y,ze,Xe,Z.image),oe===0&&se.generateMipmaps&&ie.generateMipmap(ie.TEXTURE_2D),Be.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,se,oe,ae=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ce=C.max.x-C.min.x+1,ze=C.max.y-C.min.y+1,Xe=C.max.z-C.min.z+1,Ye=Ne.convert(oe.format),Ie=Ne.convert(oe.type);let $e;if(oe.isData3DTexture)L.setTexture3D(oe,0),$e=ie.TEXTURE_3D;else if(oe.isDataArrayTexture||oe.isCompressedArrayTexture)L.setTexture2DArray(oe,0),$e=ie.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,oe.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,oe.unpackAlignment);const et=ie.getParameter(ie.UNPACK_ROW_LENGTH),At=ie.getParameter(ie.UNPACK_IMAGE_HEIGHT),en=ie.getParameter(ie.UNPACK_SKIP_PIXELS),tn=ie.getParameter(ie.UNPACK_SKIP_ROWS),ei=ie.getParameter(ie.UNPACK_SKIP_IMAGES),It=se.isCompressedTexture?se.mipmaps[ae]:se.image;ie.pixelStorei(ie.UNPACK_ROW_LENGTH,It.width),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,It.height),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,C.min.x),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,C.min.y),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,C.min.z),se.isDataTexture||se.isData3DTexture?ie.texSubImage3D($e,ae,Z.x,Z.y,Z.z,Ce,ze,Xe,Ye,Ie,It.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ie.compressedTexSubImage3D($e,ae,Z.x,Z.y,Z.z,Ce,ze,Xe,Ye,It.data)):ie.texSubImage3D($e,ae,Z.x,Z.y,Z.z,Ce,ze,Xe,Ye,Ie,It),ie.pixelStorei(ie.UNPACK_ROW_LENGTH,et),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,At),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,en),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,tn),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,ei),ae===0&&oe.generateMipmaps&&ie.generateMipmap($e),Be.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Be.unbindTexture()},this.resetState=function(){q=0,k=0,B=null,Be.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=t===kd?"display-p3":"srgb",i.unpackColorSpace=Ot.workingColorSpace===Rc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Sn?vr:Bv}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===vr?Sn:ea}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class kA extends r_{}kA.prototype.isWebGL1Renderer=!0;class jA extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i}}class s_ extends Bo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uv=new Jt,Od=new kv,vc=new Cc,_c=new ee;class XA extends Dn{constructor(t=new ta,i=new s_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),vc.copy(r.boundingSphere),vc.applyMatrix4(l),vc.radius+=c,t.ray.intersectsSphere(vc)===!1)return;uv.copy(l).invert(),Od.copy(t.ray).applyMatrix4(uv);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=r.index,x=r.attributes.position;if(p!==null){const y=Math.max(0,h.start),b=Math.min(p.count,h.start+h.count);for(let w=y,T=b;w<T;w++){const M=p.getX(w);_c.fromBufferAttribute(x,M),fv(_c,M,m,l,t,i,this)}}else{const y=Math.max(0,h.start),b=Math.min(x.count,h.start+h.count);for(let w=y,T=b;w<T;w++)_c.fromBufferAttribute(x,w),fv(_c,w,m,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function fv(o,t,i,r,l,c,h){const d=Od.distanceSqToPoint(o);if(d<i){const m=new ee;Od.closestPointToPoint(o,m),m.applyMatrix4(r);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:t,face:null,object:h})}}class o_ extends Dn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),i}}const Sd=new Jt,dv=new ee,hv=new ee;class WA{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jd,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,r=this.matrix;dv.setFromMatrixPosition(t.matrixWorld),i.position.copy(dv),hv.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(hv),i.updateMatrixWorld(),Sd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Sd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const pv=new Jt,Co=new ee,Md=new ee;class qA extends WA{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new Xt(2,1,1,1),new Xt(0,1,1,1),new Xt(3,1,1,1),new Xt(1,1,1,1),new Xt(3,0,1,1),new Xt(1,0,1,1)],this._cubeDirections=[new ee(1,0,0),new ee(-1,0,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,1,0),new ee(0,-1,0)],this._cubeUps=[new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,0,1),new ee(0,0,-1)]}updateMatrices(t,i=0){const r=this.camera,l=this.matrix,c=t.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),Co.setFromMatrixPosition(t.matrixWorld),r.position.copy(Co),Md.copy(r.position),Md.add(this._cubeDirections[i]),r.up.copy(this._cubeUps[i]),r.lookAt(Md),r.updateMatrixWorld(),l.makeTranslation(-Co.x,-Co.y,-Co.z),pv.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pv)}}class mv extends o_{constructor(t,i,r=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=l,this.shadow=new qA}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class YA extends o_{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gd);const ZA=()=>{at.useEffect(()=>{const R=document.title;return document.title="Atom | Generative Particle Study",()=>{document.title=R}},[]);const o=at.useRef(null),t=at.useRef(null),i=at.useRef(null),r=at.useRef([]),l=at.useRef(0),c=at.useRef(!1),h=at.useRef(0),d=at.useRef(0),[m,p]=at.useState("ATOM"),[g,x]=at.useState(!1),[y,b]=at.useState(null),[w,T]=at.useState(null),M=at.useRef();at.useEffect(()=>{if(!o.current)return;const R=new jA;R.background=new Mt(657930);const P=new Jn(60,window.innerWidth/window.innerHeight,.1,1e3);P.position.z=25,t.current=P;const q=new r_({antialias:!0});q.setSize(window.innerWidth,window.innerHeight),o.current.replaceChildren(q.domElement),i.current=q;const k=new YA(16777215,.5);R.add(k);const B=new mv(16777215,1);B.position.set(10,10,10),R.add(B);const ge=new mv(16737894,.5);ge.position.set(-10,-10,5),R.add(ge);const N=[QA(),JA(),$A(),e2(),t2(),n2()],U=Math.max(...N.map($=>$.length)),fe=N.map($=>{for(;$.length<U;)$.push({...$[0]});return $});r.current=fe;const he=new ta,Me=new Float32Array(U*3),j=new Float32Array(U*3);for(let $=0;$<U;$++)Me[$*3]=fe[0][$].x,Me[$*3+1]=fe[0][$].y,Me[$*3+2]=fe[0][$].z,j[$*3]=1,j[$*3+1]=1,j[$*3+2]=1;he.setAttribute("position",new di(Me,3)),he.setAttribute("color",new di(j,3));const ne=new s_({size:.25,vertexColors:!0,transparent:!0,opacity:.95,sizeAttenuation:!0}),O=new XA(he,ne);O.scale.setScalar(Math.min(1,P.aspect/.8)),R.add(O);const W=()=>{M.current=requestAnimationFrame(W),d.current+=.01;const $=O.geometry.attributes.position.array,ce=O.geometry.attributes.color.array;if(c.current){h.current+=.015,h.current>=1&&(h.current=0,c.current=!1,l.current=(l.current+1)%r.current.length,_());const D=(l.current+1)%r.current.length,F=r.current[l.current],H=r.current[D],Y=KA(h.current);for(let ue=0;ue<F.length;ue++)$[ue*3]=F[ue].x+(H[ue].x-F[ue].x)*Y,$[ue*3+1]=F[ue].y+(H[ue].y-F[ue].y)*Y,$[ue*3+2]=F[ue].z+(H[ue].z-F[ue].z)*Y,D===r.current.length-1?(ce[ue*3]=1,ce[ue*3+1]=1-Y*.8,ce[ue*3+2]=1-Y*.8):l.current===r.current.length-1&&(ce[ue*3]=1,ce[ue*3+1]=.2+Y*.8,ce[ue*3+2]=.2+Y*.8);O.material.opacity=.95}else{const D=r.current[l.current];for(let F=0;F<D.length;F++){const H=Math.sin(d.current+F*.01)*.05;$[F*3]=D[F].x*(1+H),$[F*3+1]=D[F].y*(1+H),$[F*3+2]=D[F].z*(1+H)}}O.geometry.attributes.position.needsUpdate=!0,O.geometry.attributes.color.needsUpdate=!0,O.rotation.y+=.003,O.rotation.x=Math.sin(d.current*.3)*.1,q.render(R,P)};W();const J=()=>{!t.current||!i.current||(t.current.aspect=window.innerWidth/window.innerHeight,t.current.updateProjectionMatrix(),i.current.setSize(window.innerWidth,window.innerHeight),O.scale.setScalar(Math.min(1,t.current.aspect/.8)))};return window.addEventListener("resize",J),()=>{window.removeEventListener("resize",J),M.current&&cancelAnimationFrame(M.current),q.dispose(),he.dispose(),ne.dispose(),q.domElement.remove()}},[]);const _=()=>{p(["ATOM","FIXED GEAR","DEADLIFT","COFFEE","CODE","HEART"][l.current])},z=async()=>{if(!(c.current||g)){c.current=!0,h.current=0,T(null),x(!0);try{const R=await fetch("/api/generate-atom-insight?count=1");if(!R.ok)throw new Error(`Insight request failed with status ${R.status}`);const P=await R.json();if(P.success&&Array.isArray(P.insights)&&P.insights.length>0)b(P.insights[0]);else throw new Error("The insight service returned no content")}catch(R){console.error("Error generating Atom insight:",R),T("Could not generate an insight. Please try again.")}finally{x(!1)}}};return S.jsxs("div",{className:"w-full h-screen bg-[#0a0a0a] text-white overflow-hidden",children:[S.jsx("div",{ref:o,role:"img","aria-label":"Animated 3D particle forms",className:"absolute inset-0"}),S.jsxs("header",{className:"fixed top-0 left-0 right-0 z-10 flex items-start justify-between gap-4 px-6 py-5 sm:px-10",children:[S.jsxs("div",{children:[S.jsx("p",{className:"font-mono text-sm tracking-[0.3em] text-red-500",children:"ATOM / PARTICLE STUDY"}),S.jsx("p",{className:"mt-1 text-xs text-gray-400",children:"Procedural forms in Three.js · Claude-generated reflections"})]}),S.jsx("a",{href:"/",className:"shrink-0 rounded border border-white/20 px-3 py-2 text-sm text-gray-300 transition-colors hover:border-red-500 hover:text-white",children:"Portfolio"})]}),S.jsx("div",{className:"fixed bottom-40 sm:bottom-80 left-0 right-0 px-4 py-4 sm:px-10 sm:py-6 bg-black bg-opacity-92 border-t-2 border-b-2 border-red-600 z-10",style:{borderTopWidth:"3px",borderBottomWidth:"3px"},children:S.jsxs("div",{className:"flex justify-center items-center gap-5 sm:gap-10 flex-wrap",children:[S.jsxs("div",{"aria-live":"polite",className:"text-white text-lg font-bold tracking-widest",children:["Current: ",S.jsx("span",{className:"text-red-600",children:m})]}),S.jsx("button",{type:"button",onClick:z,disabled:g,className:"px-6 py-3 sm:px-10 sm:py-4 text-sm sm:text-lg font-bold uppercase tracking-widest bg-white text-black border-2 border-white rounded transition-all duration-300 hover:bg-red-600 hover:text-white hover:border-red-600 hover:shadow-lg disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed disabled:border-gray-600",style:{transition:"all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)"},onMouseEnter:R=>{g||(R.currentTarget.style.transform="scale(1.1)",R.currentTarget.style.boxShadow="0 0 30px rgba(255, 51, 51, 0.8), inset 0 0 20px rgba(255, 51, 51, 0.3)")},onMouseLeave:R=>{R.currentTarget.style.transform="scale(1)",R.currentTarget.style.boxShadow="none"},children:g?"GENERATING INSIGHT...":"MORPH + GENERATE INSIGHT"})]})}),S.jsx("div",{className:"fixed bottom-0 left-0 right-0 h-40 sm:h-80 px-4 py-4 sm:px-10 sm:py-8 bg-black bg-opacity-99 border-t-2 border-red-600 overflow-y-auto z-9",style:{borderTopWidth:"3px"},children:S.jsx("div",{className:"flex items-center justify-center h-full",children:g?S.jsx("div",{className:"text-red-600 text-center font-mono text-lg tracking-widest animate-pulse",children:"Generating insight..."}):w?S.jsx("div",{role:"status",className:"text-red-400 text-center font-mono text-sm tracking-wide",children:w}):y?S.jsxs("div",{className:"bg-gradient-to-br from-red-600 from-20% to-red-900 to-80% border-2 border-red-600 p-9 rounded text-center max-w-3xl",style:{animation:"slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",boxShadow:"0 0 20px rgba(255, 51, 51, 0.2), inset 0 0 10px rgba(255, 51, 51, 0.05)"},children:[S.jsxs("div",{className:"text-red-300 text-sm uppercase tracking-widest mb-4 font-bold opacity-95",children:["✦ ",y.category.replace(/_/g," ")," ✦"]}),S.jsxs("div",{className:"text-white text-xl italic font-light leading-relaxed",children:['"',y.text,'"']})]}):S.jsx("div",{className:"text-gray-500 text-center font-mono text-base tracking-wide",children:"Morph the particles to generate a Claude insight"})})}),S.jsx("style",{children:`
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
      `})]})};function KA(o){return o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2}function QA(){const o=[];for(let l=0;l<240;l++){const c=Math.cbrt(Math.random())*1.1,h=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1);o.push({x:c*Math.sin(d)*Math.cos(h),y:c*Math.sin(d)*Math.sin(h),z:c*Math.cos(d)})}const i=[4,7,10],r=[0,Math.PI/3,-Math.PI/3];return i.forEach((l,c)=>{const h=r[c];for(let d=0;d<420;d++){const m=d/420*Math.PI*2,p=(Math.random()-.5)*.12,g=Math.cos(m)*(l+p),x=Math.sin(m)*(l+p);o.push({x:g,y:x*Math.cos(h),z:x*Math.sin(h)})}}),o}function JA(){const o=[];for(let l=0;l<150;l++){const c=l/150*Math.PI*2;if(o.push({x:4+Math.cos(c)*3,y:-3+Math.sin(c)*3,z:(Math.random()-.5)*.5}),l%10===0)for(let h=0;h<15;h++){const d=h/15;o.push({x:4+Math.cos(c)*3*d,y:-3+Math.sin(c)*3*d,z:(Math.random()-.5)*.3})}}for(let l=0;l<150;l++){const c=l/150*Math.PI*2;if(o.push({x:-4+Math.cos(c)*3,y:-3+Math.sin(c)*3,z:(Math.random()-.5)*.5}),l%10===0)for(let h=0;h<15;h++){const d=h/15;o.push({x:-4+Math.cos(c)*3*d,y:-3+Math.sin(c)*3*d,z:(Math.random()-.5)*.3})}}[{x1:-4,y1:-3,x2:-2,y2:2},{x1:-2,y1:2,x2:4,y2:-3},{x1:-2,y1:2,x2:4,y2:2},{x1:4,y1:2,x2:4,y2:-3},{x1:-4,y1:-3,x2:0,y2:-3},{x1:0,y1:-3,x2:-2,y2:2}].forEach(l=>{for(let c=0;c<40;c++){const h=c/40;o.push({x:l.x1+(l.x2-l.x1)*h,y:l.y1+(l.y2-l.y1)*h,z:(Math.random()-.5)*.4})}});for(let l=0;l<30;l++){const c=l/30;o.push({x:4+(c-.5)*2,y:3,z:(Math.random()-.5)*.3})}for(let l=0;l<20;l++){const c=l/20;o.push({x:-2+(c-.5)*1,y:2.5,z:(Math.random()-.5)*.3})}return o}function $A(){const o=[];for(let i=0;i<80;i++){const r=i/80*Math.PI*2,l=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(r)*l,y:6+Math.sin(r)*l,z:(Math.random()-.5)*.6})}for(let i=0;i<30;i++){const r=i/30,c=(Math.random()-.5)*.8;o.push({x:c,y:5+r*.8,z:(Math.random()-.5)*.8})}for(let i=0;i<250;i++){const r=i/250,l=2+r*3.5;let c;r<.3?c=3.5:r<.6?c=3.2-(r-.3)*2:c=2.5;const h=(Math.random()-.5)*c,d=(Math.random()-.5)*1.8;o.push({x:h,y:l,z:d})}for(let i=0;i<50;i++){const l=(i<25?-1:1)*(.5+Math.random()*1.2);o.push({x:l,y:4.5+(Math.random()-.5)*.8,z:.5+Math.random()*.5})}for(let i=0;i<80;i++){const r=i/80,l=r<.5?.6+r*.8:.6,c=(Math.random()-.5)*l;o.push({x:-1.5-r*2.5+c*.5,y:5-r*2.5,z:c})}for(let i=0;i<80;i++){const r=i/80,l=r<.5?.6+r*.8:.6,c=(Math.random()-.5)*l;o.push({x:1.5+r*2.5+c*.5,y:5-r*2.5,z:c})}for(let i of[-1,1])for(let r=0;r<40;r++){const l=r/40,h=(Math.random()-.5)*.5;o.push({x:i*(4-l*.5)+h,y:2.5-l*.5,z:(Math.random()-.5)*.6})}for(let i=0;i<100;i++){const r=i/100,l=r<.5?1.2:.8,c=(Math.random()-.5)*l;o.push({x:-1-r*.3+c*.3,y:2-r*5,z:c})}for(let i=0;i<100;i++){const r=i/100,l=r<.5?1.2:.8,c=(Math.random()-.5)*l;o.push({x:1+r*.3+c*.3,y:2-r*5,z:c})}for(let i=0;i<150;i++){const r=i/150,c=(Math.random()-.5)*.3;o.push({x:-5.5+r*11,y:1.8+c,z:(Math.random()-.5)*.3})}for(let i of[-5,5]){for(let r=0;r<100;r++){const l=r/100*Math.PI*2,c=Math.sqrt(Math.random())*1.5;o.push({x:i+Math.cos(l)*c*.4,y:1.8+Math.sin(l)*c,z:(Math.random()-.5)*1.2})}for(let r=1;r<=2;r++)for(let l=0;l<60;l++){const c=l/60*Math.PI*2,h=Math.sqrt(Math.random())*1.4;o.push({x:i+(i>0?.3:-.3)*r+Math.cos(c)*h*.4,y:1.8+Math.sin(c)*h,z:(Math.random()-.5)*1})}}return o}function e2(){const o=[];for(let l=0;l<80;l++){const c=l/80*Math.PI*2,h=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(c)*h,y:5+Math.sin(c)*h,z:(Math.random()-.5)*.6})}for(let l=0;l<200;l++){const c=l/200,h=1+c*3.5,d=2+Math.sin(c*Math.PI)*1.5,m=(Math.random()-.5)*d;o.push({x:m,y:h,z:(Math.random()-.5)*1.5})}for(let l=0;l<50;l++){const c=l/50;o.push({x:-1.5-c*1.5,y:4-c*.5,z:(Math.random()-.5)*.5})}for(let l=0;l<50;l++){const c=l/50;o.push({x:1.5,y:4-c*2,z:(Math.random()-.5)*.5})}const i=-3,r=3.5;for(let l=0;l<80;l++){const h=l/80*Math.PI*2,d=.6,m=Math.random()*1;o.push({x:i+Math.cos(h)*d,y:r+m-.5,z:Math.sin(h)*d})}for(let l=0;l<30;l++){const c=l/30,h=Math.PI+c*Math.PI;o.push({x:i+.6+Math.cos(h)*.4,y:r+Math.sin(h)*.4,z:0})}for(let l=0;l<40;l++){const c=(Math.random()-.5)*.5,h=Math.random()*2;o.push({x:i+c,y:r+.5+h,z:(Math.random()-.5)*.3})}return o}function t2(){const o=[];for(let h=0;h<80;h++){const d=h/80*Math.PI*2,m=Math.sqrt(Math.random())*1.2;o.push({x:Math.cos(d)*m,y:3+Math.sin(d)*m,z:(Math.random()-.5)*.6})}for(let h=0;h<20;h++){const d=h/20;o.push({x:(Math.random()-.5)*.5,y:2+d,z:(Math.random()-.5)*.4})}for(let h=0;h<120;h++){const d=h/120,m=-1+d*3,p=1.8-Math.abs(d-.5)*.5,g=(Math.random()-.5)*p;o.push({x:g,y:m,z:(Math.random()-.5)*1})}for(let h=0;h<60;h++){const d=h/60;o.push({x:-.8-d*2,y:2-d*2.5,z:d*2+(Math.random()-.5)*.4})}for(let h=0;h<60;h++){const d=h/60;o.push({x:.8+d*2,y:2-d*2.5,z:d*2+(Math.random()-.5)*.4})}for(let h of[-2.5,2.5])for(let d=0;d<30;d++)o.push({x:h+(Math.random()-.5)*.6,y:-.5,z:2+(Math.random()-.5)*.3});for(let h=0;h<200;h++){const d=-7+Math.random()*14,m=0+Math.random()*4;o.push({x:d,y:-1,z:m})}for(let h=0;h<80;h++){const d=h/80;o.push({x:-7+d*14,y:-1,z:0}),o.push({x:-7+d*14,y:-1,z:4})}for(let h=0;h<200;h++){const d=Math.floor(h/40),p=-4+h%40/40*8,g=0+d/5*4,x=-2-d/5*2;o.push({x:p,y:g,z:x+(Math.random()-.5)*.2})}for(let h=0;h<60;h++){const d=h/60;o.push({x:-4+d*8,y:4,z:-2.1}),o.push({x:-4+d*8,y:0,z:-.1}),o.push({x:-4,y:d*4,z:-1-d}),o.push({x:4,y:d*4,z:-1-d})}for(let h=0;h<180;h++){const d=Math.floor(h/45),p=-4.5+h%45/45*9,g=.5+d/4*3;o.push({x:p,y:-.8,z:g})}for(let h=0;h<100;h++)o.push({x:-4+Math.random()*8,y:-.75,z:1+Math.random()*2.5});for(let h=0;h<40;h++){const d=-1+(Math.random()-.5)*2,m=3+(Math.random()-.5)*.8;o.push({x:d,y:-.8,z:m})}const i=8;for(let h=0;h<i;h++){const d=.5+h*.4,m=20+Math.random()*20;for(let p=0;p<m;p++)o.push({x:-3.5+p*.15,y:d,z:-1.05-h*.15})}const r=6,l=-.5,c=2;for(let h=0;h<60;h++){const d=h/60*Math.PI*2,m=.4,p=Math.random()*.8;o.push({x:r+Math.cos(d)*m,y:l+p,z:c+Math.sin(d)*m})}return o}function n2(){const o=[];for(let r=0;r<50;r++){const l=(r/50-.5)*8,c=1-Math.abs(l)/10;for(let h=0;h<80;h++){const d=h/80*Math.PI*2,m=16*Math.pow(Math.sin(d),3)*c,p=(13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d))*c;o.push({x:m*.4,y:p*.4-1,z:l})}}return o}const i2=({isOpen:o,onClose:t,onOpenTechStack:i,onPlayNameAudio:r})=>o?S.jsxs("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:t,children:[S.jsx("style",{children:`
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
      `}),S.jsxs("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:l=>l.stopPropagation(),children:[S.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),S.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden max-h-[90vh]",children:[S.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a] sticky top-0 z-10 flex-shrink-0",children:[S.jsxs("div",{className:"flex items-center gap-4",children:[S.jsxs("div",{className:"flex gap-2",children:[S.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500/80"}),S.jsx("div",{className:"w-3 h-3 rounded-full bg-yellow-500/80"}),S.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500/80"})]}),S.jsxs("div",{className:"font-mono text-xs md:text-sm flex items-center gap-2",children:[S.jsx("span",{className:"text-green-400",children:"➜"}),S.jsx("span",{className:"text-cyan-400",children:"~"}),S.jsx("span",{className:"text-white",children:"sudo whoami"}),S.jsx("span",{className:"animate-blink w-2 h-4 bg-gray-400 block"})]})]}),S.jsx("button",{onClick:t,className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white flex-shrink-0",children:S.jsx(Es,{size:20})})]}),S.jsxs("div",{className:"p-4 md:p-8 space-y-6 md:space-y-12 bg-[#0a0a0a] overflow-y-auto custom-scrollbar flex-1",children:[S.jsxs("div",{children:[S.jsxs("h3",{className:"text-lg md:text-xl font-bold mb-2 text-white",children:["I'm ajena (/ə ˈjenə/)",S.jsx("button",{onClick:r,className:"inline-flex mx-2 align-middle p-1.5 bg-white/10 rounded-full hover:bg-cyan-500/20 text-cyan-400 transition-colors flex-shrink-0",children:S.jsx(Sv,{size:16})}),S.jsx("span",{className:"block md:inline",children:", a Production Engineer based at the intersection of hardware and software."})]}),S.jsx("p",{className:"text-sm md:text-base text-gray-400 leading-relaxed",children:"My work focuses on making complex technology accessible through storytelling and interactive media. My journey in tech is fueled by curiosity, creativity, and a relentless pursuit of knowledge. I'm a passionate technologist driven by the desire to build meaningful connections and foster innovation within developer communities."})]}),S.jsxs("div",{children:[S.jsx("h4",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4",children:"Tech Stack"}),S.jsxs("div",{className:"flex flex-wrap gap-2",children:[["Python","Java","React","AWS","Docker","Kubernetes","Terraform","GitHub Actions","PostgreSQL","AI/ML"].map(l=>S.jsx("span",{className:"px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm font-medium text-gray-300",children:l},l)),S.jsx("button",{onClick:i,className:"px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs md:text-sm font-bold text-cyan-400 hover:bg-cyan-500/20 transition-colors",children:"+ View All"})]})]}),S.jsxs("div",{children:[S.jsx("h4",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-2",children:"DevRel & Sponsorships"}),S.jsx("p",{className:"text-sm md:text-base text-gray-400 leading-relaxed mb-6",children:"I partner with innovative dev tools, API platforms, and open-source projects to create technical content that drives adoption. From SDK walkthroughs to infrastructure deep-dives, I help developers build the future."}),S.jsxs("div",{className:"flex flex-col md:flex-row gap-4",children:[S.jsxs("a",{href:"mailto:collab@ajenaration.com?subject=Media%20Kit%20Request&body=Hi%20Ayana%2C%0A%0AI%27d%20like%20to%20request%20your%20media%20kit!%0A%0AThank%20you%2C",className:"flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all w-full md:w-auto text-sm",children:[S.jsx(Id,{size:18})," Download Media Kit"]}),S.jsxs("a",{href:"mailto:collab@ajenaration.com",className:"flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all w-full md:w-auto text-sm",children:[S.jsx(Ac,{size:18})," Email Me"]})]})]})]})]})]})]}):null,a2=({isOpen:o,onClose:t,terminalInput:i,setTerminalInput:r})=>o?S.jsxs("div",{className:"fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:t,children:[S.jsx("style",{children:`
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
      `}),S.jsx("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:l=>l.stopPropagation(),children:S.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[S.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a] sticky top-0 z-10",children:[S.jsxs("div",{className:"flex items-center gap-4 flex-1",children:[S.jsxs("div",{className:"flex gap-2",children:[S.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500/80"}),S.jsx("div",{className:"w-3 h-3 rounded-full bg-yellow-500/80"}),S.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500/80"})]}),S.jsxs("div",{className:"font-mono text-xs md:text-sm flex items-center gap-2 flex-1 min-w-0",children:[S.jsx("span",{className:"text-cyan-400",children:"~"}),S.jsx("span",{className:"text-white",children:"/tech-stack"}),S.jsx("span",{className:"text-gray-500",children:"$"}),S.jsx("input",{type:"text",value:i,onChange:l=>r(l.target.value),onKeyDown:l=>{l.key==="Enter"&&i.trim()==="cd .."&&(r(""),t())},className:"bg-transparent border-none outline-none text-white flex-1 focus:ring-0 placeholder:text-gray-700 min-w-0",placeholder:"type 'cd ..' to go back",autoFocus:!0})]})]}),S.jsx("div",{className:"flex items-center gap-2 flex-shrink-0 ml-2",children:S.jsxs("button",{onClick:()=>{r(""),t()},className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-400 hover:text-white transition-colors",children:[S.jsx(Uy,{size:14})," Back"]})})]}),S.jsx("div",{className:"p-6 md:p-8 space-y-8 bg-[#0a0a0a] max-h-[calc(90vh-80px)] overflow-y-auto custom-scrollbar",children:Object.entries(Tv).map(([l,c])=>S.jsxs("div",{children:[S.jsx("h3",{className:"text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4",children:l}),S.jsx("div",{className:"flex flex-wrap gap-2 md:gap-3",children:c.map(h=>S.jsx("span",{className:"px-3 md:px-4 py-1.5 md:py-2 bg-white/5 border border-white/10 rounded-lg text-xs md:text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors",children:h},h))})]},l))})]})})]}):null,r2=({isOpen:o,onClose:t})=>{const[i,r]=at.useState(!1);return o?S.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:t,children:S.jsxs("div",{className:"relative w-full max-w-5xl h-[85vh]",onClick:l=>l.stopPropagation(),children:[S.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),S.jsxs("div",{className:"bg-[#0a0a0a] w-full h-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden",children:[S.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a]",children:[S.jsxs("div",{className:"flex items-center gap-4",children:[S.jsxs("div",{className:"flex gap-2",children:[S.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500/80"}),S.jsx("div",{className:"w-3 h-3 rounded-full bg-yellow-500/80"}),S.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500/80"})]}),S.jsxs("div",{className:"font-mono text-sm flex items-center gap-2",children:[S.jsx("span",{className:"text-cyan-400",children:"~"}),S.jsx("span",{className:"text-white",children:"/resume.pdf"})]})]}),S.jsxs("div",{className:"flex items-center gap-4",children:[S.jsxs("a",{href:"/ayana-n-resume.pdf",download:!0,className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors",children:[S.jsx(Id,{size:14})," Download PDF"]}),S.jsxs("button",{onClick:()=>{navigator.clipboard.writeText("work@ajenaration.com"),r(!0),setTimeout(()=>r(!1),2e3)},className:"flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors",children:[i?S.jsx(Fy,{size:14}):S.jsx(Zy,{size:14}),i?"Copied!":"Copy Email"]}),S.jsx("button",{onClick:t,className:"p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white",children:S.jsx(Es,{size:20})})]})]}),S.jsx("div",{className:"flex-1 bg-[#1a1a1a] p-1 overflow-hidden",children:S.jsx("iframe",{src:"/ayana-n-resume.pdf",className:"w-full h-full rounded-lg bg-white",title:"Resume PDF"})})]})]})}):null},s2=({project:o,isOpen:t,onClose:i})=>!t||!o?null:S.jsxs("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:i,children:[S.jsx("style",{children:`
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
      `}),S.jsxs("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:r=>r.stopPropagation(),children:[S.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),S.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]",children:[S.jsx("button",{onClick:i,"aria-label":"Close project details",className:"absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white",children:S.jsx(Es,{size:24})}),S.jsxs("div",{className:"relative w-full h-48 overflow-hidden bg-gradient-to-b from-cyan-500/10 to-transparent flex-shrink-0",children:[S.jsx("img",{src:o.image,alt:o.title,className:"w-full h-full object-cover"}),S.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"})]}),S.jsxs("div",{className:"p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1",children:[S.jsxs("div",{children:[S.jsx("h1",{className:"text-4xl font-bold mb-4",children:o.title}),S.jsx("p",{className:"text-lg text-gray-300 leading-relaxed",children:o.description})]}),S.jsxs("div",{children:[S.jsx("h2",{className:"text-xl font-bold text-cyan-400 mb-4",children:"Technologies Used"}),S.jsx("div",{className:"flex flex-wrap gap-3",children:o.tags.map(r=>S.jsxs("span",{className:"px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors flex items-center gap-2",children:[S.jsx(dS,{size:14}),r]},r))})]}),S.jsxs("div",{className:"pt-6 border-t border-white/10",children:[S.jsx("h2",{className:"text-xl font-bold text-cyan-400 mb-4",children:"Explore Project"}),S.jsxs("div",{className:"flex flex-wrap gap-3",children:[o.link&&S.jsxs("a",{href:o.link,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all",children:[S.jsx(Hd,{size:20})," View Repository"]}),o.demoUrl&&S.jsxs("a",{href:o.demoUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all",children:[S.jsx(Fd,{size:20})," Open Interactive Demo"]}),!o.link&&!o.demoUrl&&S.jsx("p",{className:"text-gray-400",children:"No public repository or demo is available for this project."})]})]})]})]})]})]}),o2=({post:o,isOpen:t,onClose:i})=>!t||!o?null:S.jsxs("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",onClick:i,children:[S.jsx("style",{children:`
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
      `}),S.jsxs("div",{className:"relative w-full max-w-2xl max-h-[90vh]",onClick:r=>r.stopPropagation(),children:[S.jsx("div",{className:"absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"}),S.jsxs("div",{className:"bg-[#0a0a0a] w-full rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]",children:[S.jsx("button",{onClick:i,className:"absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white",children:S.jsx(Es,{size:24})}),S.jsx("div",{className:"p-8 bg-gradient-to-b from-cyan-500/10 to-transparent border-b border-white/10 flex-shrink-0",children:S.jsxs("div",{className:"space-y-4",children:[S.jsxs("div",{className:"flex flex-wrap gap-4 text-sm text-gray-400",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx(By,{size:16,className:"text-cyan-400"}),o.date]}),S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx(jy,{size:16,className:"text-cyan-400"}),o.readTime]}),S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx(gS,{size:16,className:"text-cyan-400"}),o.platform]})]}),S.jsx("h1",{className:"text-4xl font-bold leading-tight",children:o.title}),S.jsx("p",{className:"text-lg text-gray-300 leading-relaxed",children:o.excerpt})]})}),S.jsxs("div",{className:"p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1",children:[S.jsxs("section",{className:"space-y-4",children:[S.jsx("h2",{className:"text-2xl font-bold text-cyan-400",children:"Key Insights"}),S.jsxs("div",{className:"space-y-4 text-gray-300 leading-relaxed",children:[S.jsx("p",{children:"This article explores important aspects of modern development and technology trends. Whether you're a seasoned engineer or just starting your journey, there are valuable takeaways here."}),S.jsx("p",{children:"Throughout this piece, we delve into practical applications, real-world challenges, and innovative solutions that can help you stay ahead in the rapidly evolving tech landscape."}),S.jsx("p",{children:"The intersection of technology and human creativity is where the most exciting innovations happen. This article attempts to bridge that gap and provide actionable insights."})]})]}),S.jsxs("section",{className:"space-y-4",children:[S.jsx("h2",{className:"text-2xl font-bold text-cyan-400",children:"Topics Covered"}),S.jsxs("ul",{className:"space-y-3 text-gray-300",children:[S.jsxs("li",{className:"flex gap-3",children:[S.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),S.jsx("span",{children:"Understanding the fundamentals and core concepts"})]}),S.jsxs("li",{className:"flex gap-3",children:[S.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),S.jsx("span",{children:"Practical implementation strategies and best practices"})]}),S.jsxs("li",{className:"flex gap-3",children:[S.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),S.jsx("span",{children:"Real-world case studies and use cases"})]}),S.jsxs("li",{className:"flex gap-3",children:[S.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),S.jsx("span",{children:"Future trends and emerging technologies"})]}),S.jsxs("li",{className:"flex gap-3",children:[S.jsx("span",{className:"text-cyan-400 font-bold",children:"→"}),S.jsx("span",{children:"Resources and tools for further learning"})]})]})]}),S.jsxs("section",{className:"space-y-4 p-6 bg-white/5 border border-white/10 rounded-lg",children:[S.jsx("h2",{className:"text-xl font-bold text-cyan-400",children:"Main Takeaway"}),S.jsx("p",{className:"text-gray-300 leading-relaxed",children:"The key to success in technology is continuous learning and adaptation. By understanding these concepts and applying them thoughtfully to your projects, you can build more robust, scalable, and user-friendly solutions."})]}),S.jsx("div",{className:"pt-6 border-t border-white/10",children:S.jsxs("a",{href:o.url||"#",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all",children:[S.jsx(Fd,{size:20}),"Read Full Article on ",o.platform]})})]})]})]})]}),l2=()=>{const{getInitialView:o,navigateTo:t}=Pd(),[i,r]=at.useState(o()),[l,c]=at.useState(!1),[h,d]=at.useState(!1),[m,p]=at.useState(!1),[g,x]=at.useState(null),[y,b]=at.useState(null),[w,T]=at.useState("");at.useEffect(()=>{const z=()=>{r(o())};return window.addEventListener("popstate",z),()=>window.removeEventListener("popstate",z)},[o]);const M=z=>{r(z),t(z)},_=()=>{new Audio(Av).play()};return S.jsxs("div",{className:"min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-cyan-500 selection:text-white",children:[i==="atom"?S.jsx(ZA,{}):S.jsxs(S.Fragment,{children:[S.jsx("div",{className:"fixed inset-0 z-0 pointer-events-none opacity-40",children:S.jsx(Ey,{})}),S.jsxs("div",{className:"relative z-10",children:[S.jsx(MS,{currentView:i,onOpenResume:()=>p(!0)}),i==="home"&&S.jsx(DS,{onOpenAboutModal:()=>c(!0),onOpenProjectDetail:x,onOpenBlogDetail:b}),i==="about"&&S.jsx(LS,{onNavigate:M}),i==="work"&&S.jsx(zS,{onOpenProjectDetail:x,onOpenBlogDetail:b}),i==="sponsorship"&&S.jsx(OS,{onNavigate:M}),S.jsx(bS,{})]})]}),S.jsx(i2,{isOpen:l,onClose:()=>c(!1),onOpenTechStack:()=>{c(!1),d(!0)},onPlayNameAudio:_}),S.jsx(a2,{isOpen:h,onClose:()=>{d(!1),c(!0)},terminalInput:w,setTerminalInput:T}),S.jsx(r2,{isOpen:m,onClose:()=>p(!1)}),S.jsx(s2,{project:g,isOpen:!!g,onClose:()=>x(null)}),S.jsx(o2,{post:y,isOpen:!!y,onClose:()=>b(null)})]})};by.createRoot(document.getElementById("root")).render(S.jsx(vv.StrictMode,{children:S.jsx(l2,{})}));
