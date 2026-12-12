(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tc="177",qh=0,hl=1,Yh=2,wc=1,$h=2,Wn=3,pi=0,Je=1,ze=2,hi=0,Er=1,fl=2,dl=3,pl=4,Zh=5,Ui=100,jh=101,Jh=102,Kh=103,Qh=104,tf=200,ef=201,nf=202,rf=203,Pa=204,La=205,sf=206,of=207,af=208,cf=209,lf=210,uf=211,hf=212,ff=213,df=214,Da=0,Ia=1,Ua=2,Lr=3,Na=4,Fa=5,Oa=6,Ba=7,Bu=0,pf=1,mf=2,fi=0,gf=1,_f=2,vf=3,xf=4,Mf=5,yf=6,Sf=7,zu=300,Dr=301,Ir=302,za=303,ka=304,Do=306,Hi=1e3,Fi=1001,Ha=1002,rn=1003,Ef=1004,As=1005,bn=1006,ko=1007,Oi=1008,Dn=1009,ku=1010,Hu=1011,cs=1012,Ac=1013,Vi=1014,Ln=1015,zr=1016,Cc=1017,Rc=1018,ls=1020,Vu=35902,Gu=1021,Wu=1022,Tn=1023,us=1026,hs=1027,Pc=1028,Lc=1029,Xu=1030,Dc=1031,Ic=1033,ao=33776,co=33777,lo=33778,uo=33779,Va=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,$a=37496,Za=37808,ja=37809,Ja=37810,Ka=37811,Qa=37812,tc=37813,ec=37814,nc=37815,ic=37816,rc=37817,sc=37818,oc=37819,ac=37820,cc=37821,ho=36492,lc=36494,uc=36495,qu=36283,hc=36284,fc=36285,dc=36286,bf=3200,Tf=3201,Yu=0,wf=1,ci="",Oe="srgb",Ur="srgb-linear",_o="linear",ce="srgb",ji=7680,ml=519,Af=512,Cf=513,Rf=514,$u=515,Pf=516,Lf=517,Df=518,If=519,gl=35044,_l="300 es",Yn=2e3,vo=2001;class kr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vl=1234567;const is=Math.PI/180,Nr=180/Math.PI;function qi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Uc(i,t){return(i%t+t)%t}function Uf(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Nf(i,t,e){return i!==t?(e-i)/(t-i):0}function rs(i,t,e){return(1-e)*i+e*t}function Ff(i,t,e,n){return rs(i,t,1-Math.exp(-e*n))}function Of(i,t=1){return t-Math.abs(Uc(i,t*2)-t)}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hf(i,t){return i+Math.random()*(t-i)}function Vf(i){return i*(.5-Math.random())}function Gf(i){i!==void 0&&(vl=i);let t=vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wf(i){return i*is}function Xf(i){return i*Nr}function qf(i){return(i&i-1)===0&&i!==0}function Yf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $f(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zf(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Kn={DEG2RAD:is,RAD2DEG:Nr,generateUUID:qi,clamp:jt,euclideanModulo:Uc,mapLinear:Uf,inverseLerp:Nf,lerp:rs,damp:Ff,pingpong:Of,smoothstep:Bf,smootherstep:zf,randInt:kf,randFloat:Hf,randFloatSpread:Vf,seededRandom:Gf,degToRad:Wf,radToDeg:Xf,isPowerOfTwo:qf,ceilPowerOfTwo:Yf,floorPowerOfTwo:$f,setQuaternionFromProperEuler:Zf,normalize:Ge,denormalize:gr};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ss{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),b=Math.atan2(C,p*x);m=Math.sin(m*b)/C,a=Math.sin(a*b)/C}const v=a*x;if(c=c*m+f*v,l=l*m+d*v,u=u*m+g*v,h=h*m+_*v,m===1-a){const C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ho.copy(this).projectOnVector(t),this.sub(Ho)}reflect(t){return this.sub(Ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ho=new D,xl=new Ss;class qt{constructor(t,e,n,r,s,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=r[0],m=r[3],p=r[6],x=r[1],M=r[4],v=r[7],C=r[2],b=r[5],w=r[8];return s[0]=o*_+a*x+c*C,s[3]=o*m+a*M+c*b,s[6]=o*p+a*v+c*w,s[1]=l*_+u*x+h*C,s[4]=l*m+u*M+h*b,s[7]=l*p+u*v+h*w,s[2]=f*_+d*x+g*C,s[5]=f*m+d*M+g*b,s[8]=f*p+d*v+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,g=e*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(r*l-u*n)*_,t[2]=(a*n-r*o)*_,t[3]=f*_,t[4]=(u*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vo=new qt;function Zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){const i=xo("canvas");return i.style.display="block",i}const Ml={};function br(i){i in Ml||(Ml[i]=!0,console.warn(i))}function Jf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Kf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const yl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){const i={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ce&&(r.r=Zn(r.r),r.g=Zn(r.g),r.b=Zn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ci?_o:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ur]:{primaries:t,whitePoint:n,transfer:_o,toXYZ:yl,fromXYZ:Sl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:yl,fromXYZ:Sl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}const ee=td();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ji;class ed{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ji===void 0&&(Ji=xo("canvas")),Ji.width=t.width,Ji.height=t.height;const r=Ji.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Zn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nd=0;class Nc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Go(r[o].image)):s.push(Go(r[o]))}else s=Go(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ed.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let id=0;const Wo=new D;class He extends kr{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Fi,r=Fi,s=bn,o=Oi,a=Tn,c=Dn,l=He.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=qi(),this.name="",this.source=new Nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=zu;He.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,r=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(d+1)/2,C=(p+1)/2,b=(u+f)/4,w=(h+_)/4,A=(g+m)/4;return M>v&&M>C?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=b/n,s=w/n):v>C?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=b/r,s=A/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=w/s,r=A/s),this.set(n,r,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rd extends kr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new He(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Nc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends rd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ju extends He{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends He{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(s,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(t.matrixWorld),this.union(Cs)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),Rs.subVectors(this.max,Xr),Ki.subVectors(t.a,Xr),Qi.subVectors(t.b,Xr),tr.subVectors(t.c,Xr),ti.subVectors(Qi,Ki),ei.subVectors(tr,Qi),Ti.subVectors(Ki,tr);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-Ti.z,Ti.y,ti.z,0,-ti.x,ei.z,0,-ei.x,Ti.z,0,-Ti.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-Ti.y,Ti.x,0];return!Xo(e,Ki,Qi,tr,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Xo(e,Ki,Qi,tr,Rs))?!1:(Ps.crossVectors(ti,ei),e=[Ps.x,Ps.y,Ps.z],Xo(e,Ki,Qi,tr,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Bn=[new D,new D,new D,new D,new D,new D,new D,new D],Mn=new D,Cs=new Qn,Ki=new D,Qi=new D,tr=new D,ti=new D,ei=new D,Ti=new D,Xr=new D,Rs=new D,Ps=new D,wi=new D;function Xo(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){wi.fromArray(i,s);const a=r.x*Math.abs(wi.x)+r.y*Math.abs(wi.y)+r.z*Math.abs(wi.z),c=t.dot(wi),l=e.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const od=new Qn,qr=new D,qo=new D;class Hr{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);const e=qr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(qr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(qo)),this.expandByPoint(qr.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const zn=new D,Yo=new D,Ls=new D,ni=new D,$o=new D,Ds=new D,Zo=new D;class Fc{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Yo.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Yo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ls),a=ni.dot(this.direction),c=-ni.dot(Ls),l=ni.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Yo).addScaledVector(Ls,f),d}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),r=zn.dot(zn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,r,s){$o.subVectors(e,t),Ds.subVectors(n,t),Zo.crossVectors($o,Ds);let o=this.direction.dot(Zo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);const c=a*this.direction.dot(Ds.crossVectors(ni,Ds));if(c<0)return null;const l=a*this.direction.dot($o.cross(ni));if(l<0||c+l>o)return null;const u=-a*ni.dot(Zo);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,r,s,o,a,c,l,u,h,f,d,g,_,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,h,f,d,g,_,m)}set(t,e,n,r,s,o,a,c,l,u,h,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/er.setFromMatrixColumn(t,0).length(),s=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*u,d=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,_=l*h;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,_=l*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,cd)}lookAt(t,e,n){const r=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ii.crossVectors(n,Qe),ii.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ii.crossVectors(n,Qe)),ii.normalize(),Is.crossVectors(Qe,ii),r[0]=ii.x,r[4]=Is.x,r[8]=Qe.x,r[1]=ii.y,r[5]=Is.y,r[9]=Qe.y,r[2]=ii.z,r[6]=Is.z,r[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],C=n[15],b=r[0],w=r[4],A=r[8],y=r[12],S=r[1],L=r[5],F=r[9],O=r[13],H=r[2],W=r[6],I=r[10],V=r[14],U=r[3],$=r[7],z=r[11],K=r[15];return s[0]=o*b+a*S+c*H+l*U,s[4]=o*w+a*L+c*W+l*$,s[8]=o*A+a*F+c*I+l*z,s[12]=o*y+a*O+c*V+l*K,s[1]=u*b+h*S+f*H+d*U,s[5]=u*w+h*L+f*W+d*$,s[9]=u*A+h*F+f*I+d*z,s[13]=u*y+h*O+f*V+d*K,s[2]=g*b+_*S+m*H+p*U,s[6]=g*w+_*L+m*W+p*$,s[10]=g*A+_*F+m*I+p*z,s[14]=g*y+_*O+m*V+p*K,s[3]=x*b+M*S+v*H+C*U,s[7]=x*w+M*L+v*W+C*$,s[11]=x*A+M*F+v*I+C*z,s[15]=x*y+M*O+v*V+C*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+_*(+e*c*d-e*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+m*(+e*l*h-e*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-e*c*h+e*a*f+r*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=h*m*l-_*f*l+_*c*d-a*m*d-h*c*p+a*f*p,M=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,v=u*_*l-g*h*l+g*a*d-o*_*d-u*a*p+o*h*p,C=g*h*c-u*_*c-g*a*f+o*_*f+u*a*m-o*h*m,b=e*x+n*M+r*v+s*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=x*w,t[1]=(_*f*s-h*m*s-_*r*d+n*m*d+h*r*p-n*f*p)*w,t[2]=(a*m*s-_*c*s+_*r*l-n*m*l-a*r*p+n*c*p)*w,t[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*w,t[4]=M*w,t[5]=(u*m*s-g*f*s+g*r*d-e*m*d-u*r*p+e*f*p)*w,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*w,t[7]=(o*f*s-u*c*s+u*r*l-e*f*l-o*r*d+e*c*d)*w,t[8]=v*w,t[9]=(g*h*s-u*_*s-g*n*d+e*_*d+u*n*p-e*h*p)*w,t[10]=(o*_*s-g*a*s+g*n*l-e*_*l-o*n*p+e*a*p)*w,t[11]=(u*a*s-o*h*s-u*n*l+e*h*l+o*n*d-e*a*d)*w,t[12]=C*w,t[13]=(u*_*r-g*h*r+g*n*f-e*_*f-u*n*m+e*h*m)*w,t[14]=(g*a*r-o*_*r-g*n*c+e*_*c+o*n*m-e*a*m)*w,t[15]=(o*h*r-u*a*r+u*n*c-e*h*c-o*n*f+e*a*f)*w,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,g=s*h,_=o*u,m=o*h,p=a*h,x=c*l,M=c*u,v=c*h,C=n.x,b=n.y,w=n.z;return r[0]=(1-(_+p))*C,r[1]=(d+v)*C,r[2]=(g-M)*C,r[3]=0,r[4]=(d-v)*b,r[5]=(1-(f+p))*b,r[6]=(m+x)*b,r[7]=0,r[8]=(g+M)*w,r[9]=(m-x)*w,r[10]=(1-(f+_))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=er.set(r[0],r[1],r[2]).length();const o=er.set(r[4],r[5],r[6]).length(),a=er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],yn.copy(this);const l=1/s,u=1/o,h=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,e.setFromRotationMatrix(yn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Yn){const c=this.elements,l=2*s/(e-t),u=2*s/(n-r),h=(e+t)/(e-t),f=(n+r)/(n-r);let d,g;if(a===Yn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===vo)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Yn){const c=this.elements,l=1/(e-t),u=1/(n-r),h=1/(o-s),f=(e+t)*l,d=(n+r)*u;let g,_;if(a===Yn)g=(o+s)*h,_=-2*h;else if(a===vo)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const er=new D,yn=new se,ad=new D(0,0,0),cd=new D(1,1,1),ii=new D,Is=new D,Qe=new D,El=new se,bl=new Ss;class Un{constructor(t=0,e=0,n=0,r=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Ju{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ld=0;const Tl=new D,nr=new Ss,kn=new se,Us=new D,Yr=new D,ud=new D,hd=new Ss,wl=new D(1,0,0),Al=new D(0,1,0),Cl=new D(0,0,1),Rl={type:"added"},fd={type:"removed"},ir={type:"childadded",child:null},jo={type:"childremoved",child:null};class pe extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pe.DEFAULT_UP.clone();const t=new D,e=new Un,n=new Ss,r=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new se},normalMatrix:{value:new qt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Us.copy(t):Us.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Yr,Us,this.up):kn.lookAt(Us,Yr,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(kn),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fd),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}pe.DEFAULT_UP=new D(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new D,Hn=new D,Jo=new D,Vn=new D,rr=new D,sr=new D,Pl=new D,Ko=new D,Qo=new D,ta=new D,ea=new _e,na=new _e,ia=new _e;class En{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Sn.subVectors(t,e),r.cross(Sn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Sn.subVectors(r,e),Hn.subVectors(n,e),Jo.subVectors(t,e);const o=Sn.dot(Sn),a=Sn.dot(Hn),c=Sn.dot(Jo),l=Hn.dot(Hn),u=Hn.dot(Jo),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(t,e),na.fromBufferAttribute(t,n),ia.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ea,s.x),o.addScaledVector(na,s.y),o.addScaledVector(ia,s.z),o}static isFrontFacing(t,e,n,r){return Sn.subVectors(n,e),Hn.subVectors(t,e),Sn.cross(Hn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return En.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;rr.subVectors(r,n),sr.subVectors(s,n),Ko.subVectors(t,n);const c=rr.dot(Ko),l=sr.dot(Ko);if(c<=0&&l<=0)return e.copy(n);Qo.subVectors(t,r);const u=rr.dot(Qo),h=sr.dot(Qo);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(rr,o);ta.subVectors(t,s);const d=rr.dot(ta),g=sr.dot(ta);if(g>=0&&d<=g)return e.copy(s);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(sr,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Pl.subVectors(s,r),a=(h-u)/(h-u+(d-g)),e.copy(r).addScaledVector(Pl,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(rr,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ee.workingColorSpace){if(t=Uc(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ra(o,s,t+1/3),this.g=ra(o,s,t),this.b=ra(o,s,t-1/3)}return ee.colorSpaceToWorking(this,r),this}setStyle(t,e=Oe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=Ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ee.workingToColorSpace(Fe.copy(this),t),Math.round(jt(Fe.r*255,0,255))*65536+Math.round(jt(Fe.g*255,0,255))*256+Math.round(jt(Fe.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,r=Fe.g,s=Fe.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Oe){ee.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,r=Fe.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Ns);const n=rs(ri.h,Ns.h,e),r=rs(ri.s,Ns.s,e),s=rs(ri.l,Ns.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Ht;Ht.NAMES=Ku;let dd=0;class Vr extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=Er,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=La,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class on extends Vr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new D,Fs=new pt;let pd=0;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),r=Ge(r,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gl&&(t.usage=this.usage),t}}class Qu extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class th extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let md=0;const un=new se,sa=new pe,or=new D,tn=new Qn,$r=new Qn,Ae=new D;class me extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?th:Qu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return sa.lookAt(t),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(tn.min,$r.min),tn.expandByPoint(Ae),Ae.addVectors(tn.max,$r.max),tn.expandByPoint(Ae)):(tn.expandByPoint($r.min),tn.expandByPoint($r.max))}tn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ae.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ae));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ae.fromBufferAttribute(a,l),c&&(or.fromBufferAttribute(t,l),Ae.add(or)),r=Math.max(r,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new D,c[A]=new D;const l=new D,u=new D,h=new D,f=new pt,d=new pt,g=new pt,_=new D,m=new D;function p(A,y,S){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,y),g.fromBufferAttribute(s,S),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(L),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(L),a[A].add(_),a[y].add(_),a[S].add(_),c[A].add(m),c[y].add(m),c[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,y=x.length;A<y;++A){const S=x[A],L=S.start,F=S.count;for(let O=L,H=L+F;O<H;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new D,v=new D,C=new D,b=new D;function w(A){C.fromBufferAttribute(r,A),b.copy(C);const y=a[A];M.copy(y),M.sub(C.multiplyScalar(C.dot(y))).normalize(),v.crossVectors(b,y);const L=v.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,L)}for(let A=0,y=x.length;A<y;++A){const S=x[A],L=S.start,F=S.count;for(let O=L,H=L+F;O<H;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new sn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new se,Ai=new Fc,Os=new Hr,Dl=new D,Bs=new D,zs=new D,ks=new D,oa=new D,Hs=new D,Il=new D,Vs=new D;class je extends pe{constructor(t=new me,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Hs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(oa.fromBufferAttribute(h,t),o?Hs.addScaledVector(oa,u):Hs.addScaledVector(oa.sub(e),u))}e.add(Hs)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(s),Ai.copy(t.ray).recast(t.near),!(Os.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Os,Dl)===null||Ai.origin.distanceToSquared(Dl)>(t.far-t.near)**2))&&(Ll.copy(s).invert(),Ai.copy(t.ray).applyMatrix4(Ll),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,C=M;v<C;v+=3){const b=a.getX(v),w=a.getX(v+1),A=a.getX(v+2);r=Gs(this,p,t,n,l,u,h,b,w,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=Gs(this,o,t,n,l,u,h,x,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,C=M;v<C;v+=3){const b=v,w=v+1,A=v+2;r=Gs(this,p,t,n,l,u,h,b,w,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const x=m,M=m+1,v=m+2;r=Gs(this,o,t,n,l,u,h,x,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function gd(i,t,e,n,r,s,o,a){let c;if(t.side===Je?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===pi,a),c===null)return null;Vs.copy(a),Vs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Vs);return l<e.near||l>e.far?null:{distance:l,point:Vs.clone(),object:i}}function Gs(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Bs),i.getVertexPosition(c,zs),i.getVertexPosition(l,ks);const u=gd(i,t,e,n,Bs,zs,ks,Il);if(u){const h=new D;En.getBarycoord(Il,Bs,zs,ks,h),r&&(u.uv=En.getInterpolatedAttribute(r,a,c,l,h,new pt)),s&&(u.uv1=En.getInterpolatedAttribute(s,a,c,l,h,new pt)),o&&(u.normal=En.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};En.getNormal(Bs,zs,ks,f.normal),u.face=f,u.barycoord=h}return u}class Mi extends me{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function g(_,m,p,x,M,v,C,b,w,A,y){const S=v/w,L=C/A,F=v/2,O=C/2,H=b/2,W=w+1,I=A+1;let V=0,U=0;const $=new D;for(let z=0;z<I;z++){const K=z*L-O;for(let gt=0;gt<W;gt++){const at=gt*S-F;$[_]=at*x,$[m]=K*M,$[p]=H,l.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=b>0?1:-1,u.push($.x,$.y,$.z),h.push(gt/w),h.push(1-z/A),V+=1}}for(let z=0;z<A;z++)for(let K=0;K<w;K++){const gt=f+K+W*z,at=f+K+W*(z+1),X=f+(K+1)+W*(z+1),it=f+(K+1)+W*z;c.push(gt,at,it),c.push(at,X,it),U+=6}a.addGroup(d,U,y),d+=U,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=Fr(i[e]);for(const r in n)t[r]=n[r]}return t}function _d(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function eh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const nh={clone:Fr,merge:We};var vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Vr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ih extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new D,Ul=new pt,Nl=new pt;class Ze extends ih{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Nl),e.subVectors(Nl,Ul)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(is*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90,cr=1;class Md extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ze(ar,cr,t,e);r.layers=this.layers,this.add(r);const s=new Ze(ar,cr,t,e);s.layers=this.layers,this.add(s);const o=new Ze(ar,cr,t,e);o.layers=this.layers,this.add(o);const a=new Ze(ar,cr,t,e);a.layers=this.layers,this.add(a);const c=new Ze(ar,cr,t,e);c.layers=this.layers,this.add(c);const l=new Ze(ar,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rh extends He{constructor(t=[],e=Dr,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yd extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new rh(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mi(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:hi});s.uniforms.tEquirect.value=e;const o=new je(r,s),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=bn),new Md(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class Qr extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sd={type:"move"};class aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Oc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new Oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ed extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sh extends He{constructor(t=null,e=1,n=1,r,s,o,a,c,l=rn,u=rn,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fl extends sn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const lr=new se,Ol=new se,Ws=[],Bl=new Qn,bd=new se,Zr=new je,jr=new Hr;class Td extends je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,bd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Bl.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Bl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),jr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,lr),Ol.multiplyMatrices(n,lr),Zr.matrixWorld=Ol,Zr.raycast(t,Ws);for(let o=0,a=Ws.length;o<a;o++){const c=Ws[o];c.instanceId=s,c.object=this,e.push(c)}Ws.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sh(new Float32Array(r*this.count),r,this.count,Pc,Ln));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ca=new D,wd=new D,Ad=new qt;class ai{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=ca.subVectors(n,e).cross(wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ca),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ad.getNormalMatrix(t),r=this.coplanarPoint(ca).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new Hr,Xs=new D;class Bc{constructor(t=new ai,e=new ai,n=new ai,r=new ai,s=new ai,o=new ai){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],_=r[10],m=r[11],p=r[12],x=r[13],M=r[14],v=r[15];if(n[0].setComponents(c-s,f-l,m-d,v-p).normalize(),n[1].setComponents(c+s,f+l,m+d,v+p).normalize(),n[2].setComponents(c+o,f+u,m+g,v+x).normalize(),n[3].setComponents(c-o,f-u,m-g,v-x).normalize(),n[4].setComponents(c-a,f-h,m-_,v-M).normalize(),e===Yn)n[5].setComponents(c+a,f+h,m+_,v+M).normalize();else if(e===vo)n[5].setComponents(a,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Xs.x=r.normal.x>0?t.max.x:t.min.x,Xs.y=r.normal.y>0?t.max.y:t.min.y,Xs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class oh extends Vr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mo=new D,yo=new D,zl=new se,Jr=new Fc,qs=new Hr,la=new D,kl=new D;class Cd extends pe{constructor(t=new me,e=new oh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Mo.fromBufferAttribute(e,r-1),yo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Mo.distanceTo(yo);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),qs.radius+=s,t.ray.intersectsSphere(qs)===!1)return;zl.copy(r).invert(),Jr.copy(t.ray).applyMatrix4(zl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){const p=u.getX(_),x=u.getX(_+1),M=Ys(this,t,Jr,c,p,x,_);M&&e.push(M)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(d),p=Ys(this,t,Jr,c,_,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){const p=Ys(this,t,Jr,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Ys(this,t,Jr,c,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ys(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(Mo.fromBufferAttribute(a,r),yo.fromBufferAttribute(a,s),e.distanceSqToSegment(Mo,yo,la,kl)>n)return;la.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(la);if(!(l<t.near||l>t.far))return{distance:l,point:kl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Hl=new D,Vl=new D;class Rd extends Cd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Hl.fromBufferAttribute(e,r),Vl.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Hl.distanceTo(Vl);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zc extends He{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kc extends He{constructor(t,e,n=Vi,r,s,o,a=rn,c=rn,l,u=us,h=1){if(u!==us&&u!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Hc extends me{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new D,u=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Io extends me{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function x(){const v=new D,C=new D;let b=0;const w=(e-t)/n;for(let A=0;A<=s;A++){const y=[],S=A/s,L=S*(e-t)+t;for(let F=0;F<=r;F++){const O=F/r,H=O*c+a,W=Math.sin(H),I=Math.cos(H);C.x=L*W,C.y=-S*n+m,C.z=L*I,h.push(C.x,C.y,C.z),v.set(W,w,I).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-S),y.push(g++)}_.push(y)}for(let A=0;A<r;A++)for(let y=0;y<s;y++){const S=_[y][A],L=_[y+1][A],F=_[y+1][A+1],O=_[y][A+1];(t>0||y!==0)&&(u.push(S,L,O),b+=3),(e>0||y!==s-1)&&(u.push(L,F,O),b+=3)}l.addGroup(p,b,0),p+=b}function M(v){const C=g,b=new pt,w=new D;let A=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const L=g;for(let F=0;F<=r;F++){const H=F/r*c+a,W=Math.cos(H),I=Math.sin(H);w.x=y*I,w.y=m*S,w.z=y*W,h.push(w.x,w.y,w.z),f.push(0,S,0),b.x=W*.5+.5,b.y=I*.5*S+.5,d.push(b.x,b.y),g++}for(let F=0;F<r;F++){const O=C+F,H=L+F;v===!0?u.push(H,H+1,O):u.push(H+1,H,O),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vc extends me{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new D,v=new D,C=new D;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],v),d(e[b+2],C),c(M,v,C,x)}function c(x,M,v,C){const b=C+1,w=[];for(let A=0;A<=b;A++){w[A]=[];const y=x.clone().lerp(v,A/b),S=M.clone().lerp(v,A/b),L=b-A;for(let F=0;F<=L;F++)F===0&&A===b?w[A][F]=y:w[A][F]=y.clone().lerp(S,F/L)}for(let A=0;A<b;A++)for(let y=0;y<2*(b-A)-1;y++){const S=Math.floor(y/2);y%2===0?(f(w[A][S+1]),f(w[A+1][S]),f(w[A][S])):(f(w[A][S+1]),f(w[A+1][S+1]),f(w[A+1][S]))}}function l(x){const M=new D;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const x=new D;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=m(x)/2/Math.PI+.5,C=p(x)/Math.PI+.5;o.push(v,1-C)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],C=o[x+4],b=Math.max(M,v,C),w=Math.min(M,v,C);b>.9&&w<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function d(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const x=new D,M=new D,v=new D,C=new D,b=new pt,w=new pt,A=new pt;for(let y=0,S=0;y<s.length;y+=9,S+=6){x.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),b.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),C.copy(x).add(M).add(v).divideScalar(3);const L=m(C);_(b,S+0,x,L),_(w,S+2,M,L),_(A,S+4,v,L)}}function _(x,M,v,C){C<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.vertices,t.indices,t.radius,t.details)}}class Gc extends Vc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gc(t.radius,t.detail)}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new pt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,r=[],s=[],o=[],a=new D,c=new se;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(jt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(jt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wc extends Fn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pd extends Wc{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const $s=new D,ua=new Xc,ha=new Xc,fa=new Xc;class qc extends Fn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new D){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:($s.subVectors(r[0],r[1]).add(r[0]),l=$s);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:($s.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$s),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ua.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,_,m),ha.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,_,m),fa.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(ua.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ha.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),fa.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ua.calc(c),ha.calc(c),fa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gl(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Ld(i,t){const e=1-i;return e*e*t}function Dd(i,t){return 2*(1-i)*i*t}function Id(i,t){return i*i*t}function ss(i,t,e,n){return Ld(i,t)+Dd(i,e)+Id(i,n)}function Ud(i,t){const e=1-i;return e*e*e*t}function Nd(i,t){const e=1-i;return 3*e*e*i*t}function Fd(i,t){return 3*(1-i)*i*i*t}function Od(i,t){return i*i*i*t}function os(i,t,e,n,r){return Ud(i,t)+Nd(i,e)+Fd(i,n)+Od(i,r)}class ah extends Fn{constructor(t=new pt,e=new pt,n=new pt,r=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new pt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(os(t,r.x,s.x,o.x,a.x),os(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bd extends Fn{constructor(t=new D,e=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new D){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(os(t,r.x,s.x,o.x,a.x),os(t,r.y,s.y,o.y,a.y),os(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ch extends Fn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends Fn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lh extends Fn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ss(t,r.x,s.x,o.x),ss(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uh extends Fn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ss(t,r.x,s.x,o.x),ss(t,r.y,s.y,o.y),ss(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hh extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Gl(a,c.x,l.x,u.x,h.x),Gl(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new pt().fromArray(r))}return this}}var So=Object.freeze({__proto__:null,ArcCurve:Pd,CatmullRomCurve3:qc,CubicBezierCurve:ah,CubicBezierCurve3:Bd,EllipseCurve:Wc,LineCurve:ch,LineCurve3:zd,QuadraticBezierCurve:lh,QuadraticBezierCurve3:uh,SplineCurve:hh});class kd extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new So[r.type]().fromJSON(r))}return this}}class Wl extends kd{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ch(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new lh(this.currentPoint.clone(),new pt(t,e),new pt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new ah(this.currentPoint.clone(),new pt(t,e),new pt(n,r),new pt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new hh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new Wc(t,e,n,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yc extends Wl{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new Wl().fromJSON(r))}return this}}function Hd(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=fh(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=qd(i,t,s,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<r;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return fs(s,o,e,a,c,l,0),o}function fh(i,t,e,n,r){let s;if(r===ip(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Xl(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Xl(o/n|0,i[o],i[o+1],s);return s&&Or(s,s.next)&&(ps(s),s=s.next),s}function Gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Or(e,e.next)||xe(e.prev,e,e.next)===0)){if(ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fs(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Jd(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Gd(i,n,r,s):Vd(i)){t.push(c.i,i.i,l.i),ps(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Wd(Gi(i),t),fs(i,t,e,n,r,s,2)):o===2&&Xd(i,t,e,n,r,s):fs(Gi(i),t,e,n,r,s,1);break}}}function Vd(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&ts(r,a,s,c,o,l,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gd(i,t,e,n){const r=i.prev,s=i,o=i.next;if(xe(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),_=Math.max(a,c,l),m=Math.max(u,h,f),p=pc(d,g,t,e,n),x=pc(_,m,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=x;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&ts(a,u,c,h,l,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&ts(a,u,c,h,l,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&ts(a,u,c,h,l,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&ts(a,u,c,h,l,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Wd(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Or(n,r)&&ph(n,e,e.next,r)&&ds(n,r)&&ds(r,n)&&(t.push(n.i,e.i,r.i),ps(e),ps(e.next),e=i=r),e=e.next}while(e!==i);return Gi(e)}function Xd(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tp(o,a)){let c=mh(o,a);o=Gi(o,o.next),c=Gi(c,c.next),fs(o,t,e,n,r,s,0),fs(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function qd(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=fh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Qd(l))}r.sort(Yd);for(let s=0;s<r.length;s++)e=$d(r[s],e);return e}function Yd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function $d(i,t){const e=Zd(i,t);if(!e)return t;const n=mh(e,i);return Gi(n,n.next),Gi(e,e.next)}function Zd(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(Or(i,e))return e;do{if(Or(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&dh(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const h=Math.abs(r-e.y)/(n-e.x);ds(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&jd(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function jd(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function Jd(i,t,e,n){let r=i;do r.z===0&&(r.z=pc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Kd(r)}function Kd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function pc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function dh(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function ts(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&dh(i,t,e,n,r,s,o,a)}function tp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ep(i,t)&&(ds(i,t)&&ds(t,i)&&np(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||Or(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Or(i,t){return i.x===t.x&&i.y===t.y}function ph(i,t,e,n){const r=js(xe(i,t,e)),s=js(xe(i,t,n)),o=js(xe(e,n,i)),a=js(xe(e,n,t));return!!(r!==s&&o!==a||r===0&&Zs(i,e,t)||s===0&&Zs(i,n,t)||o===0&&Zs(e,i,n)||a===0&&Zs(e,t,n))}function Zs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function js(i){return i>0?1:i<0?-1:0}function ep(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ph(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ds(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function np(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mh(i,t){const e=mc(i.i,i.x,i.y),n=mc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Xl(i,t,e,n){const r=mc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ps(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ip(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class rp{static triangulate(t,e,n=2){return Hd(t,e,n)}}class xr{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return xr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];ql(t),Yl(n,t);let o=t.length;e.forEach(ql);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Yl(n,e[c]);const a=rp.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function ql(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Uo extends me{constructor(t=new Yc([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Xt(r,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:sp;let M,v=!1,C,b,w,A;p&&(M=p.getSpacedPoints(u),v=!0,f=!1,C=p.computeFrenetFrames(u,!1),b=new D,w=new D,A=new D),f||(m=0,d=0,g=0,_=0);const y=a.extractPoints(l);let S=y.shape;const L=y.holes;if(!xr.isClockWise(S)){S=S.reverse();for(let R=0,ft=L.length;R<ft;R++){const st=L[R];xr.isClockWise(st)&&(L[R]=st.reverse())}}function O(R){const st=10000000000000001e-36;let dt=R[0];for(let Q=1;Q<=R.length;Q++){const Et=Q%R.length,ct=R[Et],bt=ct.x-dt.x,Gt=ct.y-dt.y,P=bt*bt+Gt*Gt,E=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(dt.x),Math.abs(dt.y)),G=st*E*E;if(P<=G){R.splice(Et,1),Q--;continue}dt=ct}}O(S),L.forEach(O);const H=L.length,W=S;for(let R=0;R<H;R++){const ft=L[R];S=S.concat(ft)}function I(R,ft,st){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(ft,st)}const V=S.length;function U(R,ft,st){let dt,Q,Et;const ct=R.x-ft.x,bt=R.y-ft.y,Gt=st.x-R.x,P=st.y-R.y,E=ct*ct+bt*bt,G=ct*P-bt*Gt;if(Math.abs(G)>Number.EPSILON){const j=Math.sqrt(E),et=Math.sqrt(Gt*Gt+P*P),J=ft.x-bt/j,Lt=ft.y+ct/j,mt=st.x-P/et,Ct=st.y+Gt/et,Dt=((mt-J)*P-(Ct-Lt)*Gt)/(ct*P-bt*Gt);dt=J+ct*Dt-R.x,Q=Lt+bt*Dt-R.y;const nt=dt*dt+Q*Q;if(nt<=2)return new pt(dt,Q);Et=Math.sqrt(nt/2)}else{let j=!1;ct>Number.EPSILON?Gt>Number.EPSILON&&(j=!0):ct<-Number.EPSILON?Gt<-Number.EPSILON&&(j=!0):Math.sign(bt)===Math.sign(P)&&(j=!0),j?(dt=-bt,Q=ct,Et=Math.sqrt(E)):(dt=ct,Q=bt,Et=Math.sqrt(E/2))}return new pt(dt/Et,Q/Et)}const $=[];for(let R=0,ft=W.length,st=ft-1,dt=R+1;R<ft;R++,st++,dt++)st===ft&&(st=0),dt===ft&&(dt=0),$[R]=U(W[R],W[st],W[dt]);const z=[];let K,gt=$.concat();for(let R=0,ft=H;R<ft;R++){const st=L[R];K=[];for(let dt=0,Q=st.length,Et=Q-1,ct=dt+1;dt<Q;dt++,Et++,ct++)Et===Q&&(Et=0),ct===Q&&(ct=0),K[dt]=U(st[dt],st[Et],st[ct]);z.push(K),gt=gt.concat(K)}let at;if(m===0)at=xr.triangulateShape(W,L);else{const R=[],ft=[];for(let st=0;st<m;st++){const dt=st/m,Q=d*Math.cos(dt*Math.PI/2),Et=g*Math.sin(dt*Math.PI/2)+_;for(let ct=0,bt=W.length;ct<bt;ct++){const Gt=I(W[ct],$[ct],Et);It(Gt.x,Gt.y,-Q),dt===0&&R.push(Gt)}for(let ct=0,bt=H;ct<bt;ct++){const Gt=L[ct];K=z[ct];const P=[];for(let E=0,G=Gt.length;E<G;E++){const j=I(Gt[E],K[E],Et);It(j.x,j.y,-Q),dt===0&&P.push(j)}dt===0&&ft.push(P)}}at=xr.triangulateShape(R,ft)}const X=at.length,it=g+_;for(let R=0;R<V;R++){const ft=f?I(S[R],gt[R],it):S[R];v?(w.copy(C.normals[0]).multiplyScalar(ft.x),b.copy(C.binormals[0]).multiplyScalar(ft.y),A.copy(M[0]).add(w).add(b),It(A.x,A.y,A.z)):It(ft.x,ft.y,0)}for(let R=1;R<=u;R++)for(let ft=0;ft<V;ft++){const st=f?I(S[ft],gt[ft],it):S[ft];v?(w.copy(C.normals[R]).multiplyScalar(st.x),b.copy(C.binormals[R]).multiplyScalar(st.y),A.copy(M[R]).add(w).add(b),It(A.x,A.y,A.z)):It(st.x,st.y,h/u*R)}for(let R=m-1;R>=0;R--){const ft=R/m,st=d*Math.cos(ft*Math.PI/2),dt=g*Math.sin(ft*Math.PI/2)+_;for(let Q=0,Et=W.length;Q<Et;Q++){const ct=I(W[Q],$[Q],dt);It(ct.x,ct.y,h+st)}for(let Q=0,Et=L.length;Q<Et;Q++){const ct=L[Q];K=z[Q];for(let bt=0,Gt=ct.length;bt<Gt;bt++){const P=I(ct[bt],K[bt],dt);v?It(P.x,P.y+M[u-1].y,M[u-1].x+st):It(P.x,P.y,h+st)}}}ht(),rt();function ht(){const R=r.length/3;if(f){let ft=0,st=V*ft;for(let dt=0;dt<X;dt++){const Q=at[dt];St(Q[2]+st,Q[1]+st,Q[0]+st)}ft=u+m*2,st=V*ft;for(let dt=0;dt<X;dt++){const Q=at[dt];St(Q[0]+st,Q[1]+st,Q[2]+st)}}else{for(let ft=0;ft<X;ft++){const st=at[ft];St(st[2],st[1],st[0])}for(let ft=0;ft<X;ft++){const st=at[ft];St(st[0]+V*u,st[1]+V*u,st[2]+V*u)}}n.addGroup(R,r.length/3-R,0)}function rt(){const R=r.length/3;let ft=0;yt(W,ft),ft+=W.length;for(let st=0,dt=L.length;st<dt;st++){const Q=L[st];yt(Q,ft),ft+=Q.length}n.addGroup(R,r.length/3-R,1)}function yt(R,ft){let st=R.length;for(;--st>=0;){const dt=st;let Q=st-1;Q<0&&(Q=R.length-1);for(let Et=0,ct=u+m*2;Et<ct;Et++){const bt=V*Et,Gt=V*(Et+1),P=ft+dt+bt,E=ft+Q+bt,G=ft+Q+Gt,j=ft+dt+Gt;$t(P,E,G,j)}}}function It(R,ft,st){c.push(R),c.push(ft),c.push(st)}function St(R,ft,st){Jt(R),Jt(ft),Jt(st);const dt=r.length/3,Q=x.generateTopUV(n,r,dt-3,dt-2,dt-1);Vt(Q[0]),Vt(Q[1]),Vt(Q[2])}function $t(R,ft,st,dt){Jt(R),Jt(ft),Jt(dt),Jt(ft),Jt(st),Jt(dt);const Q=r.length/3,Et=x.generateSideWallUV(n,r,Q-6,Q-3,Q-2,Q-1);Vt(Et[0]),Vt(Et[1]),Vt(Et[3]),Vt(Et[1]),Vt(Et[2]),Vt(Et[3])}function Jt(R){r.push(c[R*3+0]),r.push(c[R*3+1]),r.push(c[R*3+2])}function Vt(R){s.push(R.x),s.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return op(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new So[r.type]().fromJSON(r)),new Uo(n,t.options)}}const sp={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new pt(s,o),new pt(a,c),new pt(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new pt(o,1-c),new pt(l,1-h),new pt(f,1-g),new pt(_,1-p)]:[new pt(a,1-c),new pt(u,1-h),new pt(d,1-g),new pt(m,1-p)]}};function op(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class mi extends me{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const x=p*f-o;for(let M=0;M<l;M++){const v=M*h-s;g.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const M=x+l*p,v=x+l*(p+1),C=x+1+l*(p+1),b=x+1+l*p;d.push(M,v,b),d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.width,t.height,t.widthSegments,t.heightSegments)}}class ms extends me{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new D,f=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const b=C/e;h.x=-t*Math.cos(r+b*s)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(r+b*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(b+v,1-M),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=u[p][x+1],v=u[p][x],C=u[p+1][x],b=u[p+1][x+1];(p!==0||o>0)&&d.push(M,v,b),(p!==n-1||c<Math.PI)&&d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $c extends me{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const _=g/r*s,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const _=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,x=(r+1)*d+g;o.push(_,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class No extends me{constructor(t=new uh(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new pt;let u=new D;const h=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function _(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),x(),p()}function m(M){u=t.getPointAt(M/e,u);const v=o.normals[M],C=o.binormals[M];for(let b=0;b<=r;b++){const w=b/r*Math.PI*2,A=Math.sin(w),y=-Math.cos(w);c.x=y*v.x+A*C.x,c.y=y*v.y+A*C.y,c.z=y*v.z+A*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=r;v++){const C=(r+1)*(M-1)+(v-1),b=(r+1)*M+(v-1),w=(r+1)*M+v,A=(r+1)*(M-1)+v;g.push(C,b,A),g.push(b,w,A)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=r;v++)l.x=M/e,l.y=v/r,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new No(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Yi extends Vr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ap extends Vr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cp extends Vr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zc extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class lp extends Zc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const da=new se,$l=new D,Zl=new D;class gh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;$l.setFromMatrixPosition(t.matrixWorld),e.position.copy($l),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class up extends gh{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Nr*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class jl extends Zc{constructor(t,e,n=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new up}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jc extends ih{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class hp extends gh{constructor(){super(new jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _h extends Zc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new hp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fp extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Jl(i,t,e,n){const r=dp(n);switch(e){case Gu:return i*t;case Pc:return i*t/r.components*r.byteLength;case Lc:return i*t/r.components*r.byteLength;case Xu:return i*t*2/r.components*r.byteLength;case Dc:return i*t*2/r.components*r.byteLength;case Wu:return i*t*3/r.components*r.byteLength;case Tn:return i*t*4/r.components*r.byteLength;case Ic:return i*t*4/r.components*r.byteLength;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Va:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ho:case lc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qu:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dp(i){switch(i){case Dn:case ku:return{byteLength:1,components:1};case cs:case Hu:case zr:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case Vi:case Ac:case Ln:return{byteLength:4,components:1};case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function pp(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,H0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:_p,alphamap_pars_fragment:vp,alphatest_fragment:xp,alphatest_pars_fragment:Mp,aomap_fragment:yp,aomap_pars_fragment:Sp,batching_pars_vertex:Ep,batching_vertex:bp,begin_vertex:Tp,beginnormal_vertex:wp,bsdfs:Ap,iridescence_fragment:Cp,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Ip,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:Bp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Zp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:am,envmap_vertex:Jp,fog_vertex:Kp,fog_pars_vertex:Qp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:rm,lights_lambert_pars_fragment:sm,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:lm,lights_phong_fragment:um,lights_phong_pars_fragment:hm,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:Mm,map_fragment:ym,map_pars_fragment:Sm,map_particle_fragment:Em,map_particle_pars_fragment:bm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Am,morphcolor_vertex:Cm,morphnormal_vertex:Rm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Im,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:Qm,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:r0,specularmap_pars_fragment:s0,tonemapping_fragment:o0,tonemapping_pars_fragment:a0,transmission_fragment:c0,transmission_pars_fragment:l0,uv_pars_fragment:u0,uv_pars_vertex:h0,uv_vertex:f0,worldpos_vertex:d0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:_0,cube_vert:v0,cube_frag:x0,depth_vert:M0,depth_frag:y0,distanceRGBA_vert:S0,distanceRGBA_frag:E0,equirect_vert:b0,equirect_frag:T0,linedashed_vert:w0,linedashed_frag:A0,meshbasic_vert:C0,meshbasic_frag:R0,meshlambert_vert:P0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:I0,meshnormal_vert:U0,meshnormal_frag:N0,meshphong_vert:F0,meshphong_frag:O0,meshphysical_vert:B0,meshphysical_frag:z0,meshtoon_vert:k0,meshtoon_frag:H0,points_vert:V0,points_frag:G0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},vt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Rn={basic:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:We([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:We([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:We([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:We([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:We([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:We([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:We([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:We([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:We([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:We([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:We([vt.lights,vt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Rn.physical={uniforms:We([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Js={r:0,b:0,g:0},Ri=new Un,$0=new se;function Z0(i,t,e,n,r,s,o){const a=new Ht(0);let c=s===!0?0:1,l,u,h=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const C=g(M);C===null?p(a,c):C&&C.isColor&&(p(C,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const C=g(v);C&&(C.isCubeTexture||C.mapping===Do)?(u===void 0&&(u=new je(new Mi(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Fr(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ri.copy(v.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(Ri)),u.material.toneMapped=ee.getTransfer(C.colorSpace)!==ce,(h!==C||f!==C.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new je(new mi(2,2),new Nn({name:"BackgroundMaterial",uniforms:Fr(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(C.colorSpace)!==ce,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=C,f=C.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Js,eh(i)),n.buffers.color.setClear(Js.r,Js.g,Js.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:x}}function j0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(S,L,F,O,H){let W=!1;const I=h(O,F,L);s!==I&&(s=I,l(s.object)),W=d(S,O,F,H),W&&g(S,O,F,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(S,L,F,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,L,F){const O=F.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let W=H[L.id];W===void 0&&(W={},H[L.id]=W);let I=W[O];return I===void 0&&(I=f(c()),W[O]=I),I}function f(S){const L=[],F=[],O=[];for(let H=0;H<e;H++)L[H]=0,F[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:O,object:S,attributes:{},index:null}}function d(S,L,F,O){const H=s.attributes,W=L.attributes;let I=0;const V=F.getAttributes();for(const U in V)if(V[U].location>=0){const z=H[U];let K=W[U];if(K===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),z===void 0||z.attribute!==K||K&&z.data!==K.data)return!0;I++}return s.attributesNum!==I||s.index!==O}function g(S,L,F,O){const H={},W=L.attributes;let I=0;const V=F.getAttributes();for(const U in V)if(V[U].location>=0){let z=W[U];z===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(z=S.instanceColor));const K={};K.attribute=z,z&&z.data&&(K.data=z.data),H[U]=K,I++}s.attributes=H,s.attributesNum=I,s.index=O}function _(){const S=s.newAttributes;for(let L=0,F=S.length;L<F;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const F=s.newAttributes,O=s.enabledAttributes,H=s.attributeDivisors;F[S]=1,O[S]===0&&(i.enableVertexAttribArray(S),O[S]=1),H[S]!==L&&(i.vertexAttribDivisor(S,L),H[S]=L)}function x(){const S=s.newAttributes,L=s.enabledAttributes;for(let F=0,O=L.length;F<O;F++)L[F]!==S[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function M(S,L,F,O,H,W,I){I===!0?i.vertexAttribIPointer(S,L,F,H,W):i.vertexAttribPointer(S,L,F,O,H,W)}function v(S,L,F,O){_();const H=O.attributes,W=F.getAttributes(),I=L.defaultAttributeValues;for(const V in W){const U=W[V];if(U.location>=0){let $=H[V];if($===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const z=$.normalized,K=$.itemSize,gt=t.get($);if(gt===void 0)continue;const at=gt.buffer,X=gt.type,it=gt.bytesPerElement,ht=X===i.INT||X===i.UNSIGNED_INT||$.gpuType===Ac;if($.isInterleavedBufferAttribute){const rt=$.data,yt=rt.stride,It=$.offset;if(rt.isInstancedInterleavedBuffer){for(let St=0;St<U.locationSize;St++)p(U.location+St,rt.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let St=0;St<U.locationSize;St++)m(U.location+St);i.bindBuffer(i.ARRAY_BUFFER,at);for(let St=0;St<U.locationSize;St++)M(U.location+St,K/U.locationSize,X,z,yt*it,(It+K/U.locationSize*St)*it,ht)}else{if($.isInstancedBufferAttribute){for(let rt=0;rt<U.locationSize;rt++)p(U.location+rt,$.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let rt=0;rt<U.locationSize;rt++)m(U.location+rt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let rt=0;rt<U.locationSize;rt++)M(U.location+rt,K/U.locationSize,X,z,K*it,K/U.locationSize*rt*it,ht)}}else if(I!==void 0){const z=I[V];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(U.location,z);break;case 3:i.vertexAttrib3fv(U.location,z);break;case 4:i.vertexAttrib4fv(U.location,z);break;default:i.vertexAttrib1fv(U.location,z)}}}}x()}function C(){A();for(const S in n){const L=n[S];for(const F in L){const O=L[F];for(const H in O)u(O[H].object),delete O[H];delete L[F]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const F in L){const O=L[F];for(const H in O)u(O[H].object),delete O[H];delete L[F]}delete n[S.id]}function w(S){for(const L in n){const F=n[L];if(F[S.id]===void 0)continue;const O=F[S.id];for(const H in O)u(O[H].object),delete O[H];delete F[S.id]}}function A(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function J0(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function K0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Tn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const A=w===zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Dn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ln&&!A)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function Q0(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new ai,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const x=s?0:n,M=x*4;let v=p.clippingState||null;c.value=v,v=u(g,f,M,d);for(let C=0;C!==M;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function tg(i){let t=new WeakMap;function e(o,a){return a===za?o.mapping=Dr:a===ka&&(o.mapping=Ir),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===za||a===ka)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new yd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Mr=4,Kl=[.125,.215,.35,.446,.526,.582],Ni=20,pa=new jc,Ql=new Ht;let ma=null,ga=0,_a=0,va=!1;const Di=(1+Math.sqrt(5))/2,ur=1/Di,tu=[new D(-Di,ur,0),new D(Di,ur,0),new D(-ur,0,Di),new D(ur,0,Di),new D(0,Di,-ur),new D(0,Di,ur),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],eg=new D;class eu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=eg}=s;ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ma,ga,_a),this._renderer.xr.enabled=va,t.scissorTest=!1,Ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Dr||t.mapping===Ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:zr,format:Tn,colorSpace:Ur,depthBuffer:!1},r=nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(s)),this._blurMaterial=ig(s,t,e)}return r}_compileMaterial(t){const e=new je(this._lodPlanes[0],t);this._renderer.compile(e,pa)}_sceneToCubeUV(t,e,n,r,s){const c=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ql),h.toneMapping=fi,h.autoClear=!1;const g=new on({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),_=new je(new Mi,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Ql),m=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[x],s.y,s.z)):M===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[x]));const v=this._cubeSize;Ks(r,M*v,x>2?v:0,v,v),h.setRenderTarget(r),m&&h.render(_,c),h.render(t,c)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Dr||t.mapping===Ir;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Ks(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,pa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=tu[(r-s-1)%tu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new je(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Ni;m>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);const p=[];let x=0;for(let w=0;w<Ni;++w){const A=w/_,y=Math.exp(-A*A/2);p.push(y),w===0?x+=y:w<m&&(x+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const v=this._sizeLods[r],C=3*v*(r>M-Mr?r-M+Mr:0),b=4*(this._cubeSize-v);Ks(e,C,b,3*v,2*v),c.setRenderTarget(e),c.render(h,pa)}}function ng(i){const t=[],e=[],n=[];let r=i;const s=i-Mr+1+Kl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Mr?c=Kl[o-i+Mr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){const w=b%3*2/3-1,A=b>2?0:-1,y=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];x.set(y,_*g*b),M.set(f,m*g*b);const S=[b,b,b,b,b,b];v.set(S,p*g*b)}const C=new me;C.setAttribute("position",new sn(x,_)),C.setAttribute("uv",new sn(M,m)),C.setAttribute("faceIndex",new sn(v,p)),t.push(C),r>Mr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nu(i,t,e){const n=new In(i,t,e);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ks(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function ig(i,t,e){const n=new Float32Array(Ni),r=new D(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function iu(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ru(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Jc(){return`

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
	`}function rg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===za||c===ka,u=c===Dr||c===Ir;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new eu(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new eu(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function og(i,t,e,n){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){const C=x[M+0],b=x[M+1],w=x[M+2];f.push(C,b,b,w,w,C)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const C=M+0,b=M+1,w=M+2;f.push(C,b,b,w,w,C)}}else return;const m=new(Zu(f)?th:Qu)(f,1);m.version=_;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function ag(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function cg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function lg(i,t,e){const n=new WeakMap,r=new _e;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const b=new Float32Array(v*C*4*h),w=new ju(b,v,C,h);w.type=Ln,w.needsUpdate=!0;const A=M*4;for(let S=0;S<h;S++){const L=m[S],F=p[S],O=x[S],H=v*C*4*S;for(let W=0;W<L.count;W++){const I=W*A;d===!0&&(r.fromBufferAttribute(L,W),b[H+I+0]=r.x,b[H+I+1]=r.y,b[H+I+2]=r.z,b[H+I+3]=0),g===!0&&(r.fromBufferAttribute(F,W),b[H+I+4]=r.x,b[H+I+5]=r.y,b[H+I+6]=r.z,b[H+I+7]=0),_===!0&&(r.fromBufferAttribute(O,W),b[H+I+8]=r.x,b[H+I+9]=r.y,b[H+I+10]=r.z,b[H+I+11]=O.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new pt(v,C)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function ug(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const xh=new He,su=new kc(1,1),Mh=new ju,yh=new sd,Sh=new rh,ou=[],au=[],cu=new Float32Array(16),lu=new Float32Array(9),uu=new Float32Array(4);function Gr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=ou[r];if(s===void 0&&(s=new Float32Array(r),ou[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fo(i,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),we(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;lu.set(n),i.uniformMatrix3fv(this.addr,!1,lu),we(e,n)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;cu.set(n),i.uniformMatrix4fv(this.addr,!1,cu),we(e,n)}}function vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function Sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function wg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(su.compareFunction=$u,s=su):s=xh,e.setTexture2D(t||s,r)}function Ag(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||yh,r)}function Cg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Sh,r)}function Rg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Mh,r)}function Pg(i){switch(i){case 5126:return hg;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return Mg;case 35669:case 35673:return yg;case 5125:return Sg;case 36294:return Eg;case 36295:return bg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Lg(i,t){i.uniform1fv(this.addr,t)}function Dg(i,t){const e=Gr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ig(i,t){const e=Gr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){const e=Gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ng(i,t){const e=Gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){const e=Gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Og(i,t){const e=Gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bg(i,t){i.uniform1iv(this.addr,t)}function zg(i,t){i.uniform2iv(this.addr,t)}function kg(i,t){i.uniform3iv(this.addr,t)}function Hg(i,t){i.uniform4iv(this.addr,t)}function Vg(i,t){i.uniform1uiv(this.addr,t)}function Gg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function qg(i,t,e){const n=this.cache,r=t.length,s=Fo(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||xh,s[o])}function Yg(i,t,e){const n=this.cache,r=t.length,s=Fo(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||yh,s[o])}function $g(i,t,e){const n=this.cache,r=t.length,s=Fo(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Sh,s[o])}function Zg(i,t,e){const n=this.cache,r=t.length,s=Fo(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Mh,s[o])}function jg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ig;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Zg}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class Kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function hu(i,t){i.seq.push(t),i.map[t.id]=t}function t_(i,t,e){const n=i.name,r=n.length;for(xa.lastIndex=0;;){const s=xa.exec(n),o=xa.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){hu(e,l===void 0?new Jg(a,i,t):new Kg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Qg(a),hu(e,h)),e=h}}}class fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);t_(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function fu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const e_=37297;let n_=0;function i_(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const du=new qt;function r_(i){ee._getMatrix(du,ee.workingColorSpace,i);const t=`mat3( ${du.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case _o:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+i_(i.getShaderSource(t),o)}else return r}function s_(i,t){const e=r_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o_(i,t){let e;switch(t){case gf:e="Linear";break;case _f:e="Reinhard";break;case vf:e="Cineon";break;case xf:e="ACESFilmic";break;case yf:e="AgX";break;case Sf:e="Neutral";break;case Mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qs=new D;function a_(){ee.getLuminanceCoefficients(Qs);const i=Qs.x.toFixed(4),t=Qs.y.toFixed(4),e=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function l_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function es(i){return i!==""}function mu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(h_,d_)}const f_=new Map;function d_(i,t){let e=Yt[t];if(e===void 0){const n=f_.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}const p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(i){return i.replace(p_,m_)}function m_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function g_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function __(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Dr:case Ir:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ir:t="ENVMAP_MODE_REFRACTION";break}return t}function x_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bu:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case mf:t="ENVMAP_BLENDING_ADD";break}return t}function M_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y_(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=g_(e),l=__(e),u=v_(e),h=x_(e),f=M_(e),d=c_(e),g=l_(s),_=r.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(es).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(es).join(`
`),p.length>0&&(p+=`
`)):(m=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),p=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==fi?o_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),a_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),o=gc(o),o=mu(o,e),o=gu(o,e),a=gc(a),a=mu(a,e),a=gu(a,e),o=_u(o),a=_u(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+o,v=x+p+a,C=fu(r,r.VERTEX_SHADER,M),b=fu(r,r.FRAGMENT_SHADER,v);r.attachShader(_,C),r.attachShader(_,b),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(L){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(_).trim(),O=r.getShaderInfoLog(C).trim(),H=r.getShaderInfoLog(b).trim();let W=!0,I=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,C,b);else{const V=pu(r,C,"vertex"),U=pu(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+V+`
`+U)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||H==="")&&(I=!1);I&&(L.diagnostics={runnable:W,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(C),r.deleteShader(b),A=new fo(r,_),y=u_(r,_)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,e_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=b,this}let S_=0;class E_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new b_(t),e.set(t,n)),n}}class b_{constructor(t){this.id=S_++,this.code=t,this.usedTimes=0}}function T_(i,t,e,n,r,s,o){const a=new Ju,c=new E_,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,L,F,O){const H=F.fog,W=O.geometry,I=y.isMeshStandardMaterial?F.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||I),U=V&&V.mapping===Do?V.image.height:null,$=g[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const z=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,K=z!==void 0?z.length:0;let gt=0;W.morphAttributes.position!==void 0&&(gt=1),W.morphAttributes.normal!==void 0&&(gt=2),W.morphAttributes.color!==void 0&&(gt=3);let at,X,it,ht;if($){const oe=Rn[$];at=oe.vertexShader,X=oe.fragmentShader}else at=y.vertexShader,X=y.fragmentShader,c.update(y),it=c.getVertexShaderID(y),ht=c.getFragmentShaderID(y);const rt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),It=O.isInstancedMesh===!0,St=O.isBatchedMesh===!0,$t=!!y.map,Jt=!!y.matcap,Vt=!!V,R=!!y.aoMap,ft=!!y.lightMap,st=!!y.bumpMap,dt=!!y.normalMap,Q=!!y.displacementMap,Et=!!y.emissiveMap,ct=!!y.metalnessMap,bt=!!y.roughnessMap,Gt=y.anisotropy>0,P=y.clearcoat>0,E=y.dispersion>0,G=y.iridescence>0,j=y.sheen>0,et=y.transmission>0,J=Gt&&!!y.anisotropyMap,Lt=P&&!!y.clearcoatMap,mt=P&&!!y.clearcoatNormalMap,Ct=P&&!!y.clearcoatRoughnessMap,Dt=G&&!!y.iridescenceMap,nt=G&&!!y.iridescenceThicknessMap,Tt=j&&!!y.sheenColorMap,Ot=j&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,_t=!!y.specularColorMap,kt=!!y.specularIntensityMap,N=et&&!!y.transmissionMap,xt=et&&!!y.thicknessMap,ot=!!y.gradientMap,At=!!y.alphaMap,lt=y.alphaTest>0,tt=!!y.alphaHash,Rt=!!y.extensions;let Wt=fi;y.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Wt=i.toneMapping);const fe={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:X,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:St,batchingColor:St&&O._colorsTexture!==null,instancing:It,instancingColor:It&&O.instanceColor!==null,instancingMorph:It&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ur,alphaToCoverage:!!y.alphaToCoverage,map:$t,matcap:Jt,envMap:Vt,envMapMode:Vt&&V.mapping,envMapCubeUVHeight:U,aoMap:R,lightMap:ft,bumpMap:st,normalMap:dt,displacementMap:f&&Q,emissiveMap:Et,normalMapObjectSpace:dt&&y.normalMapType===wf,normalMapTangentSpace:dt&&y.normalMapType===Yu,metalnessMap:ct,roughnessMap:bt,anisotropy:Gt,anisotropyMap:J,clearcoat:P,clearcoatMap:Lt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ct,dispersion:E,iridescence:G,iridescenceMap:Dt,iridescenceThicknessMap:nt,sheen:j,sheenColorMap:Tt,sheenRoughnessMap:Ot,specularMap:Ft,specularColorMap:_t,specularIntensityMap:kt,transmission:et,transmissionMap:N,thicknessMap:xt,gradientMap:ot,opaque:y.transparent===!1&&y.blending===Er&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:lt,alphaHash:tt,combine:y.combine,mapUv:$t&&_(y.map.channel),aoMapUv:R&&_(y.aoMap.channel),lightMapUv:ft&&_(y.lightMap.channel),bumpMapUv:st&&_(y.bumpMap.channel),normalMapUv:dt&&_(y.normalMap.channel),displacementMapUv:Q&&_(y.displacementMap.channel),emissiveMapUv:Et&&_(y.emissiveMap.channel),metalnessMapUv:ct&&_(y.metalnessMap.channel),roughnessMapUv:bt&&_(y.roughnessMap.channel),anisotropyMapUv:J&&_(y.anisotropyMap.channel),clearcoatMapUv:Lt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:mt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&_(y.sheenRoughnessMap.channel),specularMapUv:Ft&&_(y.specularMap.channel),specularColorMapUv:_t&&_(y.specularColorMap.channel),specularIntensityMapUv:kt&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:xt&&_(y.thicknessMap.channel),alphaMapUv:At&&_(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(dt||Gt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&($t||At),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:$t&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===ce,decodeVideoTextureEmissive:Et&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ze,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Rt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&y.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=g[y.type];let L;if(S){const F=Rn[S];L=nh.clone(F.uniforms)}else L=y.uniforms;return L}function C(y,S){let L;for(let F=0,O=u.length;F<O;F++){const H=u[F];if(H.cacheKey===S){L=H,++L.usedTimes;break}}return L===void 0&&(L=new y_(i,S,y,s),u.push(L)),L}function b(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function w(y){c.remove(y)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:A}}function w_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function A_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mu(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||A_),n.length>1&&n.sort(f||xu),r.length>1&&r.sort(f||xu)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function C_(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Mu,i.set(n,[o])):r>=s.length?(o=new Mu,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ht};break;case"SpotLight":e={position:new D,direction:new D,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function P_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let L_=0;function D_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I_(i){const t=new R_,e=P_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const r=new D,s=new se,o=new se;function a(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,x=0,M=0,v=0,C=0,b=0,w=0;l.sort(D_);for(let y=0,S=l.length;y<S;y++){const L=l[y],F=L.color,O=L.intensity,H=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*O,h+=F.g*O,f+=F.b*O;else if(L.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(L.sh.coefficients[I],O);w++}else if(L.isDirectionalLight){const I=t.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const V=L.shadow,U=e.get(L);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=L.shadow.matrix,x++}n.directional[d]=I,d++}else if(L.isSpotLight){const I=t.get(L);I.position.setFromMatrixPosition(L.matrixWorld),I.color.copy(F).multiplyScalar(O),I.distance=H,I.coneCos=Math.cos(L.angle),I.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),I.decay=L.decay,n.spot[_]=I;const V=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,V.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[_]=V.matrix,L.castShadow){const U=e.get(L);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=W,v++}_++}else if(L.isRectAreaLight){const I=t.get(L);I.color.copy(F).multiplyScalar(O),I.halfWidth.set(L.width*.5,0,0),I.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=I,m++}else if(L.isPointLight){const I=t.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),I.distance=L.distance,I.decay=L.decay,L.castShadow){const V=L.shadow,U=e.get(L);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=I,g++}else if(L.isHemisphereLight){const I=t.get(L);I.skyColor.copy(L.color).multiplyScalar(O),I.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[p]=I,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==C||A.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,A.directionalLength=d,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=C,A.numLightProbes=w,n.version=L_++)}function c(l,u){let h=0,f=0,d=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const M=l[p];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function yu(i){const t=new I_(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function U_(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new yu(i),t.set(r,[a])):s>=o.length?(a=new yu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`;function O_(i,t,e){let n=new Bc;const r=new pt,s=new pt,o=new _e,a=new ap({depthPacking:Tf}),c=new cp,l={},u=e.maxTextureSize,h={[pi]:Je,[Je]:pi,[ze]:ze},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:N_,fragmentShader:F_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new me;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new je(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let p=this.type;this.render=function(b,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=p!==Wn&&this.type===Wn,H=p===Wn&&this.type!==Wn;for(let W=0,I=b.length;W<I;W++){const V=b[W],U=V.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const $=U.getFrameExtents();if(r.multiply($),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,U.mapSize.y=s.y)),U.map===null||O===!0||H===!0){const K=this.type!==Wn?{minFilter:rn,magFilter:rn}:{};U.map!==null&&U.map.dispose(),U.map=new In(r.x,r.y,K),U.map.texture.name=V.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const z=U.getViewportCount();for(let K=0;K<z;K++){const gt=U.getViewport(K);o.set(s.x*gt.x,s.y*gt.y,s.x*gt.z,s.y*gt.w),F.viewport(o),U.updateMatrices(V,K),n=U.getFrustum(),v(w,A,U.camera,V,this.type)}U.isPointLightShadow!==!0&&this.type===Wn&&x(U,A),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,L)};function x(b,w){const A=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new In(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,A,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,A,d,_,null)}function M(b,w,A,y){let S=null;const L=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)S=L;else if(S=A.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const F=S.uuid,O=w.uuid;let H=l[F];H===void 0&&(H={},l[F]=H);let W=H[O];W===void 0&&(W=S.clone(),H[O]=W,w.addEventListener("dispose",C)),S=W}if(S.visible=w.visible,S.wireframe=w.wireframe,y===Wn?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=i.properties.get(S);F.light=A}return S}function v(b,w,A,y,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Wn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const O=t.update(b),H=b.material;if(Array.isArray(H)){const W=O.groups;for(let I=0,V=W.length;I<V;I++){const U=W[I],$=H[U.materialIndex];if($&&$.visible){const z=M(b,$,y,S);b.onBeforeShadow(i,b,w,A,O,z,U),i.renderBufferDirect(A,null,O,z,b,U),b.onAfterShadow(i,b,w,A,O,z,U)}}}else if(H.visible){const W=M(b,H,y,S);b.onBeforeShadow(i,b,w,A,O,W,null),i.renderBufferDirect(A,null,O,W,b,null),b.onAfterShadow(i,b,w,A,O,W,null)}}const F=b.children;for(let O=0,H=F.length;O<H;O++)v(F[O],w,A,y,S)}function C(b){b.target.removeEventListener("dispose",C);for(const A in l){const y=l[A],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const B_={[Da]:Ia,[Ua]:Oa,[Na]:Ba,[Lr]:Fa,[Ia]:Da,[Oa]:Ua,[Ba]:Na,[Fa]:Lr};function z_(i,t){function e(){let N=!1;const xt=new _e;let ot=null;const At=new _e(0,0,0,0);return{setMask:function(lt){ot!==lt&&!N&&(i.colorMask(lt,lt,lt,lt),ot=lt)},setLocked:function(lt){N=lt},setClear:function(lt,tt,Rt,Wt,fe){fe===!0&&(lt*=Wt,tt*=Wt,Rt*=Wt),xt.set(lt,tt,Rt,Wt),At.equals(xt)===!1&&(i.clearColor(lt,tt,Rt,Wt),At.copy(xt))},reset:function(){N=!1,ot=null,At.set(-1,0,0,0)}}}function n(){let N=!1,xt=!1,ot=null,At=null,lt=null;return{setReversed:function(tt){if(xt!==tt){const Rt=t.get("EXT_clip_control");tt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),xt=tt;const Wt=lt;lt=null,this.setClear(Wt)}},getReversed:function(){return xt},setTest:function(tt){tt?rt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(tt){ot!==tt&&!N&&(i.depthMask(tt),ot=tt)},setFunc:function(tt){if(xt&&(tt=B_[tt]),At!==tt){switch(tt){case Da:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=tt}},setLocked:function(tt){N=tt},setClear:function(tt){lt!==tt&&(xt&&(tt=1-tt),i.clearDepth(tt),lt=tt)},reset:function(){N=!1,ot=null,At=null,lt=null,xt=!1}}}function r(){let N=!1,xt=null,ot=null,At=null,lt=null,tt=null,Rt=null,Wt=null,fe=null;return{setTest:function(oe){N||(oe?rt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(oe){xt!==oe&&!N&&(i.stencilMask(oe),xt=oe)},setFunc:function(oe,vn,On){(ot!==oe||At!==vn||lt!==On)&&(i.stencilFunc(oe,vn,On),ot=oe,At=vn,lt=On)},setOp:function(oe,vn,On){(tt!==oe||Rt!==vn||Wt!==On)&&(i.stencilOp(oe,vn,On),tt=oe,Rt=vn,Wt=On)},setLocked:function(oe){N=oe},setClear:function(oe){fe!==oe&&(i.clearStencil(oe),fe=oe)},reset:function(){N=!1,xt=null,ot=null,At=null,lt=null,tt=null,Rt=null,Wt=null,fe=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,C=null,b=null,w=new Ht(0,0,0),A=0,y=!1,S=null,L=null,F=null,O=null,H=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,V=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=V>=2);let $=null,z={};const K=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),at=new _e().fromArray(K),X=new _e().fromArray(gt);function it(N,xt,ot,At){const lt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(N,tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<ot;Rt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(xt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return tt}const ht={};ht[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Lr),st(!1),dt(hl),rt(i.CULL_FACE),R(hi);function rt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function yt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function It(N,xt){return h[N]!==xt?(i.bindFramebuffer(N,xt),h[N]=xt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function St(N,xt){let ot=d,At=!1;if(N){ot=f.get(xt),ot===void 0&&(ot=[],f.set(xt,ot));const lt=N.textures;if(ot.length!==lt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Rt=lt.length;tt<Rt;tt++)ot[tt]=i.COLOR_ATTACHMENT0+tt;ot.length=lt.length,At=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,At=!0);At&&i.drawBuffers(ot)}function $t(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Jt={[Ui]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};Jt[Kh]=i.MIN,Jt[Qh]=i.MAX;const Vt={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[sf]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function R(N,xt,ot,At,lt,tt,Rt,Wt,fe,oe){if(N===hi){_===!0&&(yt(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),N!==Zh){if(N!==m||oe!==y){if((p!==Ui||v!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,v=Ui),oe)switch(N){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,C=null,b=null,w.set(0,0,0),A=0,m=N,y=oe}return}lt=lt||xt,tt=tt||ot,Rt=Rt||At,(xt!==p||lt!==v)&&(i.blendEquationSeparate(Jt[xt],Jt[lt]),p=xt,v=lt),(ot!==x||At!==M||tt!==C||Rt!==b)&&(i.blendFuncSeparate(Vt[ot],Vt[At],Vt[tt],Vt[Rt]),x=ot,M=At,C=tt,b=Rt),(Wt.equals(w)===!1||fe!==A)&&(i.blendColor(Wt.r,Wt.g,Wt.b,fe),w.copy(Wt),A=fe),m=N,y=!1}function ft(N,xt){N.side===ze?yt(i.CULL_FACE):rt(i.CULL_FACE);let ot=N.side===Je;xt&&(ot=!ot),st(ot),N.blending===Er&&N.transparent===!1?R(hi):R(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const At=N.stencilWrite;a.setTest(At),At&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Et(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function dt(N){N!==qh?(rt(i.CULL_FACE),N!==L&&(N===hl?i.cullFace(i.BACK):N===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),L=N}function Q(N){N!==F&&(I&&i.lineWidth(N),F=N)}function Et(N,xt,ot){N?(rt(i.POLYGON_OFFSET_FILL),(O!==xt||H!==ot)&&(i.polygonOffset(xt,ot),O=xt,H=ot)):yt(i.POLYGON_OFFSET_FILL)}function ct(N){N?rt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function bt(N){N===void 0&&(N=i.TEXTURE0+W-1),$!==N&&(i.activeTexture(N),$=N)}function Gt(N,xt,ot){ot===void 0&&($===null?ot=i.TEXTURE0+W-1:ot=$);let At=z[ot];At===void 0&&(At={type:void 0,texture:void 0},z[ot]=At),(At.type!==N||At.texture!==xt)&&($!==ot&&(i.activeTexture(ot),$=ot),i.bindTexture(N,xt||ht[N]),At.type=N,At.texture=xt)}function P(){const N=z[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(N){at.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),at.copy(N))}function Ot(N){X.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),X.copy(N))}function Ft(N,xt){let ot=l.get(xt);ot===void 0&&(ot=new WeakMap,l.set(xt,ot));let At=ot.get(N);At===void 0&&(At=i.getUniformBlockIndex(xt,N.name),ot.set(N,At))}function _t(N,xt){const At=l.get(xt).get(N);c.get(xt)!==At&&(i.uniformBlockBinding(xt,At,N.__bindingPointIndex),c.set(xt,At))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},$=null,z={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,C=null,b=null,w=new Ht(0,0,0),A=0,y=!1,S=null,L=null,F=null,O=null,H=null,at.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:rt,disable:yt,bindFramebuffer:It,drawBuffers:St,useProgram:$t,setBlending:R,setMaterial:ft,setFlipSided:st,setCullFace:dt,setLineWidth:Q,setPolygonOffset:Et,setScissorTest:ct,activeTexture:bt,bindTexture:Gt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Dt,texImage3D:nt,updateUBOMapping:Ft,uniformBlockBinding:_t,texStorage2D:mt,texStorage3D:Ct,texSubImage2D:j,texSubImage3D:et,compressedTexSubImage2D:J,compressedTexSubImage3D:Lt,scissor:Tt,viewport:Ot,reset:kt}}function k_(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return d?new OffscreenCanvas(P,E):xo("canvas")}function _(P,E,G){let j=1;const et=Gt(P);if((et.width>G||et.height>G)&&(j=G/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(j*et.width),Lt=Math.floor(j*et.height);h===void 0&&(h=g(J,Lt));const mt=E?g(J,Lt):h;return mt.width=J,mt.height=Lt,mt.getContext("2d").drawImage(P,0,0,J,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Lt+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,G,j,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=E;if(E===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),E===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),E===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),E===i.RGBA){const Lt=et?_o:ee.getTransfer(j);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Lt===ce?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(P,E){let G;return P?E===null||E===Vi||E===ls?G=i.DEPTH24_STENCIL8:E===Ln?G=i.DEPTH32F_STENCIL8:E===cs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vi||E===ls?G=i.DEPTH_COMPONENT24:E===Ln?G=i.DEPTH_COMPONENT32F:E===cs&&(G=i.DEPTH_COMPONENT16),G}function C(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function b(P){const E=P.target;E.removeEventListener("dispose",b),A(E),E.isVideoTexture&&u.delete(E)}function w(P){const E=P.target;E.removeEventListener("dispose",w),S(E)}function A(P){const E=n.get(P);if(E.__webglInit===void 0)return;const G=P.source,j=f.get(G);if(j){const et=j[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&y(P),Object.keys(j).length===0&&f.delete(G)}n.remove(P)}function y(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const G=P.source,j=f.get(G);delete j[E.__cacheKey],o.memory.textures--}function S(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let et=0;et<E.__webglFramebuffer[j].length;et++)i.deleteFramebuffer(E.__webglFramebuffer[j][et]);else i.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)i.deleteFramebuffer(E.__webglFramebuffer[j]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=P.textures;for(let j=0,et=G.length;j<et;j++){const J=n.get(G[j]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[j])}n.remove(P)}let L=0;function F(){L=0}function O(){const P=L;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),L+=1,P}function H(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function W(P,E){const G=n.get(P);if(P.isVideoTexture&&ct(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(G,P,E);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function I(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){ht(G,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function V(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){ht(G,P,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function U(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){rt(G,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}const $={[Hi]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},z={[rn]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},K={[Af]:i.NEVER,[If]:i.ALWAYS,[Cf]:i.LESS,[$u]:i.LEQUAL,[Rf]:i.EQUAL,[Df]:i.GEQUAL,[Pf]:i.GREATER,[Lf]:i.NOTEQUAL};function gt(P,E){if(E.type===Ln&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===bn||E.magFilter===ko||E.magFilter===As||E.magFilter===Oi||E.minFilter===bn||E.minFilter===ko||E.minFilter===As||E.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,$[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,z[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,z[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn||E.minFilter!==As&&E.minFilter!==Oi||E.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function at(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",b));const j=E.source;let et=f.get(j);et===void 0&&(et={},f.set(j,et));const J=H(E);if(J!==P.__cacheKey){et[J]===void 0&&(et[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[J].usedTimes++;const Lt=et[P.__cacheKey];Lt!==void 0&&(et[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&y(E)),P.__cacheKey=J,P.__webglTexture=et[J].texture}return G}function X(P,E,G){return Math.floor(Math.floor(P/G)/E)}function it(P,E,G,j){const J=P.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,j,E.data);else{J.sort((nt,Tt)=>nt.start-Tt.start);let Lt=0;for(let nt=1;nt<J.length;nt++){const Tt=J[Lt],Ot=J[nt],Ft=Tt.start+Tt.count,_t=X(Ot.start,E.width,4),kt=X(Tt.start,E.width,4);Ot.start<=Ft+1&&_t===kt&&X(Ot.start+Ot.count-1,E.width,4)===_t?Tt.count=Math.max(Tt.count,Ot.start+Ot.count-Tt.start):(++Lt,J[Lt]=Ot)}J.length=Lt+1;const mt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let nt=0,Tt=J.length;nt<Tt;nt++){const Ot=J[nt],Ft=Math.floor(Ot.start/4),_t=Math.ceil(Ot.count/4),kt=Ft%E.width,N=Math.floor(Ft/E.width),xt=_t,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,kt,N,xt,ot,G,j,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function ht(P,E,G){let j=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=i.TEXTURE_3D);const et=at(P,E),J=E.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+G);const Lt=n.get(J);if(J.version!==Lt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);const mt=ee.getPrimaries(ee.workingColorSpace),Ct=E.colorSpace===ci?null:ee.getPrimaries(E.colorSpace),Dt=E.colorSpace===ci||mt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let nt=_(E.image,!1,r.maxTextureSize);nt=bt(E,nt);const Tt=s.convert(E.format,E.colorSpace),Ot=s.convert(E.type);let Ft=M(E.internalFormat,Tt,Ot,E.colorSpace,E.isVideoTexture);gt(j,E);let _t;const kt=E.mipmaps,N=E.isVideoTexture!==!0,xt=Lt.__version===void 0||et===!0,ot=J.dataReady,At=C(E,nt);if(E.isDepthTexture)Ft=v(E.format===hs,E.type),xt&&(N?e.texStorage2D(i.TEXTURE_2D,1,Ft,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,nt.width,nt.height,0,Tt,Ot,null));else if(E.isDataTexture)if(kt.length>0){N&&xt&&e.texStorage2D(i.TEXTURE_2D,At,Ft,kt[0].width,kt[0].height);for(let lt=0,tt=kt.length;lt<tt;lt++)_t=kt[lt],N?ot&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,_t.width,_t.height,Tt,Ot,_t.data):e.texImage2D(i.TEXTURE_2D,lt,Ft,_t.width,_t.height,0,Tt,Ot,_t.data);E.generateMipmaps=!1}else N?(xt&&e.texStorage2D(i.TEXTURE_2D,At,Ft,nt.width,nt.height),ot&&it(E,nt,Tt,Ot)):e.texImage2D(i.TEXTURE_2D,0,Ft,nt.width,nt.height,0,Tt,Ot,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ft,kt[0].width,kt[0].height,nt.depth);for(let lt=0,tt=kt.length;lt<tt;lt++)if(_t=kt[lt],E.format!==Tn)if(Tt!==null)if(N){if(ot)if(E.layerUpdates.size>0){const Rt=Jl(_t.width,_t.height,E.format,E.type);for(const Wt of E.layerUpdates){const fe=_t.data.subarray(Wt*Rt/_t.data.BYTES_PER_ELEMENT,(Wt+1)*Rt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Wt,_t.width,_t.height,1,Tt,fe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,_t.width,_t.height,nt.depth,Tt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Ft,_t.width,_t.height,nt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,_t.width,_t.height,nt.depth,Tt,Ot,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Ft,_t.width,_t.height,nt.depth,0,Tt,Ot,_t.data)}else{N&&xt&&e.texStorage2D(i.TEXTURE_2D,At,Ft,kt[0].width,kt[0].height);for(let lt=0,tt=kt.length;lt<tt;lt++)_t=kt[lt],E.format!==Tn?Tt!==null?N?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,_t.width,_t.height,Tt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Ft,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ot&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,_t.width,_t.height,Tt,Ot,_t.data):e.texImage2D(i.TEXTURE_2D,lt,Ft,_t.width,_t.height,0,Tt,Ot,_t.data)}else if(E.isDataArrayTexture)if(N){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ft,nt.width,nt.height,nt.depth),ot)if(E.layerUpdates.size>0){const lt=Jl(nt.width,nt.height,E.format,E.type);for(const tt of E.layerUpdates){const Rt=nt.data.subarray(tt*lt/nt.data.BYTES_PER_ELEMENT,(tt+1)*lt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,nt.width,nt.height,1,Tt,Ot,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Tt,Ot,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,nt.width,nt.height,nt.depth,0,Tt,Ot,nt.data);else if(E.isData3DTexture)N?(xt&&e.texStorage3D(i.TEXTURE_3D,At,Ft,nt.width,nt.height,nt.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Tt,Ot,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,nt.width,nt.height,nt.depth,0,Tt,Ot,nt.data);else if(E.isFramebufferTexture){if(xt)if(N)e.texStorage2D(i.TEXTURE_2D,At,Ft,nt.width,nt.height);else{let lt=nt.width,tt=nt.height;for(let Rt=0;Rt<At;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Ft,lt,tt,0,Tt,Ot,null),lt>>=1,tt>>=1}}else if(kt.length>0){if(N&&xt){const lt=Gt(kt[0]);e.texStorage2D(i.TEXTURE_2D,At,Ft,lt.width,lt.height)}for(let lt=0,tt=kt.length;lt<tt;lt++)_t=kt[lt],N?ot&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Tt,Ot,_t):e.texImage2D(i.TEXTURE_2D,lt,Ft,Tt,Ot,_t);E.generateMipmaps=!1}else if(N){if(xt){const lt=Gt(nt);e.texStorage2D(i.TEXTURE_2D,At,Ft,lt.width,lt.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ot,nt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Tt,Ot,nt);m(E)&&p(j),Lt.__version=J.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function rt(P,E,G){if(E.image.length!==6)return;const j=at(P,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const J=n.get(et);if(et.version!==J.__version||j===!0){e.activeTexture(i.TEXTURE0+G);const Lt=ee.getPrimaries(ee.workingColorSpace),mt=E.colorSpace===ci?null:ee.getPrimaries(E.colorSpace),Ct=E.colorSpace===ci||Lt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Dt=E.isCompressedTexture||E.image[0].isCompressedTexture,nt=E.image[0]&&E.image[0].isDataTexture,Tt=[];for(let tt=0;tt<6;tt++)!Dt&&!nt?Tt[tt]=_(E.image[tt],!0,r.maxCubemapSize):Tt[tt]=nt?E.image[tt].image:E.image[tt],Tt[tt]=bt(E,Tt[tt]);const Ot=Tt[0],Ft=s.convert(E.format,E.colorSpace),_t=s.convert(E.type),kt=M(E.internalFormat,Ft,_t,E.colorSpace),N=E.isVideoTexture!==!0,xt=J.__version===void 0||j===!0,ot=et.dataReady;let At=C(E,Ot);gt(i.TEXTURE_CUBE_MAP,E);let lt;if(Dt){N&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,kt,Ot.width,Ot.height);for(let tt=0;tt<6;tt++){lt=Tt[tt].mipmaps;for(let Rt=0;Rt<lt.length;Rt++){const Wt=lt[Rt];E.format!==Tn?Ft!==null?N?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,0,0,Wt.width,Wt.height,Ft,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,kt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,0,0,Wt.width,Wt.height,Ft,_t,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,kt,Wt.width,Wt.height,0,Ft,_t,Wt.data)}}}else{if(lt=E.mipmaps,N&&xt){lt.length>0&&At++;const tt=Gt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,kt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(nt){N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Tt[tt].width,Tt[tt].height,Ft,_t,Tt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,kt,Tt[tt].width,Tt[tt].height,0,Ft,_t,Tt[tt].data);for(let Rt=0;Rt<lt.length;Rt++){const fe=lt[Rt].image[tt].image;N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,0,0,fe.width,fe.height,Ft,_t,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,kt,fe.width,fe.height,0,Ft,_t,fe.data)}}else{N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ft,_t,Tt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,kt,Ft,_t,Tt[tt]);for(let Rt=0;Rt<lt.length;Rt++){const Wt=lt[Rt];N?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,0,0,Ft,_t,Wt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,kt,Ft,_t,Wt.image[tt])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),J.__version=et.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function yt(P,E,G,j,et,J){const Lt=s.convert(G.format,G.colorSpace),mt=s.convert(G.type),Ct=M(G.internalFormat,Lt,mt,G.colorSpace),Dt=n.get(E),nt=n.get(G);if(nt.__renderTarget=E,!Dt.__hasExternalTextures){const Tt=Math.max(1,E.width>>J),Ot=Math.max(1,E.height>>J);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,J,Ct,Tt,Ot,E.depth,0,Lt,mt,null):e.texImage2D(et,J,Ct,Tt,Ot,0,Lt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,et,nt.__webglTexture,0,Q(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,et,nt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(P,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const j=E.depthTexture,et=j&&j.isDepthTexture?j.type:null,J=v(E.stencilBuffer,et),Lt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Q(E);Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,J,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,P)}else{const j=E.textures;for(let et=0;et<j.length;et++){const J=j[et],Lt=s.convert(J.format,J.colorSpace),mt=s.convert(J.type),Ct=M(J.internalFormat,Lt,mt,J.colorSpace),Dt=Q(E);G&&Et(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Ct,E.width,E.height):Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,Ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);const et=j.__webglTexture,J=Q(E);if(E.depthTexture.format===us)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(E.depthTexture.format===hs)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function $t(P){const E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){const et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=j}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const j=P.texture.mipmaps;j&&j.length>0?St(E.__webglFramebuffer[0],P):St(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=i.createRenderbuffer(),It(E.__webglDepthbuffer[j],P,!1);else{const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}else{const j=P.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),It(E.__webglDepthbuffer,P,!1);else{const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(P,E,G){const j=n.get(P);E!==void 0&&yt(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&$t(P)}function Vt(P){const E=P.texture,G=n.get(P),j=n.get(E);P.addEventListener("dispose",w);const et=P.textures,J=P.isWebGLCubeRenderTarget===!0,Lt=et.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=E.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)G.__webglFramebuffer[mt][Ct]=i.createFramebuffer()}else G.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)G.__webglFramebuffer[mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let mt=0,Ct=et.length;mt<Ct;mt++){const Dt=n.get(et[mt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Et(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<et.length;mt++){const Ct=et[mt];G.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);const Dt=s.convert(Ct.format,Ct.colorSpace),nt=s.convert(Ct.type),Tt=M(Ct.internalFormat,Dt,nt,Ct.colorSpace,P.isXRRenderTarget===!0),Ot=Q(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Tt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),It(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),gt(i.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)yt(G.__webglFramebuffer[mt][Ct],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct);else yt(G.__webglFramebuffer[mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let mt=0,Ct=et.length;mt<Ct;mt++){const Dt=et[mt],nt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),gt(i.TEXTURE_2D,Dt),yt(G.__webglFramebuffer,P,Dt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),m(Dt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,j.__webglTexture),gt(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)yt(G.__webglFramebuffer[Ct],P,E,i.COLOR_ATTACHMENT0,mt,Ct);else yt(G.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,mt,0);m(E)&&p(mt),e.unbindTexture()}P.depthBuffer&&$t(P)}function R(P){const E=P.textures;for(let G=0,j=E.length;G<j;G++){const et=E[G];if(m(et)){const J=x(P),Lt=n.get(et).__webglTexture;e.bindTexture(J,Lt),p(J),e.unbindTexture()}}}const ft=[],st=[];function dt(P){if(P.samples>0){if(Et(P)===!1){const E=P.textures,G=P.width,j=P.height;let et=i.COLOR_BUFFER_BIT;const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(P),mt=E.length>1;if(mt)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Ct=P.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const nt=n.get(E[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,G,j,0,0,G,j,et,i.NEAREST),c===!0&&(ft.length=0,st.length=0,ft.push(i.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ft.push(J),st.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const nt=n.get(E[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Q(P){return Math.min(r.maxSamples,P.samples)}function Et(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ct(P){const E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function bt(P,E){const G=P.colorSpace,j=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ur&&G!==ci&&(ee.getTransfer(G)===ce?(j!==Tn||et!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=I,this.setTexture3D=V,this.setTextureCube=U,this.rebindTextures=Jt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Et}function H_(i,t){function e(n,r=ci){let s;const o=ee.getTransfer(r);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.BYTE;if(n===Hu)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===zr)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===Tn)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Xu)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===uo)if(o===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Ga||n===Wa||n===Xa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Va)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===$a)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qa||n===Ya)return o===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$a)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===ja||n===Ja||n===Ka||n===Qa||n===tc||n===ec||n===nc||n===ic||n===rc||n===sc||n===oc||n===ac||n===cc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Za)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===lc||n===uc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ho)return o===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===hc||n===fc||n===dc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ho)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`;class W_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new He,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Nn({vertexShader:V_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X_ extends kr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const _=new W_,m=e.getContextAttributes();let p=null,x=null;const M=[],v=[],C=new pt;let b=null;const w=new Ze;w.viewport=new _e;const A=new Ze;A.viewport=new _e;const y=[w,A],S=new fp;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=M[X];return it===void 0&&(it=new aa,M[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=M[X];return it===void 0&&(it=new aa,M[X]=it),it.getGripSpace()},this.getHand=function(X){let it=M[X];return it===void 0&&(it=new aa,M[X]=it),it.getHandSpace()};function O(X){const it=v.indexOf(X.inputSource);if(it===-1)return;const ht=M[it];ht!==void 0&&(ht.update(X.inputSource,X.frame,l||o),ht.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",W);for(let X=0;X<M.length;X++){const it=v[X];it!==null&&(v[X]=null,M[X].disconnect(it))}L=null,F=null,_.reset(),t.setRenderTarget(p),d=null,f=null,h=null,r=null,x=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",H),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,rt=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?hs:us,rt=m.stencil?ls:Vi);const It={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(It),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new In(f.textureWidth,f.textureHeight,{format:Tn,type:Dn,depthTexture:new kc(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,ht),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new In(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),at.setContext(r),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(X){for(let it=0;it<X.removed.length;it++){const ht=X.removed[it],rt=v.indexOf(ht);rt>=0&&(v[rt]=null,M[rt].disconnect(ht))}for(let it=0;it<X.added.length;it++){const ht=X.added[it];let rt=v.indexOf(ht);if(rt===-1){for(let It=0;It<M.length;It++)if(It>=v.length){v.push(ht),rt=It;break}else if(v[It]===null){v[It]=ht,rt=It;break}if(rt===-1)break}const yt=M[rt];yt&&yt.connect(ht)}}const I=new D,V=new D;function U(X,it,ht){I.setFromMatrixPosition(it.matrixWorld),V.setFromMatrixPosition(ht.matrixWorld);const rt=I.distanceTo(V),yt=it.projectionMatrix.elements,It=ht.projectionMatrix.elements,St=yt[14]/(yt[10]-1),$t=yt[14]/(yt[10]+1),Jt=(yt[9]+1)/yt[5],Vt=(yt[9]-1)/yt[5],R=(yt[8]-1)/yt[0],ft=(It[8]+1)/It[0],st=St*R,dt=St*ft,Q=rt/(-R+ft),Et=Q*-R;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Et),X.translateZ(Q),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),yt[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const ct=St+Q,bt=$t+Q,Gt=st-Et,P=dt+(rt-Et),E=Jt*$t/bt*ct,G=Vt*$t/bt*ct;X.projectionMatrix.makePerspective(Gt,P,E,G,ct,bt),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function $(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let it=X.near,ht=X.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),S.near=A.near=w.near=it,S.far=A.far=w.far=ht,(L!==S.near||F!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,F=S.far),w.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,S.layers.mask=w.layers.mask|A.layers.mask;const rt=X.parent,yt=S.cameras;$(S,rt);for(let It=0;It<yt.length;It++)$(yt[It],rt);yt.length===2?U(S,w,A):S.projectionMatrix.copy(w.projectionMatrix),z(X,S,rt)};function z(X,it,ht){ht===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(ht.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let K=null;function gt(X,it){if(u=it.getViewerPose(l||o),g=it,u!==null){const ht=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let rt=!1;ht.length!==S.cameras.length&&(S.cameras.length=0,rt=!0);for(let St=0;St<ht.length;St++){const $t=ht[St];let Jt=null;if(d!==null)Jt=d.getViewport($t);else{const R=h.getViewSubImage(f,$t);Jt=R.viewport,St===0&&(t.setRenderTargetTextures(x,R.colorTexture,R.depthStencilTexture),t.setRenderTarget(x))}let Vt=y[St];Vt===void 0&&(Vt=new Ze,Vt.layers.enable(St),Vt.viewport=new _e,y[St]=Vt),Vt.matrix.fromArray($t.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray($t.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),St===0&&(S.matrix.copy(Vt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),rt===!0&&S.cameras.push(Vt)}const yt=r.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const St=h.getDepthInformation(ht[0]);St&&St.isValid&&St.texture&&_.init(t,St,r.renderState)}}for(let ht=0;ht<M.length;ht++){const rt=v[ht],yt=M[ht];rt!==null&&yt!==void 0&&yt.update(rt,it,l||o)}K&&K(X,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const at=new vh;at.setAnimationLoop(gt),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}}const Pi=new Un,q_=new se;function Y_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,eh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,Pi.copy(v),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(Pi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function $_(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=r[x.id];v===void 0&&(g(x),v=u(x),r[x.id]=v,x.addEventListener("dispose",m));const C=M.program;n.updateUBOMapping(x,C);const b=t.render.frame;s[x.id]!==b&&(f(x),s[x.id]=b)}function u(x){const M=h();x.__bindingPointIndex=M;const v=i.createBuffer(),C=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=r[x.id],v=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,w=v.length;b<w;b++){const A=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,S=A.length;y<S;y++){const L=A[y];if(d(L,b,y,C)===!0){const F=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let W=0;W<O.length;W++){const I=O[W],V=_(I);typeof I=="number"||typeof I=="boolean"?(L.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,F+H,L.__data)):I.isMatrix3?(L.__data[0]=I.elements[0],L.__data[1]=I.elements[1],L.__data[2]=I.elements[2],L.__data[3]=0,L.__data[4]=I.elements[3],L.__data[5]=I.elements[4],L.__data[6]=I.elements[5],L.__data[7]=0,L.__data[8]=I.elements[6],L.__data[9]=I.elements[7],L.__data[10]=I.elements[8],L.__data[11]=0):(I.toArray(L.__data,H),H+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,v,C){const b=x.value,w=M+"_"+v;if(C[w]===void 0)return typeof b=="number"||typeof b=="boolean"?C[w]=b:C[w]=b.clone(),!0;{const A=C[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return C[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(x){const M=x.uniforms;let v=0;const C=16;for(let w=0,A=M.length;w<A;w++){const y=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,L=y.length;S<L;S++){const F=y[S],O=Array.isArray(F.value)?F.value:[F.value];for(let H=0,W=O.length;H<W;H++){const I=O[H],V=_(I),U=v%C,$=U%V.boundary,z=U+$;v+=$,z!==0&&C-z<V.storage&&(v+=C-z),F.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=V.storage}}}const b=v%C;return b>0&&(v+=C-b),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class Z_{constructor(t={}){const{canvas:e=jf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let C=!1;this._outputColorSpace=Oe;let b=0,w=0,A=null,y=-1,S=null;const L=new _e,F=new _e;let O=null;const H=new Ht(0);let W=0,I=e.width,V=e.height,U=1,$=null,z=null;const K=new _e(0,0,I,V),gt=new _e(0,0,I,V);let at=!1;const X=new Bc;let it=!1,ht=!1;const rt=new se,yt=new se,It=new D,St=new _e,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Vt(){return A===null?U:1}let R=n;function ft(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tc}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),R===null){const B="webgl2";if(R=ft(B,T),R===null)throw ft(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let st,dt,Q,Et,ct,bt,Gt,P,E,G,j,et,J,Lt,mt,Ct,Dt,nt,Tt,Ot,Ft,_t,kt,N;function xt(){st=new sg(R),st.init(),_t=new H_(R,st),dt=new K0(R,st,t,_t),Q=new z_(R,st),dt.reverseDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),Et=new cg(R),ct=new w_,bt=new k_(R,st,Q,ct,dt,_t,Et),Gt=new tg(v),P=new rg(v),E=new pp(R),kt=new j0(R,E),G=new og(R,E,Et,kt),j=new ug(R,G,E,Et),Tt=new lg(R,dt,bt),Ct=new Q0(ct),et=new T_(v,Gt,P,st,dt,kt,Ct),J=new Y_(v,ct),Lt=new C_,mt=new U_(st),nt=new Z0(v,Gt,P,Q,j,d,c),Dt=new O_(v,j,dt),N=new $_(R,Et,dt,Q),Ot=new J0(R,st,Et),Ft=new ag(R,st,Et),Et.programs=et.programs,v.capabilities=dt,v.extensions=st,v.properties=ct,v.renderLists=Lt,v.shadowMap=Dt,v.state=Q,v.info=Et}xt();const ot=new X_(v,R);this.xr=ot,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const T=st.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=st.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(T){T!==void 0&&(U=T,this.setSize(I,V,!1))},this.getSize=function(T){return T.set(I,V)},this.setSize=function(T,B,q=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=T,V=B,e.width=Math.floor(T*U),e.height=Math.floor(B*U),q===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(I*U,V*U).floor()},this.setDrawingBufferSize=function(T,B,q){I=T,V=B,U=q,e.width=Math.floor(T*q),e.height=Math.floor(B*q),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,B,q,Y){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,B,q,Y),Q.viewport(L.copy(K).multiplyScalar(U).round())},this.getScissor=function(T){return T.copy(gt)},this.setScissor=function(T,B,q,Y){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,B,q,Y),Q.scissor(F.copy(gt).multiplyScalar(U).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){Q.setScissorTest(at=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){z=T},this.getClearColor=function(T){return T.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,q=!0){let Y=0;if(T){let k=!1;if(A!==null){const ut=A.texture.format;k=ut===Ic||ut===Dc||ut===Lc}if(k){const ut=A.texture.type,Mt=ut===Dn||ut===Vi||ut===cs||ut===ls||ut===Cc||ut===Rc,Pt=nt.getClearColor(),wt=nt.getClearAlpha(),Bt=Pt.r,zt=Pt.g,Ut=Pt.b;Mt?(g[0]=Bt,g[1]=zt,g[2]=Ut,g[3]=wt,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=Bt,_[1]=zt,_[2]=Ut,_[3]=wt,R.clearBufferiv(R.COLOR,0,_))}else Y|=R.COLOR_BUFFER_BIT}B&&(Y|=R.DEPTH_BUFFER_BIT),q&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),nt.dispose(),Lt.dispose(),mt.dispose(),ct.dispose(),Gt.dispose(),P.dispose(),j.dispose(),kt.dispose(),N.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",rl),ot.removeEventListener("sessionend",sl),Ei.stop()};function At(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=Et.autoReset,B=Dt.enabled,q=Dt.autoUpdate,Y=Dt.needsUpdate,k=Dt.type;xt(),Et.autoReset=T,Dt.enabled=B,Dt.autoUpdate=q,Dt.needsUpdate=Y,Dt.type=k}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Rt(T){const B=T.target;B.removeEventListener("dispose",Rt),Wt(B)}function Wt(T){fe(T),ct.remove(T)}function fe(T){const B=ct.get(T).programs;B!==void 0&&(B.forEach(function(q){et.releaseProgram(q)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,q,Y,k,ut){B===null&&(B=$t);const Mt=k.isMesh&&k.matrixWorld.determinant()<0,Pt=kh(T,B,q,Y,k);Q.setMaterial(Y,Mt);let wt=q.index,Bt=1;if(Y.wireframe===!0){if(wt=G.getWireframeAttribute(q),wt===void 0)return;Bt=2}const zt=q.drawRange,Ut=q.attributes.position;let Kt=zt.start*Bt,ae=(zt.start+zt.count)*Bt;ut!==null&&(Kt=Math.max(Kt,ut.start*Bt),ae=Math.min(ae,(ut.start+ut.count)*Bt)),wt!==null?(Kt=Math.max(Kt,0),ae=Math.min(ae,wt.count)):Ut!=null&&(Kt=Math.max(Kt,0),ae=Math.min(ae,Ut.count));const ve=ae-Kt;if(ve<0||ve===1/0)return;kt.setup(k,Y,Pt,q,wt);let Me,te=Ot;if(wt!==null&&(Me=E.get(wt),te=Ft,te.setIndex(Me)),k.isMesh)Y.wireframe===!0?(Q.setLineWidth(Y.wireframeLinewidth*Vt()),te.setMode(R.LINES)):te.setMode(R.TRIANGLES);else if(k.isLine){let Nt=Y.linewidth;Nt===void 0&&(Nt=1),Q.setLineWidth(Nt*Vt()),k.isLineSegments?te.setMode(R.LINES):k.isLineLoop?te.setMode(R.LINE_LOOP):te.setMode(R.LINE_STRIP)}else k.isPoints?te.setMode(R.POINTS):k.isSprite&&te.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))te.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Nt=k._multiDrawStarts,Pe=k._multiDrawCounts,ie=k._multiDrawCount,xn=wt?E.get(wt).bytesPerElement:1,Zi=ct.get(Y).currentProgram.getUniforms();for(let Ke=0;Ke<ie;Ke++)Zi.setValue(R,"_gl_DrawID",Ke),te.render(Nt[Ke]/xn,Pe[Ke])}else if(k.isInstancedMesh)te.renderInstances(Kt,ve,k.count);else if(q.isInstancedBufferGeometry){const Nt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,Nt);te.renderInstances(Kt,ve,Pe)}else te.render(Kt,ve)};function oe(T,B,q){T.transparent===!0&&T.side===ze&&T.forceSinglePass===!1?(T.side=Je,T.needsUpdate=!0,ws(T,B,q),T.side=pi,T.needsUpdate=!0,ws(T,B,q),T.side=ze):ws(T,B,q)}this.compile=function(T,B,q=null){q===null&&(q=T),p=mt.get(q),p.init(B),M.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==q&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Y=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ut=k.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){const Pt=ut[Mt];oe(Pt,q,k),Y.add(Pt)}else oe(ut,q,k),Y.add(ut)}),p=M.pop(),Y},this.compileAsync=function(T,B,q=null){const Y=this.compile(T,B,q);return new Promise(k=>{function ut(){if(Y.forEach(function(Mt){ct.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){k(T);return}setTimeout(ut,10)}st.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let vn=null;function On(T){vn&&vn(T)}function rl(){Ei.stop()}function sl(){Ei.start()}const Ei=new vh;Ei.setAnimationLoop(On),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(T){vn=T,ot.setAnimationLoop(T),T===null?Ei.stop():Ei.start()},ot.addEventListener("sessionstart",rl),ot.addEventListener("sessionend",sl),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(B),B=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,A),p=mt.get(T,M.length),p.init(B),M.push(p),yt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X.setFromProjectionMatrix(yt),ht=this.localClippingEnabled,it=Ct.init(this.clippingPlanes,ht),m=Lt.get(T,x.length),m.init(),x.push(m),ot.enabled===!0&&ot.isPresenting===!0){const ut=v.xr.getDepthSensingMesh();ut!==null&&Bo(ut,B,-1/0,v.sortObjects)}Bo(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,z),Jt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Jt&&nt.addToRenderList(m,T),this.info.render.frame++,it===!0&&Ct.beginShadows();const q=p.state.shadowsArray;Dt.render(q,T,B),it===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ut=B.cameras;if(k.length>0)for(let Mt=0,Pt=ut.length;Mt<Pt;Mt++){const wt=ut[Mt];al(Y,k,T,wt)}Jt&&nt.render(T);for(let Mt=0,Pt=ut.length;Mt<Pt;Mt++){const wt=ut[Mt];ol(m,T,wt,wt.viewport)}}else k.length>0&&al(Y,k,T,B),Jt&&nt.render(T),ol(m,T,B);A!==null&&w===0&&(bt.updateMultisampleRenderTarget(A),bt.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,B),kt.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],it===!0&&Ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Bo(T,B,q,Y){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){Y&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(yt);const Mt=j.update(T),Pt=T.material;Pt.visible&&m.push(T,Mt,Pt,q,St.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){const Mt=j.update(T),Pt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),St.copy(Mt.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(yt)),Array.isArray(Pt)){const wt=Mt.groups;for(let Bt=0,zt=wt.length;Bt<zt;Bt++){const Ut=wt[Bt],Kt=Pt[Ut.materialIndex];Kt&&Kt.visible&&m.push(T,Mt,Kt,q,St.z,Ut)}}else Pt.visible&&m.push(T,Mt,Pt,q,St.z,null)}}const ut=T.children;for(let Mt=0,Pt=ut.length;Mt<Pt;Mt++)Bo(ut[Mt],B,q,Y)}function ol(T,B,q,Y){const k=T.opaque,ut=T.transmissive,Mt=T.transparent;p.setupLightsView(q),it===!0&&Ct.setGlobalState(v.clippingPlanes,q),Y&&Q.viewport(L.copy(Y)),k.length>0&&Ts(k,B,q),ut.length>0&&Ts(ut,B,q),Mt.length>0&&Ts(Mt,B,q),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function al(T,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new In(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?zr:Dn,minFilter:Oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const ut=p.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||L;ut.setSize(Mt.z*v.transmissionResolutionScale,Mt.w*v.transmissionResolutionScale);const Pt=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(H),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Jt&&nt.render(q);const wt=v.toneMapping;v.toneMapping=fi;const Bt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),it===!0&&Ct.setGlobalState(v.clippingPlanes,Y),Ts(T,q,Y),bt.updateMultisampleRenderTarget(ut),bt.updateRenderTargetMipmap(ut),st.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ut=0,Kt=B.length;Ut<Kt;Ut++){const ae=B[Ut],ve=ae.object,Me=ae.geometry,te=ae.material,Nt=ae.group;if(te.side===ze&&ve.layers.test(Y.layers)){const Pe=te.side;te.side=Je,te.needsUpdate=!0,cl(ve,q,Y,Me,te,Nt),te.side=Pe,te.needsUpdate=!0,zt=!0}}zt===!0&&(bt.updateMultisampleRenderTarget(ut),bt.updateRenderTargetMipmap(ut))}v.setRenderTarget(Pt),v.setClearColor(H,W),Bt!==void 0&&(Y.viewport=Bt),v.toneMapping=wt}function Ts(T,B,q){const Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ut=T.length;k<ut;k++){const Mt=T[k],Pt=Mt.object,wt=Mt.geometry,Bt=Mt.group;let zt=Mt.material;zt.allowOverride===!0&&Y!==null&&(zt=Y),Pt.layers.test(q.layers)&&cl(Pt,B,q,wt,zt,Bt)}}function cl(T,B,q,Y,k,ut){T.onBeforeRender(v,B,q,Y,k,ut),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,B,q,Y,T,ut),k.transparent===!0&&k.side===ze&&k.forceSinglePass===!1?(k.side=Je,k.needsUpdate=!0,v.renderBufferDirect(q,B,Y,k,T,ut),k.side=pi,k.needsUpdate=!0,v.renderBufferDirect(q,B,Y,k,T,ut),k.side=ze):v.renderBufferDirect(q,B,Y,k,T,ut),T.onAfterRender(v,B,q,Y,k,ut)}function ws(T,B,q){B.isScene!==!0&&(B=$t);const Y=ct.get(T),k=p.state.lights,ut=p.state.shadowsArray,Mt=k.state.version,Pt=et.getParameters(T,k.state,ut,B,q),wt=et.getProgramCacheKey(Pt);let Bt=Y.programs;Y.environment=T.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(T.isMeshStandardMaterial?P:Gt).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",Rt),Bt=new Map,Y.programs=Bt);let zt=Bt.get(wt);if(zt!==void 0){if(Y.currentProgram===zt&&Y.lightsStateVersion===Mt)return ul(T,Pt),zt}else Pt.uniforms=et.getUniforms(T),T.onBeforeCompile(Pt,v),zt=et.acquireProgram(Pt,wt),Bt.set(wt,zt),Y.uniforms=Pt.uniforms;const Ut=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=Ct.uniform),ul(T,Pt),Y.needsLights=Vh(T),Y.lightsStateVersion=Mt,Y.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=zt,Y.uniformsList=null,zt}function ll(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=fo.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function ul(T,B){const q=ct.get(T);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function kh(T,B,q,Y,k){B.isScene!==!0&&(B=$t),bt.resetTextureUnits();const ut=B.fog,Mt=Y.isMeshStandardMaterial?B.environment:null,Pt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ur,wt=(Y.isMeshStandardMaterial?P:Gt).get(Y.envMap||Mt),Bt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,zt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,ae=!!q.morphAttributes.color;let ve=fi;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ve=v.toneMapping);const Me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,te=Me!==void 0?Me.length:0,Nt=ct.get(Y),Pe=p.state.lights;if(it===!0&&(ht===!0||T!==S)){const Ve=T===S&&Y.id===y;Ct.setState(Y,T,Ve)}let ie=!1;Y.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Pe.state.version||Nt.outputColorSpace!==Pt||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==wt||Y.fog===!0&&Nt.fog!==ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Ct.numPlanes||Nt.numIntersection!==Ct.numIntersection)||Nt.vertexAlphas!==Bt||Nt.vertexTangents!==zt||Nt.morphTargets!==Ut||Nt.morphNormals!==Kt||Nt.morphColors!==ae||Nt.toneMapping!==ve||Nt.morphTargetsCount!==te)&&(ie=!0):(ie=!0,Nt.__version=Y.version);let xn=Nt.currentProgram;ie===!0&&(xn=ws(Y,B,k));let Zi=!1,Ke=!1,Wr=!1;const ge=xn.getUniforms(),cn=Nt.uniforms;if(Q.useProgram(xn.program)&&(Zi=!0,Ke=!0,Wr=!0),Y.id!==y&&(y=Y.id,Ke=!0),Zi||S!==T){Q.buffers.depth.getReversed()?(rt.copy(T.projectionMatrix),Kf(rt),Qf(rt),ge.setValue(R,"projectionMatrix",rt)):ge.setValue(R,"projectionMatrix",T.projectionMatrix),ge.setValue(R,"viewMatrix",T.matrixWorldInverse);const $e=ge.map.cameraPosition;$e!==void 0&&$e.setValue(R,It.setFromMatrixPosition(T.matrixWorld)),dt.logarithmicDepthBuffer&&ge.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Ke=!0,Wr=!0)}if(k.isSkinnedMesh){ge.setOptional(R,k,"bindMatrix"),ge.setOptional(R,k,"bindMatrixInverse");const Ve=k.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ge.setValue(R,"boneTexture",Ve.boneTexture,bt))}k.isBatchedMesh&&(ge.setOptional(R,k,"batchingTexture"),ge.setValue(R,"batchingTexture",k._matricesTexture,bt),ge.setOptional(R,k,"batchingIdTexture"),ge.setValue(R,"batchingIdTexture",k._indirectTexture,bt),ge.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&ge.setValue(R,"batchingColorTexture",k._colorsTexture,bt));const ln=q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Tt.update(k,q,xn),(Ke||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,ge.setValue(R,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(cn.envMap.value=wt,cn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),Ke&&(ge.setValue(R,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&Hh(cn,Wr),ut&&Y.fog===!0&&J.refreshFogUniforms(cn,ut),J.refreshMaterialUniforms(cn,Y,U,V,p.state.transmissionRenderTarget[T.id]),fo.upload(R,ll(Nt),cn,bt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(fo.upload(R,ll(Nt),cn,bt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(R,"center",k.center),ge.setValue(R,"modelViewMatrix",k.modelViewMatrix),ge.setValue(R,"normalMatrix",k.normalMatrix),ge.setValue(R,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Ve=Y.uniformsGroups;for(let $e=0,zo=Ve.length;$e<zo;$e++){const bi=Ve[$e];N.update(bi,xn),N.bind(bi,xn)}}return xn}function Hh(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Vh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,B,q){const Y=ct.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ct.get(T.texture).__webglTexture=B,ct.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const q=ct.get(T);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const Gh=R.createFramebuffer();this.setRenderTarget=function(T,B=0,q=0){A=T,b=B,w=q;let Y=!0,k=null,ut=!1,Mt=!1;if(T){const wt=ct.get(T);if(wt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(R.FRAMEBUFFER,null),Y=!1;else if(wt.__webglFramebuffer===void 0)bt.setupRenderTarget(T);else if(wt.__hasExternalTextures)bt.rebindTextures(T,ct.get(T.texture).__webglTexture,ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ut=T.depthTexture;if(wt.__boundDepthTexture!==Ut){if(Ut!==null&&ct.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(T)}}const Bt=T.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Mt=!0);const zt=ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?k=zt[B][q]:k=zt[B],ut=!0):T.samples>0&&bt.useMultisampledRTT(T)===!1?k=ct.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[q]:k=zt,L.copy(T.viewport),F.copy(T.scissor),O=T.scissorTest}else L.copy(K).multiplyScalar(U).floor(),F.copy(gt).multiplyScalar(U).floor(),O=at;if(q!==0&&(k=Gh),Q.bindFramebuffer(R.FRAMEBUFFER,k)&&Y&&Q.drawBuffers(T,k),Q.viewport(L),Q.scissor(F),Q.setScissorTest(O),ut){const wt=ct.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,wt.__webglTexture,q)}else if(Mt){const wt=ct.get(T.texture),Bt=B;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.__webglTexture,q,Bt)}else if(T!==null&&q!==0){const wt=ct.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,wt.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(T,B,q,Y,k,ut,Mt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(wt=wt[Mt]),wt){Q.bindFramebuffer(R.FRAMEBUFFER,wt);try{const Bt=T.textures[Pt],zt=Bt.format,Ut=Bt.type;if(!dt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-k&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pt),R.readPixels(B,q,Y,k,_t.convert(zt),_t.convert(Ut),ut))}finally{const Bt=A!==null?ct.get(A).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,B,q,Y,k,ut,Mt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(wt=wt[Mt]),wt)if(B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-k){Q.bindFramebuffer(R.FRAMEBUFFER,wt);const Bt=T.textures[Pt],zt=Bt.format,Ut=Bt.type;if(!dt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Kt),R.bufferData(R.PIXEL_PACK_BUFFER,ut.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pt),R.readPixels(B,q,Y,k,_t.convert(zt),_t.convert(Ut),0);const ae=A!==null?ct.get(A).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,ae);const ve=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Jf(R,ve,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Kt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ut),R.deleteBuffer(Kt),R.deleteSync(ve),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,q=0){const Y=Math.pow(2,-q),k=Math.floor(T.image.width*Y),ut=Math.floor(T.image.height*Y),Mt=B!==null?B.x:0,Pt=B!==null?B.y:0;bt.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,Mt,Pt,k,ut),Q.unbindTexture()};const Wh=R.createFramebuffer(),Xh=R.createFramebuffer();this.copyTextureToTexture=function(T,B,q=null,Y=null,k=0,ut=null){ut===null&&(k!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=k,k=0):ut=0);let Mt,Pt,wt,Bt,zt,Ut,Kt,ae,ve;const Me=T.isCompressedTexture?T.mipmaps[ut]:T.image;if(q!==null)Mt=q.max.x-q.min.x,Pt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,zt=q.min.y,Ut=q.isBox3?q.min.z:0;else{const ln=Math.pow(2,-k);Mt=Math.floor(Me.width*ln),Pt=Math.floor(Me.height*ln),T.isDataArrayTexture?wt=Me.depth:T.isData3DTexture?wt=Math.floor(Me.depth*ln):wt=1,Bt=0,zt=0,Ut=0}Y!==null?(Kt=Y.x,ae=Y.y,ve=Y.z):(Kt=0,ae=0,ve=0);const te=_t.convert(B.format),Nt=_t.convert(B.type);let Pe;B.isData3DTexture?(bt.setTexture3D(B,0),Pe=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(bt.setTexture2DArray(B,0),Pe=R.TEXTURE_2D_ARRAY):(bt.setTexture2D(B,0),Pe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);const ie=R.getParameter(R.UNPACK_ROW_LENGTH),xn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Zi=R.getParameter(R.UNPACK_SKIP_PIXELS),Ke=R.getParameter(R.UNPACK_SKIP_ROWS),Wr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Me.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Me.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Bt),R.pixelStorei(R.UNPACK_SKIP_ROWS,zt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ut);const ge=T.isDataArrayTexture||T.isData3DTexture,cn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const ln=ct.get(T),Ve=ct.get(B),$e=ct.get(ln.__renderTarget),zo=ct.get(Ve.__renderTarget);Q.bindFramebuffer(R.READ_FRAMEBUFFER,$e.__webglFramebuffer),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let bi=0;bi<wt;bi++)ge&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(T).__webglTexture,k,Ut+bi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(B).__webglTexture,ut,ve+bi)),R.blitFramebuffer(Bt,zt,Mt,Pt,Kt,ae,Mt,Pt,R.DEPTH_BUFFER_BIT,R.NEAREST);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||ct.has(T)){const ln=ct.get(T),Ve=ct.get(B);Q.bindFramebuffer(R.READ_FRAMEBUFFER,Wh),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,Xh);for(let $e=0;$e<wt;$e++)ge?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ln.__webglTexture,k,Ut+$e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ln.__webglTexture,k),cn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ve.__webglTexture,ut,ve+$e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ve.__webglTexture,ut),k!==0?R.blitFramebuffer(Bt,zt,Mt,Pt,Kt,ae,Mt,Pt,R.COLOR_BUFFER_BIT,R.NEAREST):cn?R.copyTexSubImage3D(Pe,ut,Kt,ae,ve+$e,Bt,zt,Mt,Pt):R.copyTexSubImage2D(Pe,ut,Kt,ae,Bt,zt,Mt,Pt);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else cn?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Pe,ut,Kt,ae,ve,Mt,Pt,wt,te,Nt,Me.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Pe,ut,Kt,ae,ve,Mt,Pt,wt,te,Me.data):R.texSubImage3D(Pe,ut,Kt,ae,ve,Mt,Pt,wt,te,Nt,Me):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ut,Kt,ae,Mt,Pt,te,Nt,Me.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ut,Kt,ae,Me.width,Me.height,te,Me.data):R.texSubImage2D(R.TEXTURE_2D,ut,Kt,ae,Mt,Pt,te,Nt,Me);R.pixelStorei(R.UNPACK_ROW_LENGTH,ie),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Zi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ke),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Wr),ut===0&&B.generateMipmaps&&R.generateMipmap(Pe),Q.unbindTexture()},this.copyTextureToTexture3D=function(T,B,q=null,Y=null,k=0){return br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,q,Y,k)},this.initRenderTarget=function(T){ct.get(T).__webglFramebuffer===void 0&&bt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?bt.setTextureCube(T,0):T.isData3DTexture?bt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?bt.setTexture2DArray(T,0):bt.setTexture2D(T,0),Q.unbindTexture()},this.resetState=function(){b=0,w=0,A=null,Q.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Kr=new D;function hn(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Kr.copy(t),Kr[n]=0,Kr.normalize();const l=.5*o/(o+a),u=1-Kr.angleTo(i)/c;return Math.sign(Kr[e])===1?u*l:a/(o+a)+l+l*(1-u)}class j_ extends Mi{constructor(t=1,e=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new D,c=new D,l=new D(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new D,_=.5/r;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*s,u[m+1]=l.y*Math.sign(a.y)+c.y*s,u[m+2]=l.z*Math.sign(a.z)+c.z*s,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=hn(g,c,"z","y",s,n),f[p+1]=1-hn(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),f[p+0]=1-hn(g,c,"z","y",s,n),f[p+1]=1-hn(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),f[p+0]=1-hn(g,c,"x","z",s,t),f[p+1]=hn(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[p+0]=1-hn(g,c,"x","z",s,t),f[p+1]=1-hn(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[p+0]=1-hn(g,c,"x","y",s,t),f[p+1]=1-hn(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),f[p+0]=hn(g,c,"x","y",s,t),f[p+1]=1-hn(g,c,"y","x",s,e);break}}}function J_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new me;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Su(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);const g=Su(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Su(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new sn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const _=u.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}const wr=new Map,Ma=new Map,he=2434338,gn=14867402,po=9867138,Ar=11286043;function Br(i,t){return Ma.has(i)||Ma.set(i,t()),Ma.get(i)}function K_(i){return i.isMaterial?i:(wr.has(i)||wr.set(i,new Yi({color:i,roughness:.72})),wr.get(i))}function jn(i){const t="flat"+i;return wr.has(t)||wr.set(t,new on({color:i})),wr.get(t)}function ne(i,t=0,e=0,n=0){const r=new Qr;return i.add(r),r.position.set(t,e,n),r}function ye(i,t,e,n,r,s){const o=new je(t,K_(e));return o.position.set(n,r,s),o.castShadow=o.receiveShadow=o.material.isMeshStandardMaterial===!0,i.add(o),o}function Z(i,t,e,n,r,s,o,a,c=0){const l=c>.12&&r<1?4:1,u=c?Br([r,s,o,c].join(),()=>new j_(r,s,o,l,c)):Br("cube",()=>new Mi),h=ye(i,u,a,t,e,n);return c||h.scale.set(r,s,o),h}function Qt(i,t,e,n,r,s,o,a=r,c=24){const l=Br("drum"+[a/r,c].join(),()=>new Io(a/r,1,1,c)),u=ye(i,l,o,t,e,n);return u.scale.set(r,s,r),u}function _n(i,t,e,n,r,s,o,a,c=!1){const l=c?Br("leaf",()=>new Gc(1,1)):Br("orb",()=>new ms(1,28,18)),u=ye(i,l,a,t,e,n);return u.scale.set(r,s,o),u}function Wi(i,t,e,n){const r=new qc(t.map(s=>new D(...s)));return ye(i,new No(r,Math.max(10,t.length*5),e,8,!1),n,0,0,0)}function be(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const r=new zc(n);return r.colorSpace=Oe,r.anisotropy=4,r}function an(i,t,e,n,r,s,o){const a=new on({map:o,transparent:!0,depthWrite:!1}),c=ye(i,Br("plane",()=>new mi),a,t,e,n);return c.scale.set(r,s,1),c}function Bi(i,t,e,n,r,s,o,a="#23364a",c=700){const l=r/s,u=be(Math.round(96*l),96,(h,f)=>{h.font=c+" 76px Geist, Arial, sans-serif",h.fillStyle=a,h.textAlign="center",h.textBaseline="middle",h.fillText(o,f/2,49,f-6)});return an(i,t,e,n,r,s,u)}const Q_=be(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#fff"),t.addColorStop(.42,"#ffffffa0"),t.addColorStop(1,"#ffffff00"),i.fillStyle=t,i.fillRect(0,0,128,128)});function Ue(i,t,e,n,r,s,o=.35){const a=an(i,t,e,n,r,s,Q_);return a.rotation.x=-Math.PI/2,a.material.color.set(2103311),a.material.opacity=o,a.renderOrder=-1,a}function Re(i){const t=[];for(const r of[...i.children]){if(!r.isMesh||!r.material.isMeshStandardMaterial||r.material.map||r.material.userData.stone)continue;r.updateMatrix();const s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();s.applyMatrix4(r.matrix);const o=new Float32Array(s.attributes.position.count*3);for(let a=0;a<o.length;a+=3)r.material.color.toArray(o,a);s.setAttribute("color",new sn(o,3)),t.push(s),r.removeFromParent()}if(!t.length)return;const e=J_(t),n=new Yi({vertexColors:!0,roughness:.74});ye(i,e,n,0,0,0),t.forEach(r=>r.dispose())}const de=Kn.clamp,Ee=Kn.lerp,Zt=i=>Kn.smoothstep(i,0,1),Pn=(i,t)=>1-Math.exp(-i*t);class gs extends je{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ze;const n=this,r=e.color!==void 0?new Ht(e.color):new Ht(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||gs.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new ai,h=new D,f=new D,d=new D,g=new se,_=new D(0,0,-1),m=new _e,p=new D,x=new D,M=new _e,v=new se,C=this.camera,b=new In(s,o,{samples:l,type:zr}),w=new Nn({name:c.name!==void 0?c.name:"unspecified",uniforms:nh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=r,w.uniforms.textureMatrix.value=v,this.material=w,this.onBeforeRender=function(A,y,S){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(S.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(S.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(d),x.subVectors(f,_),x.reflect(h).negate(),x.add(f),C.position.copy(p),C.up.set(0,1,0),C.up.applyMatrix4(g),C.up.reflect(h),C.lookAt(x),C.far=S.far,C.updateMatrixWorld(),C.projectionMatrix.copy(S.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(C.projectionMatrix),v.multiply(C.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(C.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const F=C.projectionMatrix;M.x=(Math.sign(m.x)+F.elements[8])/F.elements[0],M.y=(Math.sign(m.y)+F.elements[9])/F.elements[5],M.z=-1,M.w=(1+F.elements[10])/F.elements[14],m.multiplyScalar(2/m.dot(M)),F.elements[2]=m.x,F.elements[6]=m.y,F.elements[10]=m.z+1-a,F.elements[14]=m.w,n.visible=!1;const O=A.getRenderTarget(),H=A.xr.enabled,W=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(b),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(y,C),A.xr.enabled=H,A.shadowMap.autoUpdate=W,A.setRenderTarget(O);const I=S.viewport;I!==void 0&&A.state.viewport(I),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}gs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function tv(i,t){let e=187;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,r=()=>n()-.5,s=be(3072,1536,(u,h,f)=>{const d=u.createLinearGradient(0,f-790,0,f-118);d.addColorStop(0,"#8cb9dc"),d.addColorStop(.55,"#c4dfe9"),d.addColorStop(.79,"#ffe1ca"),d.addColorStop(1,"#fff2d8"),u.fillStyle=d,u.fillRect(0,0,h,f),u.lineCap="round";function g(p,x,M,v,C,b="47,70,99"){u.strokeStyle="rgba("+b+","+C+")",u.beginPath(),u.moveTo(p,x),u.quadraticCurveTo(p+M*.56,x+v*.56+r()*4,p+M,x+v),u.stroke()}for(let p=0;p<34;p++){const x=n()*h,M=f-183-n()*230,v=65+n()*214;for(let C=0;C<17;C++){const b=r(),w=r();u.lineWidth=.55+n()*1.7,g(x+v*b,M+w*16+b*3,v*n(),r()*4,.14+n()*.4,"255,247,224")}}const _=["#dcbfbb","#bbafbf","#929fb7","#7294a2","#487881"];for(let p=0;p<_.length;p++){const x=new Float32Array(h),M=134-p*24;for(let v=0;v<h;v++){const C=Math.abs(v-h*.5)/12;x[v]=f-59-M*(.87+.26*Math.sin(v/91+p*4)+.13*Math.cos(v/23+p)+.29*Math.sin(v/177-p)+C*.004)}for(let v=128;v>=2;v/=2){let C=r();for(let b=0;b<h;b+=v){const w=r();for(let A=0;A<v;A++)x[b+A]+=(C+(w-C)*A/v)*v**.78;C=w}}u.beginPath(),u.moveTo(0,f);for(let v=0;v<h;v++)u.lineTo(v,x[v]);u.lineTo(h,f),u.fillStyle=_[p],u.fill(),u.strokeStyle="rgba(41,50,79,"+(.42+p*.105)+")",u.lineWidth=1.1+p*.21,u.stroke(),u.save(),u.clip();for(let v=10;v<h-10;v+=1+Math.floor(n()*2)){const C=x[v],b=x[v+9]-x[v-9],w=b<0?.28+n()*.38:.05+n()*.17,A=(9+n()*71)*(b<0?1:.44);u.lineWidth=n()*1.6+.6,g(v,C+n()*5,-A*(.55+n()*.27),A,w),n()<.24&&g(v,C+4,16,x[v+9]-C,w*.75),p>1&&n()<.6&&g(v,C,14+n()*19,24,.37)}u.restore()}const m=u.createLinearGradient(0,f-265,0,f-42);m.addColorStop(0,"#ffe3cc00"),m.addColorStop(.62,"#ffe3cc35"),m.addColorStop(1,"#fff0d9e8"),u.fillStyle=m,u.fillRect(0,f-265,h,265)}),o=be(512,512,u=>{u.translate(256,256);const h=u.createLinearGradient(0,-224,0,224);h.addColorStop(0,"#ea5035"),h.addColorStop(.58,"#ff8650"),h.addColorStop(1,"#ffc75d");for(let f=0;f<3;f++)u.beginPath(),u.ellipse(r()*5,r()*5,224+6*f,224+3*f,.25,f*.7,6.28+f*.12),f||(u.fillStyle=h,u.fill()),u.lineWidth=f?1.6:4,u.strokeStyle=f?"#ed885d":"#ad402b",u.stroke();u.rotate(-.83);for(let f=-221;f<223;f+=2+n()*4){const d=Math.sqrt(50176-f*f);u.strokeStyle=n()<.74?"#cd402d9e":"#ffde84af",u.lineWidth=.8+3.3*n(),u.beginPath(),u.moveTo(f,-d+r()*12),u.quadraticCurveTo(f+r()*8,0,f+r()*4,d+r()*12),u.stroke()}}),a=(t?13.6:12)*256/224,c=an(i,t?13:22,(t?29.4:22.45)-4,-79.9,a,a,o);c.material.fog=c.material.transparent=!1,c.material.alphaTest=.4,c.renderOrder=-9;const l=be(1024,1024,(u,h,f)=>{for(let d=0;d<2;d++){for(let g=0;g<36;g++){u.lineWidth=1+n()*3,u.strokeStyle="rgba(100,77,62,"+(.12+n()*.38)+")",u.beginPath();const _=n()*h,m=3+r()*4;u.moveTo(_,m),u.lineTo(_+45+n()*285,m+r()*4),u.stroke()}u.translate(h,0),u.rotate(Math.PI/2)}});return l.wrapS=l.wrapT=Hi,l.repeat.set(20,20),{hills:s,sun:c,seams:l}}let ya=316;function le(){return ya=1664525*ya+1013904223>>>0,ya/4294967296}function ev(){const i=be(1024,1024,(t,e,n)=>{t.fillStyle="#e6e6e6",t.fillRect(0,0,e,n);const r=document.createElement("canvas");for(const s of[8,32,128,512,1024]){r.width=r.height=s;const o=r.getContext("2d"),a=o.createImageData(s,s);for(let c=0;c<a.data.length;c+=4){const l=le()*255;a.data.set([l,l,l,255],c)}o.putImageData(a,0,0),t.globalAlpha=s===1024?.21:.073,t.drawImage(r,0,0,e,n)}t.globalAlpha=1;for(let s=0;s<5200;s++)t.fillStyle="rgba(45,35,22,"+le()*.4+")",t.fillRect(le()*e,le()*n,1+le()*3,1+le()*1.5)});return i.wrapS=i.wrapT=Hi,i}const Eh=ev();function gi(i,t=4){const e=new Yi({color:i,roughness:.93});return e.userData.stone=!0,e.onBeforeCompile=n=>{n.uniforms.mineral={value:Eh},n.vertexShader=`varying vec3 stonePos;
varying vec3 stoneNormal;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stonePos=(modelMatrix*vec4(position,1.)).xyz; stoneNormal=mat3(modelMatrix)*normal;`),n.fragmentShader=`uniform sampler2D mineral;
varying vec3 stonePos;
varying vec3 stoneNormal;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 n=abs(normalize(stoneNormal));vec2 coords=n.y>.8?stonePos.xz:vec2(stonePos.x+stonePos.z,stonePos.y);float v=texture2D(mineral,coords/`+t.toFixed(1)+").r;diffuseColor.rgb*=mix(.48,1.26,v);")},e.customProgramCacheKey=()=>String(t),e}function nv(i,t){let s;const o=be(4096,2048,l=>{const u=l.createLinearGradient(0,384,0,2048);u.addColorStop(0,"#c4bfb1"),u.addColorStop(.55,"#e0d9c8"),u.addColorStop(.83,"#f9eed9"),u.addColorStop(1,"#f5ecdc"),l.fillStyle=u,l.fillRect(0,0,4096,2048),s=l.getImageData(0,0,1,2048);const h=4096/2+(t?13:22)*16,f=2048-(t?29.4:22.45)*16,d=(t?6.8:6)*16,g=l.createLinearGradient(0,f-d,0,f+d);g.addColorStop(0,"#d84a27"),g.addColorStop(1,"#f47944"),l.fillStyle=g,l.beginPath(),l.arc(h,f,d,0,Math.PI*2),l.fill();const _="#eae2d3";for(let p=0;p<6;p++){const x=new Float32Array(4096),M=16*(13-1.83*p);for(let b=0;b<4096;b++){const w=(b-2048)/16;x[b]=1984-M*(.72+.26*Math.sin(w*.104+p*2)+.13*Math.cos(w*.27-p)+.19*Math.sin(w*.035-1.5)+Math.abs(w)*.006)}for(let b=512;b>1;b/=2){let w=le()-.5;for(let A=0;A<4096;A+=b){const y=le()-.5;for(let S=0;S<b;S++)x[A+S]+=(w+(y-w)*S/b)*Math.pow(b,.71)*.75;w=y}}const v=["#d8ccba","#c2b9a9","#aaa697","#9e9989","#828071","#68685e"],C=l.createLinearGradient(0,1984-M*1.24,0,2048-3.4*16);C.addColorStop(0,v[p]),C.addColorStop(1,_),l.fillStyle=C,l.beginPath(),l.moveTo(0,2048);for(let b=0;b<4096;b++)l.lineTo(b,x[b]);l.lineTo(4096,2048),l.fill(),l.save(),l.clip();for(let b=1;b<4096;b++){if(x[b]>x[b-1])continue;const w=x[b];l.strokeStyle="rgba(255,244,223,"+le()*.15+")",l.beginPath(),l.moveTo(b,w),l.lineTo(b-12,w+le()*52),l.stroke()}l.restore()}const m=l.createLinearGradient(0,1792,0,1984);m.addColorStop(0,"#ebe3d400"),m.addColorStop(1,_),l.fillStyle=m,l.fillRect(0,1792,4096,256)}),a=be(4096,2048,l=>{l.drawImage(o.image,0,0);const u=4096/2+(t?13:22)*16,h=2048-(t?29.4:22.45)*16,f=(t?6.8:6)*16+2;for(let d=-Math.floor(f);d<=f;d++){const g=Math.sqrt(f*f-d*d);l.putImageData(s,u+d,0,0,h-g,1,g*2)}}),c=[];for(let l=0;l<4;l++){const u=ne(i);u.rotation.y=l*Math.PI/2;const h=an(u,0,60,-80,l%2?-160:160,2048/16,l?a:o);h.geometry=h.geometry.clone();const f=h.geometry.attributes.uv;for(let d=0;d<f.count;d++)f.setX(d,.5+(f.getX(d)-.5)*.625);h.material.fog=!1,h.material.transparent=!1,h.material.depthWrite=!1,h.renderOrder=-10,c.push(h)}return l=>c.forEach((u,h)=>{u.material.map=l||(h?a:o)})}function iv(i,t){const e=ye(i,new mi(240,220),gi(15656921,7),0,0,-10);e.rotation.x=-Math.PI/2,e.castShadow=!1;const n=new gs(new mi(85,64),{textureWidth:640,textureHeight:384,clipBias:.002,shader:{name:"Worn stone",uniforms:{...gs.ReflectorShader.uniforms,grainMap:{value:Eh}},vertexShader:"uniform mat4 textureMatrix; varying vec4 reflected; varying vec2 plazaUV;void main(){reflected=textureMatrix*vec4(position,1.);plazaUV=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse,grainMap; varying vec4 reflected; varying vec2 plazaUV;void main(){vec2 uv=reflected.xy/reflected.w;float g=texture2D(grainMap,plazaUV*vec2(.18,.8)).r-.69;vec3 a=texture2D(tDiffuse,uv+vec2(g*.016,g*.145)).rgb;gl_FragColor=vec4(a,(.226+g*.58)*smoothstep(-26.,-2.,plazaUV.y));
#include <colorspace_fragment>
}`}});n.material.transparent=!0,n.material.depthWrite=!1,n.rotation.x=-Math.PI/2,n.position.y=.006,n.renderOrder=-2,i.add(n);const r=be(1024,1024,(o,a,c)=>{o.fillStyle="#4f41352d",o.fillRect(0,0,a,2),o.fillRect(0,0,2,c),o.fillStyle="#fffbec94",o.fillRect(0,2,a,1),o.fillRect(2,0,1,c)});r.wrapS=r.wrapT=Hi,r.repeat.set(20,20);const s=an(i,0,.011,0,80,80,r);return s.rotation.x=-Math.PI/2,s.renderOrder=-1,t&&(n.material.opacity=.12),{mirror:n,joints:s,seams:r}}function Li(i,t,e,n){const r=[],s=[],o=new Ht,a=n*(.065+le()*.022);for(let u=0;u<3100;u++){const h=le(),f=le()*Math.PI*2,d=a*Math.pow(Math.sin(h*Math.PI),.46)*(1.3-.75*h)*(.37+le()*.8),g=t+d*Math.cos(f)+.042*Math.sin(h*10),_=e+d*Math.sin(f),m=.1+h*n,p=(.009+le()*.038)*n;r.push(g-p*.33,m,_,g+p*.33,m,_+.04,g+p*.24,m+p*1.7,_),o.set(3553068).multiplyScalar(.34+le()*.83+Math.max(0,Math.cos(f))*1.04);for(let x=0;x<3;x++)s.push(o.r,o.g,o.b)}const c=new me;c.setAttribute("position",new Xt(r,3)),c.setAttribute("color",new Xt(s,3));const l=ye(i,c,new on({vertexColors:!0,side:ze}),0,0,0);l.castShadow=!0,Ue(i,t,.024,e,a*6,a*5,.55)}function Ii(i,t,e,n,r){const s=[],o=[];for(let c=0;c<n*320;c++){const l=le()-.5,u=t+n*l,h=e+le()*.68,f=r*(1-3*l*l)*(.18+le()**2)*(.73+.24*Math.sin(u*4)),d=(le()-.72)*f*.76,g=new Ht(le()>.5?10588785:7758924).multiplyScalar(.47+le()*.91);s.push(u-.018,0,h,u+.017,0,h,u+d,f,h-.08);for(const _ of[.52,.52,1.64])o.push(g.r*_,g.g*_,g.b*_)}const a=new me;a.setAttribute("position",new Xt(s,3)),a.setAttribute("color",new Xt(o,3)),ye(i,a,new on({vertexColors:!0,side:ze}),0,0,0).castShadow=!0,Ue(i,t,.021,e+.39,n*1.38,1.5,.52)}function rv(i){const t=ne(i,-17,11.8,-29),e=[];for(let n=0;n<12;n++){const r=ne(t,le()*8,le()*1.9,le()*3);r.rotation.z=(le()-.5)*.8;const s=.12+le()*.23;for(const o of[-1,1]){const a=new me;a.setAttribute("position",new Xt([0,0,0,.5,.3,0,1,.25,0,0,0,0,1,.25,0,.5,.16,0],3));const c=ye(r,a,new on({color:5327680,side:ze}),0,0,0);c.scale.set(o*s,s,s),e.push({wing:c,side:o,i:n})}}return n=>{t.position.x=-17+Math.sin(n*.057)*8;for(const{wing:r,side:s,i:o}of e)r.rotation.z=s*.37*Math.sin(n*(2.4+o*.1)+o*4)}}function sv(i,t){i.background=new Ht(15393491),i.fog=new Oc(15393491,t?53:42,t?91:81);const e=nv(i,t),{mirror:n,joints:r,seams:s}=iv(i,t),o=rv(i),a=be(256,256,h=>{const f=h.createImageData(256,256);for(let d=0;d<f.data.length;d+=4){const g=le()*255;f.data.set([g,g,g,255],d)}h.putImageData(f,0,0)});document.body.style.setProperty("--grain","url("+a.image.toDataURL()+")");let c,l=!1;function u(h,f){n.visible=!f&&!h,h!==l&&(l=h,c??=tv(i,t),c.sun.visible=h,e(h&&c.hills),r.material.map=h?c.seams:s)}return{fly:o,setStyle:u}}const wn=[{id:"until",name:"Until Labs",x:-11.85,z:1.35,color:9519147,role:"Software Engineer",dates:"Jan – May 2026",city:"San Francisco"},{id:"siemens",name:"Siemens RUGGEDCOM",x:0,z:-3.7,color:7693653,role:"Software Engineer",dates:"May – Aug 2025",city:"Toronto"},{id:"quest",name:"Questrade",x:11.85,z:1.35,color:6904387,role:"AI Software Developer",dates:"Sep – Dec 2024",city:"Toronto"}],ke=matchMedia("(max-aspect-ratio: 4/5)").matches,Es=ke?11:15.2;ke&&(wn[0].x=-6.42,wn[1].z=-13.2,wn[2].x=6.42);const Eo=gi(16051678),di=gi(14076602),ov=gi(10984329),zi=gi(3618096),yr=6706504,Cr=2696735,Eu=4602672,_c=jn(16768949);async function av(){await Promise.all(wn.map(async i=>{const t=new Image;t.src="/in-progress/logos/"+i.id+".svg",await t.decode(),i.logo=t}))}function Oo(i,t,e,n,r,s,o=!1,a=0){const{logo:c}=t,l=s*c.height/c.width,u=be(c.width,c.height,(f,d,g)=>{f.drawImage(c,0,0),f.globalCompositeOperation="source-in",f.fillStyle=o?"#fff6de":"#181d1d",f.fillRect(0,0,d,g)}),h=an(i,e,n,r,s,l,u);if(a){const f=new mi(s,l,60,1),d=f.attributes.position;for(let g=0;g<d.count;g++){const _=d.getX(g)/a;d.setXYZ(g,Math.sin(_)*a,d.getY(g),(Math.cos(_)-1)*a)}h.geometry=f,h.scale.setScalar(1)}}function cv(i,t){for(const n of[-1,1])Z(i,n*1.405,1.51,-.18,.15,3.03,.91,Cr),Z(i,n*1.387,1.5,.292,.03,2.87,.028,_c),Z(i,n*1.54,1.48,.131,.12,2.95,.34,yr);Z(i,0,3.02,-.13,3.36,.22,.92,Cr),Z(i,0,2.896,.128,2.72,.018,.056,_c),Z(i,0,.045,.12,3.18,.09,2.33,di);const e=be(256,512,(n,r,s)=>{const o=n.createLinearGradient(0,0,0,s);o.addColorStop(0,"#121311"),o.addColorStop(.61,"#36342d"),o.addColorStop(.69,"#484538"),o.addColorStop(.695,"#615b4e"),o.addColorStop(1,"#37372f"),n.fillStyle=o,n.fillRect(0,0,r,s),n.fillStyle="#f6e2bd0b";for(let a=0;a<12;a++)n.fillRect(20*a,0,3,s)});t.doors=[-1,1].map(n=>{const r=ne(i,n*.672,0,-.28);Z(r,0,1.46,-.04,1.343,2.92,.08,Cr),an(r,0,1.46,.017,1.312,2.91,e),Z(r,n*.648,1.46,.025,.018,2.92,.04,yr),Z(r,-n*.663,1.46,.021,.014,2.88,.021,jn(14460779)),Z(r,-n*.126,1.31,.11,.031,.91,.049,yr);for(const s of[.903,1.722])Z(r,-n*.126,s,.067,.025,.023,.09,yr);return Re(r),r}),Ue(i,0,.019,.44,5.32,2.6,.48)}function lv(i,t){const s=Math.PI/2-.362;for(const o of[-1,1]){const a=o===1?.362:-Math.PI/2,c=new Io(4.96-.29,4.96-.29,3.92,64,1,!0,a,s);ye(i,c,Eu,0,1.96,-4.32);for(let l=0;l<=23;l++){const u=a+s*l/23,h=4.96-.153;Z(i,Math.sin(u)*h,1.958,-4.32+h*Math.cos(u),.13,3.916,.393,14010804).rotation.y=u}Z(i,o*4.61,1.96,-6.52,.12,3.92,4.4,Eu);for(let l=1;l<=17;l++)Z(i,o*4.81,1.958,-4.32-.25*l,.393,3.916,.13,14010804);Z(i,o*1.631,1.98,-.068,.197,3.96,.792,di)}Z(i,0,3.46,-.11,3.16,1.16,.481,zi),Qt(i,0,3.969,-4.32,4.96,.118,Cr,4.96,148),Qt(i,0,4.032,-4.32,4.96+.08,.087,di,4.96+.08,148),Qt(i,0,4.92,-4.32,4.96+.08,1.72,Eo,4.96+.08,148),Qt(i,0,5.81,-4.32,4.96+.092,.058,ov,4.96+.092,148),Qt(i,0,5.86,-4.32,4.96+.115,.063,Eo,4.96+.115,148);for(let o=0;o<20;o++){const a=(o+.5)*Math.PI/10,c=4.96+.081;Math.cos(a)>.9||(Z(i,c*Math.sin(a),4.91,-4.32+c*Math.cos(a),.013,1.7,.012,9143155).rotation.y=a)}Oo(i,t,0,4.89,.744,4.08,!1,4.96+.08)}function bu(i,t,e,n,r,s,o,a,c,l){Z(i,t,e,n-o/2,r,s,o,a);for(let u=1;u<l;u++)Z(i,t-r/2+u*r/l,e,n+.004,.011,s,.012,9603447);for(let u=1;u<c;u++)Z(i,t,e-s/2+u*s/c,n+.004,r,.012,.012,9603447);for(let u=0;u<c;u++)for(let h=0;h<l;h++)for(const f of[-1,1])for(const d of[-1,1]){const g=t+r*((h+.5+f*.35)/l-.5),_=e+s*((u+.5+d*.33)/c-.5);Qt(i,g,_,n+.011,.021,.009,8484709,.021,8).rotation.x=Math.PI/2}}function uv(i,t){Z(i,0,5.86,-5.17,8.72,4.65,7.32,zi),Z(i,0,7.993,-4.34,9.45,.55,8.73,di);for(let e=0;e<35;e++){const n=-4.37+e*.257;Z(i,n,6.255,-.71,.082,2.95,1.59,5063995),Z(i,n,6.255,.101,.083,2.95,.046,12364176)}Z(i,0,4.839,-4.02,9.34,.127,8.8,Cr),bu(i,0,3.976,.468,9.86,1.639,9.31,Eo,1,3),Oo(i,t,0,3.995,.497,4.27);for(const e of[-1,1]){bu(i,e*3.614,1.58,.228,1.818,3.16,.94,di,2,1),Z(i,e*4.35,1.58,-4.58,.345,3.16,7.88,di),Z(i,e*2.062,1.567,-.43,1.45,3.134,.49,zi);for(let n=0;n<8;n++)Z(i,e*(1.567+n*.157),1.57,-.078,.035,3.14,.19,yr);Z(i,e*2.648,1.467,-.034,.028,2.78,.038,_c)}Z(i,0,3.096,-.15,5.43,.122,.557,Cr)}function Sa(i,t,e,n,r,s){const a=new Yc;a.moveTo(-t,0),a.lineTo(-t,2.44),a.absarc(0,2.44,t,Math.PI,0,!0),a.lineTo(t,0),a.lineTo(e,0),a.lineTo(e,2.44),a.absarc(0,2.44,e,0,Math.PI,!1),a.lineTo(-e,0),a.closePath();const c=new Uo(a,{depth:r,bevelEnabled:!1,curveSegments:60});ye(i,c,s,0,0,n-r)}function hv(i,t){Sa(i,4.58,4.18,.91,9.55,di),Sa(i,4.2,3.988,.91,1.68,di);for(let n=0;n<8;n++){const r=4.009-n*.206;Sa(i,r,r-.221,.866-.116*n,1.64-.116*n,Eo)}for(const n of[-1,1]){Z(i,n*1.983,1.5,-.459,1.204,3,.67,zi);for(let r=0;r<9;r++)Z(i,n*(1.52+.108*r),1.51,-.067,.044,3.02,.139,yr)}Z(i,0,3.36,-.441,3.59,.81,.776,zi);const e=new Yc;e.absarc(0,2.44,2.43,.215,Math.PI-.215,!1),e.closePath(),ye(i,new Uo(e,{depth:.78,bevelEnabled:!1,curveSegments:60}),zi,0,0,-.798),Oo(i,t,0,3.492,.032,3.93,!0)}function fv(i,t,e){const n=ne(i,t.x,0,t.z);t.root=n,Ue(n,0,.014,-2.46,17,14,.43),Ue(n,0,.018,-.44,13,4.6,.41),[lv,uv,hv][e](n,t),Z(n,0,1.95,-8.68,8.41,3.9,.1,zi),cv(n,t),Re(n),e===0&&(Li(n,-5.66,-3.32,5.25),Li(n,-6.42,-4.45,3.72),Ii(n,-4.63,-.46,4.72,.68),Ii(n,3.73,-.72,2.92,.45)),e===1&&(Li(n,-5.84,-1.64,4.67),Li(n,-5.18,-2.25,3.51),Ii(n,-4.36,.15,3.6,.47),Ii(n,4.48,.06,4.14,.69)),e===2&&(Li(n,5.37,-.39,5.24),Li(n,6.56,-1.18,4.16),Li(n,6.02,-.61,3.18),Ii(n,-3.81,.77,2.69,.35),Ii(n,5.12,.19,4.28,.58))}function dv(i){wn.forEach((e,n)=>fv(i,e,n));let t;return e=>{e&&(t??=pv(i)),t&&(t.visible=e)}}function pv(i){const t=[];let e=430;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;for(const o of wn){let a=function(c,l=2,u=.05){for(let h=0;h<l;h++){const f=-n()*u,d=1+n()*u,g=(n()-.5)*.083,_=(n()-.5)*.084;let m;for(let p=0;p<=48;p++){const x=f+(d-f)*p/48,[M,v,C]=c(x),b=[o.x+M+g*x,v+_+.008*Math.sin(29*x+h),o.z+C+.017];m&&n()>.09&&t.push(...m,...b),m=b}}};if(o.id==="until")for(const c of[4.09,5.79,5.89])a(l=>[5.1*Math.sin((l-.5)*Math.PI),c,5.1*Math.cos((l-.5)*Math.PI)-4.32]);else if(o.id==="siemens"){for(const c of[3.17,4.795])a(l=>[(l-.5)*9.87,c,.47],3,.11);for(const c of[7.72,8.27])a(l=>[(l-.5)*9.45,c,.03],3,.13);for(const c of[-1,1])a(l=>[c*4.72,7.72+.55*l,.035],2,1.1),a(l=>[c*4.5,3.15*l,.23],2,.19)}else{for(const c of[4.58,4.46,4.19,4])a(l=>[c*Math.cos(l*Math.PI),2.44+c*Math.sin(l*Math.PI),.917]);for(const c of[-1,1])a(l=>[c*4.57,2.44*l,.917],2,.14)}a(c=>[(c-.5)*3.36,3.12,.34],2,.16);for(const c of[-1,1])a(l=>[c*1.48,.07+l*2.96,.345],2,.06)}const r=new me;r.setAttribute("position",new Xt(t,3));const s=new Rd(r,new oh({color:1513239,transparent:!0,opacity:.43,depthWrite:!1}));return i.add(s),s}const mv={until:[{station:-1,task:"connect",title:"Integrating lab instruments",detail:"I wrote Python, C and C++ drivers for about 10 instruments and built a validator that could repair device-to-port mappings.",duration:7},{station:1,task:"board",title:"Building a pressure sensor circuit",detail:"I paired a Feather M4 with an ADS1115 converter, filtered the pressure signal and used it to control a pump in a closed loop.",duration:8},{station:0,task:"code",title:"Programming the cryopreservation lab",detail:"I built a multithreaded Python engine to coordinate lab equipment, poll sensors and recover from worker failures.",duration:8}],siemens:[{station:0,task:"code",title:"Writing embedded Linux software",detail:"I developed C and C++ features for industrial routers and switches and built reusable logging tools across the operating system.",duration:8},{station:-1,task:"connect",title:"Testing industrial routers",detail:"I worked with firmware engineers to automate hardware checks and design diagnostic workflows for production devices.",duration:7},{station:1,task:"switch",title:"Stress testing in heat and cold",detail:"I tested RUGGEDCOM routers through freeze and heat cycles, watching the links and device logs for failures.",duration:11}],quest:[{station:0,task:"code",title:"Coding an AI evaluation platform",detail:"I built a Python platform that automatically tested model behavior for a customer-facing AI product.",duration:8},{station:-1,task:"scan",title:"Checking model responses",detail:"I evaluated outputs against guardrails and identified failure modes that could affect customers in production.",duration:8},{station:1,task:"scan",title:"Validating transcriptions",detail:"I automated cleaning and validation in a BigQuery pipeline, improving semantic labeling accuracy by 15%.",duration:8}]},gv="#0c161d",fn="#72efca",to="#f78c5e",hr="#82cfff",Ea="#ebf7fa",_v={until:["from lab import Protocol, Sensor","","async def run(protocol):","    async with Sensor() as sensor:","        await protocol.start()","        async for p in sensor:","            pump.update(pid(p))","            log.write(p)","","await run(Protocol.load())"],siemens:['#include "diagnostics.h"',"","void check_links(Router& unit) {","    for (auto& port : unit.ports) {","        auto link = port.state();","        log.info(port.id(), link);","        if (!link.is_up())","            report_error(port);","    }","}"],quest:["from evaluation import Suite","","def evaluate(model, prompts):","    suite = Suite.load()","    for prompt in prompts:","        reply = model.run(prompt)","        result = suite.check(reply)","        yield result.summary()","","report = evaluate(model, tests)"]};function vv(i,t,e,n){const r=(c,l,u,h=22,f=Ea,d="monospace")=>{i.font="500 "+h+"px "+d,i.fillStyle=f,i.fillText(c,l,u)};function s(c,l,u,h,f,d=0){i.fillStyle=f,i.beginPath(),i.roundRect(c,l,u,h,d),i.fill()}function o(c,l,u=3){i.beginPath();for(const[h,f]of c)i.lineTo(h,f);i.lineWidth=u,i.strokeStyle=l,i.stroke()}s(0,0,800,450,gv),s(0,0,800,62,"#1b2b34"),s(24,24,14,14,fn,7);const a={code:{until:"protocol.py",siemens:"diagnostics.cpp",quest:"evaluate.py"}[e],scope:"PRESSURE   /   LIVE SIGNAL",router:"RUGGEDCOM   /   LINK STATUS",guard:"AI EVALUATION   /   GUARDRAILS",data:"BIGQUERY   /   TRANSCRIPT VALIDATION",logs:"TERMINAL   /   OUTPUT"};if(r(a[t],58,41,27),t==="code"){const c=_v[e],l=Math.floor(n*46)%330;let u=0;for(let h=0;h<c.length;h++){const f=100+h*36,d=c[h].slice(0,Math.max(0,l-u));r(String(h+1).padStart(2),22,f,23,"#787775"),r(d,86,f,26,[fn,Ea,hr,to][h%4]),l>=u&&l<=u+c[h].length&&s(86+d.length*15.65,f-21,4,25,Ea),u+=c[h].length+1}}if(t==="logs"){const c={quest:["Loading evaluation suite","Testing response constraints","Writing evaluation report"],until:["Connected to controller","Polling sensors","Protocol running"],siemens:["Build completed","Reading port state","Diagnostics running"]}[e];for(let l=0;l<7;l++)r(">",28,115+l*47,30,fn),r(c[(Math.floor(n*1.5)+l)%3],75,115+l*47,26)}if(t==="scope"){for(let c=0;c<16;c++)s(32+c*49,96,2,286,"#3f413e");for(let c=0;c<7;c++)s(32,96+c*47,735,2,"#3f413e");for(let c=0;c<2;c++){const l=[];for(let u=34;u<768;u+=3){const h=u*.021+n*3,f=c?0:Math.cos(u*7+n)*19;l.push([u,231+Math.sin(h)*76+Math.sin(h*3)*17+f])}o(l,c?fn:hr,c?5:2)}r("RAW",42,425,25,hr),r("FILTERED",152,425,25,fn)}if(t==="router"){for(let c=0;c<8;c++){const l=35+c*94,u=90+100*Math.abs(Math.sin(c*3.7+n));s(l,326-u,68,u,fn,7),r("0"+(c+1),l+14,367,29)}r("8 LINKS UP",38,420,24,fn)}if(t==="guard"){const c=n%4,l=Math.floor(n/4)%2,u=l?to:fn,h=l?"Missing source":"Source included";r("MODEL OUTPUT",40,124,26,hr),s(34,153,292,106,"#393932",15),r(h,52,214,26),o([[326,205],[428,205],[525,132],[572,132]],fn,4),o([[428,205],[525,300],[572,300]],to,4),s(571,92,190,81,"#393e34",12),s(571,258,190,81,"#50352c",12),r("PASS",628,144,32,fn),r("REVIEW",607,312,32,to);const f=326+246*Math.min(1,c/2.6),d=205+(l?95:-73)*Math.min(1,Math.max(0,(f-428)/97));s(f-11,d-11,22,22,u,11),r(c<2.6?"Checking citation rule…":l?"Flagged for review":"All checks passed",40,401,32,u)}if(t==="data"){for(let c=0;c<89;c++){const l=8+Math.abs(Math.sin(n*3+c*.37)*Math.sin(c*8.5))*105;s(42+c*8,155-l/2,5,l,c/89<n%4/4?fn:hr,2)}r("“How do I reset my password?”".slice(0,Math.floor(n%4*14)),42,278,34),s(40,320,720,91,"#373833",10),r("INTENT",66,376,29,hr),r(n%4>2.05?"Account access   ✓":"Validating…",288,376,32,fn)}}function bh(i,t,e,n,r,s,o,a,c){const l=be(800,450,()=>{}),u=an(i,r,s,o,a,c,l);u.material.transparent=!1,u.material.depthWrite=!0;const h=l.image.getContext("2d");let f=-1;return t.push(d=>{const g=Math.floor(d*12);g!==f&&(f=g,vv(h,n,e.id,d),l.needsUpdate=!0)}),u}const bs=11248789,Ce=5000004,qn=1381394,bo=11897682,_i=jn(7993806),xv=jn(16774361),Tu=9527872;function Mv(i){for(const t of i.children){if(t.position.z+t.scale.z/2<-2.6||t.geometry.type!=="BoxGeometry")continue;const e=t.scale.z,n=new Mi(1,1,1,1,1,Math.ceil(e/.18));t.updateMatrix(),n.applyMatrix4(t.matrix);const r=n.attributes.position;for(let s=0;s<r.count;s++){const o=Math.max(0,-r.getZ(s)),a=Math.min(1,.38+o*.244);r.setX(s,r.getX(s)*a)}n.computeVertexNormals(),t.geometry=n,t.position.set(0,0,0),t.rotation.set(0,0,0),t.scale.setScalar(1)}}function yv(i,t){const e=t.id==="quest",n=gi(e?7623744:6643540,2),r=gi(e?11371624:11380894,2);Z(i,0,.057,-4.34,8.36,.08,8.4,r);for(let s=-4;s<=4;s++)Z(i,s,.098,-4.36,.006,.002,8.31,Ce);for(let s=0;s<9;s++)Z(i,0,.098,-s-.5,8.3,.002,.007,Ce);Z(i,0,1.52,-8.52,8.5,3,.19,1579028);for(let s=0;s<109;s++){const o=(s-54)*.076;Math.abs(o)>1.33&&Z(i,o,1.51,-8.4,.051,2.86,.091,e?6966320:4538681)}Z(i,0,1.51,-8.42,2.63,2.93,.18,n),Oo(i,t,0,2.357,-8.306,2.1,!0);for(const s of[-1,1]){Z(i,s*4.08,1.48,-4.32,.12,2.9,8.47,n),Z(i,s*3.996,1.655,-4.59,.04,2.02,6.82,jn(s===1?16771005:12169887));for(let o=0;o<=42;o++)Z(i,s*3.945,1.638,-8.02+o*.162,.117,2.07,.064,e?Tu:7497811).rotation.y=.47*s;for(const o of[.61,2.678])Z(i,s*3.974,o,-4.55,.16,.061,7.18,qn);Z(i,s*4.01,.192,-4.33,.08,.2,8.29,qn),Z(i,s*1.33,1.51,-8.303,.014,2.79,.016,jn(15972461))}Z(i,0,2.895,-4.38,8.22,.064,8.56,6314059);for(let s=0;s<16;s++)Z(i,0,2.806,-.39-s*.509,8.17,.128,.071,4077102);for(const s of[-2.62,0,2.62]){const o=s===0?.786:1;for(const a of[-1,1])Qt(i,s+a*.793,2.728,-7.1,.008,.346,qn);Z(i,s,2.564,-7.1,2.03,.068,.135,2827293,.009),Z(i,s,2.529,-7.1,1.989,.02,.096,xv),Ue(i,s,.103,-7.32,4.51,3.36,.72),Z(i,s,o,-7.32,2.52,.081,1.71,e?Tu:10063483,.011),Z(i,s,o-.067,-7.329,2.45,.058,1.621,qn);for(const a of[-1,1])Z(i,s+a*1.09,o/2,-7.34,.072,o-.1,1.47,Ce,.009),Z(i,s+a*1.09,.129,-7.34,.167,.08,1.62,he);if(s!==0){Ue(i,s,1.044,-7.27,3.32,2.61,.67),Z(i,s,.518,-7.37,2.03,.77,1.39,qn,.013);for(let a=0;a<3;a++)Z(i,s,.286+a*.24,-6.652,2,.222,.04,Ce,.004),Z(i,s,.349+a*.24,-6.602,.59,.015,.05,10913623,.006)}}}function Sv(i,t,e){const n=ne(i,.92,0,-5.74);Ue(n,0,.104,0,1.35,1.35),Qt(n,0,.312,0,.061,.383,Ce),Qt(n,0,.478,0,.32,.106,he),Qt(n,0,.528,0,.304,.042,t.color);for(let r=0;r<5;r++){const s=r*2*Math.PI/5,o=Math.sin(s),a=Math.cos(s);Z(n,o*.153,.195,a*.153,.068,.043,.335,Ce,.02).rotation.y=s,_n(n,o*.306,.152,a*.306,.05,.05,.05,he)}Re(n),e.push((r,s)=>{const o=Kn.smoothstep(s.sit,0,.63);n.position.x=.92-1.04*o,n.position.z=-5.74-.231*o}),Ue(i,-.21,.834,-7.16,1.7,.69);for(const[r,s,o,a,c]of[[-.194,.763,.443,"code",0],[.486,.548,.346,"logs",-.38]]){const l=ne(i,r,1.249,a==="code"?-7.21:-7.09);l.rotation.y=c,Z(l,0,-.408,0,.31,.026,.245,he,.01),Z(l,0,-.21,-.047,.049,.382,.046,Ce),Z(l,0,0,0,s+.026,o+.036,.042,qn,.012),bh(l,e,t,a,0,.003,.023,s,o),Z(l,s*.41,-o/2-.008,.024,.015,.003,.003,_i),Re(l)}Z(i,-.032,.83,-6.719,.95,.005,.471,Ce),Z(i,-.158,.844,-6.664,.412,.021,.155,he,.008);for(let r=0;r<15;r++)for(let s=0;s<5;s++){if(s===4&&r>4&&r<10)continue;const o=s===4&&r===4;Z(i,-.34+r*.026+(o?.065:0),.858,-6.716+s*.026,o?.153:.023,.011,.023,r===0&&!s?t.color:s===0?Ce:bs,.003)}_n(i,.206,.853,-6.648,.034,.023,.061,gn),Wi(i,[[.206,.847,-6.692],[.22,.841,-6.91],[.32,.835,-7.06],[.33,.84,-7.42]],.003,he),Ue(i,-.666,.833,-6.796,.22,.21),Qt(i,-.666,.887,-6.796,.049,.118,t.color),Qt(i,-.666,.946,-6.796,.045,.002,3614493),ye(i,new $c(.031,.006,8,19),t.color,-.715,.89,-6.796)}function Kc(i,t,e,n,r,s=2.19){Z(i,r,1.78,-8.023,s+.086,1.28,.15,qn,.052),bh(i,t,e,n,r,1.785,-7.94,s,1.174),Z(i,r,1.132,-8.023,.16,.18,.14,Ce)}function Th(i,t,e,n,r,s){const o=Wi(ne(i),e,.009,n),a=o.geometry.index.count;t.push((c,l)=>{const u=l.task==="connect"?Kn.smoothstep(l.workTime-r*1.15,.1,1):1;o.geometry.setDrawRange(0,Math.floor(a*u/3)*3),s.material=u<1?jn(15102776):_i})}function Ev(i,t,e){const r=ne(i,-2.62,1.042,-6.493);r.scale.setScalar(.66);const s=ne(r,2.62,-1.042,6.493);for(const[c,l]of[[-.95,1.05],[-.57,.82]]){Qt(s,-2.62+c,1.05+l/2,-7.48,.187,l,bs),_n(s,-2.62+c,1.05+l,-7.48,.187,.127,.187,gn);for(const u of[.22,.64])Qt(s,-2.62+c,1.05+u,-7.48,.195,.061,Ar);Qt(s,-2.62+c,1.196+l,-7.48,.06,.1,bo),Wi(s,[[-2.62+c,1.24+l,-7.48],[-2.62+c,1.42+l,-7.52],[-2.62+.38,2.22,-7.42],[-2.62+.43,1.5,-7.29]],.021,Ce)}Z(s,-2.62+.388,1.408,-7.41,1.3,.693,.765,gn,.056),Z(s,-2.62+.388,1.408,-7.019,1.174,.553,.037,Ce,.017);const o=ne(s,-2.62+.627,1.41,-6.965);Qt(o,0,0,0,.245,.116,he).rotation.x=Math.PI/2;for(let c=0;c<3;c++){const l=c*2*Math.PI/3;Qt(o,.13*Math.cos(l),.13*Math.sin(l),.07,.059,.035,gn).rotation.x=Math.PI/2}Re(o),t.push(c=>o.rotation.z=c*1.86),Z(s,-2.62+.058,1.476,-6.98,.415,.25,.035,he),Bi(s,-2.62+.058,1.519,-6.957,.32,.089,"PUMP","#edd1a8"),Z(s,-2.62,1.221,-6.69,.91,.35,.392,he,.04);for(let c=0;c<4;c++){const l=-2.926+c*.2;Qt(s,l,1.23,-6.485,.054,.044,bo).rotation.x=Math.PI/2;const u=Z(s,l,1.344,-6.475,.043,.023,.023,_i),h=[[-2.62-.62,1.19+c*.136,-7.41],[-2.62-.58,1.17,-6.69],[-2.62-.5+c*.088,1.073,-6.338],[l,1.11,-6.271],[l,1.222,-6.441]];Th(s,t,h,[Ar,3156001,gn,12948549][c],c,u)}for(let c=0;c<14;c++)Z(s,-2.62+1.041,1.41,-7.69+c*.041,.012,.298,.019,he);for(let c=0;c<4;c++)Bi(s,-2.62-.306+c*.2,1.118,-6.489,.112,.031,"CH 0"+(c+1),"#dddcd0");Bi(s,-2.62+.053,1.443,-6.956,.287,.046,"12.4 mL/min","#72efca"),Re(s);const a=2.62;Kc(i,t,e,"scope",a),bv(i,t,a)}function bv(i,t,e){const n=ne(i,e,1.042,-6.706);Z(n,0,.003,-.109,.96,.006,.676,2111030,.003);const r=be(1024,640,o=>{o.fillStyle="#83beba40";for(let a=0;a<50;a++)o.fillRect(a*21,0,1,640),o.fillRect(0,a*21,1024,1);o.fillStyle="#b8e4db",o.font="17px monospace",o.fillText("ESD   /   01                                  ANALOG INPUT",30,42)});an(n,0,.0065,-.117,.925,.574,r).rotation.x=-Math.PI/2,Z(n,0,.013,0,.187,.013,.062,15855329,.002);const s=be(1536,512,o=>{o.fillStyle="#3b4347";for(let a=0;a<63;a++)for(let c=0;c<14;c++){const l=c*31+30+(c>1?10:0)+(c>6?28:0)+(c>11?10:0);o.fillRect(19+a*24,l,11,11)}for(const a of[10,399])o.fillStyle="#0073c4",o.fillRect(10,a,1516,6),o.fillStyle="#ce3921",o.fillRect(10,a+95,1516,6)});an(n,0,.0196,0,.184,.06,s).rotation.x=-Math.PI/2;for(const[o,a]of[[-.042,.055],[.038,.032]]){Z(n,o,.024,0,a,.007,.025,2703460),Z(n,o,.029,0,.012,.004,.012,he),Z(n,o-a*.46,.03,0,.007,.006,.01,po);for(let c=0;c<12;c++)for(const l of[-1,1])Z(n,o+a*(c/13-.42),.026,.011*l,.0014,.009,.0014,bo);Z(n,o+.009,.03,0,.002,.002,.003,_i)}for(let o=0;o<6;o++){const a=-.065+o*.005,c=Wi(ne(n),[[a,.02,.019],[a,.039,.02],[.01,.046+o*.005,-.003],[.025+o*.005,.037,-.019],[.025+o*.005,.02,-.019]],.0012,[564975,14431514,15834162,2725237,2564903,16247767][o]);t.push((l,u)=>{const h=u.task==="board"?Kn.smoothstep(u.workTime-o*.79,.9,1.51):1;c.geometry.setDrawRange(0,Math.floor(c.geometry.index.count*h/3)*3)})}Z(n,-.24,.091,-.292,.302,.168,.208,bs,.012),Z(n,-.24,.092,-.186,.281,.143,.012,he),Bi(n,-.289,.108,-.179,.149,.046,"03.30 V","#79ffdc");for(const o of[-1,1])Qt(n,-.154,.095+o*.032,-.166,.021,.029,o===1?Ar:Ce).rotation.x=Math.PI/2,Wi(n,[[-.154,.095+o*.032,-.151],[-.151+o*.013,.052,-.126],[-.118+o*.016,.019,-.097],[-.084+o*.008,.041,-.05],[-.082,.02,o*.024]],.0024,o===1?Ar:he),Z(n,.188+o*.037,.019,-.053,.013,.013,.128,o===1?Ar:he,.004).rotation.y=.34;Re(n)}function wu(i,t,e,n){const r=ne(i,t,e,n);r.scale.setScalar(.389),i=r,t=e=n=0,Z(i,t,e,n,1.42,.383,.516,Ce,.032),Z(i,t,e,n+.259,1.368,.324,.033,bs),Z(i,t-.537,e,n+.288,.207,.253,.026,he),Bi(i,t-.537,e+.03,n+.308,.183,.052,"SIEMENS","#f5e5c1");for(let s=0;s<8;s++){const o=t-.321+s*.128;Z(i,o,e,n+.282,.116,.143,.026,he),Z(i,o,e-.04,n+.301,.077,.018,.016,bo),Z(i,o,e+.104,n+.301,.043,.019,.021,_i)}for(let s=0;s<16;s++)Z(i,t-.599+s*.081,e+.193,n,.032,.008,.328,he);Re(r)}function Tv(i,t,e){Kc(i,t,e,"router",-2.62,2.06),wu(i,-2.62,1.118,-6.644);for(const _ of[-1,1]){const m=-2.62+_*.955;for(let p=0;p<3;p++){const x=1.115+p*.157,M=-2.62+.05+_*(.025+p*.05);Z(i,m,x,-6.92,.37,.15,.62,Ce,.008),Z(i,m,x,-6.606,.357,.136,.012,he),Z(i,m,x,-6.598,.053,.056,.019,po),Z(i,m,x,-6.582,.038,.036,.029,qn);for(let b=0;b<12;b++)Z(i,m,x,-7.163+b*.038,.236,.003,.013,he),Z(i,m+_*.184,x,-7.163+b*.038,.004,.085,.016,qn);Bi(i,m+_*.104,x,-6.596,.077,.032,"0"+(p+1),"#d7dfdf");const v=Z(i,m-_*.114,x,-6.595,.017,.012,.013,_i),C=[[m,x,-6.575],[-2.62+_*.723,1.133,-6.161-p*.045],[M,1.086,-6.386],[M,1.118,-6.529]];Th(i,t,C,[Ar,12878117,8627609][p],p,v)}}const r=2.62;Z(i,r,1.766,-7.346,2.279,1.428,1.488,bs,.094),Z(i,r,1.792,-6.59,2.147,1.249,.064,Ce,.03),Z(i,r,1.849,-6.541,1.787,.823,.064,he,.032);const s=be(768,336,(_,m,p)=>{const x=_.createLinearGradient(0,0,0,p);x.addColorStop(0,"#f6f8ff"),x.addColorStop(.15,"#aeafb6"),x.addColorStop(.68,"#646d7e"),x.addColorStop(1,"#d5dce1"),_.fillStyle=x,_.fillRect(0,0,m,p),_.fillStyle="#11182786";for(let M=0;M<m;M+=12)for(let v=0;v<p;v+=12)_.fillRect(M,v,6,3)}),o=new on({map:s});Z(i,r,1.849,-6.497,1.689,.734,.035,o),wu(i,r,1.836,-6.497),Z(i,r,1.742,-6.434,1.44,.026,.135,Ce);const a=new on({transparent:!0,opacity:.21,depthWrite:!1});Z(i,r,1.849,-6.322,1.689,.734,.015,a),Z(i,r,1.303,-6.489,1.917,.239,.195,he,.039);for(const _ of[-1,1])Qt(i,r+_*.662,1.31,-6.351,.077,.096,po).rotation.x=Math.PI/2,Z(i,r+_*.823,1.31,-6.381,.05,.05,.05,_i);const c=be(512,104,()=>{});an(i,r-.208,1.308,-6.379,.779,.177,c);const l=c.image.getContext("2d"),u=be(768,336,(_,m,p)=>{const x=_.createLinearGradient(0,0,0,p);x.addColorStop(0,"#ffffffa8"),x.addColorStop(.19,"#f2f9ff1a"),x.addColorStop(.65,"#cfeeff0e"),x.addColorStop(1,"#d4f1ffd9"),_.fillStyle=x,_.fillRect(0,0,m,p),_.fillStyle="#ffffff1c",_.transform(1,0,-.54,1,0,0);for(const M of[191,536,602])_.fillRect(M,0,41,p)});for(const _ of[-1,1])Z(i,r+_*.867,1.849,-6.406,.045,.823,.22,he),Z(i,r,1.849+_*.389,-6.406,1.7,.046,.22,he);const h=an(i,r,1.849,-6.301,1.689,.734,u);h.renderOrder=2;for(const _ of[-1,1]){for(let m=0;m<7;m++)Z(i,r+_*.774,1.549+m*.094,-6.431,.049,.012,.122,po);Z(i,r+_*.662,1.355,-6.301,.007,.032,.004,gn)}Bi(i,r+.364,1.301,-6.382,.259,.041,"TEMP / CYCLE","#ccd5da");const f=new Ht(6209518),d=new Ht(16733478);let g;t.push((_,m)=>{const p=m.task==="switch"?m.workTime:_,x=.5-.5*Math.cos(p*1.12);o.color.lerpColors(f,d,Kn.smoothstep(x,.36,.64)),a.color.copy(o.color),h.material.opacity=.94-x*.56;const M=Math.round(-40+120*x);M!==g&&(g=M,l.clearRect(0,0,512,104),l.fillStyle=x>.5?"#ff955e":"#7bdeff",l.font="bold 76px monospace",l.textAlign="center",l.fillText((x>.5?"HEAT ":"COLD ")+M+"°C",256,78),c.needsUpdate=!0)})}function wv(i,t,e){for(const n of[-1,1]){const r=n*2.62;Kc(i,t,e,n===-1?"guard":"data",r),Z(i,r,1.108,-6.907,1.94,.112,.827,he,.05);for(let s=0;s<14;s++){const o=r-.812+s*.124,a=Z(i,o,1.18,-7.06,.076,.04,.279,s%5?_i:jn(13391160));t.push(c=>{a.scale.y=.01+.063*(1+Math.sin(c*2.2+s*.7))})}for(const s of[-.39,0,.39])Z(i,r+s,1.168,-6.683,.31,.056,.163,s===0?e.color:gn,.028);for(let s=0;s<4;s++){const o=ne(i);Z(o,0,0,0,.291,.014,.186,gn,.007);for(let a=0;a<3;a++)Z(o,0,.009,-.045+a*.044,.228,.005,.014,Ce);Re(o),t.push(a=>{const c=(a*.17+s*.25)%1;o.position.set(r-.903+1.806*c,1.076,-7.542)})}}}function Av(i){const t=ne(i.root),e=[];yv(t,i),i.id==="until"&&Mv(t),Sv(t,i,e),i.id==="until"&&Ev(t,e,i),i.id==="siemens"&&Tv(t,e,i),i.id==="quest"&&wv(t,e,i),Re(t);const n=new jl(15005183,16,8,1.18,.85,1.64);n.position.set(.8,2.78,-6.169),n.target.position.set(.05,1,-7.86);const r=new jl(16772832,58,14,.936,.49,1.45);return r.position.set(4.43,3.8,-3.75),r.target.position.set(-2.5,.05,-6.02),r.map=be(1024,1024,(s,o,a)=>{s.fillStyle="#fff",s.fillRect(0,0,o,a),s.filter="blur(5px)",s.fillStyle="#100e0a";for(let c=0;c<16;c++)s.fillRect(c*68,0,23,a);s.fillRect(0,486,o,36)}),t.add(n,n.target,r,r.target),{root:t,update:(s,o)=>e.forEach(a=>a(s,o))}}const vc=document.querySelector("#story"),Cv=vc.querySelector("h2"),Rv=document.querySelector("#role"),Pv=document.querySelector("#detail"),Lv=document.querySelector("#progress i"),Dv=document.querySelector("#next"),Au=document.querySelector("#exit"),en=(i,t,e)=>new D(i,t,e),fr=-4.31,Iv=-6.07,Uv={code:{offset:-.12,turn:-.09,lateral:1.24,height:1.84,depth:-5.19,aim:1.07,fov:39},connect:{offset:-.34,turn:-.36,lateral:1.67,height:2.22,depth:-4.31,aim:1.24,fov:44},board:{offset:.146,turn:.234,lateral:1.78,height:2.73,depth:-4.57,aim:1.15,fov:48},scan:{offset:.53,turn:.39,lateral:1.49,height:2.28,depth:-4.05,aim:1.19,fov:46},switch:{offset:.59,turn:.51,lateral:1.37,height:2.17,depth:-3.89,aim:1.23,fov:45}},eo=3.84;function xc(i){return i<.2?i*i/(2*.2*(1-.2)):i>1-.2?1-xc(1-i):(i-.2/2)/(1-.2)}function Nv(i,t,e,n,r){const{position:s,velocity:o}=t,a=en(i.x,0,i.z),c=s.clone().sub(a),l=mv[i.id];i.room??=Av(i),i.room.root.visible=!0,Rv.textContent=[i.name,i.dates,i.city].join("  ·  ");let u="enter",h=0,f=0,d=0,g=!1,_,m,p,x=e;const M={eye:en(0,1.64,-.66).add(a),target:en(0,1.11,fr).add(a),fov:46},v=(U,$)=>en(U,.109,$).add(a),C=v(0,fr),b=()=>Uv[l[d].task],w=()=>l[d].task==="scan"?l[d].station:1;function A(){const{station:U,task:$}=l[d];return v(U*2.62+b().offset*w(),$==="switch"?-5.82:Iv)}function y(){const U=de(h/eo,0,1),$=xc(U);s.lerpVectors(c,en(0,.109,fr),$).add(a),s.x=i.x+c.x*(1-Zt(U*2.8));const z=e.eye.z-a.z-c.z,K=M.eye.z-C.z,gt=K*Math.pow(z/K,1-Zt(U/.86)),at=de((gt-5)/(z-5),0,1)*(1-Zt(U/.49)),X=en(Ee(e.eye.x,i.x,Zt(U/.48)),Ee(M.eye.y,e.eye.y,at),s.z+gt),it=e.target.clone().lerp(s.clone().add(en(0,1.001,0)),Zt(U/.54));x={eye:X,target:it,fov:Ee(e.fov,M.fov,Zt(U/.65))};const ht=Zt(U/.39);i.doors.forEach((rt,yt)=>{rt.position.x=(yt?1:-1)*(.67+ht*1.36)})}function S(U=0){const{station:$,task:z}=l[d],K=$*2.62,gt=$===1?-1:1,{lateral:at,height:X,depth:it,aim:ht,fov:rt}=b(),yt=en(K+gt*(at+.24*U),X,it-.15*U),It=en(K,ht,z==="scan"?-7.13:-6.81);let St=rt-2*U;if(z==="code"){const $t=Zt((.93-innerWidth/innerHeight)*2);It.z+=$t*.11,St+=$t*9}if(z==="board"){const $t=u==="work"?Zt((f-.6)/2.16)*(1-Zt((f-5.62)/2.28)):0;yt.lerp(en(K-.38,1.73,-6.61),$t),It.lerp(en(K,1.068,-6.71),$t),St=Ee(St,26,$t)}return{eye:yt.add(a),target:It.add(a),fov:St}}function L(){const U=A(),$=s.clone(),z=v(U.x-i.x,fr),K=1.57+Math.abs($.x-U.x)*.53;_={start:$,via:z,destination:U,duration:K,from:x,to:S()},u="approach",f=0}function F(){const U=l[d];u="work",f=t.workTime=0,t.task=U.task,Cv.textContent=U.title,Pv.textContent=U.detail,vc.hidden=!1,r(440+d*90,.23)}function O(){m=t.reach,p=t.sit,u="stand",vc.hidden=!0,f=0}function H(){const U=s.clone(),$=g?C:v(U.x-i.x,fr),z=v(U.x-i.x,fr),K=Math.max(.96,(U.distanceTo(z)+z.distanceTo($))*.56+.37),gt=g?M:{eye:en((U.x-i.x)*.63,2.34,-1.17).add(a),target:v((U.x-i.x)*.65,-5.16).add(en(0,1,0)),fov:46};_={start:U,via:z,destination:$,duration:K,from:x,to:gt},u="return",f=0}function W(){u!=="enter"&&(c.set(0,0,2.71),e=n(c.clone().add(a)),h=eo),u="exit",r(386,.32)}Dv.onclick=()=>{u==="work"&&O()},Au.onclick=()=>{g||(g=!0,Au.hidden=!0,u==="enter"?W():u==="work"?O():(u==="approach"||u==="return")&&H())};function I(){const{from:U,to:$,start:z,via:K,destination:gt,duration:at}=_,X=de(f/at,0,1),it=Zt(X),ht=z.distanceTo(K),rt=K.distanceTo(gt),It=(ht+rt)*xc(X),St=Math.min(.57,ht/2,rt/2);if(It<ht-St)s.lerpVectors(z,K,It/ht);else if(It<ht+St){const Jt=(It-ht+St)/(2*St),Vt=K.clone().lerp(z,St/ht),R=K.clone().lerp(gt,St/rt);s.lerpVectors(Vt.lerp(K,Jt),K.clone().lerp(R,Jt),Jt)}else rt>0?s.lerpVectors(K,gt,(It-ht)/rt):s.copy(gt);x={eye:U.eye.clone().lerp($.eye,it),target:U.target.clone().lerp($.target,it),fov:Ee(U.fov,$.fov,it)};const $t=Math.sin(Math.PI*X)**2;x.target.x=Ee(x.target.x,s.x,$t*.77),x.eye.z+=$t*1.04,x.fov+=$t*6,X===1&&(u==="approach"?F():g?W():(d=(d+1)%l.length,L()))}function V(U,$){const z=s.clone();switch(f+=U,t.look=u==="exit"||u==="return"?0:Math.PI,(u==="work"||u==="stand")&&(t.look+=b().turn*w()),u){case"enter":h+=U,y(),h>=eo&&L();break;case"approach":case"return":I();break;case"work":{const X=de(f/l[d].duration,0,1);t.workTime=f,t.sit=t.task==="code"?Zt(f/1.04):0,t.reach=Zt((f-t.sit*.46)/.8),Lv.style.transform="scaleX("+X+")",x=S(Zt(X)),X===1&&O();break}case"stand":{t.reach=m*(1-Zt(f/.44)),t.sit=p*(1-Zt((f-.16)/.72)),f>=(p?.92:.48)&&H();break}case"exit":if(h-=U,y(),h<=0)return i.room.root.visible=!1,t.look=null,t.task="",o.set(0,0,0),{view:x,done:!0}}o.subVectors(s,z).setY(0).divideScalar(Math.max(1e-4,U)),i.room.update($,t);const K=de(1.13-innerWidth/innerHeight,0,.77),gt=u==="enter"||u==="exit"?Zt(h/eo):1;return{view:{...x,fov:x.fov+gt*K*55},done:!1}}return{site:i,update:V,get working(){return u==="work"}}}function Gn(i,t,e,n){const r=new qc(t.map(c=>new D(...c))),s=new No(r,14,e,7,!1),o=s.attributes.position,a=new D;for(let c=0;c<=14;c++){const l=c/14,u=r.getPointAt(l),h=.035+.965*Math.sin(Math.PI*(.2+.8*l))**.81;for(let f=0;f<8;f++){const d=8*c+f;a.fromBufferAttribute(o,d).lerp(u,1-h),o.setXYZ(d,a.x,a.y,a.z)}}s.computeVertexNormals(),ye(i,s,n,0,0,0)}function Fv(i){const t=ne(i);for(let e=0;e<31;e++){const n=e*Math.PI*2/31,r=Math.sin(n),s=Math.cos(n),o=Math.sin(7*n)*.007,a=Math.max(0,s),c=.105+.067*a-.044*Math.max(0,-s)+o,l=[[-.025,.249,-.013],[r*.048-.012,.278+o+a*.017,s*.068-.011],[r*.096,.233+o+a*.035,s*.111-.014],[r*.103+.01*s,.164+a*.056,s*.127-.004],[r*.106+.019*s,c,s*.14+.007]];if(Gn(t,l,.022+.005*a,e%3?4336679:6832429),e%2){const u=l.slice(1).map(([h,f,d],g)=>[h+r*.021,f+.019-g*.005,d+s*.023]);Gn(t,u,.0026,12354648)}}Gn(t,[[-.085,.252,.027],[-.048,.298,.108],[.053,.26,.14],[.086,.164,.101]],.022,5649959),Gn(t,[[-.063,.248,.09],[-.024,.28,.142],[.034,.218,.152],[.021,.146,.138]],.01,3547935);for(const e of[-1,1])Gn(t,[[e*.011,.132,.127],[e*.041,.143,.117],[e*.071,.134,.092]],.005,3487029),Gn(t,[[e*.021,.11,.125],[e*.043,.114,.117],[e*.064,.111,.099]],.003,2236962),Gn(t,[[e*.043,.114,.116],[e*.043,.108,.118],[e*.043,.104,.118]],.004,2236962),Gn(t,[[e*.11,.104,.012],[e*.113,.117,-.005],[e*.11,.088,-.011]],.003,6709080);return Gn(t,[[-.028,.041,.125],[0,.038,.13],[.026,.041,.125]],.0026,5326142),Re(t),t}function Ov(i,t){const e=ne(i),n=Fv(t),r=1978699,s=14728066,o=(a,c,l)=>Wi(e,a,c,l);for(const a of[-1,1]){o([[0,.464,-.157],[a*.09,.467,-.149],[a*.176,.476,-.104],[a*.225,.5,-.046]],.005,r),o([[0,.47,-.157],[a*.09,.473,-.149],[a*.176,.482,-.104],[a*.225,.506,-.046]],.0028,s),o([[a*.207,.493,-.069],[a*.164,.347,-.102],[a*.146,.19,-.091],[a*.177,-.106,-.114]],.004,r),o([[a*.021,.48,-.151],[a*.076,.51,-.15],[a*.16,.54,-.111]],.003,s),o([[a*.111,.579,.073],[a*.091,.509,.151],[0,.344,.161],[0,-.11,.15]],.008,r),o([[a*.101,.58,.073],[a*.086,.509,.151],[0,.37,.161]],.004,s),o([[a*.106,.331,.141],[a*.157,.343,.121],[a*.194,.357,.081]],.007,r);for(let c=0;c<4;c++){const l=-.099+.032*c;o([[a*.186,l,-.095],[a*.135,l+.055,-.133],[a*.067,l+.079,-.161]],.0028,c%2?s:r)}}for(const[a,c,l]of[[.603,.023,r],[.623,.012,s],[.635,.009,r],[-.122,.019,r],[-.101,.004,s]]){const u=a>0;o(Array.from({length:23},(h,f)=>{const d=(f-11)*Math.PI/11;return[(u?.111:.212)*Math.sin(d),a+.008*Math.sin(3*d),(u?-.095:-.165)*Math.cos(d)-(u?0:.016)]}),c,l)}return Re(e),a=>{n.visible=e.visible=a}}const nn=(i,t,e)=>new D(i,t,e),Bv=nn(0,1,0),To=new Yi({color:2368290,roughness:.93}),Mc=new Yi({color:1973532,roughness:.87}),Cu=new Yi({color:1512982,roughness:.51}),$n=new Yi({color:3683633,roughness:.6,metalness:.17});function as(i,t,e,n=0){const r=[],s=[];for(let l=0;l<t.length;l++){const[u,h,f,d=0]=t[l];for(let g=0;g<36;g++){const _=2*Math.PI*g/36,m=1+n*(Math.cos(7*_+u*3)+.38*Math.sin(12*_-u*6));if(r.push(h*m*Math.sin(_),u,d+f*m*Math.cos(_)),l>0){const p=(l-1)*36+g,x=(l-1)*36+(g+1)%36;s.push(p,x,x+36,p,x+36,p+36)}}}const a=(t.length-1)*36;for(let l=1;l<35;l++)s.push(0,l+1,l,a,a+l,a+l+1);const c=new me;return c.setAttribute("position",new Xt(r,3)),c.setIndex(s),c.computeVertexNormals(),ye(i,c,e,0,0,0)}function no(i,t,e,n=.032){const r=as(i,t,e,n);return(s,o)=>{const a=s.clone().sub(o);r.position.copy(o),r.scale.y=a.length(),r.quaternion.setFromUnitVectors(Bv,a.normalize())}}function Ru(i,t,e,n){const r=t.clone().sub(i),s=r.length()*.5;return r.normalize(),e.addScaledVector(r,-e.dot(r)).normalize(),i.clone().lerp(t,.5).addScaledVector(e,Math.sqrt(Math.max(1e-4,n*n-s*s)))}function zv(i){as(i,[[-.16,.214,.161,-.018],[-.147,.215,.164,-.018],[.02,.203,.154],[.19,.185,.136],[.411,.226,.159,.006],[.505,.244,.153],[.551,.241,.127],[.598,.125,.094],[.622,.081,.089]],To,.018),as(i,[[.54,.084,.076],[.689,.066,.069],[.736,.085,.069,.013]],$n);const t=ne(i,0,.662,.018);as(t,[[-.018,.043,.044,.069],[.011,.075,.077,.048],[.055,.091,.103,.023],[.11,.099,.125,.001],[.159,.105,.125,-.005],[.204,.098,.115,-.013],[.247,.076,.092,-.017],[.271,.047,.056,-.019],[.278,.018,.025,-.018]],$n);for(const e of[-1,1])_n(t,e*.099,.099,-.003,.014,.032,.022,$n);return _n(t,0,.083,.121,.016,.03,.021,$n),t}function kv(i,t){const e=ne(i);Z(e,0,-.066,.062,.123,.043,.313,Cu,.019),as(e,[[-.055,.062,.152,.065],[-.011,.061,.146,.059],[.027,.057,.088,.008],[.069,.048,.061]],Cu);const n=ne(i);_n(n,0,-.038,.01,.034,.068,.052,$n);const r=[];for(let s=0;s<4;s++){const o=_n(n,0,-.114,.042-.021*s,.012,.052-Math.abs(s-1)*.005,.012,$n);r.push(o)}return _n(n,-t*.023,-.051,.055,.016,.047,.018,$n).rotation.x=-.47,{side:t,foot:e,palm:n,fingers:r,thigh:no(i,[[-.12,.083,.095],[0,.086,.102],[.19,.09,.104],[.68,.106,.127],[1,.109,.119],[1.12,.092,.098]],Mc),shin:no(i,[[-.052,.089,.106],[-.02,.087,.11],[.01,.082,.105],[.09,.09,.115],[.26,.083,.101],[.73,.085,.099],[1.09,.086,.102]],Mc,.045),upper:no(i,[[-.13,.062,.069],[.16,.068,.074],[.79,.079,.089],[1,.078,.087],[1.14,.06,.071],[1.19,.035,.048]],To),lower:no(i,[[.012,.054,.055],[.053,.054,.055],[.102,.052,.054],[.615,.068,.076],[.93,.064,.068],[1.15,.06,.059]],To),print:Ue(i,0,.022,0,.41,.65,.7)}}function Hv(i,t){const e=i.workTime||0,n=Math.sin(12*e+t*1.31),r=Math.sin(e*3.24+t*1.57);switch(i.task){case"board":{const s=Zt((e-5.43)/.78),o=.5-.5*Math.cos((e-.88)*Math.PI*2/.79+(t<0?1.8:0));return nn(t*(.085+.088*s)+.017-.028*Zt(e/5),1.028+.041*o,.466-.025*o-.182*s)}case"connect":return nn(t*.189-.085,1.161+.034*r,.276+.047*r);case"scan":return nn(t*.169-.203*Math.sign(i.look-Math.PI),1.164+.054*r,.443);case"switch":return nn(t*.271+.04*Math.cos(e*2.3),1.219+.051*r,.394+.019*r);default:return nn(t*.096+.024*r,.801+.009*n,.454)}}function Vv(i){const t=ne(i),e=ne(t),n=zv(e),r=[-1,1].map(d=>kv(t,d)),s=Ue(t,0,.019,0,1.24,.78,.49);let o,a=!1;function c(d){d!==a&&(a=d,o??=Ov(e,n),o(d),To.color.setHex(d?4619444:2368290),Mc.color.setHex(d?3555416:1973532),$n.color.setHex(d?16172451:3683633),$n.metalness=d?0:.17)}let l=0,u=0,h=Math.PI-.19;function f(d,g,_){const{position:m,velocity:p,look:x,sit:M,reach:v,task:C}=_,{airborne:b=0,landing:w=0}=_;s.visible=!b;const A=p.length();u=Ee(u,Math.min(A/1.38,1),Pn(12,d));const y=de(4.15+A*1.71,4.15,10.1);l+=y*d,t.position.copy(m);const S=A>.065?Math.atan2(p.x,p.z):x;S!==null&&(h+=Math.atan2(Math.sin(S-h),Math.cos(S-h))*Pn(9,d)),t.rotation.y=h;const F=1.045+(.003*Math.sin(2.07*g)-u*(.028*Math.cos(l*2)+.014))-.441*M-.315*w-.088*b,O=v*(C==="board"?.305:.179)+u*.064+.57*w+.12*b;e.position.set(Math.sin(l)*.021*u,F,-.08*M),e.rotation.set(O,.104*u*Math.cos(l),u*.022*Math.sin(l),"YXZ"),n.rotation.set(.016*Math.sin(g*1.37)+v*(C==="code"?.038:.227),.118*Math.sin(g*.78)+v*.072*Math.cos(g*2),.008*Math.sin(g));for(const H of r){const{side:W,foot:I,palm:V}=H,U=(l/(Math.PI*2)+(W===1?0:.5))%1,$=de(.776*u*y/(2*Math.PI*Math.max(.1,A)),.36,.52),z=Math.max(0,(U-$)/(1-$)),K=u*(z?-Math.cos(z*Math.PI):1-2*U/$),gt=Math.sin(Math.PI*z)*u,at=nn(W*(.132-u*.044),.091+gt*.136,.39*K+.408*M);at.z+=W*(.29*b+.21*w),at.y+=(.16+W*.11)*b,H.print.visible=!b;const X=nn(e.position.x+W*.109,F,e.position.z),it=Ru(X,at,nn(W*.08,0,1),.48);H.shin(it,at),H.thigh(X,it),I.position.copy(at),I.rotation.set(gt*.51*Math.cos(z*Math.PI),W*.083,0),H.print.position.set(at.x,.02,at.z+.05);const ht=nn(W*.234,.505,0).applyQuaternion(e.quaternion).add(e.position),rt=nn(W*.264,F-.148+.054*u,.052-K*.24);rt.x+=W*(.52*b+.16*w),rt.y+=.69*b+.09*w,rt.z+=W*.17*b+.52*w,rt.lerp(Hv(_,W),v),_.desk&&(rt.y+=.031*v);const yt=Ru(ht,rt,nn(W*.51,-.73,-1),.341);V.position.copy(rt),V.rotation.set(-1.05*v-.193,W*v*1.31,W*v*.08),H.fingers.forEach((It,St)=>{const $t=C==="code"?Math.max(0,Math.sin(g*15+St*2+W)):0;It.rotation.z=W*v*(.15+.39*$t),It.position.x=-W*v*(.009+.015*$t)}),H.upper(ht,yt),H.lower(yt,rt)}return n.localToWorld(nn(0,.278,0))}return{animate:f,setStyle:c}}const io=document.querySelector("#reset"),Xn=document.querySelector("#stick"),Pu=Xn.firstElementChild,Gv=2*Math.PI,Wv=i=>Math.atan2(Math.sin(i),Math.cos(i)),dr=new D,ba=new Fc,Lu=new D;function Xv(i,t,e,n){let r=0,s=.31,o=0,a=s,c=0,l=!1,u=1,h,f=0,d=0,g=0,_=0;const m=new Map,p=new pt,x=()=>{const[y,S]=m.values();return y.distanceTo(S)};function M(){l=!1,r=Wv(r),o=0,a=.31,u=1,io.hidden=!0}io.onclick=M;function v(y){t.free&&(n(),u=de(u*y,.82,innerWidth<innerHeight?4:2.75),io.hidden=!1)}i.addEventListener("wheel",y=>{y.preventDefault(),v(Math.exp(-y.deltaY*.00145))},{passive:!1}),i.onpointerdown=y=>{y.button===0&&(i.setPointerCapture(y.pointerId),m.set(y.pointerId,new pt(y.clientX,y.clientY)))},i.onpointermove=y=>{const S=m.get(y.pointerId);if(!S)return;const L=y.clientX-S.x,F=y.clientY-S.y,O=m.size===2?x():0;if(S.set(y.clientX,y.clientY),O)return v(x()/O);m.size!==1||!(L||F)||(n(),t.free?(l=!0,io.hidden=!1,o-=L*Gv/Math.max(520,innerWidth),a=de(a+F*.005,.022,1.22)):(f=de(f-L*.004,-.66,.66),d=de(d+F*.003,-.4,.48)))},i.onlostpointercapture=i.onpointerup=i.onpointercancel=y=>m.delete(y.pointerId);function C(){h=void 0,p.set(0,0),Pu.style.transform=""}Xn.onpointerdown=y=>{h!==void 0||!t.free||(h=y.pointerId,Xn.setPointerCapture(h),n(),Xn.onpointermove(y))},Xn.onpointermove=y=>{if(h!==y.pointerId)return;const S=Xn.getBoundingClientRect();p.set(y.clientX-S.left-S.width/2,y.clientY-S.top-S.height/2).divideScalar(33).clampLength(0,1),Pu.style.transform="translate("+p.x*33+"px,"+p.y*33+"px)"},Xn.onlostpointercapture=Xn.onpointerup=Xn.onpointercancel=y=>{y.pointerId===h&&C()},window.addEventListener("blur",C);const b=wn.map(y=>new Qn(new D(y.x-4.98,0,y.z-9),new D(y.x+4.98,9,y.z+(y.id==="quest"?1:.78)))).concat(e);function w(y,S){if(r=Ee(r,o,Pn(14,S)),s=Ee(s,a,Pn(14,S)),c=Ee(c,l?1:0,Pn(l?4.2:5,S)),c<.001&&!l)return r=o=c=0,y;const L=Zt(c);dr.copy(t.position),dr.y+=1.12;const F=y.target.clone().lerp(dr,L),O=y.eye.clone().sub(y.target);let H=Ee(O.length(),(ke?10.2:9.4)/u,L),W=Ee(Math.atan2(O.y,O.z),s,L);const I=r*L;ba.set(dr,new D(Math.sin(I),0,Math.cos(I)));for(const U of b){if(U.containsPoint(dr)||!ba.intersectBox(U,Lu))continue;const $=Lu.distanceTo(dr)-.23;$>H*Math.cos(W)||($<3.5&&(W=Math.max(W,Math.acos(Math.max(.04,$/3.5)))),H=Math.min(H,Math.max(2.45,$/Math.cos(W))))}const V=F.clone().addScaledVector(ba.direction,H*Math.cos(W));return V.y+=H*Math.sin(W),{eye:V,target:F,fov:Ee(y.fov,ke?53:39,L)}}function A(y,S,L,F){if(L||(f=d=0),g=Ee(g,f,Pn(9,S)),_=Ee(_,d,Pn(9,S)),!L&&Math.abs(g)+Math.abs(_)<.001)return y;const O=y.eye.clone().sub(t.position).applyAxisAngle(pe.DEFAULT_UP,g).add(t.position);return O.x=de(O.x,F.x-3.64,F.x+3.64),O.y=de(O.y+_,1.5,2.66),{...y,eye:O}}return{home:M,frame:w,interior:A,release:C,joystick:p,get zoom(){return u},get angle(){return r*Zt(c)},get rotating(){return c>.001}}}const wh=["   .---.   ","  /+===+\\  "," /+/. .\\+\\ "," |:|^ ^|:| ","  \\:---:/  "," .-+===+-. ","/=//|||\\\\=\\"],qv=["|/ :|: \\|","|  :|:  |","/_/:|:\\_\\","  || ||  ","  =/ \\=  "],Cn=i=>(i=Math.min(1,Math.max(0,i)))*i*(3-2*i),Le=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function pr(i,t){const e=Math.floor(i);return Le(e,t)+(Le(e+1,t)-Le(e,t))*Cn(i-e)}function Yv(i){const t=i.getContext("2d"),e=document.createElement("canvas"),n=["#0a1011","#112022","#183032","#1c4041","#295454","#3a706a","#549484","#74b199","#a4d8b3","#cbffe0","#fbffff","#df6642","#ff9460","#ffb67c","#82ffb5"],r=["#fff8eb","#e4d8cc","#c7c1bf","#a0b4bb","#7695a8","#507e8b","#35696b","#294c66","#253e5a","#28558b","#142338","#cf482d","#ed7243","#f6ad52","#a73d2b"];let s,o,a,c,l;function u(){const _=Math.min(2,devicePixelRatio),m=Math.round(i.clientWidth*_),p=Math.round(i.clientHeight*_),x=document.documentElement.classList.contains("sketch")?r:n;if(i.width===m&&i.height===p&&s===x)return;s=x,i.width=m,i.height=p;const M=Math.max(4,Math.min(i.clientHeight/92,i.clientWidth/165));o=Math.ceil(i.clientWidth/M),a=Math.ceil(i.clientHeight/(M*1.76)),c=m/o,l=p/a,e.width=2304,e.height=s.length*40;const v=e.getContext("2d");v.font="bold 36px monospace",v.textAlign="center",s.forEach((C,b)=>{v.fillStyle=C;for(let w=0;w<96;w++)v.fillText(String.fromCharCode(w+32),w*24+12,b*40+32)})}function h(_,m,p,x,M=!1){if(_<-1||m<-1||_>=o||m>=a)return;const v=Math.round(_*c),C=Math.round(m*l);M&&t.fillRect(v,C,Math.ceil(c),Math.ceil(l)),p!==" "&&t.drawImage(e,(p.charCodeAt(0)-32)*24,x*40,24,40,v,C,c,l)}function f(_,m,p,x,M=!1){for(let v=0;v<p.length;v++)(M||p[v]!==" ")&&h(_+v,m,p[v],x,!0)}function d(_,m,p,x,M){const v=Math.sin(M*1.5+_*.03);for(let C=0;C<p;C++){const b=Math.floor((1-C/p)*p*(.17+Le(C,p)*.29));for(let w=-b;w<=b;w++)w&&Le(C,w)<.2||h(_+w+v*(C/p)**2,m-C,w===0?"|":w>0?"\\":"/",x+(w>0?2:0),!0)}}function g(_,m,p,x){const M=p*12.4,v=Cn(p*2.6),C=.57*Math.abs(Math.sin(M))*v,b=m-5-C,w=1.55*v*(1-x),A=_+w,y=(S,L,F,O,H)=>{const W=Math.ceil(Math.max(Math.abs(F-S),Math.abs(O-L)));for(let I=0;I<=W;I++){const V=I/Math.max(W,1),U=S+(F-S)*V,$=L+(O-L)*V;f(U,$,Math.abs(S-F)<1?"||":(F-S)*(O-L)<0?"/#":"#\\",H)}};for(const S of[-1,1]){const L=S*Math.sin(M)*v*(1-x),F=Math.max(0,S*Math.cos(M))*v*(1-x),O=_+L*4.7-F*4+S*(1+x*2),H=m-1-F*2.65-Math.abs(L)-x*(1+S*.74),W=_+2.6*L+F*2.1+x*3,I=S>0?10:7;y(_,b,W,b+2-L-x,I),y(W,b+2-L-x,O,H,I),f(O,H,"L==",I);const V=A-L*3+S*(2+x*2);y(A,b-3,V,b-1-x*3,I),y(V,b-1-x*3,V+v*2.1-L*2+S*x*2,b+L-v-x*5,I)}for(let S=0;S<5;S++)f(_-1+w*S/4,b-S,S===4?"/##\\":"|@@|",9,!0);f(A-1,b-7,".--.",10),f(A-1,b-6,"|@@|",10),f(A-1,b-5,"'##'",10)}return(_,m,p,x)=>{u(),t.fillStyle=s[0],t.fillRect(0,0,i.width,i.height);const M=m==="run",v=Math.max(0,p-4.25),C=Math.max(0,v-.53),b=M?Cn(p/.95):0,w=M?32*Math.max(0,p-.34)*Cn(p-.34):0,A=w-o*b*.12,y=Math.floor(a*(.81-.08*b)-C**2*a*.76),S=y-Math.floor(a*.054),L=Math.floor(o*(.64-.18*b)+128*b-w),F=o*.755-A*.15,O=S-a*.239,H=Math.min(a*.105,o*.092),W=" .:-=+*ox%#@",I=(z,K)=>pr(z/31,K)*.71+pr(z/11,K)*.21+pr(z/3,K)*.08;for(let z=0;z<o;z++){const K=Math.floor(z+A),gt=[0,1,2].map(at=>{const X=z+A*(.18+at*.12);return S-a*((.26-at*.058)*I(X,at+91)+.073-at*.035)});for(let at=0;at<Math.min(a,y+12);at++){const X=Le(z,at),it=(z-F)*c/l,ht=at-O;if(at<gt[0]&&at<gt[1]&&at<gt[2]){it*it+ht*ht<H*H?h(z,at,"@#%&"[Math.floor(X*4)],ht<-H*.27?11:ht<H*.48?12:13):X>.992&&h(z,at,X>.998?"+":".",Math.round(3+Math.sin(_+z)*2));continue}if(at<S){const rt=at>=gt[2]?2:at>=gt[1]?1:0,yt=(at-gt[rt])/a,It=Le(z-at,rt)*.27+Math.min(1,yt*10),St=Math.floor(Math.min(11,1+X*3+It*5));h(z,at,W[St],Math.max(1,5-rt*2+Math.round(It*1.7)))}else if(at<y||z>=L){const rt=pr(z/4+_*.66,at)*.68+X*.32;rt>.34&&h(z,at,rt>.69?"=":"-",Math.abs(it)<H*rt&&rt>.62?12:Math.floor(2+rt*3))}}if(!(z>=L||y<-a)){for(let at=Math.max(0,y);at<a;at++){const X=at-y;if(L-z<X*.48+pr(at*.41,6)*3)continue;const it=Le(K,at),ht=pr((K+Math.floor(X*.3))*.27,11);h(z,at,X===0?"=-+"[Math.floor(it*3)]:W[Math.floor(ht*5+it*4)],X===0?8:1+Math.floor(ht*2),!0)}Le(K,4)>.76&&h(z,y-1,"/|\\."[Math.floor(Le(K,7)*4)],5,!0)}}for(let z=0;z<6;z++){const K=o*.53+z*3.6-A*.31+Math.sin(_*.34+z)*2;f(K,S-a*.29+3*Math.cos(z+.6),Math.sin(_*3+z)>0?"v":"^",6)}for(let z=0;z<21;z++){const K=(z-2)*13-A;K>L-9||K<-8||K>o+8||z>3&&(z-2)*13<o*.61||d(K,y-1,Math.floor(a*(.1+Le(z,11)*.2)),3,_)}if(m==="go"||M){const z=Cn(p*2),K=Math.floor(o*.264-A),gt=[...wh,...qv];gt.forEach((at,X)=>{(M||X>=gt.length*(1-z))&&f(K-Math.floor(at.length/2),y-gt.length+X,at,X===3?10:14,!0)})}if(!M)return;if(y<a-12){const z=t.createLinearGradient(0,y*l,0,(y+12)*l);z.addColorStop(0,s[0]+"00"),z.addColorStop(1,s[0]),t.fillStyle=z,t.fillRect(0,Math.max(0,y*l),i.width,i.height),t.fillStyle=s[0]}const V=Cn(v*3),U=o*(.34+.12*b+.04*V),$=a*(.81-.08*b-.144*Math.sin(Math.min(1,v)*Math.PI)-.11*Cn(v/1.35));if(C>.18)for(let z=0;z<o;z++){const K=Le(z,4),gt=Math.floor((Le(z,9)*a+C*a*(.6+K))%(a+19));for(let at=0;at<15;at++){const X=Math.floor((at===0?8:4-at*.25)*Cn((C-.18)*2));h(z,a-gt+at,"01.:/|+#"[Math.floor(Le(z+gt,at)*8)],X)}}if(p<.42)for(let z=0;z<52;z++)h(U+(Le(z,2)-.5)*29*(1-p*2),$-Le(z,3)*14,"+",9);if(p>.15&&x<.56&&g(U,$,Math.max(0,p-.34),V),x>0)for(let z=0;z<o;z++){const K=Cn(x*1.64-.64*Le(z,7));t.clearRect(Math.floor(z*c),i.height*(1-K),Math.ceil(c)+1,i.height*K)}}}function $v(i){const t=document.querySelector("#boot"),e=document.querySelector("#input"),n=document.querySelector("#command"),r=document.querySelector("#hint");let s=!1;const o=Yv(document.querySelector("#ascii")),a=matchMedia("(prefers-reduced-motion: reduce)").matches;let c="yes",l=0,u=0,h=0,f;function d(x,M){const v=document.getElementById(x);v.hidden=!1,v.className="typing",n.style.opacity="0",r.textContent="",e.value="",e.placeholder="/"+c;let C=a?M.length:0;e.oninput=()=>{C=M.length},clearInterval(f),f=setInterval(()=>{v.textContent=M.slice(0,++C),!(C<M.length)&&(clearInterval(f),v.className="",n.style.opacity="",r.textContent||(r.textContent="Type /"+c+" and press Enter"),matchMedia("(pointer:fine)").matches&&e.focus({preventScroll:!0}))},39)}function g(x){s||(s=!0,i(x,wh.join(`
`)))}function _(x){c!=="done"&&(clearInterval(f),c="done",t.remove(),window.removeEventListener("keydown",m),g(x))}function m(x){x.key==="Escape"?_(!0):x.key==="/"&&c!=="run"&&document.activeElement!==e&&e.focus()}window.addEventListener("keydown",m),t.querySelector(".screen").onclick=()=>{c!=="run"&&e.focus()},document.querySelector("#skip").onclick=()=>_(!0),n.onsubmit=x=>{if(x.preventDefault(),!(c!=="yes"&&c!=="go")){if(e.value.trim().toLowerCase()!=="/"+c){r.textContent="Expected /"+c+" — try again",e.select();return}l=0,c==="yes"?(c="go",document.querySelector("#accepted").hidden=!1,d("reply","Come with me then, Neo.")):(c="run",e.blur(),t.classList.add("running"),a&&_(!0))}},d("question","Would you like to explore?");function p(x){if(c==="done")return;l+=Math.min(.08,(x-(u||x))/1e3),u=x;const M=c==="run";if(x-h>=(M?16:a&&l>.6?330:64)){const v=M?Cn((l-5.92)/.78):0;if(o(a?0:x/1e3,c,l,v),h=x,v>.33&&g(!1),v>=1)return _(!1)}requestAnimationFrame(p)}requestAnimationFrame(p)}const Rr=(i,t,e)=>new D(i,t,e),mo=Rr(0,1.195,-.993),Ah=.768,Ch=.48,ro=12501699,Ta=5592666,Du=11038533;function Zv(i){Ue(i,0,.023,-.82,3.65,2.7,.48),Z(i,0,.722,-.84,2.16,.074,.898,Du,.021),Z(i,0,.675,-.84,2.04,.034,.83,6307883);for(const n of[-1,1]){const r=n*.94;Z(i,r,.329,-.847,.053,.66,.754,Du,.008),Z(i,r,.019,-.847,.057,.036,.77,he,.006),Z(i,r,.635,-.849,.125,.071,.757,7359023)}Z(i,0,.518,-1.216,1.85,.254,.031,7950132),Ue(i,0,.761,-1.061,.574,.392,.42),Z(i,0,.768,-1.056,.259,.015,.215,ro,.007),Z(i,0,.935,-1.074,.129,.328,.021,ro,.008).rotation.x=.09,Z(i,0,1.164,-1.022,.803,.585,.048,ro,.021),Z(i,0,1.195,-1.001,.793,.507,.013,he,.006),_n(i,0,1.44,-.994,.003,.003,.002,Ta),Z(i,0,.771,-.543,.414,.021,.159,ro,.008);for(let n=0;n<15;n++)for(let r=0;r<5;r++){const s=r===4&&n===4;r===4&&n>4&&n<10||Z(i,-.182+.026*n+(s?.065:0),.785,-.6+r*.028,s?.154:.023,.009,.024,gn,.003)}_n(i,.31,.779,-.546,.036,.021,.06,gn);const t=12005401;Qt(i,-.792,.774,-1.058,.115,.029,t),Qt(i,-.792,.938,-1.058,.045,.331,t,.027),_n(i,-.792,1.095,-1.058,.183,.143,.183,t),Qt(i,-.792,1.057,-1.058,.18,.089,t,.176),Qt(i,-.792,1.006,-1.058,.155,.011,jn(16766624));for(const[n,r]of[2310712,14140562,10043171].entries()){const s=ne(i,.706,.779+n*.036,-.637);s.rotation.y=.09-n*.13,Z(s,0,0,0,.304,.034,.195,r,.003),Z(s,0,0,.004,.288,.024,.192,gn),Re(s)}Qt(i,.773,.843,-1.043,.072,.168,gn,.099),Qt(i,.773,.925,-1.043,.09,.009,3417376);for(let n=0;n<12;n++){const r=n*2.399,s=Math.cos(r)*.084,o=Math.sin(r)*.083,a=1.096+.083*Math.cos(n);Wi(i,[[.773,.923,-1.043],[.773+s*.42,a-.072,-1.043+o*.42],[.773+s,a,-1.043+o]],.0026,3424296),_n(i,.773+s,a,-1.043+o,.028,.068,.017,n%2?4350787:6648396).rotation.set(o*10,r,-s*11)}Re(i);const e=ne(i);return Ue(e,0,.023,0,1.08,1.08,.57),Qt(e,0,.044,0,.27,.045,Ta),Qt(e,0,.239,0,.044,.366,Ta),Qt(e,0,.409,0,.273,.078,4993834),Qt(e,0,.46,0,.269,.039,8933433,.256,48),Re(e),e}function jv(i,t,e,n){const r=Rr(t?-4.66:-5.92,0,e-.68),s=ne(i,r.x,0,r.z),o=Zv(s),a=new zc(n);a.colorSpace=Oe,a.anisotropy=4;const c=an(s,mo.x,mo.y,mo.z,Ah,Ch,a);c.material.transparent=!1,c.material.depthWrite=!0;const l=document.querySelector("#use-mac"),u=r.clone().add(Rr(0,1.65,-1.01)),h=()=>r.clone().add(o.position);function f(_){const m=Zt((_-.48)/.79);o.position.set(-.7*(1-m),0,.061+.091*(1-m)),c.material.color.setScalar(.105+.895*Zt((_-1.39)/.57))}f(0);function d(_,m){const p=u.clone().project(_),x=(p.x+1)*innerWidth/2,M=(1-p.y)*innerHeight/2,v=m.distanceTo(r)<2.5;l.hidden=p.z>1||p.z<0||x<40||x>innerWidth-40||M<120||M>innerHeight-45,l.classList.toggle("near",v),l.style.transform="translate("+de(x,61,innerWidth-61)+"px,"+M+"px) translate(-50%,-100%)"}function g(_){const m=_.x-r.x,p=_.z-r.z+.84;Math.abs(m)<1.3&&Math.abs(p)<.68&&(1.3-Math.abs(m)<.68-Math.abs(p)?_.x=r.x+Math.sign(m)*1.3:_.z=r.z-.84+(p>=0?.68:-.68));const x=h(),M=Math.hypot(_.x-x.x,_.z-x.z);M<.46&&M>0&&(_.x=x.x+(_.x-x.x)*.46/M,_.z=x.z+(_.z-x.z)*.46/M)}return{base:r,marker:l,label:d,collide:g,adjust:f}}function Jv(i,t,e,n,r,s){const{position:o,velocity:a}=t,{base:c}=i,l=(w,A,y)=>Rr(w,A,y).add(c),u=[];o.z<3.4&&u.push(Rr(o.x,0,3.6));const h=o.x-c.x,f=o.z-c.z;if(Math.abs(h)<.45&&f>=-.16&&f<.81)u.push(c.clone());else{if(f<.52){const w=h<0?-1.7:1.7;f<-1.51?u.push(l(w,0,-1.65)):Math.abs(h)>1.3&&u.push(l(w,0,f)),u.push(l(w,0,.82))}u.push(l(0,0,.82),c.clone())}let d="walk",g=0,_,m=!1;const p=3.65,x=document.querySelector("#exit");e.home(),i.marker.hidden=!0;function M(){m||(m=!0,d==="desktop"&&(r.close(),d="sit"),x.hidden=!0)}x.onclick=M;function v(){return a.setScalar(0),t.sit=t.reach=t.desk=0,t.look=null,t.task="",i.adjust(0),!0}function C(w){const A=Zt(w/1.86),y=Zt((w-1.68)/1.97),S=_.eye.clone().lerp(l(1.14,1.82,1.24),A),L=mo.clone().add(c),F=_.target.clone().lerp(l(0,1.13,-.63),A).lerp(L,y),O=.51,H=Kn.radToDeg(2*Math.atan(.499*Math.min(Ch,Ah*innerHeight/innerWidth)/O));return S.lerp(L.clone().add(Rr(0,0,O)),y),S.x+=.29*Math.sin(y*Math.PI),S.z-=.36*Math.sin(y*Math.PI),{eye:S,target:F,fov:Ee(Ee(_.fov,innerWidth<innerHeight?54:34,A),H,y)}}function b(w,A){if(d==="desktop")return!1;if(d==="walk"){if(m)return v();const y=u[0].clone().sub(o),S=y.length();a.copy(y.normalize()).multiplyScalar(Math.min(S/Math.max(.001,w),u.length===1?1.5:3.25)),o.addScaledVector(a,w),S<.06&&(o.copy(u.shift()),u.length||(a.setScalar(0),t.look=Math.PI,t.task="code",t.desk=1,t.workTime=0,d="sit")),d==="sit"&&(_=e.frame(n(),w)),A(_||e.frame(n(),w),1)}else if(d==="sit")g=de(g+(m?-w:w),0,p),t.sit=Zt((g-.86)/.84),t.reach=Zt((g-1.2)/.76),t.workTime=g,i.adjust(g),A(C(g),1),g===p&&!m?(d="desktop",s(523,.38),r.open(M)):g===0&&m&&(d="stand",t.look=0);else{g+=w;const y=Zt((g-.19)/.91);if(a.z=(c.z+y*1.14-o.z)/Math.max(w,.001),o.z=c.z+y*1.14,A(n(),Pn(7,w)),y===1)return v()}return!1}return{update:b,leave:M,get active(){return d==="desktop"},get screenFill(){return d==="sit"||d==="desktop"?Zt((g-3.03)/.62):0}}}const Kv=[{id:"conductor",title:"Conductor",category:"Software Orchestration",description:"A Python and FastAPI orchestration platform for automating end-to-end workflows across communication and productivity tools.",details:["Built an orchestration backend in Python and FastAPI.","Automated workflows spanning Slack, Gmail, Notion, and AI voice agents.","Connected services through external APIs to coordinate multi-application workflows from one system."],skills:["Python","FastAPI","Slack API","Gmail API","Notion API","AI Voice Agents"],githubUrl:"https://github.com/dldzurev/Spurhacks-2025",devpostUrl:"https://devpost.com/software/conductor-65x9i7",media:"Video"},{id:"context-co",title:"Context Companion",category:"Product / Software",description:"A context-aware AI agent for VS Code that brings codebase knowledge, Slack, Jira, and Confluence into one unified developer workflow.",details:["Built a context-aware VS Code extension with a custom chat interface that explores the codebase and retrieves relevant information from Slack, Jira, and Confluence.","Architected an MCP-based integration layer that coordinates the local file system, external APIs, and a FastAPI backend for modular, scalable tool access.","Implemented a Review & Apply workflow using VS Code's native diff view so developers can inspect and approve AI-generated code changes before applying them."],skills:["TypeScript","Python","FastAPI","Gemini","MCP","VS Code API","Slack","Jira","Confluence"],githubUrl:"https://github.com/dldzurev/Context-Company-NexHacks26-",devpostUrl:"https://devpost.com/software/contextco-9dau63",media:"Video"},{id:"orchestrator",title:"Orchestrator",category:"Financial Systems",description:"A no-code trading platform for building, running, and backtesting strategies across equities, crypto, and forex.",details:["Built a visual strategy builder for defining market conditions, indicators, and buy or sell logic without code.","Implemented technical indicators and historical backtesting with Python, FastAPI, Pandas, and NumPy.","Connected real-time market data through Finnhub WebSocket streams with synthetic data generation for reliable offline testing."],skills:["Python","FastAPI","JavaScript","Pandas","NumPy","WebSockets","Finnhub API","Trading"],githubUrl:"https://github.com/dldzurev/Orchestrator",devpostUrl:"https://devpost.com/software/orchestrator",media:"Video"},{id:"hackathon-winner",title:"$10,000 Hackathon Win",category:"Applied AI",description:"A Chrome extension that turns Figma designs and account context into personalized company software tutorials.",details:["Built the extension interface and workflow automation in JavaScript.","Used Vertex AI to generate personalized, company-templated tutorials.","Won the $10,000 grand prize by delivering a working business solution under hackathon constraints."],skills:["Python","JavaScript","Vertex AI","Chrome Extension","Figma"],media:"Image"},{id:"morse-code",title:"Morse Code Device",category:"Embedded Systems",description:"A RISC-V microprocessor system that translates text input into Morse code displayed through an LED.",details:["Programmed the text-to-Morse conversion logic for a RISC-V microprocessor.","Connected software output to an LED interface for timed visual signal playback.","Applied low-level programming and computer architecture concepts in a working embedded device."],skills:["RISC-V","Microprocessor","Hardware","Assembly","Embedded Systems"],media:"Image"},{id:"fpga-mvm-accelerator",title:"FPGA MVM Accelerator",category:"Digital Hardware · ECE 327",description:"An ECE 327 Lab 4 accelerator that computes y = A × x by streaming 8-element words through configurable parallel output lanes, with timing verified above 350 MHz in Vivado.",details:["Implemented the core datapath for a parameterized matrix-vector multiplication engine that produces several output-vector elements in parallel.","Partitioned matrix rows round-robin across per-lane memories while a shared vector memory broadcasts each matching 8-element word to every compute lane.","Built each lane around eight parallel multipliers, a pipelined adder-tree reduction, and an accumulator so rows wider than eight elements can be processed as a stream of partial dot products.","Designed the control FSM to sequence vector and matrix addresses and drive first/last accumulator timing, then verified the integrated engine and 350+ MHz timing in Vivado."],skills:["SystemVerilog","Vivado","FPGA","Pipelining","Memory Banking","Control FSM","350+ MHz"],media:"Image"},{id:"cpp-data-analysis",title:"C++ Data Analysis Tool",category:"Algorithms & Data",description:"A high-performance analysis tool that parses CSV data, constructs a graph, and supports constant-time hash lookup.",details:["Designed graph and hash-based data structures for efficient traversal and O(1) key lookup.","Built a CSV ingestion pipeline and object-oriented analysis workflow in C++.","Validated performance and scalability with datasets containing up to two million data points."],skills:["C++","Data Analysis","Object-Oriented Programming","Algorithms","Runtime Optimization"],media:"Image"},{id:"real-time-executive",title:"Real-Time Executive",category:"Operating Systems",description:"A real-time executive built in C on an ARM Cortex-A9 and DE1-SoC, covering memory allocation, preemptive scheduling, and task lifecycle management.",details:["Allocated memory from the first free block large enough for each request.","Used priority-based preemption so a higher-priority task can take the processor when it becomes ready.","Managed the task lifecycle on a DE1-SoC board."],skills:["C","ARM Cortex-A9","DE1-SoC","RTOS","Preemptive Scheduling","Memory Allocation"]},{id:"concurrent-network-systems",title:"Concurrent Network Systems",category:"Systems & Networking",description:"A collection of concurrent C and Linux systems using process communication, synchronization, network I/O, and parallel execution.",details:["Coordinated Linux processes using pipes and shared memory.","Used pthreads and synchronization to run work in parallel.","Explored socket programming and asynchronous I/O through network clients and parallel web crawling."],skills:["C","Linux","pthreads","libcurl","Pipes","Shared Memory","Sockets","Async I/O"]},{id:"ph-sensing",title:"pH Sensing Device",category:"Sensing & Hardware",description:"An STM32-based device programmed in C to monitor pH measurements and detect irregular readings.",details:["Integrated a pH sensor with an STM32 microcontroller and programmed the device in C.","Processed analog measurements and detected readings outside configured thresholds.","Designed and assembled a complete prototype for practical environmental monitoring."],skills:["C","STM32","Microcontroller","Hardware Design","Low-Level Programming"],docsUrl:"https://www.danieldzurevych.com/Customer Definition_ (1).pdf"},{id:"qr-code",title:"QR Code Application System",category:"Workflow Automation",description:"A QR-based application workflow that automated form collection and spreadsheet entry for Chandos career fairs.",details:["Connected QR codes to a custom form workflow for fast applicant intake at career fairs.","Automated spreadsheet population to remove manual entry and make applicant data immediately accessible.","Delivered a practical internal tool that simplified an existing recruiting process."],skills:["Web Development","QR Codes","Form Workflows","Spreadsheet Automation"]}],Qv=[{term:"1A",code:"COMMST 192",title:"Communication in the Engineering Profession",description:"How to explain a technical decision clearly to different audiences, from teammates reading a design report to a client listening to a presentation."},{term:"1A",code:"ECE 105",title:"Classical Mechanics",description:"How forces change motion. Free-body diagrams, energy and momentum offer different ways to analyze the same mechanical system."},{term:"1A",code:"ECE 150",title:"Fundamentals of Programming",description:"Writing programs with control flow, functions, arrays and pointers. Debugging and testing connect the source code to what happens in memory."},{term:"1A",code:"ECE 190",title:"Engineering Profession and Practice",description:"Engineering responsibilities, ethics and public safety. A central question is how to weigh competing obligations when making design decisions."},{term:"1A",code:"ECE 198",title:"Project Studio",description:"Turning a design brief into a working prototype through teamwork, iteration and testing."},{term:"1A",code:"MATH 115",title:"Linear Algebra for Engineering",description:"Vectors, matrices and systems of linear equations. Matrix operations provide a compact way to express a transformation or solve several constraints at once."},{term:"1A",code:"MATH 117",title:"Calculus 1 for Engineering",description:"Limits, derivatives and integrals of single-variable functions, with applications to rates of change and optimization."},{term:"1B",code:"ECE 102",title:"Information Session",description:"A first-year program information session in Electrical and Computer Engineering."},{term:"1B",code:"ECE 106",title:"Electricity and Magnetism",description:"How charges, currents and fields interact. Electric potential, magnetic forces and induction connect physical laws to electrical devices."},{term:"1B",code:"ECE 108",title:"Discrete Mathematics and Logic 1",description:"Mathematical reasoning for computing, including propositional logic, sets, relations, counting and proofs by induction."},{term:"1B",code:"ECE 124",title:"Digital Circuits and Systems",description:"Designing digital systems from Boolean expressions, gates and flip-flops. State machines capture how a circuit responds to a sequence of inputs."},{term:"1B",code:"ECE 140",title:"Linear Circuits",description:"Analyzing networks of resistors, capacitors and inductors using circuit laws, equivalent circuits and transient response."},{term:"1B",code:"ECE 192",title:"Engineering Economics and Impact on Society",description:"Comparing design alternatives by looking at costs over time, uncertainty and the wider impact of an engineering decision."},{term:"1B",code:"MATH 119",title:"Calculus 2 for Engineering",description:"Extending single-variable calculus to series and functions of several variables, including partial derivatives and multiple integrals."},{term:"2A",code:"ECE 109",title:"Materials Chemistry for Engineers",description:"How atomic structure and chemical bonding shape the electrical and physical properties of engineering materials."},{term:"2A",code:"ECE 201",title:"Information Session",description:"A second-year program information session for the 2A term in Electrical and Computer Engineering."},{term:"2A",code:"ECE 204",title:"Numerical Methods",description:"Computing approximate solutions when an exact answer is impractical. Root finding, interpolation and numerical integration illustrate how error accumulates."},{term:"2A",code:"ECE 205",title:"Advanced Calculus 1 for Electrical and Computer Engineers",description:"Using ordinary differential equations and transforms to model changing electrical and mechanical systems."},{term:"2A",code:"ECE 222",title:"Digital Computers",description:"How instructions move through a processor, how memory is addressed and how assembly programs interact with hardware."},{term:"2A",code:"ECE 240",title:"Electronic Circuits 1",description:"How diodes and transistors behave in circuits, from setting a bias point to analyzing amplifier gain."},{term:"2A",code:"ECE 250",title:"Algorithms and Data Structures",description:"Choosing a representation for a problem and estimating its cost. Trees, hash tables, graphs and sorting algorithms offer different time and space trade-offs."},{term:"2B",code:"ECE 202",title:"Information Session",description:"A second-year program information session for the 2B term in Electrical and Computer Engineering."},{term:"2B",code:"ECE 203",title:"Probability Theory and Statistics 1",description:"Using random variables, probability distributions and estimation to draw conclusions from uncertain measurements."},{term:"2B",code:"ECE 207",title:"Signals and Systems",description:"Representing signals in time and frequency. Convolution describes how a linear system transforms an input into its output."},{term:"2B",code:"ECE 208",title:"Discrete Mathematics and Logic 2",description:"Further work in formal reasoning, including how to express properties precisely and prove that a logical argument is valid."},{term:"2B",code:"ECE 224",title:"Embedded Microprocessor Systems",description:"Connecting software to physical peripherals through memory-mapped registers, timers, interrupts and communication interfaces."},{term:"2B",code:"ECE 252",title:"Systems Programming and Concurrency",description:"Managing processes, threads and shared resources on Linux. Synchronization and interprocess communication help concurrent programs coordinate their work."},{term:"2B",code:"ECE 298",title:"Instrumentation and Prototyping Laboratory",description:"Building and testing prototypes that connect sensors, signal conditioning and embedded software. Measurements guide each round of changes."},{term:"3A",code:"ECE 301",title:"Information Session",description:"A third-year program information session for the 3A term in Electrical and Computer Engineering."},{term:"3A",code:"ECE 318",title:"Communication Systems",description:"How information travels through a channel. Modulation, bandwidth and noise influence how reliably a receiver recovers a signal."},{term:"3A",code:"ECE 327",title:"Digital Hardware Systems",description:"Translating computations into hardware datapaths and control logic. Pipelining and parallelism trade extra hardware for higher throughput."},{term:"3A",code:"ECE 350",title:"Real-Time Operating Systems",description:"How a kernel schedules tasks against timing constraints. Priorities, interrupts, memory management and synchronization all affect response time."},{term:"3A",code:"ECE 380",title:"Analog Control Systems",description:"Using feedback to shape the response of a physical system. Transfer functions and frequency response help predict stability and tracking error."},{term:"3A",code:"ECON 101",title:"Introduction to Microeconomics",description:"How consumers and firms respond to incentives, prices and scarcity. Supply, demand and market structure help explain those choices."},{term:"3B",code:"ECE 320",title:"Computer Architecture",description:"How instruction sets, pipelines, memory hierarchies and parallel execution affect program performance."},{term:"3B",code:"ECE 457B",title:"Fundamentals of Computational Intelligence",description:"Exploring how systems learn from examples and search for solutions using neural networks, evolutionary methods and other computational models."},{term:"3B",code:"ECE 351",title:"Compilers",description:"Following a program from source text to executable instructions through tokenization, parsing, semantic analysis and code generation."},{term:"3B",code:"ECE 358",title:"Computer Networks",description:"Tracing data across a network, from the link layer to routing and transport. Reliability and congestion control shape end-to-end performance."},{term:"3B",code:"GER 101",title:"Elementary German 1",description:"An introduction to everyday German through listening, speaking, reading and writing, with basic vocabulary and sentence structure."}],wa="./Daniel-Dzurevych.pdf",Qc=["Desktop","Projects","Blog","Classes"],tx=[{id:"resume",title:"Résumé.pdf",kind:"PDF document"},...Qc.slice(1).map(i=>({id:i,title:i,kind:"Folder"}))],yc={id:"kv-cache-manifesto",title:"Not all cached tokens are equal",kind:"Article"},Rh={Desktop:tx,Projects:Kv.map((i,t)=>({...i,kind:"Project",index:t})),Blog:[yc],Classes:Qv.map(i=>({...i,id:i.code,kind:"Course"}))},Ph=Object.values(Rh).flat(),Pr=i=>Ph.find(t=>t.id===i),ex={Desktop:"M2 4h20v13H2z M12 17v4m-5 0h10",Projects:"M2 7V5q0-2 2-2h5l3 3h8q2 0 2 2v10q0 2-2 2H4q-2 0-2-2z M2 9h20",Blog:"M6 3h9l4 4v14H5V3h1 M14 3v5h5 M8 12h8m-8 4h6",Classes:"M1 9l11-6 11 6-11 6z M6 12v5q6 5 12 0v-5M22 10v7",resume:"M6 2h8l5 5v15H5V2zM14 2v6h5M8 12h8m-8 3h8m-8 3h4",Search:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM15 15l6 6",Back:"M15 5l-7 7 7 7",Forward:"M9 5l7 7-7 7",Grid:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",List:"M3 5h1m4 0h13 M3 12h1m4 0h13 M3 19h1m4 0h13",Exit:"M10 5l-7 7 7 7M3 12h14m-3-9h7v18h-7",Wifi:"M2 8q10-8 20 0M5 12q7-6 14 0M8 16q4-4 8 0M12 19v.2",Panel:"M2 4h20v16H2zM9 4v16M5 8h1m-1 4h1",Open:"M5 19 19 5M6 5h13v13"},De=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ex[i]}"/></svg>`,nx=["#245ae9","#b659db","#019672","#e6553b","#167582","#6854d0","#335490","#dc6a39","#166dbb","#39856e","#2e3542"];function Lh(i){let t="";for(let e=0;e<27;e++){const n=e*4;t+=`<path d="M-10 ${n+12} Q${80+i*6} ${130-n*1.4} 160 ${n-12} T340 ${100-n}" />`}return`<svg class="file-art" viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"
    style="background:${nx[i]}"><g stroke="#ffffff92" stroke-width=".75" fill="none" transform="rotate(${i*14-25} 160 60)">${t}</g></svg>`}function Sc(i){return i.kind==="Folder"?'<span class="mac-folder" aria-hidden="true"><i></i></span>':i.id==="resume"?'<span class="paper pdf" aria-hidden="true"><b>PDF</b></span>':i.kind==="Project"?`<span class="paper project" aria-hidden="true">${Lh(i.index)}</span>`:'<span class="paper text-file" aria-hidden="true"></span>'}function ix(i){return i==="Desktop"?`<svg viewBox="0 0 64 64" class="face" aria-hidden="true">
    <path fill="#f3faff" stroke="none" d="M33 0H64V64H36Q32 52 35 35H24Q25 16 33 0Z"/>
    <path d="M17 15v7m30-7v7M10 39Q31 56 54 39" stroke="#122745" stroke-width="3"/></svg>`:i==="Blog"?'<i class="notepad"></i>':i==="Projects"?Sc(Pr("Projects")):i==="resume"?Sc(Pr("resume")):De(i)}function rx(i){const{title:t,category:e,description:n,skills:r,index:s,media:o,details:a,githubUrl:c,devpostUrl:l,docsUrl:u,id:h}=i,f=[["GitHub",c],["Devpost",l],["Documentation",u],["Live project page","https://www.danieldzurevych.com/projects/"+h]];return`<article class="project-page">
    <small>PROJECT ${String(s+1).padStart(2,"0")} &nbsp; / &nbsp; ${e}</small>
    <h2>${t}</h2>
    <p class="lead">${n}</p>
    ${o?`<div class="media-slot">${Lh(s)}<span>${o} placeholder</span></div>`:""}
    <h3>Build details</h3>
    <ol>${a.map(d=>`<li>${d}</li>`).join("")}</ol>
    <h3>Technologies</h3>
    <div class="tech">${r.map(d=>`<span>${d}</span>`).join("")}</div>
    <div class="outbound">${f.filter(([,d])=>d).map(([d,g])=>`<a href="${g}" target="_blank" rel="noopener">${d}${De("Open")}</a>`).join("")}</div>
  </article>`}function sx(i){if(i.kind==="Project")return rx(i);if(i.kind==="Article")return`<iframe src="./kv-cache.html" title="${i.title}"></iframe>`;if(i.id==="resume")return`<div class="pdf-actions">
    <a href="${wa}" target="_blank" rel="noopener">Open PDF ${De("Open")}</a>
    <a href="${wa}" download>Download</a></div>
    <iframe class="pdf-frame" title="Daniel’s résumé" src="${wa}#view=FitH"></iframe>`;const t={"ECE 327":"fpga-mvm-accelerator","ECE 350":"real-time-executive","ECE 252":"concurrent-network-systems"}[i.code];return`<article class="course-page">
    <small>University of Waterloo &nbsp; / &nbsp; ${i.term}</small>
    <h2>${i.code}</h2>
    <h3>${i.title}</h3>
    <p>${i.description}</p>
    ${t?`<button data-show="${t}">Related project · ${Pr(t).title} ${De("Forward")}</button>`:""}
  </article>`}function ox(i,t){return`<button class="file" data-file="${i.id}" aria-label="${i.title}" title="${i.title}">${Sc(i)}
    <span class="filename">${i.title}</span>${t?`<span class="kind">${i.kind}</span>`:""}</button>`}function Iu(i,t,e){const n=t.trim().toLowerCase().split(/\s+/),r=Rh[i].filter(s=>{const o=[s.title,s.code,s.term,s.category,...s.skills||[]].join(" ").toLowerCase();return n.every(a=>o.includes(a))});return r.length?i==="Classes"?`<div class="course-list">${[...new Set(r.map(s=>s.term))].map(s=>`
      <h3>Term ${s}</h3>
      ${r.filter(o=>o.term===s).map(o=>`<button data-show="${o.id}"><b>${o.code}</b><span>${o.title}</span>${De("Forward")}</button>`).join("")}`).join("")}</div>`:i==="Blog"?`<div class="blog-list"><small>Notes &amp; experiments</small><h2>Blog</h2>
      <p>Things I’m building, testing, and learning.</p>
      <button data-show="${yc.id}"><small>December 2026 · Inference / Systems</small>
        <strong>${yc.title}</strong>
        <span>Sparse KV reconstruction on Apple Silicon. Which states should stay in memory, and how quickly can llama.cpp rebuild the rest?</span>
        <b>Read article →</b></button></div>`:`<div class="file-set ${e?"rows":"grid"}">${r.map(s=>ox(s,e)).join("")}</div>`:'<p class="empty">No matching files</p>'}const so=[...Qc,"resume"],Aa=i=>i==="resume"?"Résumé.pdf":i,Xe=(i,t,e)=>`<button type="button" title="${i}" aria-label="${i}" data-action="${t}">${e}</button>`,Uu=`<div class="traffic">
  ${Xe("Close","close","×")+Xe("Minimize","minimize","−")+Xe("Zoom","zoom","+")}
</div>`;function ax(i){const t=document.querySelector("#mac"),e=document.querySelector("main"),n=I=>t.querySelector(I);t.innerHTML=`
    <div class="macbar">
      ${Xe("System menu","system",'<span class="apple" aria-hidden="true">●</span>')}
      ${Xe("Finder","finder","<b>Finder</b>")}
      ${["File","View","Go","Window","Help"].map(I=>Xe(I,I,I)).join("")}
      <div class="mac-status">
        <i class="battery"></i>${De("Wifi")}
        ${Xe("Search files","search",De("Search"))}
        <time></time>
        ${Xe("Exit computer","exit",De("Exit")+"Exit")}
      </div>
    </div>
    <div class="menu" hidden></div>
    <div class="desktop-files">${Iu("Desktop","",!1)}</div>
    <div class="macwin finder" role="dialog" aria-label="Finder" hidden>
      <div class="finder-top" data-drag>
        ${Uu}
        <div class="tools">
          ${Xe("Back","back",De("Back"))}
          ${Xe("Forward","forward",De("Forward"))}
          <strong></strong>
          ${Xe("Icon view","grid",De("Grid"))}
          ${Xe("List view","list",De("List"))}
          <label>${De("Search")}<input type="search" placeholder="Search" aria-label="Search folder" autocomplete="off"></label>
        </div>
      </div>
      <div class="favorites">
        <small>Favorites</small>
        ${so.map(I=>`<button data-show="${I}">${De(I)}${Aa(I)}</button>`).join("")}
      </div>
      <div class="files"></div>
      <div class="finder-foot"></div>
    </div>
    <div class="macwin reader" role="dialog" aria-label="Preview" hidden>
      <div class="reader-top" data-drag>${Uu}<strong></strong>${Xe("Return to folder","parent",De("Back")+"Folder")}</div>
      <div class="reader-content"></div>
    </div>
    <div class="spotlight" hidden>
      <label>${De("Search")}<input type="search" placeholder="Search Daniel’s Mac" aria-label="Search Daniel’s Mac"></label>
      <div></div>
    </div>
    <div class="dock" aria-label="Dock">
      ${[...so,"Search"].map(I=>Xe(I==="Desktop"?"Open Finder":Aa(I),"dock-"+I,ix(I))).join("")}
    </div>`,t.prepend(i),t.tabIndex=-1;const r=n(".finder"),s=n(".reader"),o=n(".menu"),a=n(".spotlight"),c=n(".tools input"),l=n(".spotlight input");let u,h,f,d,g,_=!1,m=[],p=-1;const x=I=>!I.hidden,M=()=>!s.hidden&&s.classList.contains("front")||r.hidden?s:r;function v(){u?.classList.remove("selected"),u=null}function C(){for(const I of so){const V=I==="Desktop"?x(r):I==="resume"?x(s)&&g==="resume":x(r)&&f===I;n('[data-action="dock-'+I+'"]').classList.toggle("opened",V)}}function b(I){for(const V of[r,s])V.classList.toggle("front",V===I);I.hidden=!1,C()}function w(I,V=!1){I.hidden=!0,V||(I===s?(n(".reader-content").replaceChildren(),g=null):(m=[],p=-1),I.removeAttribute("style"),I.classList.remove("zoomed"));const U=I===s?r:s;x(U)&&b(U),v(),C()}function A(){v(),n(".tools strong").textContent=f;for(const $ of t.querySelectorAll(".favorites button"))$.classList.toggle("chosen",$.dataset.show===f);const I=f==="Desktop"||f==="Projects";for(const $ of["list","grid"]){const z=n("[data-action="+$+"]");z.hidden=!I,z.classList.toggle("chosen",_===($==="list"))}n(".files").innerHTML=Iu(f,c.value,_),n(".files").scrollTop=0;const V=t.querySelectorAll(".files button").length,U=matchMedia("(pointer:coarse)").matches?"Tap to open":"Double-click to open";n(".finder-foot").textContent=V+(V===1?" item":" items")+(I&&V?"   ·   "+U:""),n("[data-action=back]").disabled=p<1,n("[data-action=forward]").disabled=p===m.length-1}function y(I,V=!0){if(a.hidden=o.hidden=!0,v(),Qc.includes(I)){V&&m[p]!==I&&(m.splice(++p),m.push(I)),c.value="",f=I,A(),b(r);return}const U=Pr(I);g=U.id,n(".reader-top strong").textContent=U.code||U.title;const $=n(".reader-content");$.innerHTML=sx(U),$.scrollTop=0,$.querySelector("iframe")?.addEventListener("load",z=>{z.target.contentDocument?.addEventListener("keydown",H)}),b(s)}function S(){const I=l.value.trim().toLowerCase(),V=Ph.filter(U=>[U.title,U.code,U.term,U.category,...U.skills||[]].join(" ").toLowerCase().includes(I));n(".spotlight div").innerHTML=V.map(U=>`<button data-show="${U.id}">${De(U.kind==="Folder"?U.id:"Blog")}${U.code?U.code+" · ":""}${U.title}</button>`).join("")||"<p>No matching files</p>",n(".spotlight div").scrollTop=0}function L(){a.hidden=!1,l.value="",S(),l.focus()}function F(I,V){const U={system:[["Daniel’s Mac","dock-Desktop"],["Exit computer","exit"]],finder:[["Open Finder","dock-Desktop"],["Find…","search"]],File:[["Open","open"],["Find…","search"],["Close Window","close"]],View:[["As Icons","grid"],["As List","list"]],Go:so.map($=>[Aa($),"dock-"+$]),Window:[["Minimize","minimize"],["Zoom","zoom"],["Show Finder","dock-Desktop"],["Show Preview","restore"]],Help:[["Desktop controls","help"]]}[V];if(U){o.style.left=Math.max(6,Math.min(innerWidth-214,I.getBoundingClientRect().left))+"px",o.innerHTML=U.map(([$,z])=>Xe($,z,$)).join(""),o.hidden=!1;for(const $ of o.children){const z=$.dataset.action;["close","zoom","minimize"].includes(z)&&($.disabled=r.hidden&&s.hidden),z==="restore"&&($.disabled=!g),z==="open"&&($.disabled=!u)}}}function O(I,V){const U=V.closest(".macwin")||M(),$=!o.hidden&&o.dataset.current===I;if(o.hidden=!0,!$){if(I.startsWith("dock-")){const z=I.slice(5);z==="Search"?L():z==="Desktop"&&p>=0?b(r):y(z);return}switch(I){case"exit":h();break;case"restore":b(s);break;case"close":w(U);break;case"minimize":w(U,!0);break;case"zoom":U.classList.toggle("zoomed");break;case"open":u&&y(u.dataset.file);break;case"parent":{const z=g;w(s),y(z==="resume"?"Desktop":Pr(z).kind==="Course"?"Classes":Pr(z).kind==="Article"?"Blog":"Projects");break}case"back":y(m[--p],!1);break;case"forward":y(m[++p],!1);break;case"grid":case"list":_=I==="list",r.hidden||!["Desktop","Projects"].includes(f)?y("Desktop"):(A(),b(r));break;case"search":L();break;case"help":o.innerHTML="<p>Double-click files or folders to open them. On a touchscreen, tap once. Use Search to find a class or project. Press Escape or choose Exit to stand up.</p>",o.hidden=!1;break;default:o.dataset.current=I,F(V,I)}}}function H(I){if(!(t.hidden||I.defaultPrevented))if(I.key==="Escape")!a.hidden||!o.hidden?a.hidden=o.hidden=!0:h(),I.preventDefault();else if(I.key==="Enter"&&I.target===l)n(".spotlight div button")?.click();else if(I.key==="Enter"&&I.target===c){const V=n(".files button");V&&y(V.dataset.file||V.dataset.show)}else(I.metaKey||I.ctrlKey)&&I.key==="f"&&(I.preventDefault(),L())}c.oninput=A,l.oninput=S,t.addEventListener("click",I=>{const V=I.target.closest("button");if(I.target.closest(".spotlight")||(a.hidden=!0),V?.dataset.action)return O(V.dataset.action,V);if(o.hidden=!0,V?.dataset.show)return y(V.dataset.show);if(V?.dataset.file){if(I.detail===0||I.pointerType==="touch"||matchMedia("(pointer:coarse)").matches)return y(V.dataset.file);v(),u=V,u.classList.add("selected")}else v()}),t.addEventListener("dblclick",I=>{const V=I.target.closest("[data-file]");V?y(V.dataset.file):!I.target.closest("button,input")&&I.target.closest("[data-drag]")&&I.target.closest(".macwin").classList.toggle("zoomed")}),t.addEventListener("pointerdown",I=>{const V=I.target.closest(".macwin");if(!V||(b(V),!I.target.closest("[data-drag]")||I.target.closest("input,button,label")||V.classList.contains("zoomed")||innerWidth<=700))return;const{left:U,top:$,width:z}=V.getBoundingClientRect(),K=I.clientX-U,gt=I.clientY-$;V.setPointerCapture(I.pointerId),V.onpointermove=at=>{V.style.left=Math.min(innerWidth-z,Math.max(0,at.clientX-K))+"px",V.style.top=Math.min(innerHeight-125,Math.max(33,at.clientY-gt))+"px"},V.onlostpointercapture=()=>{V.onpointermove=null}}),window.addEventListener("resize",()=>{for(const I of[r,s])I.removeAttribute("style")});function W(){n("time").textContent=new Date().toLocaleString("en-US",{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}).replaceAll(",","")}return{open(I){h=I,t.hidden=!1,e.inert=!0,document.addEventListener("keydown",H),W(),d=setInterval(W,1e4),t.focus({preventScroll:!0})},close(){clearInterval(d),document.removeEventListener("keydown",H),t.hidden=!0,e.inert=!1,o.hidden=a.hidden=!0,w(s),w(r)}}}function cx(){const i=document.createElement("canvas");i.width=2560,i.height=1600;const t=i.getContext("2d");let e=197;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function r(c,l,...u){const h=t.createLinearGradient(0,c,0,l);return u.forEach((f,d)=>h.addColorStop(d/(u.length-1),f)),h}t.fillStyle=r(0,945,"#3545a0","#9880cf","#f7a5ac","#ffd8a3"),t.fillRect(0,0,2560,1600);const s=t.createRadialGradient(985,634,90,985,650,980);s.addColorStop(0,"#ffdf8caa"),s.addColorStop(1,"#ff946b00"),t.fillStyle=s,t.fillRect(0,0,2560,1e3),t.fillStyle=r(529,739,"#fffde3","#ffe5b4"),t.beginPath(),t.arc(985,634,105,0,Math.PI*2),t.fill();function o(c,l){t.fillStyle=l,t.fill(new Path2D(c+" L2560 1600 H0Z"))}o("M0 589 Q270 553 561 764 T1210 813 C1642 715 1632 472 1936 532 S2388 544 2560 388",r(495,987,"#de6d92","#fc927b","#ffd79b")),o("M0 465 C390 462 517 862 1064 904 S1790 686 2132 745 L2560 500",r(448,979,"#7551aa","#ed6481","#ffae7f")),o("M0 894 C464 723 616 844 826 903 S1211 963 1536 880 C1978 771 2017 426 2560 283",r(276,1010,"#2b296e","#8450a5","#e77780")),t.fillStyle=r(975,1600,"#ffaf8d","#bc79ac","#605da5","#343681"),t.fillRect(0,975,2560,625);for(let c=0;c<4600;c++){const l=n()**2,u=(n()-.5)*(120+570*l);t.fillStyle="rgba(255,228,172,"+n()*.32*(1-l)**2+")",t.fillRect(985+u,975+l*625,n()*38+3,1+l*3)}o("M0 305 C481 534 384 812 997 973 C904 990 806 1038 716 1084 Q1406 1092 1624 1194 L2560 1577",r(338,1500,"#482577","#914388","#563387","#363382")),o("M0 1322 Q472 1303 1139 1170 C1640 1070 1875 675 2560 569",r(571,1398,"#131850","#303486","#4551ab")),o("M0 1200 C380 1086 566 1210 947 1285 S1880 1180 2560 777",r(771,1600,"#152965","#163d81","#3966b4")),o("M0 671 C322 879 404 1195 1009 1321 Q1530 1447 2560 1563",r(746,1600,"#21194d","#182060","#1f3885")),o("M0 1415 C356 1277 698 1509 1220 1433 S2127 1198 2560 1168",r(1168,1600,"#091748","#1a2660"));const a=t.getImageData(0,0,2560,1600);for(let c=0;c<a.data.length;c+=4){const l=(n()-.5)*7;for(let u=0;u<3;u++)a.data[c+u]+=l}return t.putImageData(a,0,0),i}const lx=gi(13879220),ux=5719350;let Ca=81;function ue(){return Ca=Math.imul(Ca,1664525)+1013904223>>>0,Ca/4294967296}function hx(i,t,e,n){const r=[],s=[],o=ne(i,t,.2,e),a=new Ht,c=(h,f,d)=>{const g=f.clone().sub(h),_=h.clone().lerp(f,.5);Qt(o,_.x,_.y,_.z,d,g.length(),ux,d*.56,9).quaternion.setFromUnitVectors(pe.DEFAULT_UP,g.normalize())},l=new D(.07*n,n*.61,0);c(new D,l,n*.029);for(let h=0;h<17;h++){const f=h/17,d=h*2.4,g=n*(.095+f*.316),_=new D(Math.cos(d)*g,n*(1-f*.31+ue()*.07),Math.sin(d)*g),m=_.clone().lerp(l,.44);m.y-=n*.078,c(l.clone().multiplyScalar(1-f*.31),m,n*.012),c(m,_,n*.009);for(let p=0;p<980;p++){const x=ue()*Math.PI*2,M=Math.sqrt(ue()),v=.19*M*Math.cos(x),C=_.x+n*v,b=_.z+n*.17*M*Math.sin(x),w=_.y+n*(.1*(1-M*M)-.09*ue()),A=n*(.005+ue()*.012);r.push(C-A,w,b-A*.6,C+A,w-A*.16,b+A*.6,C+A*(ue()*2-1),w+A*1.35,b-A),a.set(p%3?4935737:7630935).multiplyScalar(.25+ue()*.53+Math.max(0,v)*2.5+(w-_.y)/n*2);for(const y of[.82,.95,1.25])s.push(a.r*y,a.g*y,a.b*y)}}const u=new me;u.setAttribute("position",new Xt(r,3)),u.setAttribute("color",new Xt(s,3)),ye(o,u,new on({vertexColors:!0,side:ze}),0,0,0).castShadow=!0,Re(o)}function fx(i,t,e){const n=ne(i),r=[],s=[],o=new Ht,a=(h,f,d)=>new D(h,f,d),c=(h,f,d)=>{const g=h.clone().lerp(f,.5),_=f.clone().sub(h);Qt(n,g.x,g.y,g.z,d,_.length()+d*.58,5321518,d*.62,8).quaternion.setFromUnitVectors(pe.DEFAULT_UP,_.normalize())},l=a(e*.19,t*.32,.083);c(a(0,0,0),l,.138);for(let h=0;h<9;h++){const f=h*2.4,d=t*(.13+.38*h/8),g=a(Math.cos(f)*d,t*(.96-.042*h),Math.sin(f)*d*.87),_=l.clone().lerp(g,.53);_.x+=e*(ue()-.5)*.43,_.y-=.21,c(l,_,.084-.004*h),c(_,g,.049);for(let m=0;m<9;m++){const p=_.clone().lerp(g,.36+ue()*.7).add(a((ue()-.5)*1.05,.15+ue()*.47,(ue()-.5)*1.12));c(_.clone().lerp(g,.28+m*.074),p,.016);for(let x=0;x<245;x++){const M=ue()*Math.PI*2,v=ue()**.58,C=p.x+.54*Math.cos(M)*v,b=p.z+.49*Math.sin(M)*v,w=p.y+.38*(ue()-.3)-v*v*.28,A=.013+ue()*.047;o.set([16767967,16232382,16771555,16300216,15043740][x%5]).multiplyScalar(.5+ue()*.25+(w-p.y)*.84+Math.max(0,C)*.11),r.push(C-A,w,b-A*.48,C+A,w-A*.35,b+A*.48,C+(ue()-.5)*A,w+A*1.3,b-A);for(const y of[.76,.91,1.29])s.push(o.r*y,o.g*y,o.b*y)}}}const u=new me;u.setAttribute("position",new Xt(r,3)),u.setAttribute("color",new Xt(s,3)),ye(i,u,new on({vertexColors:!0,side:ze}),0,0,0).castShadow=!0,Re(n)}function dx(i,t){const e=new Hc(1,6);e.scale(.017,.031,1);const n=new Td(e,new on({side:ze}),260),r=new pe,s=Array.from({length:n.count},(o,a)=>{const[c,l,u]=t[a%2],h=.07+ue()*.11,f=ue(),d=.53+ue()*.74;return n.setColorAt(a,new Ht(a%3?16169155:16770282)),{x:c+(ue()-.5)*3.6,z:l+(ue()-.5)*3.1,h:u*(.6+ue()*.35),speed:h,phase:f,scale:d}});return n.frustumCulled=!1,i.add(n),o=>{s.forEach(({x:a,z:c,h:l,speed:u,phase:h,scale:f},d)=>{const g=(o*u+h)%1,_=o*1.9+d;r.position.set(a-2.2*g+.45*Math.cos(_),.04+l*(1-g),c+g+.33*Math.sin(_*.7)),r.rotation.set(_*.73,_*.58,d+Math.sin(_)),r.scale.setScalar(f*Zt(g*9)*Zt((1-g)*14)),r.updateMatrix(),n.setMatrixAt(d,r.matrix)}),n.instanceMatrix.needsUpdate=!0}}function px(i,t,e,n,r,s){const o=ne(i,t,0,e);Ue(o,0,.027,0,7,5,.48),Qt(o,0,.132,0,1.66,.264,lx,1.66,64),Qt(o,0,.27,0,1.54,.042,5785911,1.54,64),s?fx(o,n,r):hx(o,.24*r,0,n);for(let a=-1;a<=1;a++){const c=ne(o,0,.28,a*.62);Ii(c,0,-.35,a?2.16:2.92,.78)}for(let a=0;a<24;a++){const c=(a-11.5)*.058;Z(o,-r*1.82*Math.cos(c),.46,1.82*Math.sin(c),.53,.07,.088,9659206,.01).rotation.y=c*r}for(const a of[-.5,0,.5])Z(o,-r*1.8*Math.cos(a),.217,1.8*Math.sin(a),.36,.42,.05,4866614).rotation.y=a*r;Re(o)}function mx(i,t){const e=[];for(let n=0;n<6;n++){const r=ne(i),s=(t?2:4)+ue()*1.86,o=(t?5:8)+ue()*1.87,a=[],c=4145211,l=ye(r,new ms(1,10,8),c,0,0,0);l.scale.set(.054,.062,.135),l.rotation.x=-.32;const u=ye(r,new ms(.043,8,6),c,0,.062,.079);for(const d of[-1,1]){const g=ne(r),_=new me;_.setAttribute("position",new Xt([0,0,.06,d*.29,0,-.12,0,0,-.08],3)),ye(g,_,new on({color:c,side:ze}),0,0,0),a.push(g)}const h=Ue(i,s,.026,o,.44,.42,.66);let f=-10;e.push((d,g)=>{Math.hypot(s-g.x,o-g.z)<2.6&&d-f>8&&(f=d);const m=Math.min(1,(d-f)/8),p=Math.sin(Math.PI*m),x=Zt(p*9);r.position.set(s+p*(3+n*.49),.099+p*(2.93+n*.39),o-3.6*Math.sin(m*2*Math.PI)),r.rotation.y=Math.atan2(Math.cos(m*Math.PI),-Math.cos(m*2*Math.PI))+(1-x)*n,u.position.y=.06+(1-x)*Math.sin(d*6+n)*.029,a.forEach((M,v)=>{M.rotation.z=(v?1:-1)*Math.sin(d*17+n)*1.12,M.scale.x=x}),h.material.opacity=.66*(1-x)})}return(n,r)=>e.forEach(s=>s(n,r))}function gx(i,t){const e=[[t?-9.43:-14.17,t?6.4:7.28,4.52],[t?9.76:13.76,t?7.85:8.7,3.95],[-12.8,21,5.1],[11.6,23,4.75],[15.6,19,3.65]],n=e.map(([o,a,c],l)=>(px(i,o,a,c,Math.sign(o),l<2),new Qn(new D(o-1.29,0,a-1.29),new D(o+1.29,c,a+1.29)))),r=mx(i,t),s=dx(i,e);return{bounds:n,update(o,a){r(o,a),s(o)},collide(o){for(const[a,c]of e){const l=o.x-a,u=o.z-c,h=Math.hypot(l,u);h>2.33||!h||(o.x=a+l*2.33/h,o.z=c+u*2.33/h)}}}}const _r=window.frameElement&&/^\/in-progress\/?$/.test(parent.location.pathname)?parent:window,go=()=>new URL(_r.location.href).searchParams.get("style")==="sketch";document.documentElement.classList.toggle("sketch",go());const _x='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 17 13-14q1-1 2 0l3 3q1 1 0 2L7 21l-5 1zM14 5l5 5M3 17l4 4M6 18 16 8M12 21q4-2 9-1"/></svg>',vx='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/></svg>';function xx(i){const t=document.querySelectorAll(".edition");function e(r){document.documentElement.classList.toggle("sketch",r),document.querySelector('meta[name="theme-color"]').content=r?"#fff8eb":"#efe7d6";for(const s of t)s.innerHTML=r?vx+"<span>Original</span>":_x+"<span>Sketch</span>",s.title=r?"Switch to the original view":"Switch to colored pencil sketch",s.setAttribute("aria-label",s.title);i(r)}for(const r of t)r.onclick=()=>{const s=new URL(_r.location.href),o=!go();o?s.searchParams.set("style","sketch"):s.searchParams.delete("style"),_r.history.replaceState(_r.history.state,"",s.href),e(o);const a=document.querySelector("#input");a&&matchMedia("(pointer:fine)").matches&&a.focus({preventScroll:!0})};const n=()=>e(go());_r.addEventListener("popstate",n),window.addEventListener("pagehide",r=>{r.persisted||_r.removeEventListener("popstate",n)}),e(go())}const Mx=new jc(-1,1,1,-1,0,1);class yx extends me{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const Sx=new yx;class Ex{constructor(t){this._mesh=new je(Sx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Mx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const bx=`uniform sampler2D picture, depthMap, strokes, grain, original;
uniform vec2 page;
uniform mat4 worldFromClip;
uniform float frame, reveal, brushScale, screenFill;
varying vec2 paperUV;

vec4 noiseAt(vec2 p) {
  return texture2D(grain, p / 256.) - .5;
}

// The source is linear light. Keep value separate from the pencil's hue.
float brightness(vec3 rgb) {
  return sqrt(dot(rgb, vec3(.24, .67, .09)));
}

float valueAt(vec2 uv) {
  return brightness(texture2D(picture, uv).rgb);
}

float zAt(vec2 uv) {
  return texture2D(depthMap, uv).r;
}

void main() {
  vec2 p = paperUV * page;
  vec2 cel = vec2(frame * 83., frame * 47.);
  vec4 tooth = noiseAt(p * 1.6);
  vec4 smudge = noiseAt(p / 30.);
  vec4 wrist = noiseAt(p / 12. + cel);
  vec4 fleck = noiseAt(p * .71 + cel);
  vec2 grainDrift = .62 * smudge.xy + .54 * wrist.xy + .21 * fleck.xy;
  vec2 uv = paperUV + grainDrift / page;
  vec2 radius = vec2(.71 + smudge.z * .3 + wrist.z * .23) / page;
  vec2 h = vec2(radius.x, 0.);
  vec2 v = vec2(0., radius.y);
  vec4 source = texture2D(picture, uv);
  float center = brightness(source.rgb);
  float l = valueAt(uv - h), r = valueAt(uv + h);
  float b = valueAt(uv - v), t = valueAt(uv + v);
  // Depth is sampled with nearest filtering. Symmetric whole texel offsets
  // keep a tilted plane flat even at non-integer display scales.
  vec2 grid = vec2(textureSize(depthMap, 0));
  vec2 sampleUV = (floor(uv * grid) + .5) / grid;
  vec2 stepZ = max(vec2(1.), floor(radius * grid + .5)) / grid;
  vec2 dx = vec2(stepZ.x, 0.), dy = vec2(0., stepZ.y);
  float depth = zAt(sampleUV);

  // Hardware depth is affine across a flat face. Second differences pick out
  // occlusion contours and hard folds without inking the sloping plaza floor.
  vec2 crease = vec2(zAt(sampleUV - dx) + zAt(sampleUV + dx),
                     zAt(sampleUV - dy) + zAt(sampleUV + dy)) - 2. * depth;
  float breakZ = max(abs(crease.x), abs(crease.y)) / max(.0015, 1.0005 - depth);
  float silhouette = smoothstep(.002, .021, breakZ);
  float detail = max(length(vec2(l - r, b - t)), .6 * abs(l + r + t + b - 4. * center));
  float line = max(.92 * silhouette, .78 * smoothstep(.075, .41, detail));
  // A second, lighter pass rarely lands exactly on the first contour.
  vec2 offset = (vec2(1.35, -1.18) + smudge.xy * 3.6 + wrist.zw * .85) / page;
  float trace = smoothstep(.12, .49, abs(valueAt(uv + offset) - valueAt(uv - offset)));
  float weight = clamp(.83 + .35 * smudge.w + .23 * wrist.w + .49 * tooth.y, .38, 1.);

  // Three different leads. Highlights retain blank paper, middle tones are
  // built from strokes, and the darkest masses hold soft graphite underneath.
  vec2 grainUV = p + smudge.zw * 2.8 + wrist.xy * .9 + fleck.zw * .43;
  float first = texture2D(strokes, grainUV / 517.).r;
  // Anchor the crossing strokes in the scene. Blend adjacent drawing scales
  // on a dolly so the pencil stays fine all the way down to the breadboard.
  vec4 pos = worldFromClip * vec4(sampleUV * 2. - 1., depth * 2. - 1., 1.);
  vec3 point = pos.xyz / pos.w;
  float scale = log2(brushScale / pos.w);
  vec2 plane = vec2(-point.x - .67 * point.z, point.y - .83 * point.z) * exp2(-floor(scale));
  vec2 warp = (wrist.zw + fleck.xy * .4) / 460.;
  float crosswise = mix(textureLod(strokes, plane + warp, 1.).r,
                        textureLod(strokes, plane * .5 + warp, .45).r,
                        smoothstep(.0, 1., fract(scale)));
  float scuff = texture2D(strokes, mat2(.79, .62, -.62, .79) * grainUV / 281.).r;
  // A strong pigment can be luminous even when its grayscale value is low.
  // Keep the brightest channel open on petals, the sun and illuminated screens.
  vec3 rgb = sRGBTransferOETF(source).rgb;
  float peak = max(rgb.r, max(rgb.g, rgb.b));
  float chroma = peak - min(rgb.r, min(rgb.g, rgb.b));
  float vivid = smoothstep(.055, .5, chroma);
  float tone = mix(.78 * center + .055 * (l + r + b + t), peak, .64 * vivid);
  float shade = clamp((.893 - tone) * 1.18 + smudge.w * .058 + wrist.w * .018, 0., 1.);
  float hatch = first * smoothstep(.015, .37, shade + .12 * vivid) * .82
              + crosswise * smoothstep(.22, .66, shade) * .72
              + scuff * smoothstep(.5, .89, shade) * .65;
  float lead = .19 * shade + .68 * shade * shade + hatch * (1. - .52 * shade);
  lead *= 1. + .39 * tooth.x + .18 * fleck.z + .21 * smudge.z;

  // Lay down color on ivory paper. More pigment catches in the crossing
  // strokes, while the fine graphite outlines remain legible over every hue.
  vec3 paper = vec3(1., .989, .962) + .034 * tooth.w + .013 * smudge.z;
  float pressure = 1.02 + .29 * first + .17 * crosswise + .13 * smudge.x + .18 * tooth.z;
  vec3 pigment = clamp((peak - rgb) / max(peak, .18) * pressure, 0., .96);
  vec3 wash = paper * (1. - pigment);
  vec3 graphite = vec3(.066, .086, .14) + .034 * tooth.x;
  float contour = 1. - (1. - line * weight) * (1. - trace * (.21 + smudge.y * .25));
  vec3 shaded = mix(wash, graphite * (.95 - .38 * pigment), min(.98, lead));
  vec3 result = mix(shaded, graphite * .63, contour * (1. - .26 * vivid));

  // Let the pencil marks recede as the desktop fills the frame.
  if (screenFill > 0.) {
    float distanceToGlass = length(paperUV - .5) + .027 * smudge.x + first * .021;
    float bloom = smoothstep(distanceToGlass, distanceToGlass + .09, screenFill * .87);
    result = mix(result, sRGBTransferOETF(texture2D(picture, paperUV)).rgb, bloom);
  }

  if (reveal < 1.) {
    // The ragged front of the drawing moves across the current shot.
    float frontier = paperUV.x + .19 * (1. - paperUV.y) + .056 * smudge.y
                   + .019 * fleck.x + .025 * first - mix(-.06, 1.26, reveal);
    vec3 color = sRGBTransferOETF(texture2D(original, paperUV)).rgb;
    result = mix(result, color, smoothstep(-.005, .005, frontier));
    result *= 1. - .51 * (1. - smoothstep(.0, .012, abs(frontier))) * first;
  }
  gl_FragColor = vec4(result, 1.);
}
`;function Tx(){let i=913;const t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=1024,n=document.createElement("canvas");n.width=n.height=e;const r=n.getContext("2d");r.fillStyle="black",r.fillRect(0,0,e,e),r.lineCap="round";for(let c=0;c<220;c++){const l=t()*e,u=t()*e,h=.73+.38*t(),f=65+t()*122,d=5+5*t(),g=.24+t()*.68;for(let _=0;_<12;_++){const m=l+t()*28-_*3,p=u+_*d+t()*2,x=f*(.52+t()*.58),M=x*h+t()*7;r.strokeStyle="rgba(255,255,255,"+g*(.36+t()*.64)+")",r.lineWidth=.86+t()*1.95;const v=(t()-.5)*8;for(const C of[-e,0,e])for(const b of[-e,0]){const w=m+C,A=p+b;w>e||A>e||w+x<0||A+M<0||(r.beginPath(),r.moveTo(w,A),r.quadraticCurveTo(w+x*.46,A+M*.46+v,w+x,A+M),r.stroke())}}}const s=new zc(n),o=new Uint8Array(256*256*4);for(let c=0;c<o.length;c++)o[c]=t()*256;const a=new sh(o,256,256);a.magFilter=a.minFilter=bn,a.needsUpdate=!0;for(const c of[s,a])c.wrapS=c.wrapT=Hi;return{strokes:s,grain:a}}function wx(i,t){const{strokes:e,grain:n}=Tx(),r=new In(1,1,{colorSpace:Oe,depthTexture:new kc(1,1),samples:i.getPixelRatio()<1.5?2:0}),s={picture:{value:r.texture},depthMap:{value:r.depthTexture},original:{value:null},strokes:{value:e},grain:{value:n},page:{value:new pt},frame:{value:0},reveal:{value:1},worldFromClip:{value:new se},brushScale:{value:1},screenFill:{value:0}},o=new Ex(new Nn({uniforms:s,fragmentShader:bx,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 paperUV; void main(){paperUV = uv; gl_Position = vec4(position.xy, 0., 1.);}"})),a=matchMedia("(prefers-reduced-motion: reduce)");let c,l=!1;return(u,h,f,d)=>{const g=i.getSize(s.page.value),_=Math.min(i.getPixelRatio(),Math.sqrt(36e5/(g.x*g.y))),m=Math.ceil(g.x*_),p=Math.ceil(g.y*_);if(f>0&&f<1?(c??=new In(m,p,{colorSpace:Oe}),c.setSize(m,p),s.original.value=c.texture,u(!1,c)):c&&(c.dispose(),c=s.original.value=null),f===0){l&&r.dispose(),l=!1,u(!1,null);return}r.setSize(m,p),u(!0,r),l=!0,s.screenFill.value=d,s.worldFromClip.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),s.brushScale.value=2*460/(t.projectionMatrix.elements[5]*g.y),s.reveal.value=f,s.frame.value=a.matches?0:Math.floor(h*10)%13,i.setRenderTarget(null),o.render(i)}}const Jn=document.querySelector("#scene");if(!Jn.getContext("webgl2",{antialias:!0,alpha:!1}))throw document.querySelector("#boot").remove(),document.querySelector("#error").hidden=!1,new Error("WebGL2 unavailable");const vi=new Z_({canvas:Jn,antialias:!0,alpha:!1});vi.shadowMap.enabled=!0;vi.shadowMap.type=wc;const yi=new Ed,Dh=sv(yi,ke),Ie=new Ze(28,1,.105,210),Ec=new D,Si=new _h(16772564,3.43);Si.position.set(26,16,12);Si.castShadow=!0;Object.assign(Si.shadow.camera,{left:-27,right:27,top:21,bottom:-21,near:.5,far:83});Si.shadow.mapSize.set(2048,2048);Si.shadow.bias=-24e-5;Si.shadow.normalBias=.022;Si.shadow.radius=1.45;yi.add(new lp(16776437,14669770,1.24),Si);const Ih=new _h(16771272,.49);Ih.position.set(3,4,-7);yi.add(Ih);await Promise.all([document.fonts.load("730 25px Geist"),av()]);const Uh=cx(),Ye=jv(yi,ke,Es,Uh),Ax=ax(Uh),tl=gx(yi,ke),Cx=dv(yi),Nh=Vv(yi),li=new Set,re=new D(0,0,Es),ui=new D,An={position:re,velocity:ui,free:!0,sit:0,reach:0,task:"",look:null},Rx=[...document.querySelectorAll("kbd")],_s=document.querySelector("nav"),wo=document.querySelector("#controls"),mr=document.querySelector("#sound"),Ao=document.querySelector("#resume"),Co=document.querySelector(".identity"),el=document.querySelector("#exit"),vs=document.querySelector("#guide"),Sr=document.querySelector("#nameplate"),Xi=document.querySelector("#stick"),Ro=document.querySelector("main"),$i=()=>{vs.hidden=!0};vs.querySelector("button").onclick=$i;const Be=Xv(Jn,An,tl.bounds,$i);let oi=0,mn=null,qe=null,pn=[],Po=!0,xi="terminal",vr=0,ki,dn,Nu=0;const Px=matchMedia("(prefers-reduced-motion: reduce)");let bc=!1,oo=0,Ra;function xs(i,t,e=.035){if(!dn||dn.state!=="running")return;const n=dn.createOscillator(),r=dn.createGain();n.connect(r).connect(dn.destination),n.frequency.value=i,r.gain.setValueAtTime(e,dn.currentTime),r.gain.exponentialRampToValueAtTime(1e-4,dn.currentTime+t),n.start(),n.stop(dn.currentTime+t)}mr.onclick=async()=>{dn??=new AudioContext,mr.getAttribute("aria-pressed")==="true"?await dn.suspend():await dn.resume();const i=dn.state==="running";mr.setAttribute("aria-pressed",String(i)),mr.title=i?"Turn sound off":"Turn sound on",mr.setAttribute("aria-label",mr.title),xs(510,.23)};function Fh(){vi.setPixelRatio(Math.min(devicePixelRatio,2)),vi.setSize(innerWidth,innerHeight,!1),Ie.aspect=innerWidth/innerHeight,Ie.updateProjectionMatrix()}window.addEventListener("resize",Fh);Fh();function Ms(i=re){const t=Be.zoom,e=Ie.aspect,n=ke?Math.max(28,38*e):Math.max(40.8,20.5*e),r=ke?46:n*.81,s=2*Kn.radToDeg(Math.atan(n/(r*e*2))),o=de(.24+.55*(t-1),.08,1),a=ke?-2.45:0,c=new D(i.x*Math.max(o,.5),ke?2.5:2.04,a+(i.z-Es)*o);c.z=Ee(c.z,i.z-1.2,de(t-1,0,1));const l=ke?19:3.75,u=c.clone().add(new D(0,l,r).divideScalar(t));return{target:c,eye:u,fov:s}}function ys(i,t){Ie.position.lerp(i.eye,t),Ec.lerp(i.target,t),Ie.lookAt(Ec),Ie.fov=Ee(Ie.fov,i.fov,t),Ie.updateProjectionMatrix()}function Fu(i,t){Nh.setStyle(i),Cx(i),Dh.setStyle(i,qe&&Ie.position.z<qe.site.z+.2),vi.setRenderTarget(t),vi.render(yi,Ie)}function Lx(i){oo=xi==="terminal"||Px.matches?Number(bc):de(oo+(bc?1:-1)*i/.86,0,1),oo&&(Ra??=wx(vi,Ie)),Ra?Ra(Fu,oi,Zt(oo),mn?.screenFill||0):Fu(!1,null)}function Dx(i){vr+=i;const t=Math.min(1,vr/.78),e=Zt((vr-.77)/1.6);re.y=4.7*(1-t*t),An.airborne=1-Zt((t-.74)/.26),An.landing=Zt((vr-.69)/.23)*(1-Zt((vr-.92)/.66));const n=Ms(),r=re.clone().add(new D(0,1.44-An.landing*.48,0)),s=r.clone().add(new D(0,2.45-1.51*t,ke?7.82:10.8));ys({target:r.lerp(n.target,e),eye:s.lerp(n.eye,e),fov:Ee(ke?55:39,n.fov,e)},1),e===1&&(xi="roam",Ro.classList.remove("landing"),Ro.inert=!1,Xi.hidden=vs.hidden=!1,setTimeout($i,12500),Jn.focus({preventScroll:!0}))}const Ix=ke?1.24:5.75,Lo=ke?11.56:17.5;function Oh(i){return Math.abs(i)<Ix?wn[1]:wn[i<0?0:2]}function ns(i){const t=Oh(i);return t.z+(Math.abs(i-t.x)<1.18?.42:1.52)}function Ux(i,t){if(!(mn||qe||ki)){if(i=de(i,-Lo,Lo),t=de(t,ns(i),Es+2.2),pn=[],re.z>=Ye.base.z-.16&&Math.abs(re.x-Ye.base.x)<1.5){const e=i<Ye.base.x?-1.65:1.65;pn.push(new D(re.x,0,Ye.base.z+.88)),pn.push(new D(Ye.base.x+e,0,Ye.base.z+.88))}if(Math.abs(re.x-i)>.38&&(re.z<3.25||t<3.25)){const e=Math.max(re.z,3.25);e-re.z>.08&&pn.push(new D(re.x,0,e)),t<3.25&&pn.push(new D(i,0,3.25))}pn.push(new D(i,0,t)),$i(),Be.home()}}function Nx(i){Po=!0,Ux(i.x,i.z+.57)}[..._s.children].forEach((i,t)=>i.onclick=()=>Nx(wn[t]));const Bh={KeyW:"W",KeyA:"A",KeyS:"S",KeyD:"D",ArrowUp:"W",ArrowLeft:"A",ArrowDown:"S",ArrowRight:"D"};function nl(){Rx.forEach(i=>i.classList.toggle("active",li.has(i.textContent)))}function il(){li.clear(),nl()}window.addEventListener("keydown",i=>{if(xi!=="roam")return;if(mn){if(mn.active)return;i.code==="Escape"&&mn.leave();return}if(i.code==="KeyE"&&!i.repeat&&!i.ctrlKey&&!i.altKey&&!i.metaKey&&Ye.marker.click(),i.code==="Home"&&!qe&&Be.home(),i.altKey||i.ctrlKey||i.metaKey)return;i.code==="Escape"&&qe&&el.click();const t=Bh[i.code];!t||qe||ki||i.repeat||(i.preventDefault(),pn=[],$i(),li.add(t),nl())});window.addEventListener("keyup",i=>{li.delete(Bh[i.code]),nl()});window.addEventListener("blur",il);function Fx(i){if(ki){ys(Be.frame(Ms(),i),1),Be.rotating||(Jn.inert=Xi.inert=!1,Ou(ki),ki=null);return}const t=new D(Number(li.has("D"))-Number(li.has("A")),0,Number(li.has("S"))-Number(li.has("W")));t.x+=Be.joystick.x,t.z+=Be.joystick.y,t.applyAxisAngle(pe.DEFAULT_UP,Be.angle),t.lengthSq()>.0025&&(pn=[]);const e=pn[0];e&&t.subVectors(e,re).setY(0);const n=e?Math.min(3.25,t.length()*7):3.25*Math.min(1,t.length());ui.lerp(t.normalize().multiplyScalar(n),Pn(14,i));const r=re.clone().addScaledVector(ui,i);r.x=de(r.x,-Lo,Lo),r.z<ns(r.x)&&ns(r.x)>ns(re.x)&&(r.x=re.x),r.z=de(r.z,ns(r.x),Es+2.2),r.z===re.z&&(ui.z=0),r.x===re.x&&(ui.x=0),tl.collide(r),Ye.collide(r),re.copy(r),re.y=.092*Zt((Oh(re.x).z+1.62-re.z)/.51),e&&Math.hypot(re.x-e.x,re.z-e.z)<.13&&pn.shift(),ys(Be.frame(Ms(),i),Be.rotating?1:Pn(5,i));const s=re.z-Ye.base.z;if(!e&&t.z<-.1&&Math.abs(re.x-Ye.base.x)<.39&&s>=-.16&&s<.32){Ye.marker.click();return}const o=wn.find(a=>Math.abs(re.x-a.x)<1.09&&re.z<a.z+1.5);(!o||t.z<0)&&(Po=!0),o&&Po&&Ou(o)}function Ou(i){if(il(),pn=[],Be.release(),$i(),Be.rotating){ki=i,Jn.inert=Xi.inert=!0,ui.set(0,0,0),Be.home();return}Ye.marker.hidden=!0,Sr.textContent=i.role,Sr.hidden=!1,Xi.hidden=!0,_s.hidden=wo.hidden=Ao.hidden=Co.hidden=!0,el.hidden=!1,An.free=!1,xs(650,.31);const t={eye:Ie.position.clone(),target:Ec.clone(),fov:Ie.fov};qe=Nv(i,An,t,Ms,xs)}Ye.marker.onclick=()=>{xi!=="roam"||mn||qe||ki||(il(),Be.release(),pn=[],$i(),An.free=!1,Jn.inert=!0,Xi.hidden=_s.hidden=wo.hidden=Ao.hidden=Co.hidden=!0,el.hidden=!1,mn=Jv(Ye,An,Be,Ms,Ax,xs))};function zh(i){if(mn?.active)return;if(oi+=i,xi!=="roam")Dx(i);else if(mn)mn.update(i,ys)&&(mn=null,An.free=!0,Jn.inert=!1,Xi.hidden=_s.hidden=wo.hidden=Ao.hidden=Co.hidden=!1,Jn.focus({preventScroll:!0}));else if(!qe)Fx(i);else{const{view:e,done:n}=qe.update(i,oi);ys(Be.interior(e,i,qe.working,qe.site),1),n&&(qe=null,Sr.hidden=!0,Xi.hidden=!1,Po=!1,An.free=!0,_s.hidden=wo.hidden=Ao.hidden=Co.hidden=!1)}ui.length()>.4&&oi>Nu&&(xs(100+Math.random()*30,.092,.045),Nu=oi+Math.max(.23,.69/ui.length()));const t=Nh.animate(i,oi,An);if(qe){Ie.updateMatrixWorld(),t.project(Ie);const e=Sr.offsetWidth/2+9,n=t.y>.94||Math.abs(t.x)>.96||t.z>1;Sr.classList.toggle("pinned",n);const r=n?e+15:de((t.x+1)*innerWidth/2,e,innerWidth-e),s=r+e>innerWidth-216?112:50,o=n?60:de((1-t.y)*innerHeight/2-16,s,innerHeight*.69);Sr.style.transform="translate("+r+"px,"+o+"px) translate(-50%,-100%)"}xi==="roam"&&!qe&&!mn&&(Ie.updateMatrixWorld(),Ye.label(Ie,re)),tl.update(oi,re),Dh.fly(oi),Lx(i)}Ro.classList.add("landing");xx(i=>{bc=i,xi==="terminal"&&zh(0)});$v((i,t)=>{Ro.inert=!0,xi="landing",vs.querySelector("pre").textContent=t,vs.querySelector("p").textContent=matchMedia("(max-width:720px),(pointer:coarse)").matches?"Use the thumbstick to walk into a building or tap Use Mac.":"Walk through a door with WASD or press E to use the Mac.",i&&(vr=2.5);let e=performance.now();vi.setAnimationLoop(n=>{zh(de((n-e)/1e3,0,.08)),e=n})});
