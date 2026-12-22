(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const iu="180",bp=0,Nu=1,Sp=2,Xh=1,qh=2,Si=3,ui=0,fn=1,Fn=2,Bi=0,zs=1,ca=2,Uu=3,Fu=4,Ep=5,rs=100,Tp=101,wp=102,Ap=103,Rp=104,Cp=200,Pp=201,Lp=202,Ip=203,jc=204,Kc=205,Dp=206,Np=207,Up=208,Fp=209,Op=210,Bp=211,kp=212,zp=213,Hp=214,$c=0,Jc=1,Zc=2,Xs=3,Qc=4,el=5,tl=6,nl=7,su=0,Vp=1,Gp=2,ki=0,Wp=1,Xp=2,qp=3,Yh=4,Yp=5,jp=6,Kp=7,Ou="attached",$p="detached",jh=300,qs=301,Ys=302,il=303,sl=304,ba=306,ei=1e3,Oi=1001,la=1002,hn=1003,Kh=1004,Rr=1005,nn=1006,Zo=1007,An=1008,ti=1009,$h=1010,Jh=1011,jr=1012,ru=1013,ls=1014,$n=1015,ir=1016,ou=1017,au=1018,Kr=1020,Zh=35902,Qh=35899,ed=1021,td=1022,vn=1023,$r=1026,Jr=1027,Sa=1028,cu=1029,nd=1030,lu=1031,uu=1033,Qo=33776,ea=33777,ta=33778,na=33779,rl=35840,ol=35841,al=35842,cl=35843,ll=36196,ul=37492,fl=37496,hl=37808,dl=37809,pl=37810,ml=37811,gl=37812,_l=37813,xl=37814,vl=37815,yl=37816,Ml=37817,bl=37818,Sl=37819,El=37820,Tl=37821,wl=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,Ll=36285,Il=36286,Zr=2300,Qr=2301,Ua=2302,Bu=2400,ku=2401,zu=2402,Jp=2500,Zp=0,id=1,Dl=2,Qp=3200,em=3201,fu=0,tm=1,Fi="",Ft="srgb",dn="srgb-linear",ua="linear",Lt="srgb",ms=7680,Hu=519,nm=512,im=513,sm=514,sd=515,rm=516,om=517,am=518,cm=519,Nl=35044,Vu="300 es",ci=2e3,fa=2001;class sr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gu=1234567;const Ir=Math.PI/180,js=180/Math.PI;function On(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function hu(i,e){return(i%e+e)%e}function lm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function um(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function fm(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function hm(i,e=1){return e-Math.abs(hu(i,e*2)-e)}function dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gm(i,e){return i+Math.random()*(e-i)}function _m(i){return i*(.5-Math.random())}function xm(i){i!==void 0&&(Gu=i);let e=Gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vm(i){return i*Ir}function ym(i){return i*js}function Mm(i){return(i&i-1)===0&&i!==0}function bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Em(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const dt={DEG2RAD:Ir,RAD2DEG:js,generateUUID:On,clamp:ut,euclideanModulo:hu,mapLinear:lm,inverseLerp:um,lerp:Dr,damp:fm,pingpong:hm,smoothstep:dm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:_m,seededRandom:xm,degToRad:vm,radToDeg:ym,isPowerOfTwo:Mm,ceilPowerOfTwo:bm,floorPowerOfTwo:Sm,setQuaternionFromProperEuler:Em,normalize:St,denormalize:jn};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3];const h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(f!==_||c!==h||l!==d||u!==p){let m=1-a;const g=c*h+l*d+u*p+f*_,M=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){const y=Math.sqrt(v),b=Math.atan2(y,g*M);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y}const x=a*M;if(c=c*m+h*x,l=l*m+d*x,u=u*m+p*x,f=f*m+_*x,m===1-a){const y=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=y,l*=y,u*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-a*d,e[t+2]=l*p+u*d+a*h-c*f,e[t+3]=u*p-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new D,Wu=new kn;class at{constructor(e,t,n,s,r,o,a,c,l){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],M=s[1],v=s[4],x=s[7],y=s[2],b=s[5],A=s[8];return r[0]=o*_+a*M+c*y,r[3]=o*m+a*v+c*b,r[6]=o*g+a*x+c*A,r[1]=l*_+u*M+f*y,r[4]=l*m+u*v+f*b,r[7]=l*g+u*x+f*A,r[2]=h*_+d*M+p*y,r[5]=h*m+d*v+p*b,r[8]=h*g+d*x+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=f*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Oa=new at;function rd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tm(){const i=eo("canvas");return i.style.display="block",i}const Xu={};function to(i){i in Xu||(Xu[i]=!0,console.warn(i))}function wm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const qu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Am(){const i={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return to("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return to("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dn]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}const _t=Am();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class Rm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=eo("canvas")),gs.width=e.width,gs.height=e.height;const s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=eo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cm=0;class du{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ba(s[o].image)):r.push(Ba(s[o]))}else r=Ba(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pm=0;const ka=new D;class $t extends sr{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=Oi,s=Oi,r=nn,o=An,a=vn,c=ti,l=$t.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=On(),this.name="",this.source=new du(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=jh;$t.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,s=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,x=(d+1)/2,y=(g+1)/2,b=(u+h)/4,A=(f+_)/4,C=(p+m)/4;return v>x&&v>y?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=A/n):x>y?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=C/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=A/r,s=C/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lm extends sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new $t(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new du(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends Lm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class od extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Im extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),po.subVectors(this.max,dr),_s.subVectors(e.a,dr),xs.subVectors(e.b,dr),vs.subVectors(e.c,dr),Ri.subVectors(xs,_s),Ci.subVectors(vs,xs),ji.subVectors(_s,vs);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-ji.z,ji.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,ji.z,0,-ji.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-ji.y,ji.x,0];return!za(t,_s,xs,vs,po)||(t=[1,0,0,0,1,0,0,0,1],!za(t,_s,xs,vs,po))?!1:(mo.crossVectors(Ri,Ci),t=[mo.x,mo.y,mo.z],za(t,_s,xs,vs,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new D,new D,new D,new D,new D,new D,new D,new D],Gn=new D,ho=new Ai,_s=new D,xs=new D,vs=new D,Ri=new D,Ci=new D,ji=new D,dr=new D,po=new D,mo=new D,Ki=new D;function za(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);const a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=e.dot(Ki),l=t.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Dm=new Ai,pr=new D,Ha=new D;class di{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);const t=pr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Ha)),this.expandByPoint(pr.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _i=new D,Va=new D,go=new D,Pi=new D,Ga=new D,_o=new D,Wa=new D;class Ea{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Va.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(Va);const r=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=Pi.dot(this.direction),c=-Pi.dot(go),l=Pi.lengthSq(),u=Math.abs(1-o*o);let f,h,d,p;if(u>0)if(f=o*c-a,h=o*a-c,p=r*u,f>=0)if(h>=-p)if(h<=p){const _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Va).addScaledVector(go,h),d}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){Ga.subVectors(t,e),_o.subVectors(n,e),Wa.crossVectors(Ga,_o);let o=this.direction.dot(Wa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,e);const c=a*this.direction.dot(_o.crossVectors(Pi,_o));if(c<0)return null;const l=a*this.direction.dot(Ga.cross(Pi));if(l<0||c+l>o)return null;const u=-a*Pi.dot(Wa);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,m){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,m)}set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,d=o*f,p=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,d=c*f,p=l*u,_=l*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,d=c*f,p=l*u,_=l*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,d=o*f,p=a*u,_=a*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+_,t[1]=c*f,t[5]=_*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){const h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nm,e,Um)}lookAt(e,t,n){const s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Li.crossVectors(n,bn),Li.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Li.crossVectors(n,bn)),Li.normalize(),xo.crossVectors(bn,Li),s[0]=Li.x,s[4]=xo.x,s[8]=bn.x,s[1]=Li.y,s[5]=xo.y,s[9]=bn.y,s[2]=Li.z,s[6]=xo.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],M=n[3],v=n[7],x=n[11],y=n[15],b=s[0],A=s[4],C=s[8],S=s[12],E=s[1],T=s[5],N=s[9],F=s[13],k=s[2],z=s[6],P=s[10],B=s[14],I=s[3],O=s[7],V=s[11],j=s[15];return r[0]=o*b+a*E+c*k+l*I,r[4]=o*A+a*T+c*z+l*O,r[8]=o*C+a*N+c*P+l*V,r[12]=o*S+a*F+c*B+l*j,r[1]=u*b+f*E+h*k+d*I,r[5]=u*A+f*T+h*z+d*O,r[9]=u*C+f*N+h*P+d*V,r[13]=u*S+f*F+h*B+d*j,r[2]=p*b+_*E+m*k+g*I,r[6]=p*A+_*T+m*z+g*O,r[10]=p*C+_*N+m*P+g*V,r[14]=p*S+_*F+m*B+g*j,r[3]=M*b+v*E+x*k+y*I,r[7]=M*A+v*T+x*z+y*O,r[11]=M*C+v*N+x*P+y*V,r[15]=M*S+v*F+x*B+y*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15];return p*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*d-n*c*d)+_*(+t*c*d-t*l*h+r*o*h-s*o*d+s*l*u-r*c*u)+m*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+g*(-s*a*u-t*c*f+t*a*h+s*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],M=f*m*l-_*h*l+_*c*d-a*m*d-f*c*g+a*h*g,v=p*h*l-u*m*l-p*c*d+o*m*d+u*c*g-o*h*g,x=u*_*l-p*f*l+p*a*d-o*_*d-u*a*g+o*f*g,y=p*f*c-u*_*c-p*a*h+o*_*h+u*a*m-o*f*m,b=t*M+n*v+s*x+r*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=M*A,e[1]=(_*h*r-f*m*r-_*s*d+n*m*d+f*s*g-n*h*g)*A,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*g+n*c*g)*A,e[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*d-n*c*d)*A,e[4]=v*A,e[5]=(u*m*r-p*h*r+p*s*d-t*m*d-u*s*g+t*h*g)*A,e[6]=(p*c*r-o*m*r-p*s*l+t*m*l+o*s*g-t*c*g)*A,e[7]=(o*h*r-u*c*r+u*s*l-t*h*l-o*s*d+t*c*d)*A,e[8]=x*A,e[9]=(p*f*r-u*_*r-p*n*d+t*_*d+u*n*g-t*f*g)*A,e[10]=(o*_*r-p*a*r+p*n*l-t*_*l-o*n*g+t*a*g)*A,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*d-t*a*d)*A,e[12]=y*A,e[13]=(u*_*s-p*f*s+p*n*h-t*_*h-u*n*m+t*f*m)*A,e[14]=(p*a*s-o*_*s-p*n*c+t*_*c+o*n*m-t*a*m)*A,e[15]=(o*f*s-u*a*s+u*n*c-t*f*c-o*n*h+t*a*h)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,p=r*f,_=o*u,m=o*f,g=a*f,M=c*l,v=c*u,x=c*f,y=n.x,b=n.y,A=n.z;return s[0]=(1-(_+g))*y,s[1]=(d+x)*y,s[2]=(p-v)*y,s[3]=0,s[4]=(d-x)*b,s[5]=(1-(h+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(p+v)*A,s[9]=(m-M)*A,s[10]=(1-(h+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ys.set(s[0],s[1],s[2]).length();const o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);const l=1/r,u=1/o,f=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,t.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ci,c=!1){const l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===ci)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===fa)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ci,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===ci)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===fa)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ys=new D,Wn=new it,Nm=new D(0,0,0),Um=new D(1,1,1),Li=new D,xo=new D,bn=new D,ju=new it,Ku=new kn;class pn{constructor(e=0,t=0,n=0,s=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class ad{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fm=0;const $u=new D,Ms=new kn,xi=new it,vo=new D,mr=new D,Om=new D,Bm=new kn,Ju=new D(1,0,0),Zu=new D(0,1,0),Qu=new D(0,0,1),ef={type:"added"},km={type:"removed"},bs={type:"childadded",child:null},Xa={type:"childremoved",child:null};class Dt extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new D,t=new pn,n=new kn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new at}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ad,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis(Zu,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis(Zu,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(mr,vo,this.up):xi.lookAt(vo,mr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(xi),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),bs.child=e,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Dt.DEFAULT_UP=new D(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new D,vi=new D,qa=new D,yi=new D,Ss=new D,Es=new D,tf=new D,Ya=new D,ja=new D,Ka=new D,$a=new vt,Ja=new vt,Za=new vt;class Kn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),vi.subVectors(n,t),qa.subVectors(e,t);const o=Xn.dot(Xn),a=Xn.dot(vi),c=Xn.dot(qa),l=vi.dot(vi),u=vi.dot(qa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,p=(o*u-a*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return $a.setScalar(0),Ja.setScalar(0),Za.setScalar(0),$a.fromBufferAttribute(e,t),Ja.fromBufferAttribute(e,n),Za.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($a,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),vi.subVectors(e,t),Xn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Xn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Kn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ss.subVectors(s,n),Es.subVectors(r,n),Ya.subVectors(e,n);const c=Ss.dot(Ya),l=Es.dot(Ya);if(c<=0&&l<=0)return t.copy(n);ja.subVectors(e,s);const u=Ss.dot(ja),f=Es.dot(ja);if(u>=0&&f<=u)return t.copy(s);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ss,o);Ka.subVectors(e,r);const d=Ss.dot(Ka),p=Es.dot(Ka);if(p>=0&&d<=p)return t.copy(r);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Es,a);const m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return tf.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(tf,a);const g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(Ss,o).addScaledVector(Es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Qa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class He{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=hu(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qa(o,r,e+1/3),this.g=Qa(o,r,e),this.b=Qa(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return _t.workingToColorSpace(on.copy(this),e),Math.round(ut(on.r*255,0,255))*65536+Math.round(ut(on.g*255,0,255))*256+Math.round(ut(on.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(on.copy(this),t);const n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ft){_t.workingToColorSpace(on.copy(this),e);const t=on.r,n=on.g,s=on.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(yo);const n=Dr(Ii.h,yo.h,t),s=Dr(Ii.s,yo.s,t),r=Dr(Ii.l,yo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new He;He.NAMES=cd;let zm=0;class Qn extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=On(),this.name="",this.type="Material",this.blending=zs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Kc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jc&&(n.blendSrc=this.blendSrc),this.blendDst!==Kc&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zt extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new D,Mo=new ge;let Hm=0;class Yt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}}class ld extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ud extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Vm=0;const Nn=new it,ec=new Dt,Ts=new D,Sn=new Ai,gr=new Ai,en=new D;class Ot extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)?ud:ld)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Sn.min,gr.min),Sn.expandByPoint(en),en.addVectors(Sn.max,gr.max),Sn.expandByPoint(en)):(Sn.expandByPoint(gr.min),Sn.expandByPoint(gr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)en.fromBufferAttribute(a,l),c&&(Ts.fromBufferAttribute(e,l),en.add(Ts)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new D,c[C]=new D;const l=new D,u=new D,f=new D,h=new ge,d=new ge,p=new ge,_=new D,m=new D;function g(C,S,E){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,E),h.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,E),u.sub(l),f.sub(l),d.sub(h),p.sub(h);const T=1/(d.x*p.y-p.x*d.y);isFinite(T)&&(_.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(T),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(T),a[C].add(_),a[S].add(_),a[E].add(_),c[C].add(m),c[S].add(m),c[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,S=M.length;C<S;++C){const E=M[C],T=E.start,N=E.count;for(let F=T,k=T+N;F<k;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const v=new D,x=new D,y=new D,b=new D;function A(C){y.fromBufferAttribute(s,C),b.copy(y);const S=a[C];v.copy(S),v.sub(y.multiplyScalar(y.dot(S))).normalize(),x.crossVectors(b,S);const T=x.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,T)}for(let C=0,S=M.length;C<S;++C){const E=M[C],T=E.start,N=E.count;for(let F=T,k=T+N;F<k;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){const p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let g=0;g<u;g++)h[p++]=l[d++]}return new Yt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nf=new it,$i=new Ea,bo=new di,sf=new D,So=new D,Eo=new D,To=new D,tc=new D,wo=new D,rf=new D,Ao=new D;class Ye extends Dt{constructor(e=new Ot,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(tc.fromBufferAttribute(f,e),o?wo.addScaledVector(tc,u):wo.addScaledVector(tc.sub(t),u))}t.add(wo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(bo.containsPoint($i.origin)===!1&&($i.intersectSphere(bo,sf)===null||$i.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),$i.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){const m=h[p],g=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,y=v;x<y;x+=3){const b=a.getX(x),A=a.getX(x+1),C=a.getX(x+2);s=Ro(this,g,e,n,l,u,f,b,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Ro(this,o,e,n,l,u,f,M,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){const m=h[p],g=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,y=v;x<y;x+=3){const b=x,A=x+1,C=x+2;s=Ro(this,g,e,n,l,u,f,b,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const M=m,v=m+1,x=m+2;s=Ro(this,o,e,n,l,u,f,M,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Gm(i,e,t,n,s,r,o,a){let c;if(e.side===fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ui,a),c===null)return null;Ao.copy(a),Ao.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ao);return l<t.near||l>t.far?null:{distance:l,point:Ao.clone(),object:i}}function Ro(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,So),i.getVertexPosition(c,Eo),i.getVertexPosition(l,To);const u=Gm(i,e,t,n,So,Eo,To,rf);if(u){const f=new D;Kn.getBarycoord(rf,So,Eo,To,f),s&&(u.uv=Kn.getInterpolatedAttribute(s,a,c,l,f,new ge)),r&&(u.uv1=Kn.getInterpolatedAttribute(r,a,c,l,f,new ge)),o&&(u.normal=Kn.getInterpolatedAttribute(o,a,c,l,f,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new D,materialIndex:0};Kn.getNormal(So,Eo,To,h.normal),u.face=h,u.barycoord=f}return u}class Jt extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function p(_,m,g,M,v,x,y,b,A,C,S){const E=x/A,T=y/C,N=x/2,F=y/2,k=b/2,z=A+1,P=C+1;let B=0,I=0;const O=new D;for(let V=0;V<P;V++){const j=V*T-F;for(let X=0;X<z;X++){const ie=X*E-N;O[_]=ie*M,O[m]=j*v,O[g]=k,l.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[g]=b>0?1:-1,u.push(O.x,O.y,O.z),f.push(X/A),f.push(1-V/C),B+=1}}for(let V=0;V<C;V++)for(let j=0;j<A;j++){const X=h+j+z*V,ie=h+j+z*(V+1),Te=h+(j+1)+z*(V+1),we=h+(j+1)+z*V;c.push(X,ie,we),c.push(ie,Te,we),I+=6}a.addGroup(d,I,S),d+=I,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ks(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=Ks(i[t]);for(const s in n)e[s]=n[s]}return e}function Wm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const hd={clone:Ks,merge:ln};var Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class dd extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new D,of=new ge,af=new ge;class tn extends dd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,of,af),t.subVectors(af,of)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ws=-90,As=1;class Ym extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(ws,As,e,t);s.layers=this.layers,this.add(s);const r=new tn(ws,As,e,t);r.layers=this.layers,this.add(r);const o=new tn(ws,As,e,t);o.layers=this.layers,this.add(o);const a=new tn(ws,As,e,t);a.layers=this.layers,this.add(a);const c=new tn(ws,As,e,t);c.layers=this.layers,this.add(c);const l=new tn(ws,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class pd extends $t{constructor(e=[],t=qs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jm extends Gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jt(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Bi});r.uniforms.tEquirect.value=t;const o=new Ye(s,r),a=t.minFilter;return t.minFilter===An&&(t.minFilter=nn),new Ym(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class ot extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Km={type:"move"};class nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ha{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new ha(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class no extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $m{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new D;class pu{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new pu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const cf=new D,lf=new vt,uf=new vt,Jm=new D,ff=new it,Co=new D,ic=new di,hf=new it,sc=new Ea;class md extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(s),e.ray.intersectsSphere(ic)!==!1&&(hf.copy(s).invert(),sc.copy(e.ray).applyMatrix4(hf),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;lf.fromBufferAttribute(s.attributes.skinIndex,e),uf.fromBufferAttribute(s.attributes.skinWeight,e),cf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=uf.getComponent(r);if(o!==0){const a=lf.getComponent(r);ff.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Jm.copy(cf).applyMatrix4(ff),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class gd extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Xi extends $t{constructor(e=null,t=1,n=1,s,r,o,a,c,l=hn,u=hn,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const df=new it,Zm=new it;class mu{constructor(e=[],t=[]){this.uuid=On(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Zm;df.multiplyMatrices(a,t[r]),df.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new mu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Xi(t,e,e,vn,$n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gd),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Ul extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rs=new it,pf=new it,Po=[],mf=new Ai,Qm=new it,_r=new Ye,xr=new di;class us extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ul(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),mf.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(mf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),xr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),pf.multiplyMatrices(n,Rs),_r.matrixWorld=pf,_r.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){const c=Po[o];c.instanceId=r,c.object=this,t.push(c)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(s*this.count),s,this.count,Sa,$n));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rc=new D,e0=new D,t0=new at;class si{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=rc.subVectors(n,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||t0.getNormalMatrix(e),s=this.coplanarPoint(rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new di,n0=new ge(.5,.5),Lo=new D;class gu{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],M=r[12],v=r[13],x=r[14],y=r[15];if(s[0].setComponents(l-o,d-u,g-p,y-M).normalize(),s[1].setComponents(l+o,d+u,g+p,y+M).normalize(),s[2].setComponents(l+a,d+f,g+_,y+v).normalize(),s[3].setComponents(l-a,d-f,g-_,y-v).normalize(),n)s[4].setComponents(c,h,m,x).normalize(),s[5].setComponents(l-c,d-h,g-m,y-x).normalize();else if(s[4].setComponents(l-c,d-h,g-m,y-x).normalize(),t===ci)s[5].setComponents(l+c,d+h,g+m,y+x).normalize();else if(t===fa)s[5].setComponents(c,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=n0.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Lo.x=s.normal.x>0?e.max.x:e.min.x,Lo.y=s.normal.y>0?e.max.y:e.min.y,Lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _d extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const da=new D,pa=new D,gf=new it,vr=new Ea,Io=new di,oc=new D,_f=new D;class _u extends Dt{constructor(e=new Ot,t=new _d){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)da.fromBufferAttribute(t,s-1),pa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=da.distanceTo(pa);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;gf.copy(s).invert(),vr.copy(e.ray).applyMatrix4(gf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){const g=u.getX(_),M=u.getX(_+1),v=Do(this,e,vr,c,g,M,_);v&&t.push(v)}if(this.isLineLoop){const _=u.getX(p-1),m=u.getX(d),g=Do(this,e,vr,c,_,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){const g=Do(this,e,vr,c,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=Do(this,e,vr,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Do(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(da.fromBufferAttribute(a,s),pa.fromBufferAttribute(a,r),t.distanceSqToSegment(da,pa,oc,_f)>n)return;oc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(oc);if(!(l<e.near||l>e.far))return{distance:l,point:_f.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const xf=new D,vf=new D;class i0 extends _u{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xf.fromBufferAttribute(t,s),vf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xf.distanceTo(vf);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class s0 extends _u{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class xd extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const yf=new it,Fl=new Ea,No=new di,Uo=new D;class r0 extends Dt{constructor(e=new Ot,t=new xd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;yf.copy(s).invert(),Fl.copy(e.ray).applyMatrix4(yf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=h,_=d;p<_;p++){const m=l.getX(p);Uo.fromBufferAttribute(f,m),Mf(Uo,m,c,s,e,t,this)}}else{const h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,_=d;p<_;p++)Uo.fromBufferAttribute(f,p),Mf(Uo,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Mf(i,e,t,n,s,r,o){const a=Fl.distanceSqToPoint(i);if(a<t){const c=new D;Fl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class rr extends $t{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vd extends $t{constructor(e,t,n=ls,s,r,o,a=hn,c=hn,l,u=$r,f=1){if(u!==$r&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new du(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class yd extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ta extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new D,u=new ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Bn extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],d=[];let p=0;const _=[],m=n/2;let g=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function M(){const x=new D,y=new D;let b=0;const A=(t-e)/n;for(let C=0;C<=r;C++){const S=[],E=C/r,T=E*(t-e)+e;for(let N=0;N<=s;N++){const F=N/s,k=F*c+a,z=Math.sin(k),P=Math.cos(k);y.x=T*z,y.y=-E*n+m,y.z=T*P,f.push(y.x,y.y,y.z),x.set(z,A,P).normalize(),h.push(x.x,x.y,x.z),d.push(F,1-E),S.push(p++)}_.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){const E=_[S][C],T=_[S+1][C],N=_[S+1][C+1],F=_[S][C+1];(e>0||S!==0)&&(u.push(E,T,F),b+=3),(t>0||S!==r-1)&&(u.push(T,N,F),b+=3)}l.addGroup(g,b,0),g+=b}function v(x){const y=p,b=new ge,A=new D;let C=0;const S=x===!0?e:t,E=x===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*E,0),h.push(0,E,0),d.push(.5,.5),p++;const T=p;for(let N=0;N<=s;N++){const k=N/s*c+a,z=Math.cos(k),P=Math.sin(k);A.x=S*P,A.y=m*E,A.z=S*z,f.push(A.x,A.y,A.z),h.push(0,E,0),b.x=z*.5+.5,b.y=P*.5*E+.5,d.push(b.x,b.y),p++}for(let N=0;N<s;N++){const F=y+N,k=T+N;x===!0?u.push(k,k+1,F):u.push(k+1,k,F),C+=3}l.addGroup(g,C,x===!0?1:2),g+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wa extends Bn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new wa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xu extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new D,x=new D,y=new D;for(let b=0;b<t.length;b+=3)d(t[b+0],v),d(t[b+1],x),d(t[b+2],y),c(v,x,y,M)}function c(M,v,x,y){const b=y+1,A=[];for(let C=0;C<=b;C++){A[C]=[];const S=M.clone().lerp(x,C/b),E=v.clone().lerp(x,C/b),T=b-C;for(let N=0;N<=T;N++)N===0&&C===b?A[C][N]=S:A[C][N]=S.clone().lerp(E,N/T)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const E=Math.floor(S/2);S%2===0?(h(A[C][E+1]),h(A[C+1][E]),h(A[C][E])):(h(A[C][E+1]),h(A[C+1][E+1]),h(A[C+1][E]))}}function l(M){const v=new D;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){const M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const x=m(M)/2/Math.PI+.5,y=g(M)/Math.PI+.5;o.push(x,1-y)}p(),f()}function f(){for(let M=0;M<o.length;M+=6){const v=o[M+0],x=o[M+2],y=o[M+4],b=Math.max(v,x,y),A=Math.min(v,x,y);b>.9&&A<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function d(M,v){const x=M*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function p(){const M=new D,v=new D,x=new D,y=new D,b=new ge,A=new ge,C=new ge;for(let S=0,E=0;S<r.length;S+=9,E+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),b.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),y.copy(M).add(v).add(x).divideScalar(3);const T=m(y);_(b,E+0,M,T),_(A,E+2,v,T),_(C,E+4,x,T)}}function _(M,v,x,y){y<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=y/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xu(e.vertices,e.indices,e.radius,e.details)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ge:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],o=[],a=new D,c=new it;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vu extends pi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class o0 extends vu{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Fo=new D,ac=new yu,cc=new yu,lc=new yu;class Md extends pi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Fo.subVectors(s[0],s[1]).add(s[0]),l=Fo);const f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ac.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,_,m),cc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,_,m),lc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),cc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),lc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(ac.calc(c),cc.calc(c),lc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bf(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function a0(i,e){const t=1-i;return t*t*e}function c0(i,e){return 2*(1-i)*i*e}function l0(i,e){return i*i*e}function Nr(i,e,t,n){return a0(i,e)+c0(i,t)+l0(i,n)}function u0(i,e){const t=1-i;return t*t*t*e}function f0(i,e){const t=1-i;return 3*t*t*i*e}function h0(i,e){return 3*(1-i)*i*i*e}function d0(i,e){return i*i*i*e}function Ur(i,e,t,n,s){return u0(i,e)+f0(i,t)+h0(i,n)+d0(i,s)}class bd extends pi{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,s.x,r.x,o.x,a.x),Ur(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class p0 extends pi{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,s.x,r.x,o.x,a.x),Ur(e,s.y,r.y,o.y,a.y),Ur(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sd extends pi{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class m0 extends pi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ed extends pi{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Td extends pi{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y),Nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wd extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(bf(a,c.x,l.x,u.x,f.x),bf(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var ma=Object.freeze({__proto__:null,ArcCurve:o0,CatmullRomCurve3:Md,CubicBezierCurve:bd,CubicBezierCurve3:p0,EllipseCurve:vu,LineCurve:Sd,LineCurve3:m0,QuadraticBezierCurve:Ed,QuadraticBezierCurve3:Td,SplineCurve:wd});class g0 extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ma[s.type]().fromJSON(s))}return this}}class Sf extends g0{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Sd(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ed(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new bd(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new wd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new vu(e,t,n,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class or extends Sf{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Sf().fromJSON(s))}return this}}function _0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Ad(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=b0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=t;h<s;h+=t){const d=i[h],p=i[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return io(r,o,t,a,c,l,0),o}function Ad(i,e,t,n,s){let r;if(s===D0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ef(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ef(o/n|0,i[o],i[o+1],r);return r&&$s(r,r.next)&&(ro(r),r=r.next),r}function fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($s(t,t.next)||Xt(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function io(i,e,t,n,s,r,o){if(!i)return;!o&&r&&A0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?v0(i,n,s,r):x0(i)){e.push(c.i,i.i,l.i),ro(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=y0(fs(i),e),io(i,e,t,n,s,r,2)):o===2&&M0(i,e,t,n,s,r):io(fs(i),e,t,n,s,r,1);break}}}function x0(i){const e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),d=Math.max(a,c,l);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Cr(s,a,r,c,o,l,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function v0(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Xt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,c,l),p=Math.min(u,f,h),_=Math.max(a,c,l),m=Math.max(u,f,h),g=Ol(d,p,e,t,n),M=Ol(_,m,e,t,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=g&&x&&x.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Cr(a,u,c,f,l,h,v.x,v.y)&&Xt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&Cr(a,u,c,f,l,h,x.x,x.y)&&Xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Cr(a,u,c,f,l,h,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&Cr(a,u,c,f,l,h,x.x,x.y)&&Xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function y0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!$s(n,s)&&Cd(n,t,t.next,s)&&so(n,s)&&so(s,n)&&(e.push(n.i,t.i,s.i),ro(t),ro(t.next),t=i=s),t=t.next}while(t!==i);return fs(t)}function M0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&P0(o,a)){let c=Pd(o,a);o=fs(o,o.next),c=fs(c,c.next),io(o,e,t,n,s,r,0),io(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function b0(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Ad(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(C0(l))}s.sort(S0);for(let r=0;r<s.length;r++)t=E0(s[r],t);return t}function S0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function E0(i,e){const t=T0(i,e);if(!t)return e;const n=Pd(t,i);return fs(n,n.next),fs(t,t.next)}function T0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if($s(i,t))return t;do{if($s(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Rd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);so(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&w0(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function w0(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function A0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ol(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R0(s)}function R0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ol(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function C0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Cr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Rd(i,e,t,n,s,r,o,a)}function P0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!L0(i,e)&&(so(i,e)&&so(e,i)&&I0(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||$s(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $s(i,e){return i.x===e.x&&i.y===e.y}function Cd(i,e,t,n){const s=Bo(Xt(i,e,t)),r=Bo(Xt(i,e,n)),o=Bo(Xt(t,n,i)),a=Bo(Xt(t,n,e));return!!(s!==r&&o!==a||s===0&&Oo(i,t,e)||r===0&&Oo(i,n,e)||o===0&&Oo(t,i,n)||a===0&&Oo(t,e,n))}function Oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bo(i){return i>0?1:i<0?-1:0}function L0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function so(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function I0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pd(i,e){const t=Bl(i.i,i.x,i.y),n=Bl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ef(i,e,t,n){const s=Bl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class N0{static triangulate(e,t,n=2){return _0(e,t,n)}}class Us{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Us.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Tf(e),wf(n,e);let o=e.length;t.forEach(Tf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,wf(n,t[c]);const a=N0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Tf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ar extends Ot{constructor(e=new or([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:U0;let v,x=!1,y,b,A,C;g&&(v=g.getSpacedPoints(u),x=!0,h=!1,y=g.computeFrenetFrames(u,!1),b=new D,A=new D,C=new D),h||(m=0,d=0,p=0,_=0);const S=a.extractPoints(l);let E=S.shape;const T=S.holes;if(!Us.isClockWise(E)){E=E.reverse();for(let ce=0,re=T.length;ce<re;ce++){const ne=T[ce];Us.isClockWise(ne)&&(T[ce]=ne.reverse())}}function F(ce){const ne=10000000000000001e-36;let te=ce[0];for(let be=1;be<=ce.length;be++){const ue=be%ce.length,Me=ce[ue],Ze=Me.x-te.x,Qe=Me.y-te.y,L=Ze*Ze+Qe*Qe,w=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(te.x),Math.abs(te.y)),q=ne*w*w;if(L<=q){ce.splice(ue,1),be--;continue}te=Me}}F(E),T.forEach(F);const k=T.length,z=E;for(let ce=0;ce<k;ce++){const re=T[ce];E=E.concat(re)}function P(ce,re,ne){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(re,ne)}const B=E.length;function I(ce,re,ne){let te,be,ue;const Me=ce.x-re.x,Ze=ce.y-re.y,Qe=ne.x-ce.x,L=ne.y-ce.y,w=Me*Me+Ze*Ze,q=Me*L-Ze*Qe;if(Math.abs(q)>Number.EPSILON){const J=Math.sqrt(w),le=Math.sqrt(Qe*Qe+L*L),ee=re.x-Ze/J,Oe=re.y+Me/J,ye=ne.x-L/le,Pe=ne.y+Qe/le,Ne=((ye-ee)*L-(Pe-Oe)*Qe)/(Me*L-Ze*Qe);te=ee+Me*Ne-ce.x,be=Oe+Ze*Ne-ce.y;const he=te*te+be*be;if(he<=2)return new ge(te,be);ue=Math.sqrt(he/2)}else{let J=!1;Me>Number.EPSILON?Qe>Number.EPSILON&&(J=!0):Me<-Number.EPSILON?Qe<-Number.EPSILON&&(J=!0):Math.sign(Ze)===Math.sign(L)&&(J=!0),J?(te=-Ze,be=Me,ue=Math.sqrt(w)):(te=Me,be=Ze,ue=Math.sqrt(w/2))}return new ge(te/ue,be/ue)}const O=[];for(let ce=0,re=z.length,ne=re-1,te=ce+1;ce<re;ce++,ne++,te++)ne===re&&(ne=0),te===re&&(te=0),O[ce]=I(z[ce],z[ne],z[te]);const V=[];let j,X=O.concat();for(let ce=0,re=k;ce<re;ce++){const ne=T[ce];j=[];for(let te=0,be=ne.length,ue=be-1,Me=te+1;te<be;te++,ue++,Me++)ue===be&&(ue=0),Me===be&&(Me=0),j[te]=I(ne[te],ne[ue],ne[Me]);V.push(j),X=X.concat(j)}let ie;if(m===0)ie=Us.triangulateShape(z,T);else{const ce=[],re=[];for(let ne=0;ne<m;ne++){const te=ne/m,be=d*Math.cos(te*Math.PI/2),ue=p*Math.sin(te*Math.PI/2)+_;for(let Me=0,Ze=z.length;Me<Ze;Me++){const Qe=P(z[Me],O[Me],ue);Ie(Qe.x,Qe.y,-be),te===0&&ce.push(Qe)}for(let Me=0,Ze=k;Me<Ze;Me++){const Qe=T[Me];j=V[Me];const L=[];for(let w=0,q=Qe.length;w<q;w++){const J=P(Qe[w],j[w],ue);Ie(J.x,J.y,-be),te===0&&L.push(J)}te===0&&re.push(L)}}ie=Us.triangulateShape(ce,re)}const Te=ie.length,we=p+_;for(let ce=0;ce<B;ce++){const re=h?P(E[ce],X[ce],we):E[ce];x?(A.copy(y.normals[0]).multiplyScalar(re.x),b.copy(y.binormals[0]).multiplyScalar(re.y),C.copy(v[0]).add(A).add(b),Ie(C.x,C.y,C.z)):Ie(re.x,re.y,0)}for(let ce=1;ce<=u;ce++)for(let re=0;re<B;re++){const ne=h?P(E[re],X[re],we):E[re];x?(A.copy(y.normals[ce]).multiplyScalar(ne.x),b.copy(y.binormals[ce]).multiplyScalar(ne.y),C.copy(v[ce]).add(A).add(b),Ie(C.x,C.y,C.z)):Ie(ne.x,ne.y,f/u*ce)}for(let ce=m-1;ce>=0;ce--){const re=ce/m,ne=d*Math.cos(re*Math.PI/2),te=p*Math.sin(re*Math.PI/2)+_;for(let be=0,ue=z.length;be<ue;be++){const Me=P(z[be],O[be],te);Ie(Me.x,Me.y,f+ne)}for(let be=0,ue=T.length;be<ue;be++){const Me=T[be];j=V[be];for(let Ze=0,Qe=Me.length;Ze<Qe;Ze++){const L=P(Me[Ze],j[Ze],te);x?Ie(L.x,L.y+v[u-1].y,v[u-1].x+ne):Ie(L.x,L.y,f+ne)}}}Z(),Q();function Z(){const ce=s.length/3;if(h){let re=0,ne=B*re;for(let te=0;te<Te;te++){const be=ie[te];Ee(be[2]+ne,be[1]+ne,be[0]+ne)}re=u+m*2,ne=B*re;for(let te=0;te<Te;te++){const be=ie[te];Ee(be[0]+ne,be[1]+ne,be[2]+ne)}}else{for(let re=0;re<Te;re++){const ne=ie[re];Ee(ne[2],ne[1],ne[0])}for(let re=0;re<Te;re++){const ne=ie[re];Ee(ne[0]+B*u,ne[1]+B*u,ne[2]+B*u)}}n.addGroup(ce,s.length/3-ce,0)}function Q(){const ce=s.length/3;let re=0;_e(z,re),re+=z.length;for(let ne=0,te=T.length;ne<te;ne++){const be=T[ne];_e(be,re),re+=be.length}n.addGroup(ce,s.length/3-ce,1)}function _e(ce,re){let ne=ce.length;for(;--ne>=0;){const te=ne;let be=ne-1;be<0&&(be=ce.length-1);for(let ue=0,Me=u+m*2;ue<Me;ue++){const Ze=B*ue,Qe=B*(ue+1),L=re+te+Ze,w=re+be+Ze,q=re+be+Qe,J=re+te+Qe;tt(L,w,q,J)}}}function Ie(ce,re,ne){c.push(ce),c.push(re),c.push(ne)}function Ee(ce,re,ne){yt(ce),yt(re),yt(ne);const te=s.length/3,be=M.generateTopUV(n,s,te-3,te-2,te-1);U(be[0]),U(be[1]),U(be[2])}function tt(ce,re,ne,te){yt(ce),yt(re),yt(te),yt(re),yt(ne),yt(te);const be=s.length/3,ue=M.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);U(ue[0]),U(ue[1]),U(ue[3]),U(ue[1]),U(ue[2]),U(ue[3])}function yt(ce){s.push(c[ce*3+0]),s.push(c[ce*3+1]),s.push(c[ce*3+2])}function U(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return F0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ma[s.type]().fromJSON(s)),new ar(n,e.options)}}const U0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ge(r,o),new ge(a,c),new ge(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-f),new ge(h,1-p),new ge(_,1-g)]:[new ge(a,1-c),new ge(u,1-f),new ge(d,1-p),new ge(m,1-g)]}};function F0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Aa extends xu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Aa(e.radius,e.detail)}}class Mu extends Ot{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,f=new D,h=new ge,d=new D,p=new D,_=new D;let m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let M=0;M<=t;M++){const v=n+M*u*s,x=Math.sin(v),y=Math.cos(v);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*x,f.y=e[b].y,f.z=e[b].x*y,o.push(f.x,f.y,f.z),h.x=M/t,h.y=b/(e.length-1),a.push(h.x,h.y);const A=c[3*b+0]*x,C=c[3*b+1],S=c[3*b+0]*y;l.push(A,C,S)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){const x=v+M*e.length,y=x,b=x+e.length,A=x+e.length+1,C=x+1;r.push(y,b,C),r.push(A,C,b)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mu(e.points,e.segments,e.phiStart,e.phiLength)}}class hi extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){const M=g*h-o;for(let v=0;v<l;v++){const x=v*f-r;p.push(x,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<a;M++){const v=M+l*g,x=M+l*(g+1),y=M+1+l*(g+1),b=M+1+l*g;d.push(v,x,b),d.push(x,y,b)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class hs extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new D,h=new D,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const M=[],v=g/n;let x=0;g===0&&o===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){const b=y/t;f.x=-e*Math.cos(s+b*r)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(s+b*r)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(b+x,1-v),M.push(l++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){const v=u[g][M+1],x=u[g][M],y=u[g+1][M],b=u[g+1][M+1];(g!==0||o>0)&&d.push(v,x,b),(g!==n-1||c<Math.PI)&&d.push(x,y,b)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wi extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new D,f=new D,h=new D;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,M=(s+1)*d+p;o.push(_,m,M),o.push(m,g,M)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class bu extends Ot{constructor(e=new Td(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new ge;let u=new D;const f=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function _(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),M(),g()}function m(v){u=e.getPointAt(v/t,u);const x=o.normals[v],y=o.binormals[v];for(let b=0;b<=s;b++){const A=b/s*Math.PI*2,C=Math.sin(A),S=-Math.cos(A);c.x=S*x.x+C*y.x,c.y=S*x.y+C*y.y,c.z=S*x.z+C*y.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){const y=(s+1)*(v-1)+(x-1),b=(s+1)*v+(x-1),A=(s+1)*v+x,C=(s+1)*(v-1)+x;p.push(y,b,C),p.push(b,A,C)}}function M(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)l.x=v/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new bu(new ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Nt extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mi extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class O0 extends Qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class B0 extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class k0 extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ko(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function H0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Af(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Ld(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class uo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class V0 extends uo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ku:r=e,a=2*t-n;break;case zu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ku:o=e,c=2*n-t;break;case zu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,v=(-1-d)*m+(1.5+d)*_+.5*p,x=d*m-d*_;for(let y=0;y!==a;++y)r[y]=g*o[u+y]+M*o[l+y]+v*o[c+y]+x*o[f+y];return r}}class G0 extends uo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class W0 extends uo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ni{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new W0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new G0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new V0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&z0(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){const _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Qr;class cr extends ni{constructor(e,t,n){super(e,t,n)}}cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Zr;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;class Id extends ni{constructor(e,t,n,s){super(e,t,n,s)}}Id.prototype.ValueTypeName="color";class Js extends ni{constructor(e,t,n,s){super(e,t,n,s)}}Js.prototype.ValueTypeName="number";class X0 extends uo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)kn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Zs extends ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new X0(this.times,this.values,this.getValueSize(),e)}}Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class lr extends ni{constructor(e,t,n){super(e,t,n)}}lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Zr;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends ni{constructor(e,t,n,s){super(e,t,n,s)}}Qs.prototype.ValueTypeName="vector";class q0{constructor(e="",t=-1,n=[],s=Jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=On(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(j0(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ni.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=H0(c);c=Af(c,1,u),l=Af(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Js(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=s[f];h||(s[f]=h=[]),h.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,d,p,_){if(d.length!==0){const m=[],g=[];Ld(d,m,g,p),m.length!==0&&_.push(new f(h,m,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const d={};let p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let _=0;_<h[p].morphTargets.length;_++)d[h[p].morphTargets[_]]=-1;for(const _ in d){const m=[],g=[];for(let M=0;M!==h[p].morphTargets.length;++M){const v=h[p];m.push(v.time),g.push(v.morphTarget===_?1:0)}s.push(new Js(".morphTargetInfluence["+_+"]",m,g))}c=d.length*o}else{const d=".bones["+t[f].name+"]";n(Qs,d+".position",h,"pos",s),n(Zs,d+".quaternion",h,"rot",s),n(Qs,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Y0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Js;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return Id;case"quaternion":return Zs;case"bool":case"boolean":return cr;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function j0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Y0(i.type);if(i.times===void 0){const t=[],n=[];Ld(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class K0{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const $0=new K0;class ur{constructor(e){this.manager=e!==void 0?e:$0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ur.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mi={};class J0 extends Error{constructor(e,t){super(e),this.response=t}}class Dd extends ur{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ti.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Mi[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0;let _=0;const m=new ReadableStream({start(g){M();function M(){f.read().then(({done:v,value:x})=>{if(v)g.close();else{_+=x.byteLength;const y=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let b=0,A=u.length;b<A;b++){const C=u[b];C.onProgress&&C.onProgress(y)}g.enqueue(x),M()}},v=>{g.error(v)})}}});return new Response(m)}else throw new J0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ti.add(`file:${e}`,l);const u=Mi[e];delete Mi[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=Mi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Cs=new WeakMap;class Z0 extends ur{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ti.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Cs.get(o);f===void 0&&(f=[],Cs.set(o,f)),f.push({onLoad:t,onError:s})}return o}const a=eo("img");function c(){u(),t&&t(this);const f=Cs.get(this)||[];for(let h=0;h<f.length;h++){const d=f[h];d.onLoad&&d.onLoad(this)}Cs.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Ti.remove(`image:${e}`);const h=Cs.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onError&&p.onError(f)}Cs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ti.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class Q0 extends ur{constructor(e){super(e)}load(e,t,n,s){const r=new $t,o=new Z0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ra extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ga extends Ra{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const uc=new it,Rf=new D,Cf=new D;class Su{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gu,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rf),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class eg extends Su{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class tg extends Ra{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Pf=new it,yr=new D,fc=new D;class ng extends Su{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(yr),fc.copy(n.position),fc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fc),n.updateMatrixWorld(),s.makeTranslation(-yr.x,-yr.y,-yr.z),Pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf,n.coordinateSystem,n.reversedDepth)}}class Nd extends Ra{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ng}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ca extends dd{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ig extends Su{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zi extends Ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new ig}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Fr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const hc=new WeakMap;class sg extends ur{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ti.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(hc.has(o)===!0)s&&s(hc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ti.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),hc.set(c,l),Ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ti.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class rg extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class og{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Eu="\\[\\]\\.:\\/",ag=new RegExp("["+Eu+"]","g"),Tu="[^"+Eu+"]",cg="[^"+Eu.replace("\\.","")+"]",lg=/((?:WC+[\/:])*)/.source.replace("WC",Tu),ug=/(WCOD+)?/.source.replace("WCOD",cg),fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),dg=new RegExp("^"+lg+ug+fg+hg+"$"),pg=["material","materials","bones","map"];class mg{constructor(e,t,n){const s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Et{constructor(e,t,n){this.path=t,this.parsedPath=n||Et.parseTrackName(t),this.node=Et.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Et.Composite(e,t,n):new Et(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(e){const t=dg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Et.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Et.Composite=mg;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Lf(i,e,t,n){const s=gg(n);switch(t){case ed:return i*e;case Sa:return i*e/s.components*s.byteLength;case cu:return i*e/s.components*s.byteLength;case nd:return i*e*2/s.components*s.byteLength;case lu:return i*e*2/s.components*s.byteLength;case td:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case uu:return i*e*4/s.components*s.byteLength;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(e,8)/4;case rl:case al:return Math.max(i,8)*Math.max(e,8)/2;case ll:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wl:case Al:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ll:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gg(i){switch(i){case ti:case $h:return{byteLength:1,components:1};case jr:case Jh:case ir:return{byteLength:2,components:1};case ou:case au:return{byteLength:2,components:4};case ls:case ru:case $n:return{byteLength:4,components:1};case Zh:case Qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:iu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=iu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ud(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _g(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){const p=f[h],_=f[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){const _=f[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,Tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,Vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$g=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l1=`uniform bool receiveShadow;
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
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m1=`PhysicalMaterial material;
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
#endif`,g1=`struct PhysicalMaterial {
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
}`,_1=`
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A1=`#if defined( USE_POINTS_UV )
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
#endif`,R1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n_=`float getShadowMask() {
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const __=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,U_=`#define MATCAP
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
}`,F_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,k_=`#define PHONG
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
}`,z_=`#define PHONG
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
}`,H_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,W_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,j_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:xg,alphahash_pars_fragment:vg,alphamap_fragment:yg,alphamap_pars_fragment:Mg,alphatest_fragment:bg,alphatest_pars_fragment:Sg,aomap_fragment:Eg,aomap_pars_fragment:Tg,batching_pars_vertex:wg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Cg,bsdfs:Pg,iridescence_fragment:Lg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Fg,color_fragment:Og,color_pars_fragment:Bg,color_pars_vertex:kg,color_vertex:zg,common:Hg,cube_uv_reflection_fragment:Vg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Wg,displacementmap_vertex:Xg,emissivemap_fragment:qg,emissivemap_pars_fragment:Yg,colorspace_fragment:jg,colorspace_pars_fragment:Kg,envmap_fragment:$g,envmap_common_pars_fragment:Jg,envmap_pars_fragment:Zg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:u1,envmap_vertex:e1,fog_vertex:t1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:s1,gradientmap_pars_fragment:r1,lightmap_pars_fragment:o1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:c1,lights_pars_begin:l1,lights_toon_fragment:f1,lights_toon_pars_fragment:h1,lights_phong_fragment:d1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:_1,lights_fragment_maps:x1,lights_fragment_end:v1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:S1,map_fragment:E1,map_pars_fragment:T1,map_particle_fragment:w1,map_particle_pars_fragment:A1,metalnessmap_fragment:R1,metalnessmap_pars_fragment:C1,morphinstance_vertex:P1,morphcolor_vertex:L1,morphnormal_vertex:I1,morphtarget_pars_vertex:D1,morphtarget_vertex:N1,normal_fragment_begin:U1,normal_fragment_maps:F1,normal_pars_fragment:O1,normal_pars_vertex:B1,normal_vertex:k1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:G1,iridescence_pars_fragment:W1,opaque_fragment:X1,packing:q1,premultiplied_alpha_fragment:Y1,project_vertex:j1,dithering_fragment:K1,dithering_pars_fragment:$1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:Q1,shadowmap_pars_vertex:e_,shadowmap_vertex:t_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:c_,tonemapping_fragment:l_,tonemapping_pars_fragment:u_,transmission_fragment:f_,transmission_pars_fragment:h_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:__,background_frag:x_,backgroundCube_vert:v_,backgroundCube_frag:y_,cube_vert:M_,cube_frag:b_,depth_vert:S_,depth_frag:E_,distanceRGBA_vert:T_,distanceRGBA_frag:w_,equirect_vert:A_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:P_,meshbasic_vert:L_,meshbasic_frag:I_,meshlambert_vert:D_,meshlambert_frag:N_,meshmatcap_vert:U_,meshmatcap_frag:F_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:k_,meshphong_frag:z_,meshphysical_vert:H_,meshphysical_frag:V_,meshtoon_vert:G_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:j_,sprite_vert:K_,sprite_frag:$_},Re={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ri={basic:{uniforms:ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:ln([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:ln([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:ln([Re.points,Re.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:ln([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:ln([Re.common,Re.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:ln([Re.sprite,Re.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:ln([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:ln([Re.lights,Re.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ri.physical={uniforms:ln([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const zo={r:0,b:0,g:0},Zi=new pn,J_=new it;function Z_(i,e,t,n,s,r,o){const a=new He(0);let c=r===!0?0:1,l,u,f=null,h=0,d=null;function p(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1;const y=p(v);y===null?g(a,c):y&&y.isColor&&(g(y,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){const y=p(x);y&&(y.isCubeTexture||y.mapping===ba)?(u===void 0&&(u=new Ye(new Jt(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Ks(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Zi.copy(x.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(Zi)),u.material.toneMapped=_t.getTransfer(y.colorSpace)!==Lt,(f!==y||h!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ye(new hi(2,2),new fi({name:"BackgroundMaterial",uniforms:Ks(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=_t.getTransfer(y.colorSpace)!==Lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,x){v.getRGB(zo,fd(i)),n.buffers.color.setClear(zo.r,zo.g,zo.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(a,c)},render:_,addToRenderList:m,dispose:M}}function Q_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(E,T,N,F,k){let z=!1;const P=f(F,N,T);r!==P&&(r=P,l(r.object)),z=d(E,F,N,k),z&&p(E,F,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(E,T,N,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,T,N){const F=N.wireframe===!0;let k=n[E.id];k===void 0&&(k={},n[E.id]=k);let z=k[T.id];z===void 0&&(z={},k[T.id]=z);let P=z[F];return P===void 0&&(P=h(c()),z[F]=P),P}function h(E){const T=[],N=[],F=[];for(let k=0;k<t;k++)T[k]=0,N[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:F,object:E,attributes:{},index:null}}function d(E,T,N,F){const k=r.attributes,z=T.attributes;let P=0;const B=N.getAttributes();for(const I in B)if(B[I].location>=0){const V=k[I];let j=z[I];if(j===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),V===void 0||V.attribute!==j||j&&V.data!==j.data)return!0;P++}return r.attributesNum!==P||r.index!==F}function p(E,T,N,F){const k={},z=T.attributes;let P=0;const B=N.getAttributes();for(const I in B)if(B[I].location>=0){let V=z[I];V===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(V=E.instanceColor));const j={};j.attribute=V,V&&V.data&&(j.data=V.data),k[I]=j,P++}r.attributes=k,r.attributesNum=P,r.index=F}function _(){const E=r.newAttributes;for(let T=0,N=E.length;T<N;T++)E[T]=0}function m(E){g(E,0)}function g(E,T){const N=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;N[E]=1,F[E]===0&&(i.enableVertexAttribArray(E),F[E]=1),k[E]!==T&&(i.vertexAttribDivisor(E,T),k[E]=T)}function M(){const E=r.newAttributes,T=r.enabledAttributes;for(let N=0,F=T.length;N<F;N++)T[N]!==E[N]&&(i.disableVertexAttribArray(N),T[N]=0)}function v(E,T,N,F,k,z,P){P===!0?i.vertexAttribIPointer(E,T,N,k,z):i.vertexAttribPointer(E,T,N,F,k,z)}function x(E,T,N,F){_();const k=F.attributes,z=N.getAttributes(),P=T.defaultAttributeValues;for(const B in z){const I=z[B];if(I.location>=0){let O=k[B];if(O===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),O!==void 0){const V=O.normalized,j=O.itemSize,X=e.get(O);if(X===void 0)continue;const ie=X.buffer,Te=X.type,we=X.bytesPerElement,Z=Te===i.INT||Te===i.UNSIGNED_INT||O.gpuType===ru;if(O.isInterleavedBufferAttribute){const Q=O.data,_e=Q.stride,Ie=O.offset;if(Q.isInstancedInterleavedBuffer){for(let Ee=0;Ee<I.locationSize;Ee++)g(I.location+Ee,Q.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ee=0;Ee<I.locationSize;Ee++)m(I.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ee=0;Ee<I.locationSize;Ee++)v(I.location+Ee,j/I.locationSize,Te,V,_e*we,(Ie+j/I.locationSize*Ee)*we,Z)}else{if(O.isInstancedBufferAttribute){for(let Q=0;Q<I.locationSize;Q++)g(I.location+Q,O.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Q=0;Q<I.locationSize;Q++)m(I.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Q=0;Q<I.locationSize;Q++)v(I.location+Q,j/I.locationSize,Te,V,j*we,j/I.locationSize*Q*we,Z)}}else if(P!==void 0){const V=P[B];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(I.location,V);break;case 3:i.vertexAttrib3fv(I.location,V);break;case 4:i.vertexAttrib4fv(I.location,V);break;default:i.vertexAttrib1fv(I.location,V)}}}}M()}function y(){C();for(const E in n){const T=n[E];for(const N in T){const F=T[N];for(const k in F)u(F[k].object),delete F[k];delete T[N]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;const T=n[E.id];for(const N in T){const F=T[N];for(const k in F)u(F[k].object),delete F[k];delete T[N]}delete n[E.id]}function A(E){for(const T in n){const N=n[T];if(N[E.id]===void 0)continue;const F=N[E.id];for(const k in F)u(F[k].object),delete F[k];delete N[E.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function ex(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let p=0;p<f;p++)d+=u[p];t.update(d,n,1)}function c(l,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=u[_]*h[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ti&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$n&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:y,maxSamples:b}}function nx(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new si,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{const M=r?0:n,v=M*4;let x=g.clippingState||null;c.value=x,x=u(p,h,v,d);for(let y=0;y!==v;++y)x[y]=t[y];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=c.value,p!==!0||m===null){const g=d+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,x=d;v!==_;++v,x+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function ix(i){let e=new WeakMap;function t(o,a){return a===il?o.mapping=qs:a===sl&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===il||a===sl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new jm(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Fs=4,If=[.125,.215,.35,.446,.526,.582],os=20,dc=new Ca,Df=new He;let pc=null,mc=0,gc=0,_c=!1;const ss=(1+Math.sqrt(5))/2,Ps=1/ss,Nf=[new D(-ss,Ps,0),new D(ss,Ps,0),new D(-Ps,0,ss),new D(Ps,0,ss),new D(0,ss,-Ps),new D(0,ss,Ps),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],sx=new D;class kl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=sx}=r;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=_c,e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:ir,format:vn,colorSpace:dn,depthBuffer:!1},s=Uf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uf(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rx(r)),this._blurMaterial=ox(r,e,t)}return s}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,dc)}_sceneToCubeUV(e,t,n,s,r){const c=new tn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Df),f.toneMapping=ki,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new zt({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new Ye(new Jt,_);let g=!1;const M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,g=!0):(_.color.copy(Df),g=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));const y=this._cubeSize;Ho(s,x*y,v>2?y:0,y,y),f.setRenderTarget(s),g&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===qs||e.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ho(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,dc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nf[(s-r-1)%Nf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Ye(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),_=r/p,m=isFinite(r)?1+Math.floor(u*_):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);const g=[];let M=0;for(let A=0;A<os;++A){const C=A/_,S=Math.exp(-C*C/2);g.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<g.length;A++)g[A]=g[A]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;const x=this._sizeLods[s],y=3*x*(s>v-Fs?s-v+Fs:0),b=4*(this._cubeSize-x);Ho(t,y,b,3*x,2*x),c.setRenderTarget(t),c.render(f,dc)}}function rx(i){const e=[],t=[],n=[];let s=i;const r=i-Fs+1+If.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Fs?c=If[o-i+Fs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,p=6,_=3,m=2,g=1,M=new Float32Array(_*p*d),v=new Float32Array(m*p*d),x=new Float32Array(g*p*d);for(let b=0;b<d;b++){const A=b%3*2/3-1,C=b>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(S,_*p*b),v.set(h,m*p*b);const E=[b,b,b,b,b,b];x.set(E,g*p*b)}const y=new Ot;y.setAttribute("position",new Yt(M,_)),y.setAttribute("uv",new Yt(v,m)),y.setAttribute("faceIndex",new Yt(x,g)),e.push(y),s>Fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Uf(i,e,t){const n=new Gi(i,e,t);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ox(i,e,t){const n=new Float32Array(os),s=new D(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ff(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Of(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function ax(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===il||c===sl,u=c===qs||c===Ys;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new kl(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new kl(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function cx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&to("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lx(i,e,t,n){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(f){const h=[],d=f.index,p=f.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let v=0,x=M.length;v<x;v+=3){const y=M[v+0],b=M[v+1],A=M[v+2];h.push(y,b,b,A,A,y)}}else if(p!==void 0){const M=p.array;_=p.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const y=v+0,b=v+1,A=v+2;h.push(y,b,b,A,A,y)}}else return;const m=new(rd(h)?ud:ld)(h,1);m.version=_;const g=r.get(f);g&&e.remove(g),r.set(f,m)}function u(f){const h=r.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function ux(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function f(h,d,p,_){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)l(h[g]/o,d[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,_,0,p);let g=0;for(let M=0;M<p;M++)g+=d[M]*_[M];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function fx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hx(i,e,t){const n=new WeakMap,s=new vt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var d=E;h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let y=a.attributes.position.count*x,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const A=new Float32Array(y*b*4*f),C=new od(A,y,b,f);C.type=$n,C.needsUpdate=!0;const S=x*4;for(let T=0;T<f;T++){const N=g[T],F=M[T],k=v[T],z=y*b*4*T;for(let P=0;P<N.count;P++){const B=P*S;p===!0&&(s.fromBufferAttribute(N,P),A[z+B+0]=s.x,A[z+B+1]=s.y,A[z+B+2]=s.z,A[z+B+3]=0),_===!0&&(s.fromBufferAttribute(F,P),A[z+B+4]=s.x,A[z+B+5]=s.y,A[z+B+6]=s.z,A[z+B+7]=0),m===!0&&(s.fromBufferAttribute(k,P),A[z+B+8]=s.x,A[z+B+9]=s.y,A[z+B+10]=s.z,A[z+B+11]=k.itemSize===4?s.w:1)}}h={count:f,texture:C,size:new ge(y,b)},n.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function dx(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Fd=new $t,Bf=new vd(1,1),Od=new od,Bd=new Im,kd=new pd,kf=[],zf=[],Hf=new Float32Array(16),Vf=new Float32Array(9),Gf=new Float32Array(4);function fr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pa(i,e){let t=zf[e];t===void 0&&(t=new Int32Array(e),zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function px(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function gx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function _x(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function xx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),Qt(t,n)}}function vx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Qt(t,n)}}function yx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),Qt(t,n)}}function Mx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Tx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Cx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bf.compareFunction=sd,r=Bf):r=Fd,t.setTexture2D(e||r,s)}function Px(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bd,s)}function Lx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kd,s)}function Ix(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Od,s)}function Dx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return _x;case 35674:return xx;case 35675:return vx;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return bx;case 35668:case 35672:return Sx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return wx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Ix}}function Nx(i,e){i.uniform1fv(this.addr,e)}function Ux(i,e){const t=fr(e,this.size,2);i.uniform2fv(this.addr,t)}function Fx(i,e){const t=fr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ox(i,e){const t=fr(e,this.size,4);i.uniform4fv(this.addr,t)}function Bx(i,e){const t=fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kx(i,e){const t=fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zx(i,e){const t=fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hx(i,e){i.uniform1iv(this.addr,e)}function Vx(i,e){i.uniform2iv(this.addr,e)}function Gx(i,e){i.uniform3iv(this.addr,e)}function Wx(i,e){i.uniform4iv(this.addr,e)}function Xx(i,e){i.uniform1uiv(this.addr,e)}function qx(i,e){i.uniform2uiv(this.addr,e)}function Yx(i,e){i.uniform3uiv(this.addr,e)}function jx(i,e){i.uniform4uiv(this.addr,e)}function Kx(i,e,t){const n=this.cache,s=e.length,r=Pa(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fd,r[o])}function $x(i,e,t){const n=this.cache,s=e.length,r=Pa(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bd,r[o])}function Jx(i,e,t){const n=this.cache,s=e.length,r=Pa(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||kd,r[o])}function Zx(i,e,t){const n=this.cache,s=e.length,r=Pa(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Od,r[o])}function Qx(i){switch(i){case 5126:return Nx;case 35664:return Ux;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return kx;case 35676:return zx;case 5124:case 35670:return Hx;case 35667:case 35671:return Vx;case 35668:case 35672:return Gx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Zx}}class ev{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dx(t.type)}}class tv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qx(t.type)}}class nv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const xc=/(\w+)(\])?(\[|\.)?/g;function Wf(i,e){i.seq.push(e),i.map[e.id]=e}function iv(i,e,t){const n=i.name,s=n.length;for(xc.lastIndex=0;;){const r=xc.exec(n),o=xc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Wf(t,l===void 0?new ev(a,i,e):new tv(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new nv(a),Wf(t,f)),t=f}}}class ia{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);iv(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Xf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const sv=37297;let rv=0;function ov(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const qf=new at;function av(i){_t._getMatrix(qf,_t.workingColorSpace,i);const e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ov(i.getShaderSource(e),a)}else return r}function cv(i,e){const t=av(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lv(i,e){let t;switch(e){case Wp:t="Linear";break;case Xp:t="Reinhard";break;case qp:t="Cineon";break;case Yh:t="ACESFilmic";break;case jp:t="AgX";break;case Kp:t="Neutral";break;case Yp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vo=new D;function uv(){_t.getLuminanceCoefficients(Vo);const i=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function hv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Pr(i){return i!==""}function jf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(i){return i.replace(pv,gv)}const mv=new Map;function gv(i,e){let t=lt[e];if(t===void 0){const n=mv.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zl(t)}const _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(_v,xv)}function xv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function yv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:e="ENVMAP_TYPE_CUBE";break;case ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function bv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case Vp:e="ENVMAP_BLENDING_MIX";break;case Gp:e="ENVMAP_BLENDING_ADD";break}return e}function Sv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ev(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=vv(t),l=yv(t),u=Mv(t),f=bv(t),h=Sv(t),d=fv(t),p=hv(r),_=s.createProgram();let m,g,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),g.length>0&&(g+=`
`)):(m=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),g=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?lt.tonemapping_pars_fragment:"",t.toneMapping!==ki?lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,cv("linearToOutputTexel",t.outputColorSpace),uv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),o=zl(o),o=jf(o,t),o=Kf(o,t),a=zl(a),a=jf(a,t),a=Kf(a,t),o=$f(o),a=$f(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=M+m+o,x=M+g+a,y=Xf(s,s.VERTEX_SHADER,v),b=Xf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,y),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(T){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(b)||"",z=N.trim(),P=F.trim(),B=k.trim();let I=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,b);else{const V=Yf(s,y,"vertex"),j=Yf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+V+`
`+j)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(P===""||B==="")&&(O=!1);O&&(T.diagnostics={runnable:I,programLog:z,vertexShader:{log:P,prefix:m},fragmentShader:{log:B,prefix:g}})}s.deleteShader(y),s.deleteShader(b),C=new ia(s,_),S=dv(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,sv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=b,this}let Tv=0;class wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Av(e),t.set(e,n)),n}}class Av{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}}function Rv(i,e,t,n,s,r,o){const a=new ad,c=new wv,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,E,T,N,F){const k=N.fog,z=F.geometry,P=S.isMeshStandardMaterial?N.environment:null,B=(S.isMeshStandardMaterial?t:e).get(S.envMap||P),I=B&&B.mapping===ba?B.image.height:null,O=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const V=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=V!==void 0?V.length:0;let X=0;z.morphAttributes.position!==void 0&&(X=1),z.morphAttributes.normal!==void 0&&(X=2),z.morphAttributes.color!==void 0&&(X=3);let ie,Te,we,Z;if(O){const xt=ri[O];ie=xt.vertexShader,Te=xt.fragmentShader}else ie=S.vertexShader,Te=S.fragmentShader,c.update(S),we=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);const Q=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,Ee=F.isBatchedMesh===!0,tt=!!S.map,yt=!!S.matcap,U=!!B,ce=!!S.aoMap,re=!!S.lightMap,ne=!!S.bumpMap,te=!!S.normalMap,be=!!S.displacementMap,ue=!!S.emissiveMap,Me=!!S.metalnessMap,Ze=!!S.roughnessMap,Qe=S.anisotropy>0,L=S.clearcoat>0,w=S.dispersion>0,q=S.iridescence>0,J=S.sheen>0,le=S.transmission>0,ee=Qe&&!!S.anisotropyMap,Oe=L&&!!S.clearcoatMap,ye=L&&!!S.clearcoatNormalMap,Pe=L&&!!S.clearcoatRoughnessMap,Ne=q&&!!S.iridescenceMap,he=q&&!!S.iridescenceThicknessMap,Ce=J&&!!S.sheenColorMap,je=J&&!!S.sheenRoughnessMap,Be=!!S.specularMap,Ae=!!S.specularColorMap,nt=!!S.specularIntensityMap,H=le&&!!S.transmissionMap,fe=le&&!!S.thicknessMap,Se=!!S.gradientMap,De=!!S.alphaMap,de=S.alphaTest>0,ae=!!S.alphaHash,ke=!!S.extensions;let st=ki;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(st=i.toneMapping);const At={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:ie,fragmentShader:Te,defines:S.defines,customVertexShaderID:we,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ee,batchingColor:Ee&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:dn,alphaToCoverage:!!S.alphaToCoverage,map:tt,matcap:yt,envMap:U,envMapMode:U&&B.mapping,envMapCubeUVHeight:I,aoMap:ce,lightMap:re,bumpMap:ne,normalMap:te,displacementMap:h&&be,emissiveMap:ue,normalMapObjectSpace:te&&S.normalMapType===tm,normalMapTangentSpace:te&&S.normalMapType===fu,metalnessMap:Me,roughnessMap:Ze,anisotropy:Qe,anisotropyMap:ee,clearcoat:L,clearcoatMap:Oe,clearcoatNormalMap:ye,clearcoatRoughnessMap:Pe,dispersion:w,iridescence:q,iridescenceMap:Ne,iridescenceThicknessMap:he,sheen:J,sheenColorMap:Ce,sheenRoughnessMap:je,specularMap:Be,specularColorMap:Ae,specularIntensityMap:nt,transmission:le,transmissionMap:H,thicknessMap:fe,gradientMap:Se,opaque:S.transparent===!1&&S.blending===zs&&S.alphaToCoverage===!1,alphaMap:De,alphaTest:de,alphaHash:ae,combine:S.combine,mapUv:tt&&_(S.map.channel),aoMapUv:ce&&_(S.aoMap.channel),lightMapUv:re&&_(S.lightMap.channel),bumpMapUv:ne&&_(S.bumpMap.channel),normalMapUv:te&&_(S.normalMap.channel),displacementMapUv:be&&_(S.displacementMap.channel),emissiveMapUv:ue&&_(S.emissiveMap.channel),metalnessMapUv:Me&&_(S.metalnessMap.channel),roughnessMapUv:Ze&&_(S.roughnessMap.channel),anisotropyMapUv:ee&&_(S.anisotropyMap.channel),clearcoatMapUv:Oe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:je&&_(S.sheenRoughnessMap.channel),specularMapUv:Be&&_(S.specularMap.channel),specularColorMapUv:Ae&&_(S.specularColorMap.channel),specularIntensityMapUv:nt&&_(S.specularIntensityMap.channel),transmissionMapUv:H&&_(S.transmissionMap.channel),thicknessMapUv:fe&&_(S.thicknessMap.channel),alphaMapUv:De&&_(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(te||Qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(tt||De),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:X,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:tt&&S.map.isVideoTexture===!0&&_t.getTransfer(S.map.colorSpace)===Lt,decodeVideoTextureEmissive:ue&&S.emissiveMap.isVideoTexture===!0&&_t.getTransfer(S.emissiveMap.colorSpace)===Lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fn,flipSided:S.side===fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function g(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)E.push(T),E.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(M(E,S),v(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function M(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function v(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const E=p[S.type];let T;if(E){const N=ri[E];T=hd.clone(N.uniforms)}else T=S.uniforms;return T}function y(S,E){let T;for(let N=0,F=u.length;N<F;N++){const k=u[N];if(k.cacheKey===E){T=k,++T.usedTimes;break}}return T===void 0&&(T=new Ev(i,E,S,r),u.push(T)),T}function b(S){if(--S.usedTimes===0){const E=u.indexOf(S);u[E]=u[u.length-1],u.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:C}}function Cv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,h,d,p,_,m){let g=i[e];return g===void 0?(g={id:f.id,object:f,geometry:h,material:d,groupOrder:p,renderOrder:f.renderOrder,z:_,group:m},i[e]=g):(g.id=f.id,g.object=f,g.geometry=h,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=_,g.group=m),e++,g}function a(f,h,d,p,_,m){const g=o(f,h,d,p,_,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(f,h,d,p,_,m){const g=o(f,h,d,p,_,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function l(f,h){t.length>1&&t.sort(f||Pv),n.length>1&&n.sort(h||Zf),s.length>1&&s.sort(h||Zf)}function u(){for(let f=e,h=i.length;f<h;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Lv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Qf,i.set(n,[o])):s>=r.length?(o=new Qf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Iv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new He};break;case"SpotLight":t={position:new D,direction:new D,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Dv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Nv=0;function Uv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fv(i){const e=new Iv,t=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new it,o=new it;function a(l){let u=0,f=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,M=0,v=0,x=0,y=0,b=0,A=0;l.sort(Uv);for(let S=0,E=l.length;S<E;S++){const T=l[S],N=T.color,F=T.intensity,k=T.distance,z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=N.r*F,f+=N.g*F,h+=N.b*F;else if(T.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(T.sh.coefficients[P],F);A++}else if(T.isDirectionalLight){const P=e.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const B=T.shadow,I=t.get(T);I.shadowIntensity=B.intensity,I.shadowBias=B.bias,I.shadowNormalBias=B.normalBias,I.shadowRadius=B.radius,I.shadowMapSize=B.mapSize,n.directionalShadow[d]=I,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=T.shadow.matrix,M++}n.directional[d]=P,d++}else if(T.isSpotLight){const P=e.get(T);P.position.setFromMatrixPosition(T.matrixWorld),P.color.copy(N).multiplyScalar(F),P.distance=k,P.coneCos=Math.cos(T.angle),P.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),P.decay=T.decay,n.spot[_]=P;const B=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,B.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[_]=B.matrix,T.castShadow){const I=t.get(T);I.shadowIntensity=B.intensity,I.shadowBias=B.bias,I.shadowNormalBias=B.normalBias,I.shadowRadius=B.radius,I.shadowMapSize=B.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=z,x++}_++}else if(T.isRectAreaLight){const P=e.get(T);P.color.copy(N).multiplyScalar(F),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=P,m++}else if(T.isPointLight){const P=e.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),P.distance=T.distance,P.decay=T.decay,T.castShadow){const B=T.shadow,I=t.get(T);I.shadowIntensity=B.intensity,I.shadowBias=B.bias,I.shadowNormalBias=B.normalBias,I.shadowRadius=B.radius,I.shadowMapSize=B.mapSize,I.shadowCameraNear=B.camera.near,I.shadowCameraFar=B.camera.far,n.pointShadow[p]=I,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=T.shadow.matrix,v++}n.point[p]=P,p++}else if(T.isHemisphereLight){const P=e.get(T);P.skyColor.copy(T.color).multiplyScalar(F),P.groundColor.copy(T.groundColor).multiplyScalar(F),n.hemi[g]=P,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==y||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,C.directionalLength=d,C.pointLength=p,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=y,C.numLightProbes=A,n.version=Nv++)}function c(l,u){let f=0,h=0,d=0,p=0,_=0;const m=u.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){const v=l[g];if(v.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function eh(i){const e=new Fv(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ov(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new eh(i),e.set(s,[a])):r>=o.length?(a=new eh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`;function zv(i,e,t){let n=new gu;const s=new ge,r=new ge,o=new vt,a=new B0({depthPacking:em}),c=new k0,l={},u=t.maxTextureSize,f={[ui]:fn,[fn]:ui,[Fn]:Fn},h=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Bv,fragmentShader:kv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ot;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ye(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let g=this.type;this.render=function(b,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),E=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=g!==Si&&this.type===Si,k=g===Si&&this.type!==Si;for(let z=0,P=b.length;z<P;z++){const B=b[z],I=B.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const O=I.getFrameExtents();if(s.multiply(O),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,I.mapSize.y=r.y)),I.map===null||F===!0||k===!0){const j=this.type!==Si?{minFilter:hn,magFilter:hn}:{};I.map!==null&&I.map.dispose(),I.map=new Gi(s.x,s.y,j),I.map.texture.name=B.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const V=I.getViewportCount();for(let j=0;j<V;j++){const X=I.getViewport(j);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(o),I.updateMatrices(B,j),n=I.getFrustum(),x(A,C,I.camera,B,this.type)}I.isPointLightShadow!==!0&&this.type===Si&&M(I,C),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(S,E,T)};function M(b,A){const C=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Gi(s.x,s.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,C,h,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,C,d,_,null)}function v(b,A,C,S){let E=null;const T=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)E=T;else if(E=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=E.uuid,F=A.uuid;let k=l[N];k===void 0&&(k={},l[N]=k);let z=k[F];z===void 0&&(z=E.clone(),k[F]=z,A.addEventListener("dispose",y)),E=z}if(E.visible=A.visible,E.wireframe=A.wireframe,S===Si?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:f[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=i.properties.get(E);N.light=C}return E}function x(b,A,C,S,E){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Si)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const F=e.update(b),k=b.material;if(Array.isArray(k)){const z=F.groups;for(let P=0,B=z.length;P<B;P++){const I=z[P],O=k[I.materialIndex];if(O&&O.visible){const V=v(b,O,S,E);b.onBeforeShadow(i,b,A,C,F,V,I),i.renderBufferDirect(C,null,F,V,b,I),b.onAfterShadow(i,b,A,C,F,V,I)}}}else if(k.visible){const z=v(b,k,S,E);b.onBeforeShadow(i,b,A,C,F,z,null),i.renderBufferDirect(C,null,F,z,b,null),b.onAfterShadow(i,b,A,C,F,z,null)}}const N=b.children;for(let F=0,k=N.length;F<k;F++)x(N[F],A,C,S,E)}function y(b){b.target.removeEventListener("dispose",y);for(const C in l){const S=l[C],E=b.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const Hv={[$c]:Jc,[Zc]:tl,[Qc]:nl,[Xs]:el,[Jc]:$c,[tl]:Zc,[nl]:Qc,[el]:Xs};function Vv(i,e){function t(){let H=!1;const fe=new vt;let Se=null;const De=new vt(0,0,0,0);return{setMask:function(de){Se!==de&&!H&&(i.colorMask(de,de,de,de),Se=de)},setLocked:function(de){H=de},setClear:function(de,ae,ke,st,At){At===!0&&(de*=st,ae*=st,ke*=st),fe.set(de,ae,ke,st),De.equals(fe)===!1&&(i.clearColor(de,ae,ke,st),De.copy(fe))},reset:function(){H=!1,Se=null,De.set(-1,0,0,0)}}}function n(){let H=!1,fe=!1,Se=null,De=null,de=null;return{setReversed:function(ae){if(fe!==ae){const ke=e.get("EXT_clip_control");ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),fe=ae;const st=de;de=null,this.setClear(st)}},getReversed:function(){return fe},setTest:function(ae){ae?Q(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(ae){Se!==ae&&!H&&(i.depthMask(ae),Se=ae)},setFunc:function(ae){if(fe&&(ae=Hv[ae]),De!==ae){switch(ae){case $c:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Qc:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=ae}},setLocked:function(ae){H=ae},setClear:function(ae){de!==ae&&(fe&&(ae=1-ae),i.clearDepth(ae),de=ae)},reset:function(){H=!1,Se=null,De=null,de=null,fe=!1}}}function s(){let H=!1,fe=null,Se=null,De=null,de=null,ae=null,ke=null,st=null,At=null;return{setTest:function(xt){H||(xt?Q(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(xt){fe!==xt&&!H&&(i.stencilMask(xt),fe=xt)},setFunc:function(xt,Pn,Ln){(Se!==xt||De!==Pn||de!==Ln)&&(i.stencilFunc(xt,Pn,Ln),Se=xt,De=Pn,de=Ln)},setOp:function(xt,Pn,Ln){(ae!==xt||ke!==Pn||st!==Ln)&&(i.stencilOp(xt,Pn,Ln),ae=xt,ke=Pn,st=Ln)},setLocked:function(xt){H=xt},setClear:function(xt){At!==xt&&(i.clearStencil(xt),At=xt)},reset:function(){H=!1,fe=null,Se=null,De=null,de=null,ae=null,ke=null,st=null,At=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],p=null,_=!1,m=null,g=null,M=null,v=null,x=null,y=null,b=null,A=new He(0,0,0),C=0,S=!1,E=null,T=null,N=null,F=null,k=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,B=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=B>=1):I.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=B>=2);let O=null,V={};const j=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),ie=new vt().fromArray(j),Te=new vt().fromArray(X);function we(H,fe,Se,De){const de=new Uint8Array(4),ae=i.createTexture();i.bindTexture(H,ae),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Se;ke++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(fe+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ae}const Z={};Z[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Xs),ne(!1),te(Nu),Q(i.CULL_FACE),ce(Bi);function Q(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function _e(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function Ie(H,fe){return f[H]!==fe?(i.bindFramebuffer(H,fe),f[H]=fe,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=fe),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ee(H,fe){let Se=d,De=!1;if(H){Se=h.get(fe),Se===void 0&&(Se=[],h.set(fe,Se));const de=H.textures;if(Se.length!==de.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,ke=de.length;ae<ke;ae++)Se[ae]=i.COLOR_ATTACHMENT0+ae;Se.length=de.length,De=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,De=!0);De&&i.drawBuffers(Se)}function tt(H){return p!==H?(i.useProgram(H),p=H,!0):!1}const yt={[rs]:i.FUNC_ADD,[Tp]:i.FUNC_SUBTRACT,[wp]:i.FUNC_REVERSE_SUBTRACT};yt[Ap]=i.MIN,yt[Rp]=i.MAX;const U={[Cp]:i.ZERO,[Pp]:i.ONE,[Lp]:i.SRC_COLOR,[jc]:i.SRC_ALPHA,[Op]:i.SRC_ALPHA_SATURATE,[Up]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Ip]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[Fp]:i.ONE_MINUS_DST_COLOR,[Np]:i.ONE_MINUS_DST_ALPHA,[Bp]:i.CONSTANT_COLOR,[kp]:i.ONE_MINUS_CONSTANT_COLOR,[zp]:i.CONSTANT_ALPHA,[Hp]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(H,fe,Se,De,de,ae,ke,st,At,xt){if(H===Bi){_===!0&&(_e(i.BLEND),_=!1);return}if(_===!1&&(Q(i.BLEND),_=!0),H!==Ep){if(H!==m||xt!==S){if((g!==rs||x!==rs)&&(i.blendEquation(i.FUNC_ADD),g=rs,x=rs),xt)switch(H){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,v=null,y=null,b=null,A.set(0,0,0),C=0,m=H,S=xt}return}de=de||fe,ae=ae||Se,ke=ke||De,(fe!==g||de!==x)&&(i.blendEquationSeparate(yt[fe],yt[de]),g=fe,x=de),(Se!==M||De!==v||ae!==y||ke!==b)&&(i.blendFuncSeparate(U[Se],U[De],U[ae],U[ke]),M=Se,v=De,y=ae,b=ke),(st.equals(A)===!1||At!==C)&&(i.blendColor(st.r,st.g,st.b,At),A.copy(st),C=At),m=H,S=!1}function re(H,fe){H.side===Fn?_e(i.CULL_FACE):Q(i.CULL_FACE);let Se=H.side===fn;fe&&(Se=!Se),ne(Se),H.blending===zs&&H.transparent===!1?ce(Bi):ce(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const De=H.stencilWrite;a.setTest(De),De&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ue(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(H){E!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),E=H)}function te(H){H!==bp?(Q(i.CULL_FACE),H!==T&&(H===Nu?i.cullFace(i.BACK):H===Sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),T=H}function be(H){H!==N&&(P&&i.lineWidth(H),N=H)}function ue(H,fe,Se){H?(Q(i.POLYGON_OFFSET_FILL),(F!==fe||k!==Se)&&(i.polygonOffset(fe,Se),F=fe,k=Se)):_e(i.POLYGON_OFFSET_FILL)}function Me(H){H?Q(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ze(H){H===void 0&&(H=i.TEXTURE0+z-1),O!==H&&(i.activeTexture(H),O=H)}function Qe(H,fe,Se){Se===void 0&&(O===null?Se=i.TEXTURE0+z-1:Se=O);let De=V[Se];De===void 0&&(De={type:void 0,texture:void 0},V[Se]=De),(De.type!==H||De.texture!==fe)&&(O!==Se&&(i.activeTexture(Se),O=Se),i.bindTexture(H,fe||Z[H]),De.type=H,De.texture=fe)}function L(){const H=V[O];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(H){ie.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ie.copy(H))}function je(H){Te.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Te.copy(H))}function Be(H,fe){let Se=l.get(fe);Se===void 0&&(Se=new WeakMap,l.set(fe,Se));let De=Se.get(H);De===void 0&&(De=i.getUniformBlockIndex(fe,H.name),Se.set(H,De))}function Ae(H,fe){const De=l.get(fe).get(H);c.get(fe)!==De&&(i.uniformBlockBinding(fe,De,H.__bindingPointIndex),c.set(fe,De))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},O=null,V={},f={},h=new WeakMap,d=[],p=null,_=!1,m=null,g=null,M=null,v=null,x=null,y=null,b=null,A=new He(0,0,0),C=0,S=!1,E=null,T=null,N=null,F=null,k=null,ie.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:_e,bindFramebuffer:Ie,drawBuffers:Ee,useProgram:tt,setBlending:ce,setMaterial:re,setFlipSided:ne,setCullFace:te,setLineWidth:be,setPolygonOffset:ue,setScissorTest:Me,activeTexture:Ze,bindTexture:Qe,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:Ne,texImage3D:he,updateUBOMapping:Be,uniformBlockBinding:Ae,texStorage2D:ye,texStorage3D:Pe,texSubImage2D:J,texSubImage3D:le,compressedTexSubImage2D:ee,compressedTexSubImage3D:Oe,scissor:Ce,viewport:je,reset:nt}}function Gv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return d?new OffscreenCanvas(L,w):eo("canvas")}function _(L,w,q){let J=1;const le=Qe(L);if((le.width>q||le.height>q)&&(J=q/Math.max(le.width,le.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ee=Math.floor(J*le.width),Oe=Math.floor(J*le.height);f===void 0&&(f=p(ee,Oe));const ye=w?p(ee,Oe):f;return ye.width=ee,ye.height=Oe,ye.getContext("2d").drawImage(L,0,0,ee,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ee+"x"+Oe+")."),ye}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function m(L){return L.generateMipmaps}function g(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,w,q,J,le=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ee=w;if(w===i.RED&&(q===i.FLOAT&&(ee=i.R32F),q===i.HALF_FLOAT&&(ee=i.R16F),q===i.UNSIGNED_BYTE&&(ee=i.R8)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.R8UI),q===i.UNSIGNED_SHORT&&(ee=i.R16UI),q===i.UNSIGNED_INT&&(ee=i.R32UI),q===i.BYTE&&(ee=i.R8I),q===i.SHORT&&(ee=i.R16I),q===i.INT&&(ee=i.R32I)),w===i.RG&&(q===i.FLOAT&&(ee=i.RG32F),q===i.HALF_FLOAT&&(ee=i.RG16F),q===i.UNSIGNED_BYTE&&(ee=i.RG8)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RG8UI),q===i.UNSIGNED_SHORT&&(ee=i.RG16UI),q===i.UNSIGNED_INT&&(ee=i.RG32UI),q===i.BYTE&&(ee=i.RG8I),q===i.SHORT&&(ee=i.RG16I),q===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),q===i.UNSIGNED_INT&&(ee=i.RGB32UI),q===i.BYTE&&(ee=i.RGB8I),q===i.SHORT&&(ee=i.RGB16I),q===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),q===i.UNSIGNED_INT&&(ee=i.RGBA32UI),q===i.BYTE&&(ee=i.RGBA8I),q===i.SHORT&&(ee=i.RGBA16I),q===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),w===i.RGBA){const Oe=le?ua:_t.getTransfer(J);q===i.FLOAT&&(ee=i.RGBA32F),q===i.HALF_FLOAT&&(ee=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ee=Oe===Lt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(L,w){let q;return L?w===null||w===ls||w===Kr?q=i.DEPTH24_STENCIL8:w===$n?q=i.DEPTH32F_STENCIL8:w===jr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ls||w===Kr?q=i.DEPTH_COMPONENT24:w===$n?q=i.DEPTH_COMPONENT32F:w===jr&&(q=i.DEPTH_COMPONENT16),q}function y(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==hn&&L.minFilter!==nn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function b(L){const w=L.target;w.removeEventListener("dispose",b),C(w),w.isVideoTexture&&u.delete(w)}function A(L){const w=L.target;w.removeEventListener("dispose",A),E(w)}function C(L){const w=n.get(L);if(w.__webglInit===void 0)return;const q=L.source,J=h.get(q);if(J){const le=J[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(L),Object.keys(J).length===0&&h.delete(q)}n.remove(L)}function S(L){const w=n.get(L);i.deleteTexture(w.__webglTexture);const q=L.source,J=h.get(q);delete J[w.__cacheKey],o.memory.textures--}function E(L){const w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let le=0;le<w.__webglFramebuffer[J].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[J][le]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const q=L.textures;for(let J=0,le=q.length;J<le;J++){const ee=n.get(q[J]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(q[J])}n.remove(L)}let T=0;function N(){T=0}function F(){const L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function k(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function z(L,w){const q=n.get(L);if(L.isVideoTexture&&Me(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(q,L,w);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function P(L,w){const q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Z(q,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function B(L,w){const q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Z(q,L,w);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function I(L,w){const q=n.get(L);if(L.version>0&&q.__version!==L.version){Q(q,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}const O={[ei]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},V={[hn]:i.NEAREST,[Kh]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},j={[nm]:i.NEVER,[cm]:i.ALWAYS,[im]:i.LESS,[sd]:i.LEQUAL,[sm]:i.EQUAL,[am]:i.GEQUAL,[rm]:i.GREATER,[om]:i.NOTEQUAL};function X(L,w){if(w.type===$n&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===nn||w.magFilter===Zo||w.magFilter===Rr||w.magFilter===An||w.minFilter===nn||w.minFilter===Zo||w.minFilter===Rr||w.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,O[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,O[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,O[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hn||w.minFilter!==Rr&&w.minFilter!==An||w.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ie(L,w){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",b));const J=w.source;let le=h.get(J);le===void 0&&(le={},h.set(J,le));const ee=k(w);if(ee!==L.__cacheKey){le[ee]===void 0&&(le[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),le[ee].usedTimes++;const Oe=le[L.__cacheKey];Oe!==void 0&&(le[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&S(w)),L.__cacheKey=ee,L.__webglTexture=le[ee].texture}return q}function Te(L,w,q){return Math.floor(Math.floor(L/q)/w)}function we(L,w,q,J){const ee=L.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,J,w.data);else{ee.sort((he,Ce)=>he.start-Ce.start);let Oe=0;for(let he=1;he<ee.length;he++){const Ce=ee[Oe],je=ee[he],Be=Ce.start+Ce.count,Ae=Te(je.start,w.width,4),nt=Te(Ce.start,w.width,4);je.start<=Be+1&&Ae===nt&&Te(je.start+je.count-1,w.width,4)===Ae?Ce.count=Math.max(Ce.count,je.start+je.count-Ce.start):(++Oe,ee[Oe]=je)}ee.length=Oe+1;const ye=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let he=0,Ce=ee.length;he<Ce;he++){const je=ee[he],Be=Math.floor(je.start/4),Ae=Math.ceil(je.count/4),nt=Be%w.width,H=Math.floor(Be/w.width),fe=Ae,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,nt,H,fe,Se,q,J,w.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function Z(L,w,q){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);const le=ie(L,w),ee=w.source;t.bindTexture(J,L.__webglTexture,i.TEXTURE0+q);const Oe=n.get(ee);if(ee.version!==Oe.__version||le===!0){t.activeTexture(i.TEXTURE0+q);const ye=_t.getPrimaries(_t.workingColorSpace),Pe=w.colorSpace===Fi?null:_t.getPrimaries(w.colorSpace),Ne=w.colorSpace===Fi||ye===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let he=_(w.image,!1,s.maxTextureSize);he=Ze(w,he);const Ce=r.convert(w.format,w.colorSpace),je=r.convert(w.type);let Be=v(w.internalFormat,Ce,je,w.colorSpace,w.isVideoTexture);X(J,w);let Ae;const nt=w.mipmaps,H=w.isVideoTexture!==!0,fe=Oe.__version===void 0||le===!0,Se=ee.dataReady,De=y(w,he);if(w.isDepthTexture)Be=x(w.format===Jr,w.type),fe&&(H?t.texStorage2D(i.TEXTURE_2D,1,Be,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Be,he.width,he.height,0,Ce,je,null));else if(w.isDataTexture)if(nt.length>0){H&&fe&&t.texStorage2D(i.TEXTURE_2D,De,Be,nt[0].width,nt[0].height);for(let de=0,ae=nt.length;de<ae;de++)Ae=nt[de],H?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ae.width,Ae.height,Ce,je,Ae.data):t.texImage2D(i.TEXTURE_2D,de,Be,Ae.width,Ae.height,0,Ce,je,Ae.data);w.generateMipmaps=!1}else H?(fe&&t.texStorage2D(i.TEXTURE_2D,De,Be,he.width,he.height),Se&&we(w,he,Ce,je)):t.texImage2D(i.TEXTURE_2D,0,Be,he.width,he.height,0,Ce,je,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Be,nt[0].width,nt[0].height,he.depth);for(let de=0,ae=nt.length;de<ae;de++)if(Ae=nt[de],w.format!==vn)if(Ce!==null)if(H){if(Se)if(w.layerUpdates.size>0){const ke=Lf(Ae.width,Ae.height,w.format,w.type);for(const st of w.layerUpdates){const At=Ae.data.subarray(st*ke/Ae.data.BYTES_PER_ELEMENT,(st+1)*ke/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,st,Ae.width,Ae.height,1,Ce,At)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ae.width,Ae.height,he.depth,Ce,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Be,Ae.width,Ae.height,he.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ae.width,Ae.height,he.depth,Ce,je,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Be,Ae.width,Ae.height,he.depth,0,Ce,je,Ae.data)}else{H&&fe&&t.texStorage2D(i.TEXTURE_2D,De,Be,nt[0].width,nt[0].height);for(let de=0,ae=nt.length;de<ae;de++)Ae=nt[de],w.format!==vn?Ce!==null?H?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ae.width,Ae.height,Ce,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Be,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ae.width,Ae.height,Ce,je,Ae.data):t.texImage2D(i.TEXTURE_2D,de,Be,Ae.width,Ae.height,0,Ce,je,Ae.data)}else if(w.isDataArrayTexture)if(H){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Be,he.width,he.height,he.depth),Se)if(w.layerUpdates.size>0){const de=Lf(he.width,he.height,w.format,w.type);for(const ae of w.layerUpdates){const ke=he.data.subarray(ae*de/he.data.BYTES_PER_ELEMENT,(ae+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,he.width,he.height,1,Ce,je,ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ce,je,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,he.width,he.height,he.depth,0,Ce,je,he.data);else if(w.isData3DTexture)H?(fe&&t.texStorage3D(i.TEXTURE_3D,De,Be,he.width,he.height,he.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ce,je,he.data)):t.texImage3D(i.TEXTURE_3D,0,Be,he.width,he.height,he.depth,0,Ce,je,he.data);else if(w.isFramebufferTexture){if(fe)if(H)t.texStorage2D(i.TEXTURE_2D,De,Be,he.width,he.height);else{let de=he.width,ae=he.height;for(let ke=0;ke<De;ke++)t.texImage2D(i.TEXTURE_2D,ke,Be,de,ae,0,Ce,je,null),de>>=1,ae>>=1}}else if(nt.length>0){if(H&&fe){const de=Qe(nt[0]);t.texStorage2D(i.TEXTURE_2D,De,Be,de.width,de.height)}for(let de=0,ae=nt.length;de<ae;de++)Ae=nt[de],H?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ce,je,Ae):t.texImage2D(i.TEXTURE_2D,de,Be,Ce,je,Ae);w.generateMipmaps=!1}else if(H){if(fe){const de=Qe(he);t.texStorage2D(i.TEXTURE_2D,De,Be,de.width,de.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,je,he)}else t.texImage2D(i.TEXTURE_2D,0,Be,Ce,je,he);m(w)&&g(J),Oe.__version=ee.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Q(L,w,q){if(w.image.length!==6)return;const J=ie(L,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);const ee=n.get(le);if(le.version!==ee.__version||J===!0){t.activeTexture(i.TEXTURE0+q);const Oe=_t.getPrimaries(_t.workingColorSpace),ye=w.colorSpace===Fi?null:_t.getPrimaries(w.colorSpace),Pe=w.colorSpace===Fi||Oe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,Ce=[];for(let ae=0;ae<6;ae++)!Ne&&!he?Ce[ae]=_(w.image[ae],!0,s.maxCubemapSize):Ce[ae]=he?w.image[ae].image:w.image[ae],Ce[ae]=Ze(w,Ce[ae]);const je=Ce[0],Be=r.convert(w.format,w.colorSpace),Ae=r.convert(w.type),nt=v(w.internalFormat,Be,Ae,w.colorSpace),H=w.isVideoTexture!==!0,fe=ee.__version===void 0||J===!0,Se=le.dataReady;let De=y(w,je);X(i.TEXTURE_CUBE_MAP,w);let de;if(Ne){H&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,nt,je.width,je.height);for(let ae=0;ae<6;ae++){de=Ce[ae].mipmaps;for(let ke=0;ke<de.length;ke++){const st=de[ke];w.format!==vn?Be!==null?H?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,0,0,st.width,st.height,Be,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,nt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,0,0,st.width,st.height,Be,Ae,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,nt,st.width,st.height,0,Be,Ae,st.data)}}}else{if(de=w.mipmaps,H&&fe){de.length>0&&De++;const ae=Qe(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,nt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(he){H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ce[ae].width,Ce[ae].height,Be,Ae,Ce[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,nt,Ce[ae].width,Ce[ae].height,0,Be,Ae,Ce[ae].data);for(let ke=0;ke<de.length;ke++){const At=de[ke].image[ae].image;H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,0,0,At.width,At.height,Be,Ae,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,nt,At.width,At.height,0,Be,Ae,At.data)}}else{H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Be,Ae,Ce[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,nt,Be,Ae,Ce[ae]);for(let ke=0;ke<de.length;ke++){const st=de[ke];H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,0,0,Be,Ae,st.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,nt,Be,Ae,st.image[ae])}}}m(w)&&g(i.TEXTURE_CUBE_MAP),ee.__version=le.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function _e(L,w,q,J,le,ee){const Oe=r.convert(q.format,q.colorSpace),ye=r.convert(q.type),Pe=v(q.internalFormat,Oe,ye,q.colorSpace),Ne=n.get(w),he=n.get(q);if(he.__renderTarget=w,!Ne.__hasExternalTextures){const Ce=Math.max(1,w.width>>ee),je=Math.max(1,w.height>>ee);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ee,Pe,Ce,je,w.depth,0,Oe,ye,null):t.texImage2D(le,ee,Pe,Ce,je,0,Oe,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ue(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,le,he.__webglTexture,0,be(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,le,he.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(L,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){const J=w.depthTexture,le=J&&J.isDepthTexture?J.type:null,ee=x(w.stencilBuffer,le),Oe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=be(w);ue(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ee,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,L)}else{const J=w.textures;for(let le=0;le<J.length;le++){const ee=J[le],Oe=r.convert(ee.format,ee.colorSpace),ye=r.convert(ee.type),Pe=v(ee.internalFormat,Oe,ye,ee.colorSpace),Ne=be(w);q&&ue(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Pe,w.width,w.height):ue(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Pe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);const le=J.__webglTexture,ee=be(w);if(w.depthTexture.format===$r)ue(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(w.depthTexture.format===Jr)ue(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function tt(L){const w=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",le)};J.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=J}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const J=L.texture.mipmaps;J&&J.length>0?Ee(w.__webglFramebuffer[0],L):Ee(w.__webglFramebuffer,L)}else if(q){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),Ie(w.__webglDepthbuffer[J],L,!1);else{const le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ee)}}else{const J=L.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ie(w.__webglDepthbuffer,L,!1);else{const le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(L,w,q){const J=n.get(L);w!==void 0&&_e(J.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&tt(L)}function U(L){const w=L.texture,q=n.get(L),J=n.get(w);L.addEventListener("dispose",A);const le=L.textures,ee=L.isWebGLCubeRenderTarget===!0,Oe=le.length>1;if(Oe||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,o.memory.textures++),ee){q.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[ye]=[];for(let Pe=0;Pe<w.mipmaps.length;Pe++)q.__webglFramebuffer[ye][Pe]=i.createFramebuffer()}else q.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let ye=0;ye<w.mipmaps.length;ye++)q.__webglFramebuffer[ye]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let ye=0,Pe=le.length;ye<Pe;ye++){const Ne=n.get(le[ye]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ue(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ye=0;ye<le.length;ye++){const Pe=le[ye];q.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ye]);const Ne=r.convert(Pe.format,Pe.colorSpace),he=r.convert(Pe.type),Ce=v(Pe.internalFormat,Ne,he,Pe.colorSpace,L.isXRRenderTarget===!0),je=be(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Ce,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,q.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),X(i.TEXTURE_CUBE_MAP,w);for(let ye=0;ye<6;ye++)if(w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)_e(q.__webglFramebuffer[ye][Pe],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe);else _e(q.__webglFramebuffer[ye],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(w)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let ye=0,Pe=le.length;ye<Pe;ye++){const Ne=le[ye],he=n.get(Ne);let Ce=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ce=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,he.__webglTexture),X(Ce,Ne),_e(q.__webglFramebuffer,L,Ne,i.COLOR_ATTACHMENT0+ye,Ce,0),m(Ne)&&g(Ce)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,J.__webglTexture),X(ye,w),w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)_e(q.__webglFramebuffer[Pe],L,w,i.COLOR_ATTACHMENT0,ye,Pe);else _e(q.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,ye,0);m(w)&&g(ye),t.unbindTexture()}L.depthBuffer&&tt(L)}function ce(L){const w=L.textures;for(let q=0,J=w.length;q<J;q++){const le=w[q];if(m(le)){const ee=M(L),Oe=n.get(le).__webglTexture;t.bindTexture(ee,Oe),g(ee),t.unbindTexture()}}}const re=[],ne=[];function te(L){if(L.samples>0){if(ue(L)===!1){const w=L.textures,q=L.width,J=L.height;let le=i.COLOR_BUFFER_BIT;const ee=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(L),ye=w.length>1;if(ye)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Pe=L.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const he=n.get(w[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,q,J,0,0,q,J,le,i.NEAREST),c===!0&&(re.length=0,ne.length=0,re.push(i.COLOR_ATTACHMENT0+Ne),L.depthBuffer&&L.resolveDepthBuffer===!1&&(re.push(ee),ne.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const he=n.get(w[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function be(L){return Math.min(s.maxSamples,L.samples)}function ue(L){const w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Me(L){const w=o.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function Ze(L,w){const q=L.colorSpace,J=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==dn&&q!==Fi&&(_t.getTransfer(q)===Lt?(J!==vn||le!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=I,this.rebindTextures=yt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ue}function Wv(i,e){function t(n,s=Fi){let r;const o=_t.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===ou)return i.UNSIGNED_SHORT_4_4_4_4;if(n===au)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return i.BYTE;if(n===Jh)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===ru)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===ir)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===td)return i.RGB;if(n===vn)return i.RGBA;if(n===$r)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===Sa)return i.RED;if(n===cu)return i.RED_INTEGER;if(n===nd)return i.RG;if(n===lu)return i.RG_INTEGER;if(n===uu)return i.RGBA_INTEGER;if(n===Qo||n===ea||n===ta||n===na)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===ul)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===El||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Al||n===Rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pl||n===Ll||n===Il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`;class Yv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new yd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jv extends sr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",m=new Yv,g={},M=t.getContextAttributes();let v=null,x=null;const y=[],b=[],A=new ge;let C=null;const S=new tn;S.viewport=new vt;const E=new tn;E.viewport=new vt;const T=[S,E],N=new rg;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=y[Z];return Q===void 0&&(Q=new nc,y[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=y[Z];return Q===void 0&&(Q=new nc,y[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=y[Z];return Q===void 0&&(Q=new nc,y[Z]=Q),Q.getHandSpace()};function z(Z){const Q=b.indexOf(Z.inputSource);if(Q===-1)return;const _e=y[Q];_e!==void 0&&(_e.update(Z.inputSource,Z.frame,l||o),_e.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<y.length;Z++){const Q=b[Z];Q!==null&&(b[Z]=null,y[Z].disconnect(Q))}F=null,k=null,m.reset();for(const Z in g)delete g[Z];e.setRenderTarget(v),d=null,h=null,f=null,s=null,x=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",P),s.addEventListener("inputsourceschange",B),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ie=null,Ee=null;M.depth&&(Ee=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?Jr:$r,Ie=M.stencil?Kr:ls);const tt={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(tt),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Gi(h.textureWidth,h.textureHeight,{format:vn,type:ti,depthTexture:new vd(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Gi(d.framebufferWidth,d.framebufferHeight,{format:vn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Z){for(let Q=0;Q<Z.removed.length;Q++){const _e=Z.removed[Q],Ie=b.indexOf(_e);Ie>=0&&(b[Ie]=null,y[Ie].disconnect(_e))}for(let Q=0;Q<Z.added.length;Q++){const _e=Z.added[Q];let Ie=b.indexOf(_e);if(Ie===-1){for(let tt=0;tt<y.length;tt++)if(tt>=b.length){b.push(_e),Ie=tt;break}else if(b[tt]===null){b[tt]=_e,Ie=tt;break}if(Ie===-1)break}const Ee=y[Ie];Ee&&Ee.connect(_e)}}const I=new D,O=new D;function V(Z,Q,_e){I.setFromMatrixPosition(Q.matrixWorld),O.setFromMatrixPosition(_e.matrixWorld);const Ie=I.distanceTo(O),Ee=Q.projectionMatrix.elements,tt=_e.projectionMatrix.elements,yt=Ee[14]/(Ee[10]-1),U=Ee[14]/(Ee[10]+1),ce=(Ee[9]+1)/Ee[5],re=(Ee[9]-1)/Ee[5],ne=(Ee[8]-1)/Ee[0],te=(tt[8]+1)/tt[0],be=yt*ne,ue=yt*te,Me=Ie/(-ne+te),Ze=Me*-ne;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ze),Z.translateZ(Me),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ee[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Qe=yt+Me,L=U+Me,w=be-Ze,q=ue+(Ie-Ze),J=ce*U/L*Qe,le=re*U/L*Qe;Z.projectionMatrix.makePerspective(w,q,J,le,Qe,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function j(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,_e=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),N.near=E.near=S.near=Q,N.far=E.far=S.far=_e,(F!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,k=N.far),N.layers.mask=Z.layers.mask|6,S.layers.mask=N.layers.mask&3,E.layers.mask=N.layers.mask&5;const Ie=Z.parent,Ee=N.cameras;j(N,Ie);for(let tt=0;tt<Ee.length;tt++)j(Ee[tt],Ie);Ee.length===2?V(N,S,E):N.projectionMatrix.copy(S.projectionMatrix),X(Z,N,Ie)};function X(Z,Q,_e){_e===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(_e.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=js*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let ie=null;function Te(Z,Q){if(u=Q.getViewerPose(l||o),p=Q,u!==null){const _e=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ie=!1;_e.length!==N.cameras.length&&(N.cameras.length=0,Ie=!0);for(let U=0;U<_e.length;U++){const ce=_e[U];let re=null;if(d!==null)re=d.getViewport(ce);else{const te=f.getViewSubImage(h,ce);re=te.viewport,U===0&&(e.setRenderTargetTextures(x,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(x))}let ne=T[U];ne===void 0&&(ne=new tn,ne.layers.enable(U),ne.viewport=new vt,T[U]=ne),ne.matrix.fromArray(ce.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),U===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ie===!0&&N.cameras.push(ne)}const Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const U=f.getDepthInformation(_e[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(Ee&&Ee.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let U=0;U<_e.length;U++){const ce=_e[U].camera;if(ce){let re=g[ce];re||(re=new yd,g[ce]=re);const ne=f.getCameraImage(ce);re.sourceTexture=ne}}}}for(let _e=0;_e<y.length;_e++){const Ie=b[_e],Ee=y[_e];Ie!==null&&Ee!==void 0&&Ee.update(Ie,Q,l||o)}ie&&ie(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}const we=new Ud;we.setAnimationLoop(Te),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}}const Qi=new pn,Kv=new it;function $v(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,v,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,M,v):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=e.get(g),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,Qi.copy(x),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(Qi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,M,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function l(M,v){let x=s[M.id];x===void 0&&(p(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",m));const y=v.program;n.updateUBOMapping(M,y);const b=e.render.frame;r[M.id]!==b&&(h(M),r[M.id]=b)}function u(M){const v=f();M.__bindingPointIndex=v;const x=i.createBuffer(),y=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const v=s[M.id],x=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,A=x.length;b<A;b++){const C=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,E=C.length;S<E;S++){const T=C[S];if(d(T,b,S,y)===!0){const N=T.__offset,F=Array.isArray(T.value)?T.value:[T.value];let k=0;for(let z=0;z<F.length;z++){const P=F[z],B=_(P);typeof P=="number"||typeof P=="boolean"?(T.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,N+k,T.__data)):P.isMatrix3?(T.__data[0]=P.elements[0],T.__data[1]=P.elements[1],T.__data[2]=P.elements[2],T.__data[3]=0,T.__data[4]=P.elements[3],T.__data[5]=P.elements[4],T.__data[6]=P.elements[5],T.__data[7]=0,T.__data[8]=P.elements[6],T.__data[9]=P.elements[7],T.__data[10]=P.elements[8],T.__data[11]=0):(P.toArray(T.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,x,y){const b=M.value,A=v+"_"+x;if(y[A]===void 0)return typeof b=="number"||typeof b=="boolean"?y[A]=b:y[A]=b.clone(),!0;{const C=y[A];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return y[A]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function p(M){const v=M.uniforms;let x=0;const y=16;for(let A=0,C=v.length;A<C;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,T=S.length;E<T;E++){const N=S[E],F=Array.isArray(N.value)?N.value:[N.value];for(let k=0,z=F.length;k<z;k++){const P=F[k],B=_(P),I=x%y,O=I%B.boundary,V=I+O;x+=O,V!==0&&y-V<B.storage&&(x+=y-V),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=B.storage}}}const b=x%y;return b>0&&(x+=y-b),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class Zv{constructor(e={}){const{canvas:t=Tm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let m=null,g=null;const M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let y=!1;this._outputColorSpace=Ft;let b=0,A=0,C=null,S=-1,E=null;const T=new vt,N=new vt;let F=null;const k=new He(0);let z=0,P=t.width,B=t.height,I=1,O=null,V=null;const j=new vt(0,0,P,B),X=new vt(0,0,P,B);let ie=!1;const Te=new gu;let we=!1,Z=!1;const Q=new it,_e=new D,Ie=new vt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function yt(){return C===null?I:1}let U=n;function ce(R,G){return t.getContext(R,G)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${iu}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",de,!1),U===null){const G="webgl2";if(U=ce(G,R),U===null)throw ce(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,ne,te,be,ue,Me,Ze,Qe,L,w,q,J,le,ee,Oe,ye,Pe,Ne,he,Ce,je,Be,Ae,nt;function H(){re=new cx(U),re.init(),Be=new Wv(U,re),ne=new tx(U,re,e,Be),te=new Vv(U,re),ne.reversedDepthBuffer&&h&&te.buffers.depth.setReversed(!0),be=new fx(U),ue=new Cv,Me=new Gv(U,re,te,ue,ne,Be,be),Ze=new ix(x),Qe=new ax(x),L=new _g(U),Ae=new Q_(U,L),w=new lx(U,L,be,Ae),q=new dx(U,w,L,be),he=new hx(U,ne,Me),ye=new nx(ue),J=new Rv(x,Ze,Qe,re,ne,Ae,ye),le=new $v(x,ue),ee=new Lv,Oe=new Ov(re),Ne=new Z_(x,Ze,Qe,te,q,d,c),Pe=new zv(x,q,ne),nt=new Jv(U,be,ne,te),Ce=new ex(U,re,be),je=new ux(U,re,be),be.programs=J.programs,x.capabilities=ne,x.extensions=re,x.properties=ue,x.renderLists=ee,x.shadowMap=Pe,x.state=te,x.info=be}H();const fe=new jv(x,U);this.xr=fe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(R){R!==void 0&&(I=R,this.setSize(P,B,!1))},this.getSize=function(R){return R.set(P,B)},this.setSize=function(R,G,K=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=R,B=G,t.width=Math.floor(R*I),t.height=Math.floor(G*I),K===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(P*I,B*I).floor()},this.setDrawingBufferSize=function(R,G,K){P=R,B=G,I=K,t.width=Math.floor(R*K),t.height=Math.floor(G*K),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(j)},this.setViewport=function(R,G,K,$){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,G,K,$),te.viewport(T.copy(j).multiplyScalar(I).round())},this.getScissor=function(R){return R.copy(X)},this.setScissor=function(R,G,K,$){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,G,K,$),te.scissor(N.copy(X).multiplyScalar(I).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(R){te.setScissorTest(ie=R)},this.setOpaqueSort=function(R){O=R},this.setTransparentSort=function(R){V=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,K=!0){let $=0;if(R){let W=!1;if(C!==null){const me=C.texture.format;W=me===uu||me===lu||me===cu}if(W){const me=C.texture.type,Le=me===ti||me===ls||me===jr||me===Kr||me===ou||me===au,Ge=Ne.getClearColor(),Fe=Ne.getClearAlpha(),Je=Ge.r,et=Ge.g,Ke=Ge.b;Le?(p[0]=Je,p[1]=et,p[2]=Ke,p[3]=Fe,U.clearBufferuiv(U.COLOR,0,p)):(_[0]=Je,_[1]=et,_[2]=Ke,_[3]=Fe,U.clearBufferiv(U.COLOR,0,_))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT),K&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ne.dispose(),ee.dispose(),Oe.dispose(),ue.dispose(),Ze.dispose(),Qe.dispose(),q.dispose(),Ae.dispose(),nt.dispose(),J.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ln),fe.removeEventListener("sessionend",zn),Hn.stop()};function Se(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const R=be.autoReset,G=Pe.enabled,K=Pe.autoUpdate,$=Pe.needsUpdate,W=Pe.type;H(),be.autoReset=R,Pe.enabled=G,Pe.autoUpdate=K,Pe.needsUpdate=$,Pe.type=W}function de(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){const G=R.target;G.removeEventListener("dispose",ae),ke(G)}function ke(R){st(R),ue.remove(R)}function st(R){const G=ue.get(R).programs;G!==void 0&&(G.forEach(function(K){J.releaseProgram(K)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,K,$,W,me){G===null&&(G=Ee);const Le=W.isMesh&&W.matrixWorld.determinant()<0,Ge=Vn(R,G,K,$,W);te.setMaterial($,Le);let Fe=K.index,Je=1;if($.wireframe===!0){if(Fe=w.getWireframeAttribute(K),Fe===void 0)return;Je=2}const et=K.drawRange,Ke=K.attributes.position;let mt=et.start*Je,Ct=(et.start+et.count)*Je;me!==null&&(mt=Math.max(mt,me.start*Je),Ct=Math.min(Ct,(me.start+me.count)*Je)),Fe!==null?(mt=Math.max(mt,0),Ct=Math.min(Ct,Fe.count)):Ke!=null&&(mt=Math.max(mt,0),Ct=Math.min(Ct,Ke.count));const qt=Ct-mt;if(qt<0||qt===1/0)return;Ae.setup(W,$,Ge,K,Fe);let Bt,It=Ce;if(Fe!==null&&(Bt=L.get(Fe),It=je,It.setIndex(Bt)),W.isMesh)$.wireframe===!0?(te.setLineWidth($.wireframeLinewidth*yt()),It.setMode(U.LINES)):It.setMode(U.TRIANGLES);else if(W.isLine){let $e=$.linewidth;$e===void 0&&($e=1),te.setLineWidth($e*yt()),W.isLineSegments?It.setMode(U.LINES):W.isLineLoop?It.setMode(U.LINE_LOOP):It.setMode(U.LINE_STRIP)}else W.isPoints?It.setMode(U.POINTS):W.isSprite&&It.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)to("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))It.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const $e=W._multiDrawStarts,Vt=W._multiDrawCounts,Mt=W._multiDrawCount,yn=Fe?L.get(Fe).bytesPerElement:1,ps=ue.get($).currentProgram.getUniforms();for(let Mn=0;Mn<Mt;Mn++)ps.setValue(U,"_gl_DrawID",Mn),It.render($e[Mn]/yn,Vt[Mn])}else if(W.isInstancedMesh)It.renderInstances(mt,qt,W.count);else if(K.isInstancedBufferGeometry){const $e=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Vt=Math.min(K.instanceCount,$e);It.renderInstances(mt,qt,Vt)}else It.render(mt,qt)};function At(R,G,K){R.transparent===!0&&R.side===Fn&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Ue(R,G,K),R.side=ui,R.needsUpdate=!0,Ue(R,G,K),R.side=Fn):Ue(R,G,K)}this.compile=function(R,G,K=null){K===null&&(K=R),g=Oe.get(K),g.init(G),v.push(g),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),R!==K&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();const $=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const me=W.material;if(me)if(Array.isArray(me))for(let Le=0;Le<me.length;Le++){const Ge=me[Le];At(Ge,K,W),$.add(Ge)}else At(me,K,W),$.add(me)}),g=v.pop(),$},this.compileAsync=function(R,G,K=null){const $=this.compile(R,G,K);return new Promise(W=>{function me(){if($.forEach(function(Le){ue.get(Le).currentProgram.isReady()&&$.delete(Le)}),$.size===0){W(R);return}setTimeout(me,10)}re.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let xt=null;function Pn(R){xt&&xt(R)}function Ln(){Hn.stop()}function zn(){Hn.start()}const Hn=new Ud;Hn.setAnimationLoop(Pn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(R){xt=R,fe.setAnimationLoop(R),R===null?Hn.stop():Hn.start()},fe.addEventListener("sessionstart",Ln),fe.addEventListener("sessionend",zn),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,G,C),g=Oe.get(R,v.length),g.init(G),v.push(g),Q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Te.setFromProjectionMatrix(Q,ci,G.reversedDepth),Z=this.localClippingEnabled,we=ye.init(this.clippingPlanes,Z),m=ee.get(R,M.length),m.init(),M.push(m),fe.enabled===!0&&fe.isPresenting===!0){const me=x.xr.getDepthSensingMesh();me!==null&&Y(me,G,-1/0,x.sortObjects)}Y(R,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(O,V),tt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,tt&&Ne.addToRenderList(m,R),this.info.render.frame++,we===!0&&ye.beginShadows();const K=g.state.shadowsArray;Pe.render(K,R,G),we===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,W=m.transmissive;if(g.setupLights(),G.isArrayCamera){const me=G.cameras;if(W.length>0)for(let Le=0,Ge=me.length;Le<Ge;Le++){const Fe=me[Le];pe($,W,R,Fe)}tt&&Ne.render(R);for(let Le=0,Ge=me.length;Le<Ge;Le++){const Fe=me[Le];se(m,R,Fe,Fe.viewport)}}else W.length>0&&pe($,W,R,G),tt&&Ne.render(R),se(m,R,G);C!==null&&A===0&&(Me.updateMultisampleRenderTarget(C),Me.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,G),Ae.resetDefaultState(),S=-1,E=null,v.pop(),v.length>0?(g=v[v.length-1],we===!0&&ye.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Y(R,G,K,$){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Te.intersectsSprite(R)){$&&Ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Q);const Le=q.update(R),Ge=R.material;Ge.visible&&m.push(R,Le,Ge,K,Ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Te.intersectsObject(R))){const Le=q.update(R),Ge=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ie.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ie.copy(Le.boundingSphere.center)),Ie.applyMatrix4(R.matrixWorld).applyMatrix4(Q)),Array.isArray(Ge)){const Fe=Le.groups;for(let Je=0,et=Fe.length;Je<et;Je++){const Ke=Fe[Je],mt=Ge[Ke.materialIndex];mt&&mt.visible&&m.push(R,Le,mt,K,Ie.z,Ke)}}else Ge.visible&&m.push(R,Le,Ge,K,Ie.z,null)}}const me=R.children;for(let Le=0,Ge=me.length;Le<Ge;Le++)Y(me[Le],G,K,$)}function se(R,G,K,$){const W=R.opaque,me=R.transmissive,Le=R.transparent;g.setupLightsView(K),we===!0&&ye.setGlobalState(x.clippingPlanes,K),$&&te.viewport(T.copy($)),W.length>0&&Ve(W,G,K),me.length>0&&Ve(me,G,K),Le.length>0&&Ve(Le,G,K),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function pe(R,G,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new Gi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?ir:ti,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const me=g.state.transmissionRenderTarget[$.id],Le=$.viewport||T;me.setSize(Le.z*x.transmissionResolutionScale,Le.w*x.transmissionResolutionScale);const Ge=x.getRenderTarget(),Fe=x.getActiveCubeFace(),Je=x.getActiveMipmapLevel();x.setRenderTarget(me),x.getClearColor(k),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),tt&&Ne.render(K);const et=x.toneMapping;x.toneMapping=ki;const Ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),we===!0&&ye.setGlobalState(x.clippingPlanes,$),Ve(R,K,$),Me.updateMultisampleRenderTarget(me),Me.updateRenderTargetMipmap(me),re.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Ct=0,qt=G.length;Ct<qt;Ct++){const Bt=G[Ct],It=Bt.object,$e=Bt.geometry,Vt=Bt.material,Mt=Bt.group;if(Vt.side===Fn&&It.layers.test($.layers)){const yn=Vt.side;Vt.side=fn,Vt.needsUpdate=!0,Xe(It,K,$,$e,Vt,Mt),Vt.side=yn,Vt.needsUpdate=!0,mt=!0}}mt===!0&&(Me.updateMultisampleRenderTarget(me),Me.updateRenderTargetMipmap(me))}x.setRenderTarget(Ge,Fe,Je),x.setClearColor(k,z),Ke!==void 0&&($.viewport=Ke),x.toneMapping=et}function Ve(R,G,K){const $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,me=R.length;W<me;W++){const Le=R[W],Ge=Le.object,Fe=Le.geometry,Je=Le.group;let et=Le.material;et.allowOverride===!0&&$!==null&&(et=$),Ge.layers.test(K.layers)&&Xe(Ge,G,K,Fe,et,Je)}}function Xe(R,G,K,$,W,me){R.onBeforeRender(x,G,K,$,W,me),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(x,G,K,$,R,me),W.transparent===!0&&W.side===Fn&&W.forceSinglePass===!1?(W.side=fn,W.needsUpdate=!0,x.renderBufferDirect(K,G,$,W,R,me),W.side=ui,W.needsUpdate=!0,x.renderBufferDirect(K,G,$,W,R,me),W.side=Fn):x.renderBufferDirect(K,G,$,W,R,me),R.onAfterRender(x,G,K,$,W,me)}function Ue(R,G,K){G.isScene!==!0&&(G=Ee);const $=ue.get(R),W=g.state.lights,me=g.state.shadowsArray,Le=W.state.version,Ge=J.getParameters(R,W.state,me,G,K),Fe=J.getProgramCacheKey(Ge);let Je=$.programs;$.environment=R.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(R.isMeshStandardMaterial?Qe:Ze).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",ae),Je=new Map,$.programs=Je);let et=Je.get(Fe);if(et!==void 0){if($.currentProgram===et&&$.lightsStateVersion===Le)return Rt(R,Ge),et}else Ge.uniforms=J.getUniforms(R),R.onBeforeCompile(Ge,x),et=J.acquireProgram(Ge,Fe),Je.set(Fe,et),$.uniforms=Ge.uniforms;const Ke=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ke.clippingPlanes=ye.uniform),Rt(R,Ge),$.needsLights=sn(R),$.lightsStateVersion=Le,$.needsLights&&(Ke.ambientLightColor.value=W.state.ambient,Ke.lightProbe.value=W.state.probe,Ke.directionalLights.value=W.state.directional,Ke.directionalLightShadows.value=W.state.directionalShadow,Ke.spotLights.value=W.state.spot,Ke.spotLightShadows.value=W.state.spotShadow,Ke.rectAreaLights.value=W.state.rectArea,Ke.ltc_1.value=W.state.rectAreaLTC1,Ke.ltc_2.value=W.state.rectAreaLTC2,Ke.pointLights.value=W.state.point,Ke.pointLightShadows.value=W.state.pointShadow,Ke.hemisphereLights.value=W.state.hemi,Ke.directionalShadowMap.value=W.state.directionalShadowMap,Ke.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ke.spotShadowMap.value=W.state.spotShadowMap,Ke.spotLightMatrix.value=W.state.spotLightMatrix,Ke.spotLightMap.value=W.state.spotLightMap,Ke.pointShadowMap.value=W.state.pointShadowMap,Ke.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=et,$.uniformsList=null,et}function Ht(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=ia.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Rt(R,G){const K=ue.get(R);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Vn(R,G,K,$,W){G.isScene!==!0&&(G=Ee),Me.resetTextureUnits();const me=G.fog,Le=$.isMeshStandardMaterial?G.environment:null,Ge=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:dn,Fe=($.isMeshStandardMaterial?Qe:Ze).get($.envMap||Le),Je=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ke=!!K.morphAttributes.position,mt=!!K.morphAttributes.normal,Ct=!!K.morphAttributes.color;let qt=ki;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(qt=x.toneMapping);const Bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=Bt!==void 0?Bt.length:0,$e=ue.get($),Vt=g.state.lights;if(we===!0&&(Z===!0||R!==E)){const an=R===E&&$.id===S;ye.setState($,R,an)}let Mt=!1;$.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Vt.state.version||$e.outputColorSpace!==Ge||W.isBatchedMesh&&$e.batching===!1||!W.isBatchedMesh&&$e.batching===!0||W.isBatchedMesh&&$e.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&$e.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&$e.instancing===!1||!W.isInstancedMesh&&$e.instancing===!0||W.isSkinnedMesh&&$e.skinning===!1||!W.isSkinnedMesh&&$e.skinning===!0||W.isInstancedMesh&&$e.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&$e.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&$e.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&$e.instancingMorph===!1&&W.morphTexture!==null||$e.envMap!==Fe||$.fog===!0&&$e.fog!==me||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ye.numPlanes||$e.numIntersection!==ye.numIntersection)||$e.vertexAlphas!==Je||$e.vertexTangents!==et||$e.morphTargets!==Ke||$e.morphNormals!==mt||$e.morphColors!==Ct||$e.toneMapping!==qt||$e.morphTargetsCount!==It)&&(Mt=!0):(Mt=!0,$e.__version=$.version);let yn=$e.currentProgram;Mt===!0&&(yn=Ue($,G,W));let ps=!1,Mn=!1,hr=!1;const Gt=yn.getUniforms(),In=$e.uniforms;if(te.useProgram(yn.program)&&(ps=!0,Mn=!0,hr=!0),$.id!==S&&(S=$.id,Mn=!0),ps||E!==R){te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Gt.setValue(U,"projectionMatrix",R.projectionMatrix),Gt.setValue(U,"viewMatrix",R.matrixWorldInverse);const gn=Gt.map.cameraPosition;gn!==void 0&&gn.setValue(U,_e.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&Gt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Gt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,Mn=!0,hr=!0)}if(W.isSkinnedMesh){Gt.setOptional(U,W,"bindMatrix"),Gt.setOptional(U,W,"bindMatrixInverse");const an=W.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Gt.setValue(U,"boneTexture",an.boneTexture,Me))}W.isBatchedMesh&&(Gt.setOptional(U,W,"batchingTexture"),Gt.setValue(U,"batchingTexture",W._matricesTexture,Me),Gt.setOptional(U,W,"batchingIdTexture"),Gt.setValue(U,"batchingIdTexture",W._indirectTexture,Me),Gt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&Gt.setValue(U,"batchingColorTexture",W._colorsTexture,Me));const Dn=K.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&he.update(W,K,yn),(Mn||$e.receiveShadow!==W.receiveShadow)&&($e.receiveShadow=W.receiveShadow,Gt.setValue(U,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(In.envMap.value=Fe,In.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(In.envMapIntensity.value=G.environmentIntensity),Mn&&(Gt.setValue(U,"toneMappingExposure",x.toneMappingExposure),$e.needsLights&&mn(In,hr),me&&$.fog===!0&&le.refreshFogUniforms(In,me),le.refreshMaterialUniforms(In,$,I,B,g.state.transmissionRenderTarget[R.id]),ia.upload(U,Ht($e),In,Me)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ia.upload(U,Ht($e),In,Me),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Gt.setValue(U,"center",W.center),Gt.setValue(U,"modelViewMatrix",W.modelViewMatrix),Gt.setValue(U,"normalMatrix",W.normalMatrix),Gt.setValue(U,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const an=$.uniformsGroups;for(let gn=0,Na=an.length;gn<Na;gn++){const Yi=an[gn];nt.update(Yi,yn),nt.bind(Yi,yn)}}return yn}function mn(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function sn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,G,K){const $=ue.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ue.get(R.texture).__webglTexture=G,ue.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const K=ue.get(R);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};const rt=U.createFramebuffer();this.setRenderTarget=function(R,G=0,K=0){C=R,b=G,A=K;let $=!0,W=null,me=!1,Le=!1;if(R){const Fe=ue.get(R);if(Fe.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Fe.__webglFramebuffer===void 0)Me.setupRenderTarget(R);else if(Fe.__hasExternalTextures)Me.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ke=R.depthTexture;if(Fe.__boundDepthTexture!==Ke){if(Ke!==null&&ue.has(Ke)&&(R.width!==Ke.image.width||R.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(R)}}const Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Le=!0);const et=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[G])?W=et[G][K]:W=et[G],me=!0):R.samples>0&&Me.useMultisampledRTT(R)===!1?W=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?W=et[K]:W=et,T.copy(R.viewport),N.copy(R.scissor),F=R.scissorTest}else T.copy(j).multiplyScalar(I).floor(),N.copy(X).multiplyScalar(I).floor(),F=ie;if(K!==0&&(W=rt),te.bindFramebuffer(U.FRAMEBUFFER,W)&&$&&te.drawBuffers(R,W),te.viewport(T),te.scissor(N),te.setScissorTest(F),me){const Fe=ue.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Fe.__webglTexture,K)}else if(Le){const Fe=G;for(let Je=0;Je<R.textures.length;Je++){const et=ue.get(R.textures[Je]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Je,et.__webglTexture,K,Fe)}}else if(R!==null&&K!==0){const Fe=ue.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fe.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(R,G,K,$,W,me,Le,Ge=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){te.bindFramebuffer(U.FRAMEBUFFER,Fe);try{const Je=R.textures[Ge],et=Je.format,Ke=Je.type;if(!ne.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-$&&K>=0&&K<=R.height-W&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge),U.readPixels(G,K,$,W,Be.convert(et),Be.convert(Ke),me))}finally{const Je=C!==null?ue.get(C).__webglFramebuffer:null;te.bindFramebuffer(U.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,G,K,$,W,me,Le,Ge=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe)if(G>=0&&G<=R.width-$&&K>=0&&K<=R.height-W){te.bindFramebuffer(U.FRAMEBUFFER,Fe);const Je=R.textures[Ge],et=Je.format,Ke=Je.type;if(!ne.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge),U.readPixels(G,K,$,W,Be.convert(et),Be.convert(Ke),0);const Ct=C!==null?ue.get(C).__webglFramebuffer:null;te.bindFramebuffer(U.FRAMEBUFFER,Ct);const qt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wm(U,qt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(mt),U.deleteSync(qt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,K=0){const $=Math.pow(2,-K),W=Math.floor(R.image.width*$),me=Math.floor(R.image.height*$),Le=G!==null?G.x:0,Ge=G!==null?G.y:0;Me.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Le,Ge,W,me),te.unbindTexture()};const gt=U.createFramebuffer(),ds=U.createFramebuffer();this.copyTextureToTexture=function(R,G,K=null,$=null,W=0,me=null){me===null&&(W!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=W,W=0):me=0);let Le,Ge,Fe,Je,et,Ke,mt,Ct,qt;const Bt=R.isCompressedTexture?R.mipmaps[me]:R.image;if(K!==null)Le=K.max.x-K.min.x,Ge=K.max.y-K.min.y,Fe=K.isBox3?K.max.z-K.min.z:1,Je=K.min.x,et=K.min.y,Ke=K.isBox3?K.min.z:0;else{const Dn=Math.pow(2,-W);Le=Math.floor(Bt.width*Dn),Ge=Math.floor(Bt.height*Dn),R.isDataArrayTexture?Fe=Bt.depth:R.isData3DTexture?Fe=Math.floor(Bt.depth*Dn):Fe=1,Je=0,et=0,Ke=0}$!==null?(mt=$.x,Ct=$.y,qt=$.z):(mt=0,Ct=0,qt=0);const It=Be.convert(G.format),$e=Be.convert(G.type);let Vt;G.isData3DTexture?(Me.setTexture3D(G,0),Vt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Me.setTexture2DArray(G,0),Vt=U.TEXTURE_2D_ARRAY):(Me.setTexture2D(G,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const Mt=U.getParameter(U.UNPACK_ROW_LENGTH),yn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ps=U.getParameter(U.UNPACK_SKIP_PIXELS),Mn=U.getParameter(U.UNPACK_SKIP_ROWS),hr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Bt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Bt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),U.pixelStorei(U.UNPACK_SKIP_ROWS,et),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);const Gt=R.isDataArrayTexture||R.isData3DTexture,In=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const Dn=ue.get(R),an=ue.get(G),gn=ue.get(Dn.__renderTarget),Na=ue.get(an.__renderTarget);te.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Na.__webglFramebuffer);for(let Yi=0;Yi<Fe;Yi++)Gt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,W,Ke+Yi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(G).__webglTexture,me,qt+Yi)),U.blitFramebuffer(Je,et,Le,Ge,mt,Ct,Le,Ge,U.DEPTH_BUFFER_BIT,U.NEAREST);te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||ue.has(R)){const Dn=ue.get(R),an=ue.get(G);te.bindFramebuffer(U.READ_FRAMEBUFFER,gt),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,ds);for(let gn=0;gn<Fe;gn++)Gt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dn.__webglTexture,W,Ke+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dn.__webglTexture,W),In?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,an.__webglTexture,me,qt+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,an.__webglTexture,me),W!==0?U.blitFramebuffer(Je,et,Le,Ge,mt,Ct,Le,Ge,U.COLOR_BUFFER_BIT,U.NEAREST):In?U.copyTexSubImage3D(Vt,me,mt,Ct,qt+gn,Je,et,Le,Ge):U.copyTexSubImage2D(Vt,me,mt,Ct,Je,et,Le,Ge);te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else In?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Vt,me,mt,Ct,qt,Le,Ge,Fe,It,$e,Bt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,me,mt,Ct,qt,Le,Ge,Fe,It,Bt.data):U.texSubImage3D(Vt,me,mt,Ct,qt,Le,Ge,Fe,It,$e,Bt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,mt,Ct,Le,Ge,It,$e,Bt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,mt,Ct,Bt.width,Bt.height,It,Bt.data):U.texSubImage2D(U.TEXTURE_2D,me,mt,Ct,Le,Ge,It,$e,Bt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Mt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ps),U.pixelStorei(U.UNPACK_SKIP_ROWS,Mn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,hr),me===0&&G.generateMipmaps&&U.generateMipmap(Vt),te.unbindTexture()},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&Me.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Me.setTextureCube(R,0):R.isData3DTexture?Me.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Me.setTexture2DArray(R,0):Me.setTexture2D(R,0),te.unbindTexture()},this.resetState=function(){b=0,A=0,C=null,te.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}function Vs(i){return Math.min(40,Math.min(29,16+i/420)+Math.max(0,i-1e4)/1200)}function Hl(i,e){if(e<=i)return 0;let t=0;for(const[n,s,r]of[[0,5460,1/420],[5460,1e4,0],[1e4,23200,1/1200],[23200,1/0,0]]){const o=Math.max(i,n),a=Math.min(e,s);a<=o||(t+=r?Math.log(Vs(a)/Vs(o))/r:(a-o)/Vs(o))}return t}const bt=[-2.6,0,2.6],Qv=3;function vc(){return{status:"playing",distance:0,rice:0,tokens:0,shields:0,speed:16,hits:0,invulnerable:0,time:0,magnetUntil:0}}function e2(i,e,t=0){i.status==="playing"&&(i.time+=e,i.speed=Math.max(t,Vs(i.distance)),i.distance+=i.speed*e,i.invulnerable=Math.max(0,i.invulnerable-e))}function t2(i){return i.status!=="playing"||i.invulnerable>0?"ignored":(i.invulnerable=1.7,i.shields>0?(i.shields--,"shielded"):(i.hits++,i.hits>=2?(i.status="over","caught"):"warning"))}function n2(i){return i.status!=="playing"||i.shields>=Qv?!1:(i.shields++,!0)}function zd(i,e){if(i.status!=="playing")return!1;if(e==="shield")return n2(i);if(e==="rice")i.rice++;else if(e==="token")i.tokens++;else return!1;return!0}const i2=new zt({vertexColors:!0,toneMapped:!1,side:Fn});function Hd(){const i=[],e=[];function t(r,o,a,c,l){for(const u of[r,o,a,r,a,c])i.push(...u),e.push(l.r,l.g,l.b)}function n(r,o,a,c,l,u,f,h=0,d=0){const p=l/2,_=u/2,m=Math.min(h,p,_),g=m?[[-p+m,-_],[p-m,-_],[p,-_+m],[p,_-m],[p-m,_],[-p+m,_],[-p,_-m],[-p,-_+m]]:[[-p,-_],[p,-_],[p,_],[-p,_]],M=Math.cos(d),v=Math.sin(d),x=C=>g.map(([S,E])=>[o+S*M-E*v,a+S*v+E*M,c+C]),y=x(f/2),b=x(-f/2),A=new He(r);for(let C=0;C<g.length;C++){const S=(C+1)%g.length,E=y[S][0]-y[C][0];t(y[C],b[C],b[S],y[S],A.clone().multiplyScalar(E<0?.78:.32))}for(let C=1;C<g.length-1;C++)for(const S of[y[0],y[C],y[C+1],b[0],b[C+1],b[C]])i.push(...S),e.push(A.r,A.g,A.b)}function s(r){const o=new Ot;o.setAttribute("position",new ct(i,3)),o.setAttribute("color",new ct(e,3));const a=new Ye(o,i2);return a.name=r,a}return{plate:n,mesh:s}}const yc=new Map;function s2(i){if(yc.has(i))return yc.get(i).clone();const e=i==="barrier",t=e?1:-1,n=e?.665:2.505,s=e?"#ffae21":"#ff437e",r=e?"#ffef83":"#ffb5de",o="#4e6589",a="#0b132b",{plate:c,mesh:l}=Hd();for(const f of[-1,1]){const h=e?.58:2.64;c(a,.91*f,h/2,0,.16,h,.23,.038),c(o,.91*f,h/2,.135,.11,h,.055,.026),c(s,.91*f,h/2,.173,.04,h-.1,.025),c("#233250",.91*f,.11,0,.25,.22,.54,.045),c(r,.91*f,.14,.279,.2,.046,.018)}c("#10192f",0,n,0,2.06,.97,.29,.16),c(o,0,n,.15,2,.91,.04,.135),c(a,0,n,.185,1.91,.82,.045,.12);for(const f of[-1,1]){c(s,0,n+.426*f,.223,1.64,.048,.032,.014),c(r,0,n+.429*f,.245,.93,.028,.015),c(s,.966*f,n,.189,.064,.55,.034,.025);for(let h=0;h<3;h++)c(h===1?r:s,f*(.563+h*.14),n,.225,.081,.46,.026,.018,f*t*.32);for(let h=0;h<2;h++){const d=n+t*(.15-h*.28);c(s,f*.195,d,.25,.496,.182,.03,.02,-f*t*.5),c(h===0?"#ffffff":r,f*.195,d,.281,.476,.119,.028,.014,-f*t*.5)}}const u=l(e?"jump-up":"slide-down");return u.castShadow=!0,yc.set(i,u),u.clone()}class La extends Ye{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new tn;const n=this,s=t.color!==void 0?new He(t.color):new He(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||La.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new si,f=new D,h=new D,d=new D,p=new it,_=new D(0,0,-1),m=new vt,g=new D,M=new D,v=new vt,x=new it,y=this.camera,b=new Gi(r,o,{samples:l,type:ir}),A=new fi({name:c.name!==void 0?c.name:"unspecified",uniforms:hd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=b.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=x,this.material=A,this.onBeforeRender=function(C,S,E){if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(E.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),g.subVectors(h,d),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(h),p.extractRotation(E.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(d),M.subVectors(h,_),M.reflect(f).negate(),M.add(h),y.position.copy(g),y.up.set(0,1,0),y.up.applyMatrix4(p),y.up.reflect(f),y.lookAt(M),y.far=E.far,y.updateMatrixWorld(),y.projectionMatrix.copy(E.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(y.projectionMatrix),x.multiply(y.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(y.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const N=y.projectionMatrix;v.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],v.z=-1,v.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(v)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-a,N.elements[14]=m.w,n.visible=!1;const F=C.getRenderTarget(),k=C.xr.enabled,z=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,y),C.xr.enabled=k,C.shadowMap.autoUpdate=z,C.setRenderTarget(F);const P=E.viewport;P!==void 0&&C.state.viewport(P),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}La.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const r2=.055,o2=32,Os=1;let Mc;function a2(){if(Mc)return Mc;const i=256,e=512;let t=8113;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function s(h,d){const p=Float32Array.from({length:h*d},n),_=m=>m*m*(3-2*m);return(m,g)=>{const M=m*h/i,v=g*d/e,x=Math.floor(M),y=Math.floor(v),b=_(M-x),A=_(v-y),C=(x+1)%h,S=y*h,E=(y+1)%d*h;return(1-A)*((1-b)*p[S+x]+b*p[S+C])+A*((1-b)*p[E+x]+b*p[E+C])}}const r=s(5,11),o=s(13,27),a=s(31,58),c=s(30,206),l=s(80,360),u=new Uint8Array(i*e*4);for(let h=0;h<e;h++)for(let d=0;d<i;d++){const p=4*(i*h+d);u[p]=255*(.5*r(d,h)+.29*o(d,h)+.15*a(d,h)+.06*n()),u[p+1]=255*(.6*c(d,h)+.27*l(d,h)+.13*n()),u[p+2]=255*(.48*a(d,h)+.33*l(d,h)+.19*n()),u[p+3]=255*n()}const f=new Xi(u,i,e);return f.wrapS=f.wrapT=ei,f.magFilter=nn,f.minFilter=An,f.generateMipmaps=!0,f.anisotropy=2,f.needsUpdate=!0,Mc=f}const c2=`
  #include <project_vertex>
  vec4 localWet = vec4(transformed,1.);
  #ifdef USE_INSTANCING
    localWet = instanceMatrix * localWet;
  #endif
  vec3 wetWorld = (modelMatrix * localWet).xyz;
  trackPosition = wetWorld.xz;
  // The reflector's local Y axis is world -Z.
  projectedWet = mirrorMatrix * vec4(wetWorld.x,-wetWorld.z,0.,1.);
`,l2=`
  vec2 coords = vec2(trackPosition.x / 13., (trackPosition.y - roadTravel) / 32.);
  vec4 water = texture2D(waterMap, coords);
  float puddle = smoothstep(.424,.56,water.r);
  float sheen = mix(.125,.85,puddle);
  float fade = 1. - smoothstep(29.,82.,vViewPosition.z);
  vec2 refUV = projectedWet.xy / projectedWet.w;
  float rough = mix(1.,.29,puddle);
  vec2 shift = vec2((water.b-.5)*.028,(water.g-.5)*.115) * rough;
  vec2 stepUV = vec2(.0008,.014) * rough;
  refUV += shift;
  vec3 lightWash = texture2D(streetMirror,refUV).rgb * .32;
  lightWash += (texture2D(streetMirror,refUV+stepUV).rgb + texture2D(streetMirror,refUV-stepUV).rgb)*.22;
  lightWash += (texture2D(streetMirror,refUV+2.4*stepUV).rgb + texture2D(streetMirror,refUV-2.4*stepUV).rgb)*.12;
  float strength = max(max(lightWash.r,lightWash.g),lightWash.b);
  float wet = sheen * fade * wetGain;
  vec3 reflected = lightWash * (1.1 + .52*smoothstep(.06,.52,strength));
  float scatter = .75 + .46*water.a;
  outgoingLight *= 1. - wet*.64;
  outgoingLight += reflected * wet * scatter;
  #include <opaque_fragment>
`;function u2(){const i=new La(new hi(1,1),{textureWidth:384,textureHeight:256,multisample:0,clipBias:.001});i.rotation.x=-Math.PI/2,i.position.y=r2,i.updateMatrixWorld(),i.camera.layers.set(Os);const e=i.getRenderTarget();e.texture.type=ti;const t={value:0},n=new ge;function s(o,a){const c=new Nt(o);return c.onBeforeCompile=l=>{Object.assign(l.uniforms,{streetMirror:{value:e.texture},mirrorMatrix:i.material.uniforms.textureMatrix,waterMap:{value:a2()},roadTravel:t,wetGain:{value:a}});const u=`varying vec2 trackPosition; varying vec4 projectedWet;
`;l.vertexShader=u+`uniform mat4 mirrorMatrix;
`+l.vertexShader.replace("#include <project_vertex>",c2),l.fragmentShader=u+`uniform sampler2D streetMirror, waterMap; uniform float roadTravel, wetGain;
`+l.fragmentShader.replace("#include <opaque_fragment>",l2)},c}function r(o){o.name="wet-track-bed",o.renderOrder=-10,o.onBeforeRender=(a,c,l)=>{if(l===i.camera)return;a.getDrawingBufferSize(n);const u=Math.min(.5,560/Math.max(n.x,n.y)),f=Math.max(1,Math.round(n.x*u)),h=Math.max(1,Math.round(n.y*u));(f!==e.width||h!==e.height)&&e.setSize(f,h),i.onBeforeRender(a,c,l)}}return{attach:r,material:s,scroll(o){t.value=o%o2}}}function th(i,e){const t=new or(i.map(([n,s])=>new ge(n,s)));return new ar(t,{depth:e,bevelEnabled:!1})}function f2(i,e,t){const n=th([[-.074,.153],[-.074,.178],[-.056,.195],[.056,.195],[.074,.178],[.074,.153],[.052,.144],[-.052,.144]],t),s=th([[-.113,.082],[.113,.082],[.113,.104],[.034,.12],[.034,.156],[-.034,.156],[-.034,.12],[-.113,.104]],t),r=e.material({color:"#c1e1f4",metalness:.74,roughness:.18,emissive:"#38567b"},.48),o=new Nt({color:"#1b2842",metalness:.55,roughness:.43});for(const a of[-2.6,0,2.6])for(const c of[-1,1]){const l=new Ye(n,r),u=new Ye(s,o);l.name="rail-head",u.name="rail-web",l.position.set(a+c*.65,0,-105-t/2),u.position.copy(l.position),l.receiveShadow=u.receiveShadow=!0,i.add(l,u)}}function h2(i,e,t){const n=e(t);for(const o of[-1,1])n.box("#14233c",o*.65,.054,0,.48,.055,.22),n.box("#425371",o*.815,.088,0,.106,.052,.133),n.box("#879bb6",o*.815,.119,0,.055,.016,.068),n.box("#516587",o*.478,.084,0,.088,.035,.14),n.box("#0c162b",o*.255,.056,0,.19,.012,.071);const s=n.finish(),r=new us(s.geometry,s.material,Math.min(306,i.count));r.instanceMatrix=i.instanceMatrix,r.name="rail-fasteners",i.add(r)}function d2(i,e,t,n){const s=e(t);for(const c of[-1,1]){s.box("#86eeff",c*4.819,.299,0,.078,.018,.88),s.box("#0b1324",c*4.417,.066,0,.375,.02,1.05);for(const l of[-1,1])s.box("#576983",c*4.417+l*.18,.086,0,.028,.02,1.08);for(let l=-4;l<=4;l++)s.box("#364761",c*4.417,.084,l*.11,.33,.018,.036);for(const l of[-2.6,0,2.6]){const u=l+c*.814;s.box("#111c31",u,.134,0,.159,.055,.44),s.box("#34c4ed",u,.166,0,.088,.016,.35),s.box("#b8faff",u,.178,0,.047,.011,.31)}}const r=s.finish(),o=new us(r.geometry,r.material,Math.ceil(134/n)),a=new it;for(let c=0;c<o.count;c++)o.setMatrixAt(c,a.makeTranslation(0,0,20-n*c));o.name="drainage-and-guide-lights",i.add(o)}const oo=[["#3ff6ff","#117db8","鲸湾"],["#ff66c6","#a12d79","夜航"],["#ffc362","#dc6328","金港"],["#51ffd0","#089990","海风"],["#bf91ff","#6546c3","星环"],["#68baff","#225bd9","极光"]],bc=new Map,Sc=new Map,Vd=[-1,1],Au=[[.045,.75,.26],[.23,.82,.25],[.32,.92,.18],[.51,.98,.055],[.78,1,0],[1.14,1,.02],[1.32,.995,.09],[1.47,.99,.12],[2.48,.982,.45],[2.69,.97,.54],[2.81,.955,.5],[2.94,.95,.42],[3,.95,.4]],Vl=[-1,-.97,-.89,-.75,-.5,0,.5,.75,.89,.97,1];function Gd(i,e){const[t,n,s]=i,r=Math.abs(e),o=t===3?Math.pow(r,8):.24*r*r+.76*Math.pow(r,9);return[e*n,t,-s-(1-s)*o]}function er(i){const e=[],t=[],n=[],s=i[0].length;for(const[o,a]of i.entries())for(const[c,[l,u,f,h,d]]of a.entries())if(e.push(l,u,f),t.push(h,d),c&&o){const p=o*s+c;n.push(p-s-1,p-s,p,p-s-1,p,p-1)}const r=new Ot;return r.setAttribute("position",new ct(e,3)),r.setAttribute("uv",new ct(t,2)),r.setIndex(n),r.computeVertexNormals(),r}const p2=er(Au.map(i=>Vl.map(e=>[...Gd(i,e),(e+1)/2,i[0]/3]))),m2=er([Vl.map(i=>[...Gd(Au.at(-1),i),(i+1)/2,0]),Vl.map(i=>[i*.95,3,-1,(i+1)/2,1])]);function g2(i){const{plate:e,mesh:t}=Hd();for(let n=0;n<i;n++){const s=(n-(i-1)/2)*9,r=(o,a,c,l,u,f,h,d=0)=>e(o,s+a,c,l,u,f,h,d);for(const o of Vd)r("#1a2642",o*4.38,1.47,.966,.17,2.48,.113,.05),r("#7387ad",o*4.29,1.49,.987,.035,2.53,.052),r("#0b192e",o*3.46,.44,.964,1.66,.17,.117,.067),r("#7794ac",o*3.46,.51,.988,1.45,.033,.09),r("#374767",o*3.46,2.75,.956,1.46,.075,.071,.024);r("#13213d",0,2.49,.978,5.49,.067,.079,.024),r("#465a78",0,1.39,.991,5.51,.058,.069);for(let o=-2;o<=2;o++)r("#111c32",o*.916,1.94,.982,.072,1.05,.061);r("#273751",0,.381,.92,5.36,.242,.18,.082);for(let o=-5;o<=5;o++)r("#122338",o*.43,.36,1.014,.31,.087,.02,.022)}return t("car-frame")}function _2(i){if(!Sc.has(i)){const e=er(Au.map(([n,s])=>[[s,n,0,0,n/3],[s,n,-1,i,n/3]])),t=er([[[-.95,3,0,0,0],[.95,3,0,1,0]],[[-.95,3,-1,0,i],[.95,3,-1,1,i]]]);Sc.set(i,{side:e,roof:t,frame:g2(i)})}return Sc.get(i)}function Bs(i,e,t,n,s=!1){if(bc.has(i))return bc.get(i);const r=new Nt({color:"#64779a",roughness:.39,metalness:.44,envMapIntensity:.48});if(typeof document<"u"){const o=document.createElement("canvas");o.width=e,o.height=t,n(o.getContext("2d"));const a=new rr(o);a.colorSpace=Ft,a.anisotropy=8,s&&(a.wrapS=a.wrapT=ei),r.map=r.emissiveMap=a,r.color.set("#dedff7"),r.emissive.set("#ffffff"),r.emissiveIntensity=.74,r.toneMapped=!1}return bc.set(i,r),r}function ao(i,e,t,n,s,...r){const o=i.createLinearGradient(e,t,n,s);return r.forEach((a,c)=>o.addColorStop(c/(r.length-1),a)),o}function Wd(i,e){i.beginPath(),i.moveTo(...e[0]);for(const t of e.slice(1))i.lineTo(...t)}function Tn(i,e,t){Wd(i,t),i.closePath(),i.fillStyle=e,i.fill()}function wn(i,e,t,n,s=0){Wd(i,n),i.strokeStyle=e,i.lineWidth=t,i.shadowBlur=s,i.shadowColor=e,i.stroke(),i.shadowBlur=0}function qe(i,e,t,n,s,r,o=0){i.fillStyle=e,o?(i.beginPath(),i.roundRect(t,n,s,r,o),i.fill()):i.fillRect(t,n,s,r)}function Gl(i,e,t,n,s,r){i.font="900 "+s+'px "Microsoft YaHei",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle=r,i.fillText(e,t,n)}function x2(i,e){i.save(),e(),i.translate(512,0),i.scale(-1,1),e(),i.restore()}function v2(i,e,t){const[n,s,r]=oo[e],o=t?"#ff394c":n,a="#050e21",c="#526587",l="#f4ffff";qe(i,ao(i,0,0,512,0,"#385881","#bcd6f2","#f3f7ff","#abc1e5","#344569"),0,0,512,768),Tn(i,a,[[0,540],[512,540],[512,768],[0,768]]),Tn(i,s,[[0,510],[512,510],[512,609],[416,654],[96,654],[0,609]]),Tn(i,"#182945",[[0,624],[77,651],[435,651],[512,624],[512,687],[411,709],[101,709],[0,687]]),qe(i,"#071124",141,630,230,74,21),qe(i,c,176,643,160,48,11),qe(i,a,184,650,144,34,8);for(let u=196;u<320;u+=19)qe(i,"#425575",u,657,9,21);Tn(i,a,[[0,71],[56,47],[456,47],[512,71],[512,359],[436,421],[323,450],[189,450],[76,421],[0,359]]),Tn(i,ao(i,0,110,35,408,"#0b1a34","#214582","#10254b","#060d22"),[[26,146],[486,146],[486,331],[421,381],[309,407],[203,407],[91,381],[26,331]]),Tn(i,"#87e8ff26",[[32,149],[208,149],[74,365],[26,325]]),Tn(i,"#c3ebff19",[[222,149],[262,149],[116,384],[85,369]]),Tn(i,"#ff80ec15",[[368,150],[483,150],[484,264],[302,348]]),wn(i,"#71badd",4,[[29,179],[79,158],[433,158],[483,179]]),qe(i,"#030a18",251,157,10,245);for(let u=74;u<459;u+=88)qe(i,"#56cbe779",u,308,45,6,3);qe(i,"#080f22",82,59,348,80,19),Gl(i,t?"快 线   EXPRESS":"0"+(e+1)+"  "+r,256,98,t?42:53,t?"#ffb189":l),wn(i,o,10,[[22,89],[61,52],[451,52],[490,89]],21),x2(i,()=>{Tn(i,s,[[0,335],[104,412],[238,459],[227,476],[92,451],[0,408]]),Tn(i,a,[[0,403],[92,462],[227,491],[198,555],[86,539],[24,596],[0,593]]);const u=[[12,433],[90,487],[205,507]];wn(i,o,29,u,40),wn(i,l,10,u,12),wn(i,o,13,[[91,486],[25,569]],18),Tn(i,a,[[34,611],[91,553],[170,569],[136,616],[80,629]]);for(let f=0;f<3;f++)wn(i,t?l:c,8,[[72+f*24,604],[100+f*24,572]],t?13:0);wn(i,o,9,[[16,649],[111,680],[133,680]],10),wn(i,"#748aa8",5,[[82,725],[207,725]]),t&&(qe(i,o,28,97,47,38,9),wn(i,l,8,[[33,116],[66,116]],18))}),Tn(i,a,[[214,490],[256,471],[298,490],[279,548],[233,548]]),wn(i,o,9,[[226,496],[244,502],[256,520],[268,502],[286,496]],10),Gl(i,t?"RAPID":"W  •  0"+(e+1),256,585,26,"#1a3050")}function y2(i,e,t){const[n,s]=oo[e],r=t?"#ff5c4b":n,o="#071225";qe(i,ao(i,0,0,0,384,"#536b90","#e3e9ff","#94add2","#435577"),0,0,1024,384),qe(i,o,0,0,1024,34),qe(i,r,0,15,1024,5),qe(i,o,0,62,1024,143),qe(i,s,0,224,1024,70),qe(i,r,0,225,1024,6),qe(i,"#202d48",0,296,1024,50),qe(i,o,0,346,1024,38);for(let a=0;a<6;a++){const c=205+104*a,l=ao(i,c,78,c+26,187,"#63bcde","#284d7d","#182b52","#0a1939");qe(i,l,c,78,94,111,12),qe(i,a%3===0?"#ffe3ab":"#b2faff",c+7,82,80,6,2),qe(i,"#0e1f40",c+41,90,4,97),qe(i,"#162440",c+9,156,27,31,6),qe(i,"#152747",c+55,151,32,36,6),Tn(i,"#dcf8ff37",[[c+50,90],[c+86,90],[c+26,179],[c+8,179]]),qe(i,"#2e4867",c,315,87,16,4)}for(const a of[43,824]){qe(i,o,a,39,155,268,10);for(const c of[6,79])qe(i,"#536a92",a+c,45,69,256,6),qe(i,o,a+c+6,74,57,122,10),qe(i,"#254a77",a+c+10,80,49,105,6),qe(i,r,a+c+7,214,56,10),qe(i,o,a+c+7,276,55,6);qe(i,r,a+10,49,134,7),qe(i,o,a+9,304,136,12,3)}wn(i,r,6,[[280,285],[355,237],[675,237],[753,285]]),Gl(i,t?"EXPRESS   //   R":"WHALE   /   0"+(e+1),512,265,32,"#edfaff");for(const a of[0,997]){qe(i,"#0b162e",a,0,27,384);for(let c=0;c<3;c++)qe(i,"#435572",a+c*8,3,3,325)}for(const a of[136,890]){qe(i,"#09132b",a-104,331,208,41,9);for(const c of[-62,62])qe(i,"#2a4160",a+c-27,338,54,37,15),qe(i,r,a+c-11,347,22,8,3)}}function M2(i,e,t){const[n,s]=oo[e],r=t?"#ff6453":n;qe(i,"#09142b",0,0,256,1024);for(let o=0;o<4;o++){const a=o*256;qe(i,ao(i,0,a,256,a,"#263a5c","#637da2","#526a8c","#314966"),27,a+4,202,248,14),wn(i,"#a2b6cb",3,[[43,a+10],[213,a+10]]);for(let c=0;c<10;c++)qe(i,"#263b595c",63,a+36+c*20,130,5,2);for(const c of[38,206]){qe(i,"#152b48",c,a+26,12,194,5);for(let l=0;l<8;l++)qe(i,"#7793ac",c+2,a+39+l*22,8,6)}}for(const o of[0,229]){qe(i,s,o,0,27,1024),qe(i,r,o+9,0,9,1024);for(let a=0;a<4;a++)qe(i,"#122540",o,a*256,27,24),qe(i,"#e4fcff",o+9,a*256+24,9,31)}for(const o of[0,1004])qe(i,"#192842",0,o,256,20)}function as(i,e,t,n,s=0,r=0,o=0,a=0){const c=new Ye(t,n);return c.name=e,c.position.set(s,r,o),c.rotation.y=a,c.castShadow=c.receiveShadow=!0,i.add(c),c}function b2(i,e,t=8,n=3){const s=e%oo.length,r=(i?"express":"metro")+s,o=new ot,a=Math.max(1,Math.round((t-2)/9)),c=t-2,{side:l,roof:u,frame:f}=_2(a),h=Bs("cab"+r,512,768,m=>v2(m,s,i)),d=Bs("car"+r,1024,384,m=>y2(m,s,i),!0),p=Bs("deck"+r,256,1024,m=>M2(m,s,i),!0),_=Bs("trim"+r,128,32,m=>{qe(m,"#263953",0,0,128,32),qe(m,i?"#ff6152":oo[s][0],4,12,120,8)});for(const m of Vd){const g=m>0?0:Math.PI;as(o,m>0?"front-cab":"rear-cab",p2,h,0,0,m*t/2,g),as(o,"cab-roof",m2,_,0,0,m*t/2,g),as(o,"car-side",l,d,0,0,m*c/2,g).scale.z=c;const M=f.clone();M.rotation.y=m*Math.PI/2,M.scale.x=c/(a*9),o.add(M)}as(o,"running-deck",u,p,0,0,c/2).scale.z=c,o.scale.y=n/3;for(const m of o.children)m.layers.enable(Os);return o.userData.cars=a,o}function S2(){const i=[];for(let e=0;e<20;e++){const t=(e+1)/20,n=.5-e/20;for(const[s,r,o]of[[-.05,0,0],[0,0,.22],[0,-.05,1]])i.push([[-.97,t+s,n+r,0,(e+o)/20],[.97,t+s,n+r,1,(e+o)/20]])}return er(i)}const E2=S2(),nh=er([[[.97,0,.5,0,0],[.97,0,-.5,1,0]],[[.97,.05,.5,0,1],[.97,1,-.5,1,1]]]);function T2(i=10,e=3){const t=new ot,n=Bs("steps",256,1280,r=>{for(let o=0;o<20;o++){const a=o*64;qe(r,"#25538b",0,a,256,64),qe(r,"#0d203d",0,a+48,256,16),qe(r,"#86c0f3",0,a+42,256,6);for(const c of[7,236])qe(r,"#61ffff",c,a,13,64);o%4===2&&wn(r,"#fff5b3",12,[[75,a+36],[128,a+9],[181,a+36]])}}),s=Bs("ramp-wall",256,128,r=>{qe(r,"#192c51",0,0,256,128),qe(r,"#3ef2ff",0,0,256,6),qe(r,"#385c79",0,91,256,16)});return as(t,"treads",E2,n),as(t,"support",nh,s),as(t,"support",nh,s).scale.x=-1,t.scale.set(1,e,i),t}const Ia=13,Cn=i=>i.type==="train"||i.type==="oncoming",_a=(i,e)=>e+(i.type==="oncoming"&&i.movingActive!==!1?i.currentSpeed??i.approachSpeed??Ia:0),w2=3.5,Wl=.8,sa=.6;function A2(i,e){const t=i.encounterDistance;return e>t?-Hl(t,e):Hl(Math.max(e,i.activateDistance),t)}function Xd(i,e){const t=A2(i,e),n=i.approachSpeed??Ia,s=i.cruiseSpeed??n,r=Math.min(1,Math.max(0,(t-Wl)/sa));return{lead:n*t-(n-s)*(r*r*sa/2+Math.max(0,t-Wl-sa)),speed:n+(s-n)*r}}function R2(i,e,t=3){return t+e-i.encounterDistance-Xd(i,e).lead}function xa(i,e,t){const n=e+i.offset,s=Math.max(0,n-Vs(n)*w2),r=Hl(s,n),o=i.approachSpeed??Ia,a=(i.rearDistance??1/0)-(i.length??40)/2-4,c=Wl+sa/2,l=Math.max(0,Math.min(o*.48,(a-o*c)/Math.max(.01,r-c))),u={...i,activateDistance:s,encounterDistance:n,cruiseSpeed:l};return qd(u,t),u}function qd(i,e){const{lead:t,speed:n}=Xd(i,e);i.z=3+e-i.encounterDistance-t,i.movingActive=e>=i.activateDistance,i.currentSpeed=i.movingActive?n:0,i.passedPlayer=C2(i)}function ih(i,e,t){const n=t===void 0?e.z:R2(e,t);return{lane:e.lane,z:n+(i.carrierOffset??0),y:(e.roof??3.25)+.9}}const C2=(i,e=3)=>i.z-(i.length??40)/2>e+5,Ru=2.2,Cu=.71,va=4*Ru/Cu,co=2*va/Cu,Yd=.26,jd=Math.min(Cu,.65),P2=.04,L2=.2,Or=.65,sh=16,rh=1.04;function I2(i,e,t,n,s,r,o,a,c){const l=bt[r],u=l+(s-l)*Math.exp(-sh*c);let f=co*c**2/8,h=Math.max(n,t);for(const p of i){if(!Cn(p))continue;const _=Math.max(Math.min(s,u),bt[p.lane]-rh),m=Math.min(Math.max(s,u),bt[p.lane]+rh);if(_>m)continue;const g=(p.length??8)/2;let M=0,v=c;if(Math.abs(s-l)>1e-8){const A=E=>-Math.log((E-l)/(s-l))/sh,C=A(_),S=A(m);M=Math.min(C,S),v=Math.max(C,S)}const x=_a(p,a),y=Math.max(0,M,(o-p.z-g)/x-.01),b=Math.min(c,v,(o-p.z+g)/x+.01);if(!(y>b)){h=Math.max(h,p.roof??3);for(const A of[y,b]){const C=A/c,S=e+(t-e)*C,E=(p.roof??3)-.005-S;if(E<=0)continue;const T=4*C*(1-C);if(T<1e-8)return null;f=Math.max(f,E/T)}}}const d=n+Ru-Math.max(e,t);return f<=d+1e-8?{arc:Math.min(f,Math.max(0,d)),clearance:h}:null}function D2(i,e,t,n,s,r,o=bt[t]){if(Math.abs(t-n)!==1||!(r>0))return!1;const a=i.roofTransfer;if(!a&&(!i.grounded||i.surface!=="train"))return!1;const c=a?.base??i.height,l=e.find(h=>Cn(h)&&h.lane===n&&Math.abs(h.z-s)<=(h.length??8)/2);if(l&&Math.abs((l.roof??3)-c)>Or)return!1;const u=[];for(const h of e){if(!Cn(h)||h.lane!==n||Math.abs((h.roof??3)-c)>Or)continue;const d=(h.length??8)/2,p=_a(h,r),_=(s-h.z-d)/p,m=(s-h.z+d)/p,g=Math.max(Yd,Math.min(jd,_+P2));if(_>g-.01||m-g<L2)continue;const M=h.roof??3,v=I2(e,i.height,M,c,o,n,s,r,g);v!==null&&u.push({time:g,height:M,...v})}u.sort((h,d)=>h.time-d.time);const f=u[0];return f?(i.roofTransfer={base:c,fromHeight:i.height,height:f.height,toLane:n,time:0,duration:f.time,arc:f.arc,clearance:f.clearance,jumpRequested:a?.jumpRequested??!1},i.grounded=!1,i.velocity=(f.height-i.height+4*f.arc)/f.time,!0):!1}function oh(i,e,t,n,s,r,o=bt[t]){if(!i.roofTransfer&&!i.grounded&&i.velocity>0&&i.base>0&&i.supportType==="train"&&e.some(h=>{const d=(h.length??8)/2;return Cn(h)&&h.lane===n&&(h.roof??3)>i.height+.005&&(h.roof??3)<=i.base+Or&&h.z-d<=s&&h.z+d+_a(h,r)*Yd>=s}))return{lane:t,pending:n};if(D2(i,e,t,n,s,r,o))return{lane:n,pending:null};const c=i.roofTransfer?.base??i.height,l=i.roofTransfer||i.grounded&&i.surface==="train";if(l&&e.some(h=>{if(!Cn(h)||h.lane!==n||(h.roof??3)<=c+Or)return!1;const d=(h.length??8)/2,p=_a(h,r),_=(s-h.z-d)/p,m=(s-h.z+d)/p;return _<=jd&&m>=0}))return{lane:t,pending:null};const f=e.some(h=>Cn(h)&&h.lane===n&&Math.abs((h.roof??3)-c)<=Or&&Math.abs(h.z-s)<=(h.length??8)/2);return l&&f?{lane:t,pending:n}:{lane:n,pending:null}}function N2(i,e,t){const n=i.roofTransfer;if(!n)return!1;n.time+=t;const s=Math.min(1,n.time/n.duration);return i.height=n.fromHeight+(n.height-n.fromHeight)*s+4*n.arc*s*(1-s),i.velocity=(n.height-n.fromHeight+4*n.arc*(1-2*s))/n.duration,i.grounded=!1,i.surface="air",i.base=n.base,s===1&&(i.roofTransfer=null,e.type==="train"&&Math.abs(e.height-n.height)<.01&&(i.height=e.height,i.velocity=0,i.grounded=!0,i.surface="train",i.base=e.height)),!0}function U2(i){const e=i.roofTransfer;if(!e||e.jumpRequested)return!1;const t=e.base+Ru,n=Math.max(0,t-i.height);return i.height<e.clearance&&e.time<e.duration?(e.fromHeight=i.height,e.duration-=e.time,e.time=0,e.jumpRequested=!0,e.arc=(Math.sqrt(n)+Math.sqrt(Math.max(0,t-e.height)))**2/4,i.velocity=(e.height-i.height+4*e.arc)/e.duration,i.grounded=!1,!0):(i.roofTransfer=null,i.velocity=Math.sqrt(2*co*n),i.grounded=!1,!0)}const Tt=3,Br=3,ya=10,Ec=.5;function Da(i,e,t=Tt){let n={height:0,type:"ground"};const s=[];for(const r of i){if(!Cn(r)&&r.type!=="stairs")continue;const o=r.length??(r.type==="stairs"?ya:8);if(t<r.z-o/2-1e-6||t>r.z+o/2+1e-6||(Cn(r)&&s.push(r),Math.abs(e-bt[r.lane])>.95))continue;const a=r.roof??Br,c=r.type==="stairs"?Math.max(0,Math.min(a,(r.z+o/2-t)/o*a)):a;c>=n.height&&(n={height:c,type:Cn(r)?"train":r.type,object:r})}for(let r=0;r<s.length;r++)for(let o=r+1;o<s.length;o++){const a=s[r],c=s[o],l=a.roof??Br;if(Math.abs(a.lane-c.lane)!==1||Math.abs(l-(c.roof??Br))>1e-5)continue;const u=Math.min(bt[a.lane],bt[c.lane]),f=Math.max(bt[a.lane],bt[c.lane]);e>=u&&e<=f&&l>n.height&&(n={height:l,type:"train",object:a})}return n}function ah(i){return U2(i)?!0:i.grounded?(i.velocity=va,i.grounded=!1,!0):!1}function Xl(i,e,t,n=Tt,s=1/60){const r=Da(e,t,n),o=i.height,a=i.supportHeight??o,c=i.supportType??i.surface;if(i.supportHeight=r.height,i.supportType=r.type,N2(i,r,s))return r;if(i.grounded&&i.velocity<=0){const p=r.type==="stairs"||i.surface==="stairs"&&r.type==="train";if(Math.abs(r.height-o)<1e-5||p&&r.height-o<=Ec&&r.height-o>=-Ec)return i.height=r.height,i.velocity=0,i.grounded=!0,i.surface=r.type,i.base=r.height,r;i.grounded=!1}i.velocity-=co*s;const l=o+i.velocity*s,u=r.height-a,h=c==="stairs"&&(r.type==="stairs"||r.type==="train")&&u>=0&&u<=Ec&&o>=a-1e-6&&l<=r.height;return i.velocity<=0&&o>=r.height-1e-6&&l<=r.height||h?(i.height=r.height,i.velocity=0,i.grounded=!0,i.surface=r.type,i.base=r.height):(i.height=Math.max(0,l),i.surface="air",i.height===0&&(i.grounded=!0,i.velocity=0,i.surface="ground",i.base=0)),r}const Kd=i=>Cn(i)||i.type==="stairs";function F2(i,e,{x:t,lane:n,returnLane:s,dt:r}){const o={...i,roofTransfer:i.roofTransfer&&{...i.roofTransfer}},a=Xl(o,e,t,Tt,r),c=(d,p)=>e.find(_=>Kd(_)&&$d({x:d,height:p},_)),l=c(t,o.height);if(!l)return Object.assign(i,o),{x:t,lane:n,support:a,impact:null};const u=bt.map((d,p)=>p).filter(d=>d!==s).sort((d,p)=>Math.abs(bt[d]-t)-Math.abs(bt[p]-t));for(const d of[s,...u]){const p=bt[d],_={...i,roofTransfer:null},m=Xl(_,e,p,Tt,r);if(!c(p,_.height))return Object.assign(i,_),{x:p,lane:d,support:m,impact:l}}const f=bt[s],h=Da(e,f);return Object.assign(i,{height:h.height,velocity:0,grounded:!0,surface:h.type,base:h.height,supportHeight:h.height,supportType:h.type,roofTransfer:null}),{x:f,lane:s,support:h,impact:l}}function $d(i,e,t=Tt){if(Math.abs(i.x-bt[e.lane])>1.04)return!1;const n=e.length??(Cn(e)?8:e.type==="stairs"?ya:.7);if(Math.abs(e.z-t)>n/2+1e-6)return!1;const s=i.height;if(Cn(e))return s<(e.roof??Br)-.015;if(e.type==="stairs")return Da([e],i.x,t).height>s+.5;const r=e.base??0;return e.type==="cargo"?s<r+3.28:e.type==="shutter"?!e.opens||s+2.7>r+3.35:e.type==="drone"?s<r+3.08&&s+(i.sliding?1.5:2.7)>r+1.93:e.type==="roller"?s<r+1.44:e.type==="barrier"?s<r+1.15&&s+2.6>r:e.type==="gate"?s<r+2.68&&s+(i.sliding?1.5:2.7)>r+2.02:!1}const O2=new Jt,Mr=new Bn(1,1,1,24),Tc=new Map;function Pt(i,e,t,n,s,r,o,a,c=0,l=O2){Tc.has(e)||Tc.set(e,new zt({color:e,toneMapped:!1}));const u=new Ye(l,Tc.get(e));return u.position.set(t,n,s),u.scale.set(r,o,a),u.rotation.z=c,i.add(u),u}const Ls="#39506a",es="#121933",ch="#ff3853",wc="#ffa929",br="#fffbdb";function Is(i,e,t,n,s,r=1){for(const o of[-1,1])Pt(i,s,n?o*.224*r:0,e,t,(n?.61:1.32)*r,.125*r,.035,n?-n*o*.6:o*.785)}function B2(i,e){const t=new ot,n=new ot;if(t.add(n),n.name="moving",i==="roller"){n.position.y=.72,Pt(n,es,0,0,0,.68,1.94,.68,Math.PI/2,Mr);for(let s=0;s<8;s++){const r=s*Math.PI/4,o=Pt(n,s%2?Ls:wc,0,.66*Math.sin(r),.66*Math.cos(r),1.64,.21,.08);o.rotation.x=-r}for(const s of[-1,1])Pt(n,wc,.89*s,0,0,.72,.22,.72,Math.PI/2,Mr),Pt(n,br,.82*s,0,0,.73,.055,.73,Math.PI/2,Mr);Is(t,1.77,.05,1,wc)}else if(i==="drone"){Pt(n,Ls,0,2.53,0,1.32,1.05,.94),Pt(n,es,0,2.53,.5,1.18,.84,.14),Is(n,2.58,.6,-1,br),Pt(n,"#ff5284",0,2.01,0,2.04,.16,.89),Pt(n,br,0,1.94,.46,1.96,.045,.045);for(const s of[-1,1]){Pt(n,Ls,s*.78,2.67,0,.68,.23,.54,s*.43),Pt(n,es,s*.89,2.94,0,.39,.21,.39,0,Mr),Pt(n,"#ff5284",s*.89,2.95,0,.41,.105,.41,0,Mr),Pt(n,br,s*.89,2.94,.41,.24,.065,.035);const r=Pt(n,"#94d8fd",s*.89,3.07,0,.81,.065,.15);r.name="rotor",Pt(t,"#ff5284",s*.91,.04,0,.05,.04,2.4)}Is(t,3.6,0,-1,"#ffe5e7")}else if(i==="cargo"){for(const s of[.82,2.46]){Pt(t,"#b84e32",0,s,0,2.12,1.62,2.2);for(let r=-3;r<=3;r++)Pt(t,"#ff8841",r*.27,s,1.13,.13,1.39,.08);for(const r of[-1,1])Pt(t,es,r,s,1.18,.13,1.64,.14),Pt(t,Ls,0,s+r*.74,1.19,2.19,.16,.16),Pt(t,br,r*.81,s+r*.74,1.28,.34,.07,.04)}Pt(t,es,0,1.64,1.29,1.37,1.37,.06,Math.PI/4),Is(t,1.64,1.34,0,"#ffdc64",1.15)}else if(i==="shutter"){const s=e?"#41ffc2":ch;for(const r of[-1,1])Pt(t,Ls,r*1.12,2.18,0,.21,4.36,1),Pt(t,s,r*1.12,2.18,.52,.08,4.2,.06);Pt(t,es,0,3.99,0,2.45,1.19,1.08),e?(Pt(t,s,-.34,3.86,.58,.64,.17,.05,-.76),Pt(t,s,.19,4,.58,1.06,.17,.05,.79)):Is(t,3.97,.58,0,s,.93);for(let r=0;r<7;r++)Pt(n,r%2?es:Ls,0,.24+r*.48,0,2.04,.48,.62);Pt(n,s,0,.12,.33,2.03,.18,.06),e||Is(n,1.75,.35,0,ch,1.43)}return t}function k2(i){const e=dt.clamp(i-Tt,-120,120);return i+e*(.11+.27/Math.hypot(1,e/11))}function z2(i,e,t){const n=i.mesh.children[0];if(i.type==="roller"){n.rotation.x=(i.z-Tt)*.51;return}const s=(Tt-i.z)/e,r=1-dt.smoothstep(s,1,1.85);if(i.type==="drone"){n.position.set((i.lane-1)*2.3*(1-r),3.4*(1-r),0);for(const o of n.children)o.name==="rotor"&&(o.rotation.y=t*32)}else if(i.type==="shutter"){const o=i.opens?.74+.26*r:.25*(1-r);n.position.y=o*3.32,n.scale.y=1-o*.98}}function qi(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ot;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const f=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=lh(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][h]);const p=lh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function lh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Yt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){const _=u.getComponent(h,p);a.setComponent(h+f,p,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function uh(i,e){if(e===Zp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Dl||e===id){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Dl)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const oi="#204794",fh="#305aad",Go="#112e69",Wo="#183c83",Hi="#cf906b",H2="#8d5048",Ds="#101626",ra="#f6faff",kr="#101420",V2="#96abc1",cs=[-1,1],Jd=new Nt({vertexColors:!0,roughness:.76,side:Fn});function Jn(i,e=1,t=24){const n=[],s=[],r=c=>Math.sign(c)*Math.pow(Math.abs(c),e);for(const[c,l,u,f=0,h=0]of i)for(let d=0;d<t;d++){const p=d/t*Math.PI*2;n.push(h+l*r(Math.sin(p)),c,f+u*r(Math.cos(p)))}for(let c=1;c<i.length;c++)for(let l=0;l<t;l++){const u=(c-1)*t+l,f=(c-1)*t+(l+1)%t;s.push(u,f,u+t,f,f+t,u+t)}const o=(i.length-1)*t;for(let c=1;c<t-1;c++)s.push(0,c+1,c,o,o+c,o+c+1);const a=new Ot;return a.setAttribute("position",new ct(n,3)),a.setIndex(s),a.computeVertexNormals(),a}function tr(i,e,t=0,n=0,s=0){const r=new ot;r.name=e,r.position.set(t,n,s),i.add(r);const o=[];function a(h,d){const p=new He(d),_=new Float32Array(h.attributes.position.count*3);for(let m=0;m<_.length;m+=3)p.toArray(_,m);h.setAttribute("color",new Yt(_,3)),h.deleteAttribute("uv"),o.push(h)}function c(h,d,p,_,m,g,M,v=0){a(new hs(1,16,10).scale(m,g,M).rotateZ(v).translate(d,p,_),h)}function l(h,d,p){const _=new Md(p.map(m=>new D(...m)));a(new bu(_,Math.max(4,p.length*2),d,6,!1),h)}function u(h,d){const p=new Ot;p.setAttribute("position",new ct(d.flat(),3));const _=[];for(let m=1;m<d.length-1;m++)_.push(0,m,m+1);p.setIndex(_),p.computeVertexNormals(),a(p,h)}function f(){const h=qi(o);for(const p of o)p.dispose();const d=new Ye(h,Jd);return d.castShadow=!0,r.add(d),r}return{add:a,oval:c,line:l,panel:u,finish:f}}function hh(i,e,t){const n=[],s=[];for(const o of i){const a=n.length/3;n.push(...e(o),...t(o)),a>0&&s.push(a-2,a-1,a,a-1,a+1,a)}const r=new Ot;return r.setAttribute("position",new ct(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function G2(i){const{add:e,oval:t,line:n,panel:s,finish:r}=tr(i,"jacket",0,1.68);e(Jn([[-.18,.508,.317],[-.12,.512,.322],[.1,.424,.26],[.25,.405,.253],[.42,.45,.282],[.62,.547,.33],[.84,.626,.356],[1.01,.66,.326],[1.105,.565,.272],[1.18,.347,.216],[1.22,.21,.19]],.85),oi),t(Hi,0,1.248,.01,.193,.224,.18),t(ra,0,1.191,-.033,.235,.092,.212);const o=[[.307,.004,.024,.299],[.485,.063,.168,.343],[.67,.124,.285,.39],[.831,.177,.382,.422],[.933,.201,.436,.417],[1.018,.215,.477,.385],[1.086,.198,.365,.349],[1.15,.158,.35,.316]];for(const a of cs){t(oi,a*.364,1.081,-.035,.427,.155,.243,-a*.29),t(oi,a*.365,.798,-.153,.259,.395,.211,-a*.45),t(oi,a*.306,.853,.135,.354,.24,.251,a*.09),t(oi,a*.253,.937,-.158,.328,.188,.192,-a*.23);const c=([u,f,,h])=>[a*f,u,h+.016],l=([u,,f,h])=>[a*f,u,h-.01];e(hh(o,([u,,,f])=>[0,u,f+.015],c),ra),e(hh(o,c,l),fh),n(Go,.006,o.slice(0,6).map(l)),s(fh,[[a*.214,1,.404],[a*.392,1.127,.34],[a*.171,1.247,.19]]),s("#d5e3f5",[[a*.006,1.055,.4],[a*.157,1.24,.215],[a*.23,1.141,.36],[a*.183,.958,.449]]),s(Hi,[[0,1.064,.407],[a*.125,1.19,.323],[a*.126,1.25,.151],[0,1.255,.163]]),s(ra,[[a*.125,1.19,.323],[a*.126,1.25,.151],[a*.157,1.24,.215],[a*.218,1.147,.36]]),n(Go,.009,[[a*.18,.1,.258],[a*.306,.125,.204],[a*.414,.145,.101]]),s("#204fa0",[[a*.18,.1,.259],[a*.306,.125,.207],[a*.414,.145,.102],[a*.399,.09,.117],[a*.292,.067,.217],[a*.18,.042,.264]])}n("#bbcbdf",.004,o.slice(0,7).map(([a,,,c])=>[0,a,c+.017]));for(const[a,c]of[[.932,.436],[.781,.433],[.627,.408]])t("#bdd0e1",0,a,c,.011,.011,.006);n(Go,.009,[[0,.3,.281],[0,.09,.272],[-.054,-.177,.322]]);for(const[a,c]of[[.27,.278],[.054,.281]])t(kr,0,a,c,.031,.031,.014);return n(Go,.007,[[0,1.15,-.243],[0,.955,-.348],[0,.79,-.36],[0,.47,-.303],[0,.243,-.263],[0,-.17,-.288]]),r()}function W2(i){const{add:e,oval:t,line:n,panel:s,finish:r}=tr(i,"head",0,1.536,.028);e(Jn([[-.271,.087,.098,.091],[-.244,.134,.147,.057],[-.177,.194,.183,.017],[-.077,.218,.2,.008],[.01,.228,.217],[.126,.22,.211],[.224,.177,.175],[.272,.074,.108,-.022]],.76),Hi);for(const o of cs)t(Hi,o*.227,-.012,-.006,.045,.08,.047,-o*.12),t("#aa6651",o*.25,-.012,.019,.018,.048,.022),t("#fff6e9",o*.092,.008,.204,.061,.024,.012,o*.11),t("#392527",o*.086,.009,.216,.021,.022,.007),t("#141321",o*.086,.01,.221,.012,.014,.005),t("#ffffff",o*.08,.017,.227,.004,.004,.003),n("#201923",.009,[[o*.033,.018,.221],[o*.091,.033,.22],[o*.151,.026,.198]]),n(Ds,.015,[[o*.025,.053,.222],[o*.11,.096,.22],[o*.173,.081,.194]]),n(kr,.008,[[o*.017,.039,.24],[o*.094,.052,.238],[o*.187,.054,.215]]),n("#3c3d45",.0045,[[o*.021,.035,.24],[o*.038,-.029,.243],[o*.147,-.033,.225],[o*.183,-.013,.218],[o*.187,.054,.215]]),n(kr,.009,[[o*.184,.051,.218],[o*.217,.059,.13],[o*.239,.048,-.043]]),t(V2,o*.17,.053,.222,.009,.004,.004),t(Ds,o*.198,.125,-.008,.052,.135,.159,-o*.11),t(Ds,o*.217,.045,.075,.023,.09,.047);n(kr,.0075,[[-.025,.032,.24],[0,.037,.249],[.025,.032,.24]]),e(Jn([[-.088,.032,.017,.217],[-.068,.041,.036,.232],[-.044,.025,.031,.227],[.048,.014,.012,.214]],.89,12),Hi),n(H2,.008,[[-.076,-.137,.204],[-.02,-.145,.216],[.046,-.144,.211],[.078,-.132,.203]]),t("#ba765e",0,-.163,.202,.049,.01,.01),t(Ds,0,.19,-.039,.244,.146,.244),t(Ds,0,.072,-.112,.232,.222,.165);for(let o=-4;o<=4;o++){const a=o*.046,c=.269-Math.abs(o)*.01,l=.137+Math.abs(o)*.005+Math.sin(o*2.3)*.022,u=o>1?.032:-.05;e(Jn([[l,.002,.002,.229-Math.abs(a)*.35,a+u],[c-.055,.038,.036,.192-Math.abs(a)*.28,a+u*.5],[c,.058,.082,.13-Math.abs(a)*.21,a],[c+.052,.045,.068,.048,a+.01],[c+.082+.014*Math.sin(o*2),.005,.007,-.04,a+.026]],.96,12),o%2?"#121a2e":"#171f32")}for(const o of cs)s(Ds,[[o*.11,.266,.13],[o*.262,.207,.085],[o*.187,.152,.076]]);return r()}function X2(i,e){const t=tr(i,"upper-arm",e*.657,.966);t.oval(oi,e*.043,-.025,0,.281,.269,.295,-e*.2),t.add(Jn([[-.625,.158,.163,0,e*.175],[-.56,.18,.179,0,e*.17],[-.357,.225,.242,0,e*.153],[-.158,.211,.237,0,e*.108],[.045,.173,.211,0,e*.068]]),oi),t.oval("#224999",e*.145,-.306,.104,.202,.272,.167,-e*.21),t.oval(oi,e*.161,-.289,-.111,.2,.288,.155,-e*.19);const n=t.finish(),s=tr(n,"forearm",e*.175,-.586,0);s.add(Jn([[-.569,.135,.133,0,-e*.042],[-.517,.139,.135,0,-e*.039],[-.33,.164,.163,0,-e*.015],[-.183,.194,.214,.015],[-.062,.191,.187],[.035,.165,.16],[.097,.112,.114]]),oi),s.oval(oi,0,-.001,-.036,.174,.164,.164),s.add(Jn([[-.609,.126,.123,0,-e*.045],[-.548,.129,.125,0,-e*.043]],.87),ra);for(let r=0;r<3;r++)s.oval(kr,e*.095,-.508+r*.043,-.04,.017,.016,.017);s.oval(Hi,-e*.056,-.722,.01,.128,.167,.125);for(let r=0;r<4;r++)s.oval(Hi,-e*.062,-.79,.101-r*.053,.108,.078,.042);return s.oval(Hi,-e*.135,-.699,.073,.072,.103,.064,e*.21),{arm:n,elbow:s.finish()}}function q2(i,e){const t=tr(i,"thigh",e*.247,1.59);t.add(Jn([[-.795,.169,.175,.018],[-.71,.184,.184,.016],[-.53,.223,.229,.027],[-.31,.255,.284,.019],[-.102,.258,.272,-.003],[.062,.214,.222,-.01]],.92),Wo),t.oval(Wo,0,-.085,-.103,.235,.255,.207),t.oval("#1c4189",e*.054,-.378,.083,.19,.342,.198,e*.06);const n=t.finish(),s=tr(n,"shin",0,-.75,.015);s.oval(Wo,0,-.012,.002,.177,.164,.173),s.add(Jn([[-.743,.148,.157,0],[-.678,.156,.159],[-.575,.136,.141],[-.37,.169,.202,-.045],[-.236,.193,.222,-.052],[-.132,.188,.188,-.021],[.026,.155,.16]],.87),Wo),s.add(Jn([[-.837,.165,.303,.096],[-.779,.17,.305,.097],[-.733,.162,.274,.078],[-.698,.157,.223,.043],[-.629,.134,.142,-.015]],.72),"#131a26"),s.oval("#1d2637",0,-.755,.253,.158,.065,.151),s.add(Jn([[-.842,.17,.313,.098],[-.8,.17,.313,.098]],.78),"#080d15");for(let r=0;r<3;r++)s.line("#414960",.008,[[-.067,-.675-r*.021,.14+r*.041],[0,-.667-r*.021,.158+r*.041],[.067,-.675-r*.021,.14+r*.041]]);return{leg:n,knee:s.finish()}}function Y2(){const i=new ot,e=new ot;i.name="pursuer",i.add(e),e.scale.setScalar(.87);const t=G2(e),n=W2(t),s=cs.map(c=>X2(t,c)),r=cs.map(c=>q2(e,c)),o=Jd.clone();o.transparent=!0,o.forceSinglePass=!0,i.traverse(c=>{c.isMesh&&(c.material=o)});function a(c,l,u=1/60){const f=c*12.5,h=l?Math.sin(f):0,d=1-Math.exp(-18*u);e.position.y=l?Math.abs(h)*.078:Math.sin(c*2.5)*.01,t.rotation.x=dt.damp(t.rotation.x,l?.22:0,16,u),t.rotation.y=dt.damp(t.rotation.y,h*.16,16,u),n.rotation.x=-t.rotation.x*.6;for(let p=0;p<2;p++){const _=h*cs[p],{arm:m,elbow:g}=s[p],{leg:M,knee:v}=r[p];m.rotation.x=dt.lerp(m.rotation.x,l?.35+_*.83:-.08,d),m.rotation.z=cs[p]*(l?.025:-.021),g.rotation.x=dt.lerp(g.rotation.x,l?-1.26+_*.18:-.24,d),M.rotation.x=dt.lerp(M.rotation.x,l?-_*.74-.23:0,d),v.rotation.x=dt.lerp(v.rotation.x,l?.46+Math.max(0,-_)*.7:0,d)}}return{root:i,body:e,head:n,material:o,animate:a}}const Ac=new Map;function Vi(i,e=.7,t=0){const n=`${i}/${e}/${t}`;return Ac.has(n)||Ac.set(n,new Nt({color:i,roughness:e,metalness:t})),Ac.get(n)}const j2=new hs(1,16,12),K2=new Jt(1,1,1);function ql(i,e,t,n,s,r,o=r,a=r){const c=new Ye(j2,Vi(e));return c.position.set(t,n,s),c.scale.set(r,o,a),c.castShadow=!0,i.add(c),c}function ft(i,e,t,n,s,r,o,a){const c=new Ye(K2,Vi(e));return c.position.set(t,n,s),c.scale.set(r,o,a),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}let Xo;function Zd(){if(!Xo){const i=new ot,e=Vi("#969a9d",.24,1),t=Vi("#e0e2e3",.13,1);e.envMapIntensity=1.7,t.envMapIntensity=1.7;const n=new Uint8Array(8192*4);for(let f=0;f<64;f++)for(let h=0;h<128;h++){const d=(f*128+h)*4,p=190+Math.round(25*Math.sin(h*.23)+11*Math.sin(h*1.7+f*.04));n[d]=n[d+1]=n[d+2]=p,n[d+3]=255}e.roughnessMap=new Xi(n,128,64,vn),e.roughnessMap.needsUpdate=!0;const s=[[.235,-.055],[.267,-.025],[.312,.032],[.369,.12],[.4,.179],[.392,.188],[.357,.122],[.301,.043],[.253,-.018],[.235,-.024]],r=new Ye(new Mu(s.map(([f,h])=>new ge(f,h)),32),e);i.add(r);const o=new Ye(new Wi(.397,.018,8,40),t);o.rotation.x=Math.PI/2,o.position.y=.184,i.add(o);const a=new Ye(new Bn(.239,.23,.024,24),e);a.position.y=-.057,i.add(a),ql(i,"#fffdf4",0,.22,0,.35,.18,.35);const c=f=>(Math.sin(f*77.7)*43758.5453%1+1)%1,l=new hs(1,8,6);for(let f=0;f<28;f++){const h=c(f+1)*6.28,d=Math.sqrt(c(f+23))*.31,p=new Ye(l,Vi("#ffffff",.85));p.position.set(Math.cos(h)*d,.22+.18*Math.sqrt(1-(d/.35)**2)+.008,Math.sin(h)*d),p.scale.set(.043,.014,.019),p.rotation.y=h+f*.8,i.add(p)}i.updateMatrixWorld(!0);const u=new Map;i.traverse(f=>{f.isMesh&&(u.has(f.material)||u.set(f.material,[]),u.get(f.material).push(f.geometry.clone().applyMatrix4(f.matrixWorld)))}),Xo=new ot;for(const[f,h]of u){const d=new Ye(qi(h),f);d.castShadow=!0,Xo.add(d);for(const p of h)p.dispose()}l.dispose()}return Xo.clone()}function Qd(i,e=0,t={}){return["shutter","cargo","roller","drone"].includes(i)?B2(i,t.opens):i==="train"||i==="oncoming"?b2(i==="oncoming",t.paint??e,t.length,t.roof):i==="stairs"?T2(t.length,t.roof):s2(i)}class $2 extends no{constructor(){super();const e=new Jt;e.deleteAttribute("uv");const t=new Nt({side:fn}),n=new Nt,s=new Nd(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new us(e,n,6),a=new Dt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new Ye(e,Ns(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Ye(e,Ns(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const u=new Ye(e,Ns(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new Ye(e,Ns(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const h=new Ye(e,Ns(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const d=new Ye(e,Ns(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ns(i){return new O0({color:0,emissive:16777215,emissiveIntensity:i})}function dh(i,e,{night:t=!0,reflectionTarget:n}={}){const s=document.createElement("canvas");s.width=t?1536:2,s.height=t?1024:512;const r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,t?580:512),a=t?[[0,"#10143c"],[.49,"#453d95"],[.73,"#8e599b"],[1,"#354c89"]]:[[0,"#579fe1"],[.58,"#9bd0ef"],[1,"#dcecf1"]];for(const[f,h]of a)o.addColorStop(f,h);if(r.fillStyle=o,r.fillRect(0,0,s.width,s.height),t)for(let f=0;f<330;f++)r.fillStyle=f%7?"#f0dfff79":"#beeaff",r.fillRect(f*631%1536,f*f*47%410,1+f%3,1+f%3);const c=new rr(s);c.colorSpace=Ft,i.background=c,i.fog=t?new ha("#454986",28,210):new ha("#d5e7ef",78,210),i.add(t?new ga("#bed6ff","#b388cd",1.19):new ga("#dcecff","#b8a68b",1.48));const l=t?new zi("#ffe6f8",1.58):new zi("#fff2dc",3.1);l.position.set(-30,45,28),l.target.position.set(0,0,-35),l.castShadow=!0;const u=innerWidth<=600?1024:2048;if(l.shadow.mapSize.set(u,u),Object.assign(l.shadow.camera,{left:-43,right:41,top:47,bottom:-36,near:.5,far:160}),l.shadow.camera.updateProjectionMatrix(),l.shadow.bias=-12e-5,l.shadow.normalBias=.035,l.shadow.intensity=.92,i.add(l,l.target),t){const f=new zi("#53dcff",1.25);f.position.set(8,7,-17),i.add(f)}if(!n){const f=new $2,h=new kl(e);n=h.fromScene(f,.035),f.dispose(),h.dispose()}i.environment=n.texture,i.environmentIntensity=t?.31:.46,e.toneMappingExposure=1.1,i.userData.reflectionTarget=n}const Rc=new Map,Cc=new Map,Pc=new Map,J2=new D(0,1,0);function qo(i,e=.82,t=0,n=!1){const s=`${i}/${e}/${t}/${n}`;return Rc.has(s)||Rc.set(s,new Nt({color:i,roughness:e,metalness:t,flatShading:n})),Rc.get(s)}function Sr(i){if(!i.index)return i;const e=i.toNonIndexed();return i.dispose(),e}function Z2(){const i=[-1,0,-1],e=[1,0,-1],t=[0,1,-1],n=[-1,0,1],s=[1,0,1],r=[0,1,1],o=[i,t,e,n,s,r,i,e,s,i,s,n,i,n,r,i,r,t,e,t,r,e,r,s],a=new Ot;return a.setAttribute("position",new ct(o.flat(),3)),a.setAttribute("uv",new ct(new Array(o.length*2).fill(0),2)),a.computeVertexNormals(),a}function Q2(){const i=new or;return i.moveTo(-.5,-.5),i.lineTo(.5,-.5),i.lineTo(.5,.03),i.absellipse(0,.03,.5,.47,0,Math.PI,!1,0),i.closePath(),new ar(i,{depth:1,bevelEnabled:!1,curveSegments:6}).translate(0,0,-.5).rotateY(-Math.PI/2)}const ph={box:Sr(new Jt(1,1,1)),tube:Sr(new Bn(1,1,1,8)),tapered:Sr(new Bn(.64,1,1,8)),cone:Sr(new wa(1,1,10)),leaf:Sr(new Aa(1,1)),gable:Z2(),arch:Q2()},ey=new Nt({vertexColors:!0,roughness:.84}),ep=new Nt({vertexColors:!0,roughness:.29,metalness:.12,emissive:"#ffae5c",emissiveIntensity:0});function ty(i){ep.emissiveIntensity=i*1.24}const mh=new Nt({vertexColors:!0,roughness:.31,metalness:.09});function En(i,e=ey){return{surface:e,color:new He(i)}}function tp(){const i=new Map,e=new it,t=new kn,n=new pn,s=new D,r=new D;function o(f,h){const d=f.isMaterial?f:f.surface;if(!f.isMaterial){const p=h.attributes.position.count,_=new Float32Array(p*3);for(let m=0;m<_.length;m+=3)f.color.toArray(_,m);h.setAttribute("color",new Yt(_,3))}i.has(d)||i.set(d,[]),i.get(d).push(h)}function a(f,h,d,p,_,m,g,M,v=0,x=0,y=0){s.set(d,p,_),r.set(m,g,M),t.setFromEuler(n.set(v,x,y)),e.compose(s,t,r);const b=ph[f].clone().applyMatrix4(e);o(h,b)}function c(f,h,d,p,_,m,g,M=0,v=0){a("box",f,h,d,p,_,m,g,0,v,M)}function l(f,h,d,p,_=!0){const m=new D(...h),g=new D(...d),M=g.clone().sub(m),v=M.length();s.copy(m).add(g).multiplyScalar(.5),r.set(p,v,p),t.setFromUnitVectors(J2,M.normalize()),e.compose(s,t,r);const x=ph[_?"tapered":"tube"].clone().applyMatrix4(e);o(f,x)}function u(f){const h=new ot;h.name=f;let d=0;for(const[p,_]of i){const m=qi(_,!1);for(const M of _)M.dispose();if(!m)throw new Error(`Could not merge ${f} material batch ${d}`);m.computeBoundingBox(),m.computeBoundingSphere();const g=new Ye(m,p);g.name=`${f}-batch-${d++}`,g.castShadow=!0,g.receiveShadow=!0,h.add(g)}return h}return{shape:a,box:c,branch:l,finish:u}}function np(i,e){return((Number.isFinite(Number(i))?Math.trunc(Number(i)):0)%e+e)%e}function ny(i){let e=(i+1)*747796405>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}const Lc=[{name:"turquoise-terraces",wall:"#8dc7bb",accent:"#258479",roof:"#65958d",width:4.15,depth:7.9,floors:[4,3,5]},{name:"terracotta-workshop",wall:"#d38868",accent:"#9a503d",roof:"#775959",width:4.4,depth:9,floors:[3,4,3]},{name:"saffron-corner-shops",wall:"#efc183",accent:"#b66449",roof:"#a58865",width:4.2,depth:8.7,floors:[3,4,3]},{name:"lilac-gabled-houses",wall:"#c7aaac",accent:"#53758b",roof:"#3d506a",width:3.8,depth:7.25,floors:[3,3,4]},{name:"leaf-market-arcade",wall:"#a4bda0",accent:"#567544",roof:"#829465",width:4.6,depth:9.5,floors:[3,3,4]},{name:"blue-stepped-hotel",wall:"#7196ab",accent:"#35577e",roof:"#536d8e",width:4.35,depth:8.35,floors:[4,5,4]}];function iy(i){const e=i%Lc.length,t=Math.floor(i/Lc.length),n=Lc[e],s=n.floors[t],r=n.width+t*.22,o=n.depth+t*.25,a=1.9,c=s*a+.45,l=-r/2,u=o/2,f=En(n.wall),h=En("#f5e7cf"),d=En("#414e55"),p=En("#254058",mh),_=En("#7095ac",mh),m=En("#f6cd91",ep),g=En(n.roof),M=En(n.accent),v=En("#d49e82"),x=tp(),y=x.box;y(f,0,c/2,0,r,c,o),y(h,0,.15,0,r+.12,.3,o+.12),y(h,l-.035,.6,0,.09,.14,o+.05),y(h,0,c-.1,0,r+.2,.2,o+.2);for(let P=1;P<s;P++)y(h,l-.025,P*a+.34,0,.075,.07,o+.06),y(h,0,P*a+.34,u+.025,r+.06,.07,.075);for(const P of[-u+.06,u-.06])y(h,l-.03,c/2,P,.1,c-.4,.15);function b(P,B,I=.92,O=.95,V=!1,j=!1){y(V?m:p,l-.035,P,B,.055,O,I),V||y(_,l-.066,P+O*.22,B,.025,O*.4,I*.92);for(const X of[-1,1])y(h,l-.075,P,B+X*(I/2+.035),.1,O+.14,.075),y(h,l-.075,P+X*(O/2+.035),B,.1,.075,I+.14);if(y(h,l-.085,P,B,.1,O,.038),y(h,l-.087,P-.03,B,.1,.038,I),y(h,l-.13,P-O/2-.09,B,.2,.09,I+.25),j)for(const X of[-1,1]){const ie=B+X*(I/2+.22);y(M,l-.065,P,ie,.065,O+.06,.28);for(let Te=0;Te<5;Te++)y(h,l-.105,P-O*.34+Te*O*.17,ie,.022,.025,.24)}}function A(P,B,I=.76,O=.9,V=!1){y(V?m:p,P,B,u+.035,I,O,.055);for(const j of[-1,1])y(h,P+j*(I/2+.035),B,u+.075,.075,O+.14,.1),y(h,P,B+j*(O/2+.035),u+.075,I+.14,.075,.1);y(h,P,B,u+.08,.038,O,.1)}function C(P,B,I,O){y(d,l-.13,P,B,.16,.35,I),y(M,l-.218,P,B,.025,.25,I-.14),O==="round"?x.shape("tube",h,l-.241,P,B-I*.24,.075,.03,.075,0,0,Math.PI/2):y(h,l-.24,P,B-I*.23,.03,.125,.14,Math.PI/6),y(h,l-.244,P+.034,B+I*.08,.03,.035,I*.37),y(h,l-.244,P-.037,B+I*.035,.03,.027,I*.24)}const S=En("#497d62"),E=En("#79a765"),T=En("#b56448"),N=En("#b78a54");for(let P=1;P<s;P++){const B=.44+P*a;if((i+P)%3!==1){const I=(P%2?1:-1)*r*.245;y(h,I,B,u+.29,1.8,.135,.65),y(d,I,B+.6,u+.56,1.71,.052,.05),y(M,I,B+.14,u+.56,1.71,.1,.05);for(let O=-3;O<=3;O++)y(d,I+O*.27,B+.36,u+.56,.033,.48,.033);for(const O of[-1,1])y(d,I+.84*O,B+.6,u+.29,.044,.05,.55);y(T,I+.31,B+.18,u+.34,.78,.24,.26);for(const O of[-1,0,1])y(O===0?E:S,I+.3+O*.24,B+.38,u+.35,.205,O===0?.41:.26,.21)}e%2===0&&(y(M,0,B+1.13,u+.21,r-.27,.09,.49),y(h,0,B+1.08,u+.47,r-.3,.07,.04))}for(const P of[-1,1])y(M,P*(r/2-.13),c*.5,u+.053,.19,c-.24,.12),y(h,P*(r/2-.28),c*.5,u+.064,.064,c-.31,.14);if(e===0||e===2||e===4){for(const P of[-1.25,1.25])for(const B of[u-.56,u-2.29])y(N,P,c+.87,B,.08,1.52,.08);for(let P=0;P<7;P++)y(M,0,c+1.65,u-.39-.34*P,2.86,.09,.19);y(S,0,c+.41,u-.64,2.25,.39,.46)}const F=[-o*.28,0,o*.28],k=e===2||e===4||e===5;for(let P=k?1:0;P<s;P++){const B=.98+P*a;e===5&&y(M,l-.025,B,0,.08,1.19,o-.65);for(let I=0;I<3;I++)P===0&&I===1||b(B,F[I],e===1?.83:e===5?1.58:.94,.93,(P+I+i)%4===0,e===1);for(const I of[-r*.25,r*.25])A(I,B,.94,1.02,(P+i+(I>0?1:0))%3===0)}if(e!==4&&e!==5){y(d,l-.04,.86,0,.06,1.62,.93),y(M,l-.081,.8,0,.04,1.42,.76),y(p,l-.11,1.08,0,.025,.7,.53);for(const P of[-.48,.48])y(h,l-.12,.87,P,.13,1.68,.1);y(h,l-.12,1.74,0,.15,.11,1.06),y(h,l-.2,.08,0,.43,.16,1.15),y(m,l-.14,.74,.26,.03,.11,.032)}if(e===0){for(let P=1;P<s;P++)for(const B of[F[0],F[2]]){const I=.45+P*a,O=l-.68;y(h,l-.35,I,B,.79,.13,1.4),y(d,O,I+.58,B,.06,.065,1.34),y(d,O,I+.15,B,.05,.045,1.34);for(let V=0;V<6;V++)y(d,O,I+.36,B-.6+V*.24,.04,.43,.035);for(const V of[-1,1])y(d,l-.36,I+.58,B+V*.65,.64,.055,.045),y(d,l-.36,I+.34,B+V*.65,.63,.045,.04),y(M,l-.31,I-.16,B+V*.48,.36,.055,.055,-.3);(P+i)%2===0&&y(M,l-.28,I+1.17,B,.6,.1,1.26,-.08)}y(g,0,c+.055,0,r+.22,.14,o+.22);for(const P of[-r/2,r/2])y(h,P,c+.31,0,.11,.5,o);for(const P of[-u,u])y(h,0,c+.31,P,r,.5,.11);x.shape("tube",M,r*.14,c+.97,-.9,.43,.88,.43),x.shape("cone",g,r*.14,c+1.5,-.9,.48,.28,.48);for(const P of[-.23,.23])y(d,r*.14+P,c+.34,-.9,.07,.47,.07)}else if(e===1){for(let P=0;P<Math.floor(c/.32);P++){const B=.27+P*.32;for(const I of[-u+.35,u-.35])y(v,l-.075,B,I+(P%2?.055:-.045),.12,.16,P%2?.6:.42)}for(let P=0;P<s;P++)y(M,l-.035,1.54+P*a,0,.09,.12,o-.5);y(g,0,c+.1,0,r+.33,.2,o+.33),y(h,0,c+.23,0,r+.2,.06,o+.2),y(f,r*.12,c+.54,-.95,1.28,.92,1.5),y(g,r*.12,c+1.03,-.95,1.4,.12,1.65),y(h,-.72,c+.38,1.7,.68,.48,.86);for(let P=0;P<4;P++)y(d,-.72,c+.27+P*.075,2.14,.51,.03,.035);for(const[P,B]of[[-u+.7,.3],[0,.68],[u-.7,.46]])y(v,l+.08,c+.17+B/2,P,.3,B,1.5),y(h,l+.08,c+.18+B,P,.37,.075,1.59);C(1.98,F[0],1.15,"round")}else if(e===2){y(M,l-.045,.93,0,.09,1.62,o-.42);for(const P of[F[0],F[2]]){y(p,l-.105,.94,P,.06,1.31,1.76);for(const B of[-1,1])y(h,l-.14,.94,P+B*.88,.09,1.45,.075);y(h,l-.15,.32,P,.11,.1,1.82),y(h,l-.15,.92,P,.09,.038,1.76),y(h,l-.15,.94,P,.1,1.32,.048);for(let B=0;B<7;B++){const I=P-.84+B*.28;y(B%2?h:M,l-.42,1.88,I,.8,.1,.28,.12),y(B%2?h:M,l-.81,1.75,I,.055,.22,.28)}y(d,l-.26,1.68,P-.8,.38,.055,.04,.42),y(d,l-.26,1.68,P+.8,.38,.055,.04,.42)}y(h,l-.05,2.17,0,.13,.27,o-.25),C(2.17,F[0],1.26,"round"),C(2.17,F[2],1.26,"angular"),y(M,0,.99,u+.045,r-.42,1.55,.09),y(p,0,1.04,u+.108,r-.77,1.18,.055);for(const P of[-r*.24,0,r*.24])y(h,P,1.04,u+.145,.075,1.26,.08);y(M,0,1.88,u+.37,r-.33,.11,.72,0),y(h,0,1.8,u+.71,r-.33,.23,.065),y(g,0,c+.08,0,r+.24,.18,o+.24);for(const P of[-r/2,r/2]){y(d,P,c+.68,0,.055,.055,o-.08);for(let B=-u+.15;B<=u;B+=.72)y(d,P,c+.4,B,.04,.56,.04)}for(const P of[-u,u]){y(d,0,c+.68,P,r,.055,.055);for(let B=-r/2+.15;B<r/2;B+=.7)y(d,B,c+.4,P,.04,.56,.04)}y(f,.2,c+.47,-1.9,1.16,.83,1.37),y(g,.2,c+.94,-1.9,1.28,.12,1.49)}else if(e===3){const B=(r+.42)/2,I=Math.atan2(1.32,B);x.shape("gable",f,0,c,0,r/2,1.32,o/2);for(const O of[-1,1])y(g,O*B/2,c+1.32/2+.035,0,Math.hypot(B,1.32),.15,o+.44,-O*I);y(M,0,c+1.32+.06,0,.13,.14,o+.52);for(const O of[-2.05,2.05]){const V=l+.42;y(h,V,c+.56,O,.69,.79,1.04),y(p,V-.36,c+.58,O,.05,.5,.74),y(h,V-.39,c+.58,O,.055,.5,.035),y(g,V-.02,c+1,O,.86,.1,1.18,.1)}A(0,c+.49,.53,.54,i%2===0),y(v,r*.2,c+1.16,-1.18,.45,1.2,.47),y(h,r*.2,c+1.82,-1.18,.59,.15,.61),y(d,r*.2,c+1.91,-1.18,.37,.05,.39),y(d,l-.18,c+.02,0,.1,.1,o+.34),y(d,l-.09,c/2,u-.29,.055,c-.05,.055),C(1.97,0,1.02,"angular")}else if(e===4){y(M,l-.035,1.05,0,.1,2.1,o-.32);for(const[P,B]of F.entries())x.shape("arch",h,l-.085,1.04,B,.15,1.98,1.82),x.shape("arch",P===1?p:m,l-.175,1.035,B,.08,1.66,1.51),y(d,l-.222,1.035,B,.055,1.56,.074),y(h,l-.23,.73,B,.08,.06,1.48),P!==1&&y(f,l-.25,.48,B,.13,.24,1.36);C(2.22,0,2.28,"round");for(const P of[-u+.58,u-.58])y(d,l-.35,2.52,P,.56,.065,.06),x.shape("tube",M,l-.58,2.27,P,.225,.11,.225,Math.PI/2),x.shape("tube",h,l-.58,2.27,P+.063,.153,.025,.153,Math.PI/2);y(g,0,c+.07,0,r+.31,.15,o+.26),y(f,r*.06,c+.66,u-1.1,r*.81,1.32,2.11),y(h,r*.06,c+1.34,u-1.1,r*.87,.15,2.3),y(g,r*.06,c+1.45,u-1.1,r*.72,.09,2.05);for(const P of[-r*.15,r*.27])y(M,P,c+.28,-u+.99,.62,.42,1.28),x.shape("leaf",f,P,c+.56,-u+.99,.34,.35,.67)}else{y(M,l-.035,1.06,0,.1,2.12,o-.42),y(p,l-.102,.97,0,.076,1.74,o-.74),y(_,l-.145,1.48,0,.06,.58,o-.89);for(const P of[-u+.39,-1.4,-.62,.62,1.4,u-.39])y(h,l-.184,.96,P,.1,1.87,.065);y(d,l-.42,1.84,0,.78,.11,3.33),y(h,l-.81,1.84,0,.075,.19,3.35);for(const P of[-1.46,1.46])y(h,l-.765,.925,P,.08,1.85,.08);C(2.18,0,2.53,"angular"),y(g,0,c+.1,0,r+.16,.21,o+.2),y(f,.1,c+.69,-.61,r-.78,1.14,o-2),y(p,l+.436,c+.69,-.61,.06,.71,o-2.39);for(const P of[-1.96,-.61,.74])y(h,l+.403,c+.69,P,.07,.75,.075);y(h,.1,c+1.28,-.61,r-.55,.12,o-1.81),y(g,r*.23,c+1.66,-1.3,r*.39,.76,2),y(h,r*.23,c+2.07,-1.3,r*.43,.095,2.14),x.branch(d,[r*.23,c+2.08,-1.3],[r*.23,c+2.8,-1.3],.027,!1),y(h,r*.23,c+2.56,-1.3,.065,.055,.49)}if(e<4&&e!==1){const P=s>3?3.73:2.08;y(h,l-.18,P,-1.22,.32,.34,.58);for(let B=0;B<3;B++)y(d,l-.355,P-.09+B*.09,-1.22,.03,.025,.46);y(d,l-.16,P-.28,-1.43,.25,.055,.04),y(d,l-.16,P-.28,-1.01,.25,.055,.04)}const z=x.finish(n.name);return z.userData={decorative:!0,variant:e,width:r,depth:o,facadeHeight:c},z}function gh(i,e){const t=np(i,16);Cc.has(t)||Cc.set(t,iy(t));const n=Cc.get(t).clone(),s=e<0?-1:1;return n.position.set(s*(8.2+n.userData.width/2),0,-3),n.scale.x=s,n}function sy(i){const e=i%3,t=ny(i+41),n=tp(),s=qo("#947b63",.94),r=[qo("#628d70",.95,0,!0),qo("#7aab81",.95,0,!0),qo("#98bc8d",.95,0,!0)],o=(t()-.5)*.13,a=(t()-.5)*.12,c=e===1?2.95:e===2?3.48:2.48;n.branch(s,[0,.015,0],[o*.5,1.25,a*.5],.145),n.branch(s,[o*.5,1.25,a*.5],[o,c,a],.105);for(let f=0;f<5;f++){const h=f*Math.PI*2/5+t()*.23;n.branch(s,[0,.28,0],[Math.cos(h)*.38,.04,Math.sin(h)*.38],.07)}if(e===0){const f=2.78+t()*.16;n.shape("leaf",r[0],o,f-.15,a,.82,.76,.83);for(let h=0;h<5;h++){const d=h*Math.PI*2/5+.24,p=.47+t()*.1,_=o+Math.cos(d)*p,m=a+Math.sin(d)*p,g=f-.14+t()*.38;n.branch(s,[o*.6,1.6+h*.11,a*.6],[_,g-.16,m],.065),n.shape("leaf",r[h%2],_,g,m,.5+t()*.07,.52+t()*.1,.49+t()*.07,0,d,.1),n.shape("leaf",r[2],_*.73,g+.44,m*.73,.44,.49+t()*.1,.45,0,d+.1,-.1)}n.shape("leaf",r[1],o-.08,f+.67,a+.06,.55,.56,.5)}else if(e===1){for(let f=0;f<4;f++){const h=1.86+f*.48,d=.3-f*.035,p=f*1.62+.22;for(const _ of[-1,1]){const m=o+Math.cos(p)*d*_,g=a+Math.sin(p)*d*_;n.branch(s,[o*.7,h-.42,a*.7],[m,h,g],.052),n.shape("leaf",r[(f+(_>0?1:0))%3],m,h+.27,g,.47-f*.035,.7-f*.025,.49-f*.04,.08,p,-.09)}}n.shape("leaf",r[2],o,3.84,a,.39,.54,.4)}else for(let f=0;f<5;f++){const h=1.83+f*.44,d=1.02-f*.16,p=o+Math.sin(f*1.7)*.06,_=a+Math.cos(f*1.9)*.045;if(n.shape("cone",r[f%3],p,h,_,d,1.3-f*.055,d*.92,(t()-.5)*.08,f*.31,(t()-.5)*.06),f<3){const m=f*2.1;n.branch(s,[o,h-.47,a],[p+Math.cos(m)*d*.75,h-.29,_+Math.sin(m)*d*.75],.057)}}const l=["layered-broadleaf","upright-leafy-tree","tiered-conifer"],u=n.finish(l[e]);return u.userData={decorative:!0,treeType:e,seed:i},u}function ry(i=0){const e=np(i,24);return Pc.has(e)||Pc.set(e,sy(e)),Pc.get(e).clone()}const Ic=new Map,oy=new Jt(1,1,1),ay=new Bn(1,1,1,10),Pu=new Bn(1,1,1,8,1,!1,Math.PI/8),Er=Pu.getAttribute("position"),_h=i=>Math.sign(i)*(Math.abs(i)>.8?1:Math.abs(i)>.1?.68:0);for(let i=0;i<Er.count;i++)Er.setX(i,_h(Er.getX(i))),Er.setZ(i,_h(Er.getZ(i)));Pu.computeVertexNormals();const Yo=i=>new Nt({vertexColors:!0,...i}),Yl={masonry:Yo({roughness:.82}),glass:Yo({roughness:.27,metalness:.2,envMapIntensity:.85}),metal:Yo({roughness:.48,metalness:.28}),lit:Yo({roughness:.48,emissive:"#e3ab69",emissiveIntensity:.18})},bi=(i,e="masonry")=>({color:new He(i),material:Yl[e]});function cy(){const i=new Map,e=new it,t=new D,n=new D,s=new kn,r=new pn;function o(f,h,d,p,_,m,g,M,v=0){t.set(d,p,_),n.set(m,g,M),s.setFromEuler(r.set(0,0,v)),e.compose(t,s,n);const x=f.clone().applyMatrix4(e),y=new Float32Array(x.attributes.position.count*3);for(let A=0;A<y.length;A+=3)h.color.toArray(y,A);x.setAttribute("color",new Yt(y,3));const{material:b}=h;i.has(b)||i.set(b,[]),i.get(b).push(x)}function a(f,h,d,p,_,m,g,M=0){o(oy,f,h,d,p,_,m,g,M)}function c(f,h,d,p,_,m){o(ay,f,h,d,p,_,m,_)}function l(f,h,d,p,_,m,g){o(Pu,f,h,d,p,_/2,m,g/2)}function u(f){const h=new ot;h.name=f;let d=0;for(const[p,_]of i){const m=qi(_,!1);for(const M of _)M.dispose();if(!m)throw new Error(`Cannot merge ${f}`);m.computeBoundingBox(),m.computeBoundingSphere();const g=new Ye(m,p);g.name=`${f}-batch-${d++}`,g.castShadow=p!==Yl.glass&&p!==Yl.lit,g.receiveShadow=!0,h.add(g)}return h}return{box:a,cylinder:c,beveled:l,finish:u}}function ly(i){return((Number.isFinite(Number(i))?Math.trunc(Number(i)):0)%6+6)%6}const uy=["setback-apartment-tower","curtain-grid-tower","slender-service-tower","split-wing-residences","chamfered-crown-tower","cantilever-terrace-tower"],fy=[["#e3a67e","#d8bb94","#356475","#f2ead1","#9d573e","#34666d"],["#78a7b7","#a6d4c8","#286589","#def0db","#4c7380","#476a87"],["#bc806b","#deaf87","#43566a","#f5e1c4","#843f3a","#625d62"],["#d5ba79","#a5c3b4","#3f6869","#f7eca9","#687f62","#58756c"],["#6ba4ab","#a8bcc3","#316f8a","#d6e7d7","#396d82","#7792a1"],["#ad9db7","#b6c4ce","#426585","#f3dccc","#785976","#526181"]];function hy(i){const e=i%3,t=i>=3,n=4.55+e*.35+(t?.15:0),s=7.6+i%2*.4,r=-n/2,o=s/2,a=1.74,c=.24,l=[13,14,11][e]+(t?1:0),u=c+l*a,[f,h,d,p,_,m]=fy[i],g=bi(f),M=bi(h),v=bi(d,"glass"),x=bi(p),y=bi(_),b=bi(m,"metal"),A=bi("#f3cc86","lit"),C=bi("#58926a"),S=bi("#34607b","glass"),E=cy(),T=E.box;T(M,0,.12,0,n+.1,.24,s+.1),T(x,0,.35,0,n+.14,.13,s+.14);function N(I,O,V,j=.92,X=1.03,ie=!1){T(y,I-.027,O,V,.052,X+.17,j+.18),T(ie?A:v,I-.058,O,V,.024,X,j);for(const Te of[-1,1])T(x,I-.11,O,V+Te*(j/2+.026),.14,X+.13,.057),T(x,I-.11,O+Te*(X/2+.026),V,.14,.057,j+.12);T(b,I-.085,O,V,.075,X,.039),T(x,I-.14,O-X/2-.078,V,.22,.082,j+.19)}function F(I,O,V,j=.91,X=!1){T(y,O,V,I+.027,j+.16,1.17,.052),T(X?A:v,O,V,I+.057,j,1.03,.024);for(const ie of[-1,1])T(x,O+ie*(j/2+.025),V,I+.11,.052,1.13,.14),T(x,O,V+ie*.54,I+.11,j+.11,.057,.14);T(b,O,V,I+.085,.038,1.03,.075)}function k(I,O=0){T(y,I-.035,.98,O,.06,1.46,.99),T(v,I-.078,1.12,O,.035,1.14,.78);for(const V of[-1,1])T(x,I-.095,1.02,O+V*.5,.1,1.57,.075);T(x,I-.095,1.85,O,.14,.13,1.14),T(x,I-.25,1.91,O,.46,.07,1.35),T(x,I-.15,.18,O,.32,.12,1.15)}function z(I,O,V,j=1.2,X=1.6){T(M,I,O+.53,V,j,1.06,X),T(b,I,O+1.11,V,j+.16,.1,X+.16),T(y,I-j/2-.014,O+.48,V,.028,.7,.43);for(let ie=0;ie<4;ie++)T(x,I,O+.38+ie*.14,V+X/2+.018,j*.72,.045,.036)}function P(I,O,V,j){T(y,I,O+.17,V,.44,.34,j),T(C,I,O+.36,V,.35,.12,j-.08);for(const X of[-.32,.26])E.cylinder(C,I,O+.5,V+X*j,.15,.3)}if(i===3){const I=c+2*a,O=.31,V=n*.53;T(M,0,(c+I)/2,0,n,I-c,s),T(x,0,I+.05,0,n+.26,.17,s+.22),T(y,O,(I+u)/2,0,V,u-I,s*.29);for(let X=I+.88;X<u;X+=a)T(v,O-V/2-.033,X,0,.061,1.06,.74);const j=[{x:0,z:-s*.28,w:n,d:s*.44,finish:u-a},{x:.26,z:s*.29,w:n-.52,d:s*.42,finish:u}];for(const X of j){const ie=X.x-X.w/2;T(g,X.x,(I+X.finish)/2,X.z,X.w,X.finish-I,X.d),T(x,X.x,X.finish+.09,X.z,X.w+.17,.18,X.d+.18);for(let Te=I+.88,we=2;Te<X.finish;Te+=a,we++)N(ie,Te,X.z-X.d*.24,1.02,1.05,we%6===2),N(ie,Te,X.z+X.d*.24,1.02,1.05,we%8===4),we%3===1&&(T(x,ie-.24,Te-.56,X.z,.48,.12,X.d-.15),T(b,ie-.46,Te-.29,X.z,.044,.42,X.d-.2));P(ie+.42,X.finish+.19,X.z-X.d*.22,1.16),z(X.x+.6,X.finish+.18,X.z+.42,1.18,1.29)}k(r,.8);for(const X of[-2.15,-.75,2.4])T(v,r-.036,1.58,X,.058,2.36,1.12),T(x,r-.11,1.58,X-.61,.17,2.44,.09),T(x,r-.11,1.58,X+.61,.17,2.44,.09);E.cylinder(b,.31,u+.53,.05,.4,.77),E.cylinder(x,.31,u+.94,.05,.44,.08)}else if(i===4){const I=c+a;E.beveled(M,0,(c+I)/2,0,n,a,s),E.beveled(g,0,(I+u)/2,0,n,u-I,s);for(let O=1;O<l;O++){const V=c+O*a;E.beveled(O%4===0?b:y,0,V+.1,0,n+.11,.21,s+.11),E.beveled(O%3===0?S:v,0,V+.93,0,n+.04,1.43,s+.04);for(const X of[-.29,-.15,0,.15,.29])T(x,r-.063,V+.95,X*s,.11,1.45,.068);for(const X of[-.3,-.1,.1,.3])T(x,X*n,V+.95,o+.065,.068,1.45,.11);[1,5,9,12].includes(O)&&T(A,r-.031,V+.91,s*.073,.022,1.29,s*.11)}k(r),E.beveled(b,0,u+.11,0,n+.18,.22,s+.18),E.beveled(M,.08,u+.42,-.27,n-.49,.46,s-.63),E.beveled(v,.22,u+.91,-.46,n-1.05,.66,s-1.63),E.beveled(x,.22,u+1.32,-.46,n-.84,.16,s-1.45),E.cylinder(b,.5,u+1.76,-.46,.08,.77),E.cylinder(A,.5,u+2.16,-.46,.11,.1)}else if(i===5){const I=c+6*a,O=I+1.18,V=(u-O)/(l-6),j=.18,X=.48,ie=n-.46,Te=s-1.42,we=j-ie/2,Z=o-.16;T(M,0,(c+I)/2,-.16,n,I-c,s-.32),T(x,0,I+.1,0,n+.23,.2,s+.11),T(y,.47,I+.64,-.11,n*.57,1.18,s*.7),T(g,j,(O+u)/2,X,ie,u-O,Te);for(const Q of[-2.16,-.71,.71,2.16])T(b,r+.17,I+.64,Q,.13,1.21,.13,.24),P(r+.29,I+.2,Q,.79);for(let Q=0;Q<l;Q++){const _e=Q>=6,Ie=_e?O+(Q-5.5)*V:c+Q*a+.88,Ee=_e?we:r,tt=_e?X:-.16,yt=_e?Te:s-.32;for(const U of[-.34,-.114,.114,.34])!_e&&Q===0&&U===.114||N(Ee,Ie,tt+U*yt,.95,_e?.84:1.05,(Q+Math.round(U*10))%8===0);T(y,Ee-.028,Ie-.64,tt,.062,.11,yt),Q%2===0&&F(_e?X+Te/2:Z,.57,Ie,1.19)}k(r,.71),T(x,j,u+.07,X,ie+.19,.16,Te+.21),z(.79,u+.16,-.94,1.1,1.38);for(const Q of[-.96,1.03])for(const _e of[1.24,2.46])T(b,Q,u+.56,_e,.083,.87,.083);T(b,.035,u+1.09,1.85,2.49,.17,1.67,.11),P(-.95,u+.15,-.78,1.71)}else if(e===0){const V=l-8-3,j=[{start:0,count:8,x:0,z:0,w:n,d:s},{start:8,count:3,x:.16,z:-.08,w:n-.65,d:s-.72},{start:11,count:V,x:.24,z:-.1,w:n-1.25,d:s-1.2}];for(const X of j){const ie=c+X.start*a,Te=ie+X.count*a,we=X.x-X.w/2,Z=X.z+X.d/2;T(g,X.x,(ie+Te)/2,X.z,X.w,Te-ie,X.d),T(x,X.x,Te+.025,X.z,X.w+.16,.14,X.d+.16);for(let Q=0;Q<X.count;Q++){const _e=ie+Q*a+.88,Ie=X.start===0?[-2.55,-.9,.9,2.55]:[-1.75,0,1.75];for(let Ee=0;Ee<Ie.length;Ee++)X.start===0&&Q===0&&(Ee===1||Ee===2)||N(we,_e,Ie[Ee]+X.z,.91,1.02,(Q+Ee+i)%9===0);for(const Ee of[-1,1])F(Z,X.x+Ee*X.w*.25,_e,.84);Q>0&&(T(x,we-.025,ie+Q*a,X.z,.055,.075,X.d),T(x,X.x,ie+Q*a,Z+.025,X.w,.075,.055))}if(X.start<11){T(y,we-.015,Te+.23,X.z,.075,.35,X.d-.1),T(y,X.x,Te+.23,Z,X.w-.1,.35,.075);for(const Q of[-X.d*.31,X.d*.31])P(we+.28,Te+.11,X.z+Q,1.18)}}for(const X of[2,5])for(const ie of[-2.55,2.55]){const Te=c+X*a+.31;T(x,r-.32,Te,ie,.72,.12,1.25),T(b,r-.63,Te+.5,ie,.045,.045,1.18);for(let we=0;we<5;we++)T(b,r-.63,Te+.27,ie-.53+we*.265,.033,.45,.033);for(const we of[-1,1])T(b,r-.32,Te+.5,ie+we*.56,.64,.045,.04)}k(r),z(.18,u+.1,-.8,1,1.4),E.cylinder(b,.3,u+.67,1.2,.29,.92),E.cylinder(x,.3,u+1.15,1.2,.32,.055)}else if(e===1){T(g,0,(c+u)/2,0,n,u-c,s),T(v,r-.018,(c+u)/2,0,.04,u-c-.12,s-.18),T(v,0,(c+u)/2,o+.018,n-.18,u-c-.12,.04);const I=6,O=(s-.2)/I;for(let V=0;V<=I;V++){const j=-o+.1+O*V;T(x,r-.055,u/2,j,.075,u-.16,.065)}for(let V=0;V<=4;V++){const j=-n/2+.1+(n-.2)*V/4;T(x,j,u/2,o+.055,.065,u-.16,.075)}for(let V=0;V<=l;V++){const j=c+V*a;if(T(x,r-.053,j,0,.075,V%4===0?.13:.055,s-.11),T(x,0,j,o+.053,n-.11,V%4===0?.13:.055,.075),V<l)for(let X=0;X<I;X++){if((V*3+X+i)%11!==0)continue;const ie=-o+.1+O*(X+.5);T(A,r-.043,j+.85,ie,.012,1.54,O-.1)}}T(M,n*.32,u/2,o+.025,.23,u-.25,.085),k(r),T(b,0,u+.11,0,n+.18,.18,s+.18),T(x,0,u+.32,-.25,n-.5,.35,s-.65);for(const V of[-1.8,1.4]){T(b,.14,u+.69,V,1.3,.4,1.04);for(let j=0;j<4;j++)T(x,.14,u+.56+j*.075,V+.53,1.08,.026,.03)}}else{const I=c+a*2,O=n-1.05,V=s-.55,j=.2,X=-.1,ie=j-O/2,Te=X+V/2;T(M,0,(c+I)/2,0,n,I-c,s),T(x,0,I+.04,0,n+.18,.14,s+.18),T(g,j,(I+u)/2,X,O,u-I,V),T(y,ie-.02,(I+u)/2,-2.15,.07,u-I,.4);for(let we=0;we<l;we++){const Z=we>=2,Q=Z?ie:r,_e=Z?Te:o,Ie=c+we*a+.86;for(const Ee of[-.75,.78,2.28])!Z&&we===0&&Ee===.78||N(Q,Ie,Ee,.79,1,(we+Math.round(Ee*3)+i)%10===0);for(const Ee of[j-.94,j+.94])F(_e,Ee,Ie,.78);we>0&&(T(x,Q-.02,c+we*a,Z?X:0,.055,.065,Z?V:s),T(x,Z?j:0,c+we*a,_e+.02,Z?O:n,.065,.055))}k(r,.78),T(b,j,u+.09,X,O+.18,.16,V+.18),z(j+.3,u+.16,-.6,1.18,2),T(y,j+.3,u+1.47,-.6,.88,.42,1.52),T(b,j+.3,u+2.16,-.6,.08,1.08,.08),T(x,j+.3,u+2.53,-.6,.38,.085,.14),T(b,j-.93,u+.43,1.65,.65,.56,.9);for(let we=0;we<3;we++)T(x,j-.93,u+.28+we*.12,2.12,.5,.025,.04)}const B=E.finish(uy[i]);return B.userData={decorative:!0,highRise:!0,variant:e,width:n,depth:s,floors:l,facadeX:8.2},B}function dy(i,e){const t=ly(i);Ic.has(t)||Ic.set(t,hy(t));const n=Ic.get(t).clone(),s=e<0?-1:1;return n.position.set(s*(8.2+n.userData.width/2),0,-3),n.scale.x=s,n}const ts=270,xh=1.1,jo=[[0,3,2],[1,0,3],[2,1,0]],Gs=[-1,1],py=new Map([["4,1",4],["7,-1",1],["10,1",5],["13,-1",3],["16,1",2],["18,-1",0]]),my=new Jt(1,1,1).toNonIndexed(),Dc=new Bn(.84,1,1,10).toNonIndexed(),vh=new Aa(1,0),gy=new Nt({vertexColors:!0,roughness:.82});function yh(i){const t=new Uint8Array(16384),n=i?[196,181,158]:[137,129,117];let s=2659;for(let o=0;o<64;o++)for(let a=0;a<64;a++){s=Math.imul(s,1664525)+1013904223>>>0;const c=((s>>>24)-128)*(i?.035:.1),l=o>>5,u=(a+l*16)%32,f=i&&(o%32===0||u===0),h=i?(l+Math.floor((a+l*16)/32))%2===0?4:-4:0,d=f?-22:c+h,p=(o*64+a)*4;t[p]=n[0]+d,t[p+1]=n[1]+d,t[p+2]=n[2]+d,t[p+3]=255}const r=new Xi(t,64,64);return r.colorSpace=Ft,r.wrapS=r.wrapT=ei,r.generateMipmaps=!0,r.minFilter=An,r.magFilter=nn,r.repeat.set(i?1:6,i?104:156),r.anisotropy=4,r.needsUpdate=!0,r}function _y(i){const e=[],t=new He,n=(a,c,l,u,f,h,d,p)=>{const _=a.clone().scale(h,d,p).translate(l,u+.205,f);t.set(c);const m=new Float32Array(_.attributes.position.count*3);for(let g=0;g<m.length;g+=3)m[g]=t.r,m[g+1]=t.g,m[g+2]=t.b;_.setAttribute("color",new Yt(m,3)),e.push(_)},s=(...a)=>n(my,...a);for(const a of Gs){if(i%2===0){const l=a*5.85,u="#315261",f="#b89056";n(Dc,u,l,2.83,1,.064,5.66,.064),n(Dc,u,l,.15,1,.16,.3,.16),n(Dc,f,l,.36,1,.084,.065,.084),s(u,l-a*.34,5.6,1,.8,.095,.1),s(u,l-a*.72,5.53,1,.42,.13,.29),s("#ffebae",l-a*.72,5.448,1,.34,.045,.24)}const c=a*6.83;if(i%3!==1){s("#7c6957",c,.025,3,1.32,.05,1.34);for(const u of Gs)s("#b1a08b",c+u*.66,.07,3,.1,.12,1.4),s("#b1a08b",c,.07,3+u*.65,1.3,.12,.1);const l=["#ffc65e","#f07276","#e9b6f6","#fff0c4"];for(let u=0;u<6;u++){const f=u*Math.PI/3+i*.09,h=c+Math.cos(f)*.51,d=3+Math.sin(f)*.51;n(vh,"#5c8c55",h,.13,d,.16,.11,.16),n(vh,l[(i+u)%l.length],h,.24+u%2*.06,d,.085,.07,.085)}}if(i%4===1){const l=a*6.32;s("#2d5263",l,1.24,2.25,.09,2.48,.9),s("#287b91",l,2.46,2.25,.16,.14,1.01),s("#dbece5",l+a*.055,1.35,2.25,.025,1.72,.7),s("#d67459",l-a*.055,1.88,2.25,.025,.24,.7),s("#dbece5",l-a*.059,1.13,2.25,.025,1.25,.7);for(let u=0;u<3;u++)s(["#4886a7","#d7a848","#458974"][u],l-a*.076,1.46-u*.26,2.25,.018,.085,.47+u*.035)}if(i%4===2||i%4===3){const l=a*6.93,u=i%4===2?.8:-.6;for(const f of Gs)s("#354c51",l,.24,u+f*.61,.38,.48,.075),s("#354c51",l+a*.19,.56,u+f*.61,.068,.58,.075);for(let f=0;f<4;f++){const h=f%2?"#be805b":"#a76448";s(h,l-.18+f*.116,.47,u,.103,.055,1.55),s(h,l+a*.21,.57+f*.073,u,.047,.062,1.55)}}}const r=qi(e);for(const a of e)a.dispose();r.computeBoundingSphere();const o=new Ye(r,gy);return o.name="street-furniture",o.castShadow=!0,o.receiveShadow=!0,o}function xy(i){const e=new ot;i.add(e),ft(i,"#899d7e",0,-.23,-130,600,.3,600).castShadow=!1;const t=yh(!1),n=yh(!0),s=ft(e,"#ffffff",0,-.025,-105,9.8,.16,ts);s.material=new Nt({map:t,roughness:.98}),s.castShadow=!1;const r=new Nt({map:n,roughness:.86});for(const M of Gs){const v=ft(e,"#ffffff",M*6.25,.08,-105,2.68,.25,ts);v.material=r,v.castShadow=!1,ft(e,"#ded2bb",M*4.88,.155,-105,.2,.22,ts).castShadow=!1,ft(e,"#eee1c7",M*5,.215,-105,.13,.05,ts).castShadow=!1}for(const M of[-2.6,0,2.6])for(const v of[-.65,.65]){const x=ft(e,"#667785",M+v,.12,-105,.105,.15,ts);x.material=Vi("#667785",.33,.54)}for(const[M,v]of[-2.6,0,2.6].entries()){const x=ft(e,"#617b8b",v,18.1,-105,.03,.03,270);x.name=`overhead-wire-${M}`,x.castShadow=!1,x.receiveShadow=!1}const o=237+jo.length-1,a=new us(new Jt(1.86,.105,.19),Vi("#ffffff",.92),o*3),c=["#706361","#7c706d","#746762","#81736a"].map(M=>new He(M));a.receiveShadow=!0,e.add(a);const l=new Dt;let u=0;for(let M=0;M<o;M++)for(const[v,x]of[-2.6,0,2.6].entries()){l.position.set(x,.035,20-M*xh),l.updateMatrix(),a.setMatrixAt(u,l.matrix);const y=jo[M%jo.length][v];a.setColorAt(u++,c[y])}const f=[],h=[];let d=0;for(let M=0;M<20;M++){const v=new ot;v.position.z=22-M*13,i.add(v),f.push(v),v.add(_y(M));for(const x of Gs){const y=py.get(`${M},${x}`),b=M+(x<0?3:0),A=y===void 0?gh(b,x):dy(y,x);if(A.position.x+=x*(b%3)*.28,A.scale.y=y===void 0?1.04+b%4*.09:.85,v.add(A),y===void 0&&b%2===0){const S=gh(b+7,x);S.position.x+=x*8.5,S.position.z+=5,S.scale.set(1.22,1.48,1.24),v.add(S)}const C=x*6.8;if(M%3!==1){const S=ry(M+(x<0?5:0));S.position.set(C,.23,3),v.add(S),h.push(S)}}if(M===5||M===11){for(const b of Gs)ft(v,"#606d79",b*5.3,18.5/2,0,.2,18.5,.25);const y=ft(v,"#606d79",0,18.5,0,10.8,.2,.25);y.name="overhead-gantry";for(const b of[-2.6,0,2.6]){const A=ft(v,"#748fa0",b,18.3,0,.035,.4,.035);A.name="overhead-hanger"}}}const p=["#768aa3","#819fb1","#89a8a0","#9d98b0","#b5a5a0"].map(M=>new He(M)),_=new us(new Jt(1,1,1),Vi("#ffffff",.92),44);let m=0;for(let M=0;M<22;M++){const v=M%2?1:-1,x=13+M*7%19,y=v*(19+M%5*6),b=-155-M%6*8,A=5+M%3*2,C=7+M%4*2,S=p[M%p.length],E=3+M%4*1.4;for(const[T,N,F,k,z,P]of[[y,x/2,b,A,x,C],[y+v*.5,x+E/2,b-.35,A*.63,E,C*.74]])l.position.set(T,N,F),l.scale.set(k,z,P),l.updateMatrix(),_.setMatrixAt(m,l.matrix),_.setColorAt(m++,S)}_.castShadow=!1,i.add(_),l.scale.set(1,1,1);function g(M,v=-1/0){d+=M,a.position.z=d%(xh*jo.length),t.offset.y=d/ts*t.repeat.y%1,n.offset.y=d/ts*n.repeat.y%1,f.forEach((x,y)=>{x.position.z=35-dt.euclideanModulo(13+y*13-d,260),x.visible=x.position.z>v+6}),h.forEach((x,y)=>{x.rotation.z=Math.sin(d*.035+y*1.7)*.014,x.rotation.x=Math.sin(d*.024+y)*.006})}return{update:g,track:e,reset(){d=0,g(0)}}}const ks="#54f5ff",zr="#ff66bf",Nc="#aa89ff",Mh="#ffbd72",jl=[ks,zr,Nc,ks,Mh,Nc,ks,zr,ks,zr,Mh,Nc],Uc=new Map,vy=new hi,yy=new Jt;function ip(i,e,t,n,s=!1){if(Uc.has(i))return Uc.get(i);const r=new zt({color:"#253459",toneMapped:!1});if(typeof document<"u"){const o=document.createElement("canvas");o.width=e,o.height=t,n(o.getContext("2d"),e,t);const a=new rr(o);a.colorSpace=Ft,a.anisotropy=4,r.map=a,r.color.set(16777215)}return s&&(r.transparent=!0,r.blending=ca,r.depthWrite=!1,r.opacity=.68),Uc.set(i,r),r}function My(i,e,t,n,s,r,o,a=0){const c=new Ye(vy,e);return c.position.set(t,n,s),c.rotation.y=a,c.scale.set(r,o,1),i.add(c),c}function by(i,e=!1){return ip("aura"+i+e,128,256,(t,n,s)=>{t.scale(1,2);const r=t.createRadialGradient(64,64,0,64,64,64);if(r.addColorStop(0,i+"ae"),r.addColorStop(.38,i+"54"),r.addColorStop(1,i+"00"),t.fillStyle=r,t.fillRect(0,0,128,128),e){t.globalCompositeOperation="destination-out";for(let o=0;o<125;o++)t.globalAlpha=.28+.22*Math.sin(o*71),t.fillRect(0,o*1.03,128,.68)}},!0)}function oa(i,e,t,n,s,r,o,a=!1){const c=My(i,by(e,a),t,n,s,r,o);return c.raycast=()=>{},a&&(c.rotation.x=-Math.PI/2),c}function Sy(i){return ip("facade"+i,512,1024,(e,t,n)=>{let s=i+307;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/2**32,o=jl[i],a=e.createLinearGradient(0,0,t,n);a.addColorStop(0,["#30315d","#282c50","#153253"][i%3]),a.addColorStop(.6,"#101733"),a.addColorStop(1,"#252249"),e.fillStyle=a,e.fillRect(0,0,t,n);const c=4+i%3,l=472/c;for(let h=0;h<8;h++){const d=16+109*h;e.fillStyle="#0c122d",e.fillRect(0,d+87,t,11),e.fillStyle="#374369",e.fillRect(0,d+86,t,2);for(let p=0;p<c;p++){const _=25+p*l,m=l-12,g=r()>.45;e.fillStyle="#080e22",e.fillRect(_-4,d-3,m+8,80);const M=g?["#ffcd93","#ffddb0","#81c1e7","#ffad85","#a2a3f2"][Math.floor(r()*5)]:"#233759",v=e.createLinearGradient(0,d,0,d+68);if(v.addColorStop(0,M),v.addColorStop(.68,M+"ab"),v.addColorStop(1,"#1a2544"),e.fillStyle=v,e.fillRect(_,d,m,70),g&&(e.fillStyle="#ffedcd",e.fillRect(_+m*.35,d+4,m*.35,3),e.fillStyle="#19193662",e.fillRect(_,d,m*(.13+.4*r()),70),e.fillStyle="#141732a9",e.fillRect(_+m*.28,d+46,m*.6,24),r()>.67))for(let x=0;x<5;x++)e.fillRect(_,d+x*5,m,2);if(e.fillStyle="#101430",e.fillRect(_+m*.53,d,4,70),e.fillRect(_,d+21,m,3),r()>.6){e.fillStyle="#495276",e.fillRect(_+4,d+56,29,20),e.fillStyle="#1a223f";for(let x=0;x<4;x++)e.fillRect(_+8,d+60+x*3,20,2)}}}e.fillStyle="#0b112c",e.fillRect(0,885,t,139);const u=e.createLinearGradient(0,907,0,1024);u.addColorStop(0,i%2?"#f7c78b":"#afcbea"),u.addColorStop(.47,i%2?"#935570":"#375176"),u.addColorStop(1,"#12213b");for(let h=0;h<8;h++){const d=12+h*62;e.fillStyle=u,e.fillRect(d,911,56,104),e.fillStyle="#f8dfae",e.fillRect(d+11,915,34,3),e.fillStyle="#171d38",h===3||h===4?e.fillRect(d+(h===3?47:6),955,3,27):(e.fillRect(d,949,56,4),e.fillRect(d+(h%2?7:36),913,6,102),e.fillRect(d+4,990,48,24))}e.fillStyle=o,e.fillRect(10,896,492,4);const f=e.createLinearGradient(0,0,t,0);f.addColorStop(0,o+"72"),f.addColorStop(.19,o+"00"),f.addColorStop(.86,o+"00"),f.addColorStop(1,o+"39"),e.fillStyle=f,e.fillRect(0,0,t,n)})}function Kl(i,e,t,n,s,r,o,a){const c=new Ye(yy,Sy(e));c.scale.set(r,o,a),c.position.set(t*(n+r/2),o/2,s),i.add(c)}function sp(i,e,t,n,s=!1){const r=t(n),o="#10172e",a="#364065";for(const c of[-1,1]){const l=(e*5+(c>0?3:8))%jl.length,u=jl[l],f=l%2?ks:zr,h=[20,31,17,24,34,21,26,19,31,18,24,28][l],d=(s?13.7:7.9)+l%3*.62,p=11.6,_=7+l%4,m=(v,x,y,b,A,C,S,E=0)=>r.box(v,c*x,y,b,A,C,S,c*E),g=h*109/1024;if(Kl(i,l,c,d,0,_,h,p),s)continue;Kl(i,(l+5)%12,c,19+l%3*3,3,11,37+e%5*5,13.4),m(o,d+_/2,h+.2,0,_+.44,.48,12),m(u,d+_/2,h+.07,5.99,_+.39,.105,.13),m(a,d+_*.6,h+1.5,-1,_*.6,2.58,6.4),m(o,d+_*.62,h+3,-1,_*.68,.4,7),m(a,d+_*.23,h+2.8,3,.15,5.6,.15),m(zr,d+_*.23,h+5.61,3,.26,.28,.26);for(const v of[-1,1])m(o,d,h/2,5.67*v,.38,h,.43),m(u,d-.205,h*.58,5.66*v,.08,h*.76,.095);for(let v=0;v<7;v++){const x=h*.8994140625-g*v,y=(v+l)%2?2.63:-2.63;if(l%3===1)m(a,d-.28,x,0,.65,.22,11.7),v%2===0&&m(u,d-.62,x,0,.055,.075,11.55);else{m(o,d-.46,x,y,.98,.19,5.45),m(a,d-.88,x+.32,y,.12,.68,5.41),m(v%3===0?u:"#7382ac",d-.9,x+.68,y,.17,.068,5.41);for(const b of[-1,1])m(o,d-.46,x+.27,y+b*2.65,.95,.53,.09)}l%4===0&&m(o,d+_*.48,x,5.89,_*.96,.28,.25)}const M=h*.14;m(o,d-.54,M,0,1.6,.4,12),m(u,d-1.36,M,0,.065,.115,11.95),m(o,d-.57,.33,0,1.6,.27,11.5);for(const v of[-1,1])m(a,d-.34,M*.5,v*1.52,.74,M,.21),m(u,d-.73,M*.53,v*1.53,.055,M*.82,.065),m(o,d+_*.5,h*.55,v*5.81,.38,h*.82,.2),l%2===0&&m(u,d+_*.5,h*.65,v*5.93,.082,h*.52,.07);if(m(a,d-1.03,M-.28,0,2.3,.17,3.54),m("#ffdb9a",d-2.15,M-.37,0,.07,.045,3.16),l%3===2)for(let v=1;v<=3;v++){const x=d+_*.38+v*.61;m(a,x,h+v*.86,0,_*.58,.87,8-v*1.2),m(f,x,h+v*.86+.4,0,_*.6,.052,8.2-v*1.2)}oa(i,u,c*(d-.32),M,5.64,2.6,4),oa(i,u,c*6.45,.293,1.4,3.6,8,!0),m(o,5.68,.57,-3.46,.55,.76,1.14),m(a,5.68,.96,-3.46,.59,.09,1.21),m(f,5.37,.76,-3.46,.06,.065,.84),m("#192446",5.22,.28,0,.49,.17,13.3);for(let v=0;v<4;v++)m(v===0?u:"#5374a2",5.23,.38,v*3.32-5,.18,.04,2.95);e%2===0&&(m(a,5.73,2.7,-4.76,.115,5,.15),m(a,5.3,5.15,-4.76,.97,.1,.14,-.27),m("#aafffc",4.69,5.27,-4.76,.67,.075,.38),oa(i,ks,c*4.71,5.2,-4.53,1.92,.96))}s||i.add(r.finish())}function Ey(i){const e=new ot;e.name="neon-skyline";for(let t=0;t<22;t++){const n=t%2?1:-1;Kl(e,t%12,n,5+t%6*8,-130-5*(t%8),8+t%3*4,26+t*17%39,11)}i.add(e)}const wt=160,rp=i=>5+Math.floor(Math.min(.999999,Math.max(0,i()))*6),Ty=(i=Math.random)=>({remaining:rp(i)});function wy(i,e,t,{random:n=Math.random,shieldSchedule:s,flatTokenLane:r,riceCarrier:o}={}){const a=[],c=[],l=[];function u(f,h){let d=0;for(const _ of e){if(_.lane!==f||_.type!=="train"&&_.type!=="stairs")continue;const m=_.offset-_.length/2,g=_.offset+_.length/2;h<m||h>g||(d=Math.max(d,_.type==="train"?_.roof:_.roof*(h-m)/_.length))}let p=d+.9;if(!d){const _=e.filter(M=>M.type==="train"&&M.lane===f),m=_.filter(M=>M.offset+M.length/2<h).sort((M,v)=>v.offset-M.offset)[0],g=_.filter(M=>M.offset-M.length/2>h).sort((M,v)=>M.offset-v.offset)[0];m&&g&&g.offset-g.length/2-(m.offset+m.length/2)<=12&&(p=Math.max(m.roof,g.roof)+2)}for(const _ of e)_.type==="barrier"&&_.lane===f&&h>_.offset&&h-_.offset<10&&(p=Math.max(p,(_.base??0)+2.2));return p}for(const[f,[h,d]]of t.entries()){for(let p=0;p<5;p++){const _=d+p*2.5;c.push({lane:h,offset:_,y:h===r?.9:u(h,_)})}if([2,6,11].includes((i*t.length+f)%12)){const p=d+16;a.push({lane:h,offset:p,y:u(h,p)})}}if(o){const f=a.find(d=>d.offset===75),h=o;if(f){const d=xa(h,i*wt,i*wt+f.offset);f.carrierId=h.trainId,f.carrierOffset=Tt-d.z,f.lane=h.lane,f.y=h.roof+.9}}if(s)for(const f of a){if(s.remaining--,s.remaining>0)continue;const h=[0,1,2].filter(d=>![...a,...c].some(p=>p.lane===d&&Math.abs(p.offset-f.offset)<12)&&!e.some(p=>p.lane===d&&(p.type==="oncoming"?Math.abs(xa(p,i*wt,i*wt+f.offset).z-Tt)<=p.length/2+12:["barrier","gate","drone","roller","cargo","shutter"].includes(p.type)&&Math.abs(p.offset-f.offset)<6)));if(h.sort((d,p)=>Math.abs(p-f.lane)-Math.abs(d-f.lane)),h.length){const d=h[0];l.push({lane:d,offset:f.offset,y:u(d,f.offset)}),s.remaining=rp(n)}}return{rice:a,tokens:c,shields:l}}const Ni=270,Fc=1.1,Tr=[[0,3,2],[1,0,3],[2,1,0]],Zn=[-1,1],Ay=new Jt(1,1,1).toNonIndexed(),bh=new Nt({vertexColors:!0,roughness:.82});function Sh(i){const t=new Uint8Array(16384),n=i?[36,46,73]:[29,37,56];let s=2659;for(let o=0;o<64;o++)for(let a=0;a<64;a++){s=Math.imul(s,1664525)+1013904223>>>0;const c=((s>>>24)-128)*(i?.055:.16),l=o>>5,u=(a+l*16)%32,f=i&&(o%32===0||u===0),h=i?(l+Math.floor((a+l*16)/32))%2===0?4:-4:0,d=f?-22:c+h,p=(o*64+a)*4;t[p]=n[0]+d,t[p+1]=n[1]+d,t[p+2]=n[2]+d,t[p+3]=255}const r=new Xi(t,64,64);return r.colorSpace=Ft,r.wrapS=r.wrapT=ei,r.generateMipmaps=!0,r.minFilter=An,r.magFilter=nn,r.repeat.set(i?1:6,i?104:156),r.anisotropy=4,r.needsUpdate=!0,r}const op=12,Eh=wt/op,Ma=16,li=new zt({vertexColors:!0,toneMapped:!1});function Rn(i=bh){const e=[],t=new He;return{box(n,s,r,o,a,c,l,u=0,f=0){const h=Ay.clone().scale(a,c,l).rotateZ(u).rotateX(f).translate(s,r,o);t.set(n);const d=new Float32Array(h.attributes.position.count*3);for(let p=0;p<d.length;p+=3)t.toArray(d,p);h.setAttribute("color",new Yt(d,3)),e.push(h)},finish(){const n=new Ye(qi(e),i);for(const s of e)s.dispose();return n.castShadow=n.receiveShadow=i===bh,n}}}function ap(i,e,t,n,s){if(typeof document>"u")return new ot;const r=document.createElement("canvas");r.width=768,r.height=208;const o=r.getContext("2d");o.fillStyle="#102d49",o.fillRect(0,0,768,208),o.fillStyle=n,o.fillRect(0,190,768,18),o.beginPath(),o.arc(97,94,66,0,Math.PI*2),o.fill(),o.fillStyle="#102d49",o.textAlign="center",o.font="bold 74px Arial",o.fillText(t,97,119),o.textAlign="left",o.fillStyle="#ffffff",o.font='bold 85px "Microsoft YaHei",sans-serif',o.fillText(i,198,109),o.fillStyle="#a1e6f5",o.font="bold 35px Arial",o.fillText(e,202,161),o.strokeStyle=n,o.lineWidth=17,o.beginPath(),o.moveTo(630,112),o.lineTo(681,59),o.lineTo(732,112),o.stroke();const a=new rr(r);return a.colorSpace=Ft,a.anisotropy=4,new Ye(new hi(s,s*208/768),new zt({map:a,toneMapped:!1}))}function Ry(i){const e=Rn(),t=Rn(li),n="#167b99",s="#162445",r="#506894",o="#ffad33";for(const d of Zn){const p=(_,m,g,M,v,x,y,b=0)=>e.box(_,d*m,g,M,v,x,y,d*b);p("#51677a",8,.62,0,6.25,1.15,16),p("#6276a0",8,1.23,0,6.4,.18,16),p(o,5.24,1.332,0,.36,.024,16),p(n,4.78,1.17,0,.06,.12,16);for(let _=0;_<16;_++)p(r,4.91,1.34,_-7.5,.16,.04,.58);p(r,7.94,7.55,0,7.4,.24,16,.075),p(n,4.27,7.29,0,.24,.47,16),p(o,4.13,7.21,0,.055,.1,16),p(s,9.64,7.29,0,.18,.66,16),p("#2c4875",10.62,2.1,0,.24,1.56,16),p(n,10.59,2.94,0,.32,.14,16);for(const _ of[-4,4]){p(s,7.76,4.28,_,.33,5.94,.4),p(n,7.76,1.83,_,.56,1,.63),p(o,7.76,2.37,_,.54,.11,.61),p(n,6.28,6.26,_,3.64,.24,.33,-.5),p(n,9.24,6.45,_,3.85,.24,.33,.58),t.box("#fff8cd",d*5.28,7.17,_,.24,.1,5.2),p(s,10.6,5.1,_,.14,4.75,.14);for(const m of[-1,1])p(s,8.78,1.58,_+m,.6,.55,.14);for(let m=0;m<3;m++)p("#dc7545",8.53+.22*m,1.89,_,.19,.1,2.74),p("#f29552",9.1,2.09+m*.18,_,.1,.15,2.74)}p("#24899b",9.87,2.73,0,.91,2.82,1.72),p("#123a53",9.39,3.12,0,.08,1.48,1.41);for(let _=0;_<3;_++)t.box(["#8decef","#ffb055","#ff8263"][_],d*9.33,3.57-_*.45,0,.08,.28,1.2);p(s,9.36,2.01,0,.17,.31,1)}for(const d of Zn)t.box("#77edff",d*4.13,7.38,0,.095,.075,16),t.box("#ff97d9",d*4.73,1.17,0,.05,.07,16),t.box("#73caff",d*10.35,2.99,0,.2,.1,16);const a=e.finish(),c=t.finish();for(let d=0;d<10;d++){const p=new ot;sp(p,d*3,Rn,li,!0),p.position.set(0,-2,-8-d*16),i.add(p)}const l=ap("白 鲸 站","WHALE BAY","01","#ffbf50",4.42),u=Rn();u.box(s,-1.32,1.05,0,.08,1.24,.11),u.box(s,1.32,1.14,0,.08,1.48,.11),u.box(s,0,0,0,4.56,1.29,.18);const f=u.finish();l.position.z=.105,f.add(l);const h=Cy();for(let d=0;d<wt/Ma;d++){const p=new ot;p.position.z=-(d+.5)*Ma,p.add(a.clone(),c.clone());for(const _ of Zn){const m=((d+(_>0?0:1))%3===1?h:f).clone();m.position.set(7.49*_,5.51,0),p.add(m)}i.add(p)}}function Cy(){const i=Rn(li);i.box("#244861",0,1.18,0,.11,1.15,.11);for(let t=0;t<12;t++){const n=t*Math.PI/6;i.box("#203859",.665*Math.cos(n),.665*Math.sin(n),.14,.14,.055,.04,n)}i.box("#203859",-.16,.1,.16,.45,.095,.06,-.54),i.box("#ed5d34",.23,.15,.18,.63,.06,.05,.58);const e=i.finish();for(const[t,n,s]of[[.93,"#164359",0],[.84,"#ffba45",.05],[.77,"#fffae2",.1]]){const r=new Ye(new Ta(t,32),new zt({color:n,toneMapped:!1}));r.position.z=s,e.add(r)}return e}function Py(i){const e=Rn(li),t=Rn(),n=6.55,s=6.25;function r(c,l,u,f,h,d){const p=Math.PI/16;for(let _=0;_<16;_++){const m=(_+.5)*p;c.box(u,l*Math.cos(m),s+l*Math.sin(m),f,d,2*(l+d/2)*Math.tan(p/2)+.005,h,m)}}r(e,n,"#172740",0,16,.38);for(const c of[-6,-2,2,6]){r(e,6.28,"#314663",c,.36,.25),r(e,6.14,"#435d78",c,.12,.08),c===-6&&r(e,6.08,"#80faff",c,.105,.055);for(const l of Zn)e.box("#344961",l*6.25,3.125,c,.34,6.25,.38),e.box("#b3f5ff",l*6.04,4.72,c,.12,1.37,.19),e.box("#ffb054",l*5.79,1.1,c,.08,.23,.28),e.box("#315876",l*3.99,10.99,c,1.5,.09,2.85,-l*.7),e.box("#528ba3",l*3.93,10.92,c,.81,.12,2.56,-l*.7),e.box("#ddffff",l*3.84,10.8,c,.49,.18,2.23,-l*.7)}for(const c of Zn){const l=(u,f,h,d,p,_,m)=>e.box(u,f*c,h,d,p,_,m);l("#223550",6.55,3.125,0,.38,6.25,16),l("#1a293e",6.08,.79,0,.52,1.58,16),l("#3c5772",5.98,1.59,0,.84,.14,16),l("#22788d",6.04,3.43,0,.08,.42,16),l("#68ecfc",5.96,3.6,0,.11,.055,16),l("#ff9946",5.95,2.04,0,.15,.12,16);for(let u=0;u<3;u++)l("#4f6375",6.01,5.78+u*.19,0,.22,.13,16);for(const u of[-4,4])for(let f=0;f<3;f++)for(const h of Zn)e.box("#a0f8ff",c*5.89,3.43+h*.31,u-f*1.15,.08,.16,.96,0,-h*.82)}const o=e.finish();for(let c=0;c<wt/Ma;c++){const l=o.clone();l.position.z=-(c+.5)*Ma,i.add(l)}for(const c of Zn){t.box("#253451",c*10.51,6.55,0,8.02,13.1,1.38),t.box("#264360",c*6.78,3.14,.5,1.37,6.28,1.15),t.box("#15bfcc",c*6.37,3.14,1.1,.21,6.28,.14);for(let l=0;l<24;l++){const u=(l+.5)*6.5/24,f=s+Math.sqrt(n**2-u**2);t.box("#253451",u*c,(13.1+f)/2,0,6.5/24+.002,13.1-f,1.38)}}r(t,6.8,"#264360",.5,1.15,1.4),r(t,6.37,"#15bfcc",1.1,.14,.21),t.box("#344e67",0,14,0,29,1.8,1.38),t.box("#f8b951",0,14.93,0,29,.18,1.58),t.box("#264360",0,15.16,0,29,.28,1.72);const a=ap("鲸湾隧道","BAY TUNNEL","02","#82f6fa",8.2);a.position.set(0,13.86,1.22),i.add(t.finish(),a)}function Ly(i,e){const t=Rn(li),n=Rn(li);for(const s of[0,-wt]){const r=s===0?1:-1;for(const o of Zn){for(let a=0;a<4;a++){const c=s+r*(1+2*a),l=.92-a*.2;t.box("#28305a",o*5.87,.24+l/2,c,1.8,l,2),t.box("#ffba6b",o*5.56,.26+l,c,1.07,.055,1.98)}for(let a=0;a<3;a++){const c=s+r*(1+5*a),l=o*(4.94+.24*a),u=6.4-a*.83;t.box("#112442",l,u/2,c,.22,u,.29),t.box("#78ebff",l,u/2,c+r*.17,.086,u,.05),t.box("#182d57",l+o*.69,u,c,1.6,.17,.31),t.box("#ff7cdf",l+o*.64,u-.11,c,1.44,.065,.19),oa(i,"#4be8ff",l,u/2,c+.22,.8,u*1.6)}}for(let o=0;o<3;o++){const a=s+r*(1.66+o*6.4),c=6.25+o*.47,l=6.14+o*.46;for(const f of Zn)n.box("#18213b",f*5.09,c/2,a,.36,c,.61),n.box("#3c597b",f*(5.09+l)/2,c,a,l-5.09+.4,.47,.61),n.box("#70faff",f*5.09,c/2,a+.33,.09,c,.04),n.box("#ff8f52",f*5.07,1.11,a+.35,.38,.5,.06);const u=Math.PI/20;for(let f=0;f<20;f++){const h=(f+.5)*u,d=l*Math.cos(h),p=c+l*Math.sin(h);n.box("#101d3b",d,p,a,.55,(l+.3)*u,.62,h),n.box(o===2?"#cc94ff":"#67f6ff",d,p,a+.337,.124,(l+.09)*u,.05,h)}}}i.add(t.finish()),e.add(n.finish())}function Iy(i){const e=i.children.find(l=>l.isDirectionalLight),t=i.children.find(l=>l.isHemisphereLight),n=i.fog,s={sun:e?.intensity,sky:t?.color.clone(),fog:n?.color.clone(),near:n?.near,far:n?.far,reflection:i.environmentIntensity},r=new He("#8adfff"),o=new He("#234477");let a,c;return l=>{const u=dt.smoothstep(l,-16,16)*(1-dt.smoothstep(l,wt-18,wt+16)),f=dt.smoothstep(l,wt-85,wt);a===u&&c===f||(a=u,c=f,e&&(e.intensity=s.sun*(1-.55*u)),t&&t.color.copy(s.sky).lerp(r,u),n?.isFog&&(n.color.copy(s.fog).lerp(o,u*(1-f)),n.near=dt.lerp(s.near,36,u),n.far=dt.lerp(s.far,152,u)),i.environmentIntensity=s.reflection*(1-.52*u))}}function Dy(i,e=Math.random,t=0){const n=u2(),s=new ot;i.add(s),ft(i,"#171b39",0,-.23,-130,600,.3,600).castShadow=!1;const r=Rn(li);for(const T of Zn)r.box("#497ea5",T*4.815,.274,-105,.082,.025,Ni);s.add(r.finish());const o=Sh(!1),a=Sh(!0),c=ft(s,"#ffffff",0,-.025,-105,9.8,.16,Ni);c.material=n.material({map:o,roughness:.62,metalness:.16,envMapIntensity:.19},1),n.attach(c),c.castShadow=!1;const l=n.material({map:a,roughness:.52,metalness:.22,envMapIntensity:.3},.74);for(const T of Zn){const N=ft(s,"#ffffff",T*6.25,.08,-105,2.68,.25,Ni);N.material=l,N.castShadow=!1,ft(s,"#354566",T*4.88,.155,-105,.2,.22,Ni).castShadow=!1,ft(s,"#6487a7",T*5,.215,-105,.13,.05,Ni).castShadow=!1}f2(s,n,Ni);for(const[T,N]of[-2.6,0,2.6].entries()){const F=ft(s,"#617b8b",N,18.1,-105,.03,.03,270);F.name=`overhead-wire-${T}`,F.castShadow=!1,F.receiveShadow=!1}const u=237+Tr.length-1,f=n.material({color:"#ffffff",roughness:.63,metalness:.32,envMapIntensity:.26},.4),h=new us(new Jt(1.86,.105,.19),f,u*3),d=["#232b3c","#30384a","#353d50","#3b4456"].map(T=>new He(T));h.receiveShadow=!0,i.add(h);const p=new Dt;let _=0;for(let T=0;T<u;T++)for(const[N,F]of[-2.6,0,2.6].entries()){p.position.set(F,.035,20-T*Fc),p.updateMatrix(),h.setMatrixAt(_,p.matrix);const k=Tr[T%Tr.length][N];h.setColorAt(_++,d[k])}h2(h,Rn,li),d2(h,Rn,li,Fc*Tr.length);const m=new ot,g=new ot,M=new ot;m.name="station",g.name="tunnel",M.name="street",i.add(m,g,M),Ry(m),Py(g);const v=Iy(i);Ly(m,g);for(const T of[m,g])T.traverse(N=>{N.isMesh&&N.layers.enable(Os)});for(const T of i.children)T.isLight&&T.layers.enable(Os);const x=[];let y=0;for(let T=0;T<20;T++){const N=new ot;sp(N,T,Rn,li),M.add(N),x.push(N)}Ey(i);let b,A;function C(T){m.visible=g.visible=!1,b={segment:T,group:e()<.5?m:g}}function S(){y=0,A=void 0;for(let T=x.length-1;T>0;T--){const N=Math.floor(e()*(T+1));[x[T],x[N]]=[x[N],x[T]]}C(1+Math.floor(e()*3)),E(0)}function E(T){for(y+=T;y>(b.segment+1)*wt+32;)C(b.segment+3+Math.floor(e()*3));const N=y-b.segment*wt;b.group.visible=N>-244,b.group.position.z=Tt+N,v(t&&y<18?y+wt:b.group===g?N:-1/0);const F=Math.floor((y-26)/Eh);F!==A&&(A=F,x.forEach((k,z)=>{const P=F+dt.euclideanModulo(z-F,x.length),B=Math.floor(P/op)===b.segment;k.visible=!B&&(!t||P>=0),k.position.z=Tt+3-(P+.5)*Eh;const I=P-F<10;k.traverse(O=>{O.isMesh&&(I?O.layers.enable(Os):O.layers.disable(Os))})})),M.position.z=y,h.position.z=(t+y)%(Fc*Tr.length),n.scroll(y),o.offset.y=y/Ni*o.repeat.y%1,a.offset.y=y/Ni*a.repeat.y%1}return S(),{update:E,reset:S,track:s,sleepers:h,passage:g.clone()}}const Th=[{body:"#e5eef2",band:"#4db0c6",roof:"#6191a1"},{body:"#f1e7e6",band:"#cb6978",roof:"#92777d"},{body:"#f0eadf",band:"#dba064",roof:"#a3947c"},{body:"#e5efe8",band:"#78a68c",roof:"#698b7d"},{body:"#eee8f3",band:"#9583b6",roof:"#857695"},{body:"#e6eaf1",band:"#6585ae",roof:"#6a7f9b"}];function Ny(i,e=0,t={}){const n=new ot;if(i==="train"||i==="oncoming"){const s=i==="oncoming",r=Th[(t.paint??e)%Th.length];ft(n,r.body,0,1.6,0,1.95,2.55,8),ft(n,r.band,0,1.05,0,1.97,.57,8.02),ft(n,"#b9d4db",0,2.92,0,1.83,.14,7.7),ft(n,"#244d65",0,2.15,4.018,1.51,.85,.04);for(const l of[-.995,.995])for(let u=-3;u<=3;u+=1.25)ft(n,"#326077",l,2.13,u,.025,.79,.85);for(const l of[-1,1]){const u=ql(n,s?"#fff5c6":"#fff2b8",l*.66,1.14,4.06,s?.19:.14,s?.13:.1,.025);s&&(u.material.emissive.set("#ffe5a1"),u.material.emissiveIntensity=1.5),ft(n,"#9ac0c7",l*.82,.36,0,.14,.18,7.1)}if(s){const l=ql(n,"#ef7369",0,2.76,4.05,.08,.045,.025);l.material.emissive.set("#ef493e"),l.material.emissiveIntensity=1.3}ft(n,"#3c5363",0,.43,4,1.05,.15,.11);const o=t.length??8,a=t.roof??3;n.scale.set(1,a/3,o/8);const c=ft(n,r.roof,0,2.96,0,1.72,.08,7.65);if(c.castShadow=!1,!s){for(const l of[-.76,.76])ft(n,"#fbe6a3",l,3.005,0,.05,.025,7.45).castShadow=!1;for(let l=-3.4;l<3.7;l+=.8)ft(n,"#b5d6dc",0,3.012,l,1.4,.012,.025).castShadow=!1}}else if(i==="stairs"){const s=t.length??10,r=t.roof??3,o=20;for(let a=0;a<o;a++){const c=s/o,l=r*(a+1)/o,u=s/2-c*(a+.5);ft(n,a%2?"#2786b8":"#359cd0",0,l/2,u,1.87,l,c),ft(n,"#fff1b6",0,l+.012,u+c/2-.035,1.86,.025,.07).castShadow=!1}for(const a of[-1,1]){for(let l=0;l<=4;l++){const u=l/4;ft(n,"#a6d5df",a*.99,r*u+.34,s/2-s*u,.06,.7,.06)}const c=ft(n,"#d7f9fa",a*.99,r/2+.69,0,.065,.065,Math.hypot(s,r));c.rotation.x=Math.atan2(r,s)}}else if(i==="barrier"){ft(n,"#e37568",0,.69,0,1.82,.91,.23);for(let s=-.68;s<.8;s+=.36){const r=ft(n,"#fff6db",s,.69,.127,.14,.91,.02);r.rotation.z=-.35}ft(n,"#3d5265",-.67,.25,0,.09,.5,.36),ft(n,"#3d5265",.67,.25,0,.09,.5,.36),ft(n,"#f8c063",0,1.19,0,1.95,.13,.33)}else{for(const s of[-1,1])ft(n,"#507b94",s*.94,1.55,0,.1,3.1,.16);ft(n,"#f0ad5c",0,2.35,0,1.99,.65,.23);for(let s=-.75;s<=.8;s+=.4){const r=ft(n,"#fff9df",s,2.35,.13,.17,.64,.02);r.rotation.z=.28}ft(n,"#507b94",0,2.95,0,2.1,.14,.18)}return n}const Oc=new Map;function Uy(){if(typeof document>"u"||typeof document.createElement!="function"){const o=new Xi(new Uint8Array([0,0,0,0]),1,1,vn);return o.needsUpdate=!0,o}const i=document.createElement("canvas");i.width=1024,i.height=384;const e=i.getContext("2d");if(!e)throw new Error("tokenCoin requires a 2D canvas context in the browser");e.clearRect(0,0,i.width,i.height),e.textAlign="center",e.textBaseline="alphabetic",e.font="700 100px Arial, sans-serif";const t=Math.min(i.height*.86,i.width*.92/e.measureText("token").width*100);e.font=`700 ${t}px Arial, sans-serif`;const n=e.measureText("token"),s=i.height/2+((n.actualBoundingBoxAscent??t*.74)-(n.actualBoundingBoxDescent??t*.1))/2;e.fillStyle="rgba(245, 249, 251, .76)",e.fillText("token",i.width/2+2,s+3),e.fillStyle="#354451",e.fillText("token",i.width/2,s);const r=new rr(i);return r.colorSpace=Ft,r.anisotropy=4,r}function wh(i,e){const t=qi(i,!1);for(const n of i)n.dispose();if(!t)throw new Error(`Could not merge token coin ${e}`);return t.clearGroups(),t.computeBoundingBox(),t.computeBoundingSphere(),t}function Fy(i){const e=new ot;e.name="silver-token-coin";const t=new Nt({color:"#cbd3db",metalness:1,roughness:.23,envMapIntensity:1.05,emissive:"#789cbf",emissiveIntensity:i?.73:0}),n=new Nt({color:"#eff3f5",metalness:1,roughness:.14,envMapIntensity:1.1,emissive:"#d3f6ff",emissiveIntensity:i?1.45:0}),s=new Bn(.295,.295,.078,40);s.rotateX(Math.PI/2),s.clearGroups(),s.computeBoundingBox(),s.computeBoundingSphere();const r=new Ye(s,t);r.name="solid-silver-disc",r.castShadow=!0,r.receiveShadow=!0,e.add(r);const o=[];for(const h of[-1,1]){const d=new Wi(.282,.011,8,40);d.translate(0,0,h*.033),o.push(d);const p=new Wi(.248,.0035,4,40);p.translate(0,0,h*.0394),o.push(p)}for(let h=0;h<32;h++){const d=h*Math.PI*2/32,p=new Jt(.003,.009,.058);p.rotateZ(d),p.translate(Math.cos(d)*.2945,Math.sin(d)*.2945,0),o.push(p)}const a=new Ye(wh(o,"rim"),n);a.name="rolled-rims-and-reeded-edge",a.castShadow=!1,a.receiveShadow=!0,e.add(a);const c=new hi(.46,.1725);c.translate(0,0,.0398);const l=new hi(.46,.1725);l.rotateY(Math.PI),l.translate(0,0,-.0398);const u=new zt({map:Uy(),transparent:!0,alphaTest:.025,depthWrite:!1,side:ui,toneMapped:!1}),f=new Ye(wh([c,l],"double-sided lettering"),u);return f.name="token-lettering-front-and-back",f.castShadow=!1,f.receiveShadow=!1,e.add(f),e.userData={collectible:"token",radius:.2961,thickness:.088,faceAxis:"Z"},e}function cp(i=!0){return Oc.has(i)||Oc.set(i,Fy(i)),Oc.get(i).clone()}const Oy=[8,33,57,81,105,132],ht=(...i)=>i.map((e,t)=>typeof e=="number"?[e,Oy[t]]:e),oe=(i,e,t,n=!1,s=3)=>({lane:i,start:e,length:t,stairs:n,roof:s}),We=(i,e,t=0)=>({type:"barrier",lane:i,offset:e,base:t}),ze=(i,e,t=0)=>({type:"gate",lane:i,offset:e,base:t}),Ei=(i,e)=>({type:"cargo",lane:i,offset:e,length:2.6,base:0}),Yn=(i,e)=>({type:"roller",lane:i,offset:e,length:1.45,base:0}),xn=(i,e)=>({type:"drone",lane:i,offset:e,length:1.04,base:0}),Hr=(i,e)=>[0,1,2].map(t=>({type:"shutter",lane:t,offset:i,opens:t===e,length:1.1,base:0})),Ah=[{id:"opening-crossroads",name:"左右分流",entryLane:1,turns:[[56,0],[103,1]],trains:[oe(1,72,17),oe(2,68,23),oe(0,120,19)],boards:[...Hr(36,1),xn(0,83),Yn(1,132)],trails:ht(1,1,[0,62],0,[1,109],1)},{id:"opening-duet",name:"起跑双拍",entryLane:1,trains:[],boards:[xn(0,42),Yn(1,42),xn(2,42),ze(1,79),Ei(2,79),Yn(0,119),xn(1,119),ze(2,119)],trails:ht(1,1,1,0,0,1)},{id:"opening-return-track",name:"回环车道",entryLane:2,trains:[oe(1,34,42,!0),oe(1,86,31),oe(1,123,17),oe(0,57,33,!0)],boards:[ze(0,102),We(0,125),Yn(2,72)],trails:ht(1,1,1,2,1,2)},{id:"opening-platform",name:"侧线站台",entryLane:0,trains:[oe(1,43,34,!0),oe(1,83,38),oe(2,35,32),oe(2,97,27,!0)],boards:[We(2,74),ze(2,135),xn(0,78)],trails:ht(1,1,1,[0,85],2,0)},{id:"opening-high-deck",name:"高低车顶",entryLane:2,trains:[oe(1,36,44,!0),oe(1,88,38,!1,3.6),oe(0,33,25),oe(0,107,23,!0)],boards:[ze(0,83),We(1,117,3.6),ze(2,64),We(2,110)],trails:ht(1,1,1,2,1,2)},{id:"opening-siding",name:"长梯岔线",entryLane:0,trains:[oe(1,50,28,!0),oe(1,87,30),oe(1,123,19),oe(2,26,21),oe(2,58,36,!0)],boards:[ze(2,114),Yn(0,71)],trails:ht(1,0,1,2,1,0)},{id:"opening-left-express",name:"左线快登",entryLane:2,trains:[oe(0,32,48,!0),oe(0,89,36),oe(1,42,23),oe(1,98,34,!0)],boards:[ze(1,74),ze(2,58),We(2,109)],trails:ht(0,0,0,[2,85],0,2)},{id:"opening-left-ascending",name:"左行高台",entryLane:1,trains:[oe(0,45,42,!0),oe(0,96,39,!1,3.6),oe(2,45,73,!0)],boards:[ze(0,130,3.6),We(2,125),We(1,85)],trails:ht(0,0,0,[1,85],0,1)},{id:"opening-right-gateway",name:"右线进站",entryLane:0,trains:[oe(2,38,50,!0),oe(2,97,29),oe(1,86,42,!0)],boards:[ze(1,44),We(1,136),We(0,82),xn(0,124)],trails:ht(2,2,2,[0,85],2,0)},{id:"opening-right-paired",name:"双车岔口",entryLane:1,trains:[oe(2,46,33,!0),oe(2,88,34,!1,3.6),oe(2,127,14),oe(0,46,18,!0)],boards:[We(0,89),ze(0,130),ze(1,37),We(1,83)],trails:ht(2,2,2,[1,85],2,1)},{id:"opening-center-doubles",name:"中线双邻车",entryLane:0,trains:[oe(1,33,49,!0),oe(1,92,38),oe(2,24,27),oe(2,56,38)],boards:[We(2,115),Yn(0,66),xn(0,115)],trails:ht(1,1,1,[0,85],1,0)},{id:"opening-center-late-ramp",name:"缓登岔口",entryLane:2,trains:[oe(1,47,38,!0),oe(1,95,39),oe(0,101,27,!0)],boards:[ze(0,32),We(1,118,3),We(2,32),xn(2,92)],trails:ht(1,1,1,[2,85],1,2)}],By=[{id:"close-roofs",name:"短距接力",entryLane:2,trains:[oe(1,36,38,!0),oe(1,82,33),oe(0,60,43,!0)],boards:[We(0,36),ze(1,109,3),We(0,128),ze(2,38),We(2,84),ze(2,128)],trails:ht(2,1,1,0,2,2)},{id:"raised-third-car",name:"高台三连跳",entryLane:0,trains:[oe(1,39,31,!0),oe(1,77,40,!1,3.6),oe(1,124,15),oe(2,52,44,!0)],boards:[We(2,120),ze(1,119),We(0,65),ze(0,119)],trails:ht(0,1,2,2,1,0)},{id:"parallel-outer-roofs",name:"外侧双车顶",entryLane:1,trains:[oe(0,34,43,!0),oe(0,84,38),oe(2,49,46,!0)],boards:[We(2,115),ze(0,128),ze(1,55),ze(1,98)],trails:ht(1,0,0,2,0,1)},{id:"staggered-middle",name:"错位编组",entryLane:2,trains:[oe(0,58,30,!0),oe(1,28,25),oe(1,67,31,!0),oe(1,107,30)],boards:[ze(0,36),We(0,122),We(2,42),ze(2,90),We(2,130)],trails:ht(2,2,0,1,2,2)},{id:"double-platform",name:"双站台",entryLane:0,trains:[oe(1,45,35,!0),oe(2,69,42,!0),oe(2,118,22,!1,3.6)],boards:[ze(1,105),We(1,129),ze(0,51),We(0,110)],trails:ht(0,1,1,2,0,0)},{id:"edge-express",name:"边线长列车",entryLane:1,trains:[oe(0,48,36,!0),oe(0,91,49),oe(2,25,28)],boards:[We(2,69),ze(2,92),We(1,54),ze(1,115)],trails:ht(1,1,0,[1,85],0,1)},{id:"alternating-rooftops",name:"交替高台",entryLane:2,trains:[oe(0,33,41,!0),oe(0,80,35,!1,3.6),oe(1,51,44,!0),oe(1,102,33)],boards:[ze(1,90,3),We(0,131),ze(2,63),We(2,106)],trails:ht(2,0,0,0,1,2)},{id:"long-deck",name:"长车天桥",entryLane:0,trains:[oe(1,52,68,!0),oe(2,25,19),oe(2,82,26)],boards:[We(2,61),ze(2,128),We(1,119,3),We(0,47),ze(0,88),We(0,130)],trails:ht(0,0,1,1,1,0)},{id:"height-crossing",name:"高低并线",entryLane:2,trains:[oe(0,39,42,!0),oe(0,90,33),oe(1,56,52,!1,3.6)],boards:[We(0,96,3),ze(1,126),ze(2,46),We(2,96)],trails:ht(2,0,0,1,0,2)},{id:"ground-timing",name:"地面节拍",entryLane:1,trains:[oe(0,44,43,!0),oe(0,94,38)],boards:[We(2,32),ze(2,61),We(2,95),ze(2,124),We(1,32),ze(1,61),We(1,95),ze(1,124)],trails:ht(1,0,0,1,0,1)},{id:"three-small-decks",name:"三道短车顶",entryLane:0,trains:[oe(1,35,28,!0),oe(1,70,34),oe(1,111,22),oe(2,83,41,!0)],boards:[ze(2,47),We(2,66),ze(0,60),We(0,100)],trails:ht(0,1,0,1,2,0)},{id:"outer-high-decks",name:"外线高台",entryLane:1,trains:[oe(0,37,40,!0),oe(0,84,36,!1,3.6),oe(2,54,32,!0),oe(2,93,44,!1,3.6)],boards:[We(0,129),We(2,119,3.6),We(1,74),ze(1,123)],trails:ht(1,0,0,1,2,1)},{id:"center-approach",name:"中线来车",entryLane:2,trains:[oe(0,44,42,!0),oe(0,96,32,!1,3.6)],boards:[We(0,137),We(2,48),ze(2,104)],traffic:[{lane:1,offset:79,length:38,activateOffset:42,rear:[{type:"barrier",offset:139}]}],trails:ht(2,0,0,[2,85],0,2)},{id:"short-express",name:"侧线快车",entryLane:0,trains:[oe(1,38,53,!0),oe(1,100,35)],boards:[ze(1,129,3),ze(0,53),We(0,99)],traffic:[{lane:2,offset:84,length:34,activateOffset:47,rear:[{type:"gate",offset:137}]}],trails:ht(0,1,1,[0,85],1,0)},{id:"double-approach",name:"错时双来车",entryLane:1,trains:[],boards:[xn(1,81)],traffic:[{lane:0,offset:81,length:36,activateOffset:45,rear:[{type:"barrier",offset:136}]},{lane:2,offset:87,length:34,activateOffset:48,rear:[{type:"gate",offset:140}]}],trails:ht(1,[1,29],[1,49],1,1,1)},{id:"traffic-and-roof",name:"车顶会车",entryLane:1,trains:[oe(2,32,39,!0),oe(2,78,40),oe(2,127,14)],boards:[ze(2,122),ze(1,41),We(1,83),ze(1,126)],traffic:[{lane:0,offset:82,length:34,activateOffset:48,rear:[{type:"barrier",offset:137}]}],trails:ht(1,2,1,[2,85],2,1)}],ky=[{id:"switchyard",name:"三线穿梭",entryLane:0,turns:[[58,1],[98,2]],trains:[oe(1,30,18),oe(2,30,18),oe(0,110,19),oe(1,110,19)],boards:[...Hr(87,1)],trails:ht(0,0,[1,63],1,[2,107],2)},{id:"snake",name:"蛇形回切",entryLane:1,turns:[[51,0],[91,1]],trains:[oe(0,25,14),oe(2,25,14),oe(1,62,17),oe(2,62,17),oe(0,104,22),oe(2,104,22)],boards:[Yn(1,34),xn(1,121)],trails:ht(1,1,0,[0,78],1,1)},{id:"split-beat",name:"跳钻三拍",entryLane:1,trains:[],boards:[ze(0,44),We(1,44),ze(2,44),We(0,86),ze(1,86),We(2,86),ze(0,126),We(1,126),We(2,126)],trails:ht(1,1,0,1,2,0)},{id:"sky-relay",name:"车顶换乘",entryLane:2,trains:[oe(0,36,52,!0),oe(1,57,77)],boards:[ze(0,82,3),ze(2,50),We(2,94),ze(2,133)],trails:ht(0,0,0,1,1,2)},{id:"diagonal",name:"斜线突围",entryLane:0,turns:[[67,1],[111,2]],trains:[oe(1,34,21),oe(2,35,57),oe(0,79,57),oe(1,127,14)],boards:[xn(0,46),Yn(2,133)],trails:ht(0,0,[1,73],[1,91],[2,116],[2,136])},{id:"bypass",name:"绕行与天桥",entryLane:1,turns:[[50,2],[102,1]],trains:[oe(2,25,15),oe(1,63,27),oe(0,40,86,!0),oe(2,118,22)],boards:[We(0,69,3),ze(0,113,3),ze(1,35),We(2,77)],trails:ht(0,0,0,2,[1,108],1)},{id:"twin-balconies",name:"双层分岔",entryLane:1,trains:[oe(0,35,82,!0),oe(2,35,82,!0)],boards:[We(0,55,3),ze(2,55,3),ze(1,55),ze(0,95,3),We(2,95,3),We(1,95)],trails:ht(2,2,2,2,[2,104],1)},{id:"rush-hour",name:"夹缝冲刺",entryLane:1,trains:[],boards:[ze(1,46),We(1,92),ze(1,134)],traffic:[{lane:0,offset:68,length:36,activateOffset:36,rear:[{type:"gate",offset:124}]},{lane:2,offset:98,length:36,activateOffset:52,rear:[{type:"barrier",offset:140}]}],trails:ht(1,1,1,1,1,1)}],zy=[{id:"signal-bay",name:"绿灯快线",family:"challenge",entryLane:1,turns:[[62,0],[106,1]],trains:[],boards:[...Hr(40,1),...Hr(84,0),...Hr(130,1)],trails:ht(1,1,[0,77],[0,96],[1,114],[1,135])},{id:"freight-yard",name:"夜班货场",family:"mixed",entryLane:0,turns:[[61,1],[105,2]],trains:[],boards:[Ei(1,40),xn(0,40),Ei(2,40),Ei(0,84),Yn(1,84),Ei(2,84),Ei(0,129),Ei(1,129),xn(2,129)],trails:ht(0,0,[1,77],[1,96],[2,114],[2,135])},{id:"air-corridor",name:"空中巡航",family:"roof",entryLane:2,trains:[oe(0,38,68,!0),oe(1,65,68)],boards:[Ei(1,36),Yn(2,42),ze(0,60,3),xn(2,87),Yn(2,128),Ei(0,130)],trails:ht(0,0,0,1,1,2)},...ky.map(i=>({...i,family:"challenge"})),...By.map(i=>({...i,family:i.traffic||["ground-timing","edge-express","staggered-middle","long-deck"].includes(i.id)?"mixed":"roof"}))],Hy=[8,33,57,81,105,132],Ut=(...i)=>i.map((e,t)=>typeof e=="number"?[e,Hy[t]]:e),ve=(i,e,t,n=!1,s=3)=>({lane:i,start:e,length:t,stairs:n,roof:s}),kt=(i,e,t=0)=>({type:"barrier",lane:i,offset:e,base:t}),Wt=(i,e,t=0)=>({type:"gate",lane:i,offset:e,base:t}),Vy=[{id:"opening-return-track",name:"回环车道",safeLane:2,trains:[ve(1,34,42,!0),ve(1,86,31),ve(1,123,17),ve(0,57,33,!0)],boards:[Wt(0,102),kt(0,125)],trails:Ut(1,1,1,2,1,2)},{id:"opening-platform",name:"侧线站台",safeLane:0,trains:[ve(1,43,34,!0),ve(1,83,38),ve(2,35,32),ve(2,97,27,!0)],boards:[kt(2,74),Wt(2,135)],trails:Ut(1,1,1,[0,85],2,0)},{id:"opening-high-deck",name:"高低车顶",safeLane:2,trains:[ve(1,36,44,!0),ve(1,88,38,!1,3.6),ve(0,33,25),ve(0,107,23,!0)],boards:[Wt(0,83),kt(1,117,3.6)],trails:Ut(1,1,1,2,1,2)},{id:"opening-siding",name:"长梯岔线",safeLane:0,trains:[ve(1,50,28,!0),ve(1,87,30),ve(1,123,19),ve(2,26,21),ve(2,58,36,!0)],boards:[Wt(2,114)],trails:Ut(1,0,1,2,1,0)},{id:"opening-left-express",name:"左线快登",safeLane:2,trains:[ve(0,32,48,!0),ve(0,89,36),ve(1,42,23),ve(1,98,34,!0)],boards:[Wt(1,74)],trails:Ut(0,0,0,[2,85],0,2)},{id:"opening-left-ascending",name:"左行高台",safeLane:1,trains:[ve(0,45,42,!0),ve(0,96,39,!1,3.6),ve(2,27,26),ve(2,72,46,!0)],boards:[Wt(0,130,3.6),kt(2,125)],trails:Ut(0,0,0,[1,85],0,1)},{id:"opening-right-gateway",name:"右线进站",safeLane:0,trains:[ve(2,38,50,!0),ve(2,97,29),ve(1,86,42,!0)],boards:[Wt(1,44),kt(1,136)],trails:Ut(2,2,2,[0,85],2,0)},{id:"opening-right-paired",name:"双车岔口",safeLane:1,trains:[ve(2,46,33,!0),ve(2,88,34,!1,3.6),ve(2,127,14),ve(0,22,14),ve(0,39,25)],boards:[kt(0,89),Wt(0,130)],trails:Ut(2,2,2,[1,85],2,1)},{id:"opening-center-doubles",name:"中线双邻车",safeLane:0,trains:[ve(1,33,49,!0),ve(1,92,38),ve(2,24,27),ve(2,56,38)],boards:[kt(2,115)],trails:Ut(1,1,1,[0,85],1,0)},{id:"opening-center-late-ramp",name:"缓登岔口",safeLane:2,trains:[ve(1,47,38,!0),ve(1,95,39),ve(0,37,35),ve(0,101,27,!0)],boards:[Wt(0,26),kt(1,118,3)],trails:Ut(1,1,1,[2,85],1,2)}],Gy=[{id:"close-roofs",name:"短距接力",safeLane:2,trains:[ve(1,36,38,!0),ve(1,82,33),ve(0,60,43,!0)],boards:[kt(0,36),Wt(1,109,3),kt(0,128)],trails:Ut(2,1,1,0,2,2)},{id:"raised-third-car",name:"高台三连跳",safeLane:0,trains:[ve(1,39,31,!0),ve(1,77,40,!1,3.6),ve(1,124,15),ve(2,52,44,!0)],boards:[kt(2,120),Wt(1,119)],trails:Ut(0,1,2,2,1,0)},{id:"parallel-outer-roofs",name:"外侧双车顶",safeLane:1,trains:[ve(0,34,43,!0),ve(0,84,38),ve(2,49,46,!0)],boards:[kt(2,115),Wt(0,128)],trails:Ut(1,0,0,2,0,1)},{id:"staggered-middle",name:"错位编组",safeLane:2,trains:[ve(0,58,30,!0),ve(1,28,25),ve(1,67,31,!0),ve(1,107,30)],boards:[Wt(0,36),kt(0,122)],trails:Ut(2,2,0,1,2,2)},{id:"double-platform",name:"双站台",safeLane:0,trains:[ve(1,45,35,!0),ve(2,69,42,!0),ve(2,118,22,!1,3.6)],boards:[Wt(1,105),kt(1,129)],trails:Ut(0,1,1,2,0,0)},{id:"edge-express",name:"边线长列车",safeLane:1,trains:[ve(0,48,36,!0),ve(0,91,49),ve(2,25,28)],boards:[kt(2,69),Wt(2,92)],trails:Ut(1,1,0,[1,85],0,1)},{id:"alternating-rooftops",name:"交替高台",safeLane:2,trains:[ve(0,33,41,!0),ve(0,80,35,!1,3.6),ve(1,51,44,!0),ve(1,102,33)],boards:[Wt(1,90,3),kt(0,131)],trails:Ut(2,0,0,0,1,2)},{id:"long-deck",name:"长车天桥",safeLane:0,trains:[ve(1,52,68,!0),ve(2,25,19),ve(2,82,26)],boards:[kt(2,61),Wt(2,128),kt(1,119,3)],trails:Ut(0,0,1,1,1,0)},{id:"height-crossing",name:"高低并线",safeLane:2,trains:[ve(0,39,42,!0),ve(0,90,33),ve(1,56,52,!1,3.6)],boards:[kt(0,96,3),Wt(1,126)],trails:Ut(2,0,0,1,0,2)},{id:"ground-timing",name:"地面节拍",safeLane:1,trains:[ve(0,44,43,!0),ve(0,94,38)],boards:[kt(2,32),Wt(2,61),kt(2,95),Wt(2,124)],trails:Ut(1,0,0,1,0,1)},{id:"three-small-decks",name:"三道短车顶",safeLane:0,trains:[ve(1,35,28,!0),ve(1,70,34),ve(1,111,22),ve(2,83,41,!0)],boards:[Wt(2,47),kt(2,66)],trails:Ut(0,1,0,1,2,0)},{id:"outer-high-decks",name:"外线高台",safeLane:1,trains:[ve(0,37,40,!0),ve(0,84,36,!1,3.6),ve(2,54,32,!0),ve(2,93,44,!1,3.6)],boards:[kt(0,129),kt(2,119,3.6)],trails:Ut(1,0,0,1,2,1)},{id:"center-approach",name:"中线来车",safeLane:2,trains:[ve(0,44,42,!0),ve(0,96,32,!1,3.6)],boards:[kt(0,137)],traffic:[{lane:1,offset:79,length:38,activateOffset:42,rear:[{type:"barrier",offset:139}]}],trails:Ut(2,0,0,[2,85],0,2)},{id:"short-express",name:"侧线快车",safeLane:0,trains:[ve(1,38,53,!0),ve(1,100,35)],boards:[Wt(1,129,3)],traffic:[{lane:2,offset:84,length:34,activateOffset:47,rear:[{type:"gate",offset:137}]}],trails:Ut(0,1,1,[0,85],1,0)},{id:"double-approach",name:"错时双来车",safeLane:1,trains:[],boards:[],traffic:[{lane:0,offset:81,length:36,activateOffset:45,rear:[{type:"barrier",offset:136}]},{lane:2,offset:87,length:34,activateOffset:48,rear:[{type:"gate",offset:140}]}],trails:Ut(1,[1,29],[1,49],1,1,1)},{id:"traffic-and-roof",name:"车顶会车",safeLane:1,trains:[ve(2,32,39,!0),ve(2,78,40),ve(2,127,14)],boards:[Wt(2,122)],traffic:[{lane:0,offset:82,length:34,activateOffset:48,rear:[{type:"barrier",offset:137}]}],trails:Ut(1,2,1,[2,85],2,1)}],Vr=14,lp=10,up=i=>i==="rice"||i==="token"||i==="shield";function Wy(i){i.status==="playing"&&(i.magnetUntil=i.time+lp)}function $l(i){return i.status!=="playing"&&i.status!=="paused"?0:Math.max(0,Math.min(lp,i.magnetUntil-i.time))}function Xy(i,e,t){if(i.status!=="playing"||$l(i)===0)return[];const n=[];for(const s of e){if(!up(s.type))continue;const r=(bt[s.lane]-t.x)**2+(s.y-t.y)**2+(s.z-t.z)**2;r<=Vr**2&&n.push({pickup:s,distanceSquared:r})}return n.sort((s,r)=>s.distanceSquared-r.distanceSquared),n.map(s=>s.pickup).filter(s=>zd(i,s.type))}const Jl=.9,_n=5e3,fp=Math.ceil(_n/wt),qy={gate:"barrier",barrier:"gate",roller:"drone",drone:"roller"};function Yy({entryLane:i,turns:e=[],trails:t},n,s,r,o){const a=[...n.tokens,...n.rice,...n.shields],c=t.map(([,l])=>{const u=l-4;return{lane:e.filter(([h])=>h<=u).at(-1)?.[1]??i,offset:u,y:Jl}}).filter(({lane:l,offset:u})=>e.some(([f])=>Math.abs(f-u)<6)||s.some(f=>{if(f.lane!==l)return!1;const h=r*wt;return(f.type==="oncoming"?Math.abs(xa(f,h,h+u).z-Tt):Math.abs(f.offset-u))<=(f.length??0)/2+6})||u<Vr||u>wt-Vr||a.some(f=>f.lane===l&&Math.abs(f.offset-u)<=3)?!1:a.filter(f=>f.offset>u&&Math.hypot(bt[f.lane]-bt[l],f.y-Jl,f.offset-u)<=Vr).length>=4);return c.length?[c[Math.floor(o()*c.length)]]:[]}function jy(i,e,t){for(const n of e){if(n.type!=="barrier"&&n.type!=="roller")continue;const s=Vs(t*wt+n.offset);for(const r of[...i.tokens,...i.rice]){if(r.lane!==n.lane)continue;const o=va/co+(r.offset-n.offset)/s,a=va*o-co*o*o/2;a>0&&(r.y=n.base+Jl+a)}}}function Ky(i,e,t,n,s){const r=i.safeLane!==void 0,o=r?i.safeLane:i.entryLane,a=[];for(const[h,d]of i.trains.entries()){const{lane:p,start:_,length:m,roof:g=Br,stairs:M}=d,v=`${e}-parked-${h}`;a.push({type:"train",lane:p,offset:_+m/2,length:m,roof:g,paint:(e+h)%6,trainId:v}),M&&a.push({type:"stairs",lane:p,offset:_-ya/2,length:ya,roof:g,trainId:v})}const c=!r&&t()<.5;for(const h of i.boards){if(r){a.push({...h});continue}const d=i.family==="challenge"||!i.trains.length||h.lane===i.entryLane;let p=c&&d?qy[h.type]??h.type:h.type;!i.turns&&h.lane===i.entryLane&&!h.base&&t()<.38&&(p==="gate"?p="drone":p==="barrier"&&(p="roller"));const _={...h,type:p};(p==="drone"||p==="roller")&&(_.length=p==="roller"?1.45:1.04),a.push(_)}for(const h of i.traffic??[]){const{lane:d,offset:p,length:_=40,activateOffset:m=45,rear:g=[]}=h,M=`traffic-${e}-${d}`;a.push({type:"oncoming",lane:d,offset:p,length:_,roof:3.25,activateOffset:m,approachSpeed:Ia,rearDistance:Math.min(wt,...g.map(v=>v.offset))-p,paint:(e+4+d)%6,trainId:M});for(const v of g)a.push({...v,lane:d,base:0,behindTrainId:M})}const l=wy(e,a,i.trails,{random:t,shieldSchedule:n,flatTokenLane:o});r||jy(l,a,e);const u=s?Yy({...i,entryLane:o},l,a,e,t):[],f={index:e,templateId:i.id,length:wt,name:i.name,family:r?"classic":i.family??"opening",entryLane:o,turns:i.turns??[],obstacles:a,...l,magnets:u};if(!r&&e>0&&t()<.5){f.entryLane=2-f.entryLane,f.turns=f.turns.map(([h,d])=>[h,2-d]);for(const h of[...a,...f.rice,...f.tokens,...f.shields,...u])h.lane=2-h.lane}return f}function Zl(i,e){let t=[],n;return()=>{if(!t.length){t=i.slice();for(let r=t.length-1;r>0;r--){const o=Math.floor(e()*(r+1));[t[r],t[o]]=[t[o],t[r]]}if(t.at(-1).id===n){const r=t.length-1,o=Math.floor(e()*r);[t[r],t[o]]=[t[o],t[r]]}}const s=t.pop();return n=s.id,s}}function $y(i=Math.random){const e=Zl(Vy,i);return()=>Jy(i,e(),fp)}function Jy(i=Math.random,e=Ah[Math.floor(i()*Ah.length)],t=0){const n=Ty(i),s=Zl(Gy,i),r=["challenge","roof","mixed"].map(f=>Zl(zy.filter(h=>h.family===f),i));let o=[],a;function c(){if(!o.length){const f=a===void 0?0:(a+1+Math.floor(i()*2))%3;o=[0,1,2].filter(h=>h!==f),i()<.5&&o.reverse(),o.push(f)}return a=o.pop(),r[a]()}let l=0,u=3+Math.floor(i()*3);return{openingId:e.id,next(){const f=l===0?e:l<t?s():c(),h=l===u,d=Ky(f,l++,i,n,h);return h&&(u+=5+Math.floor(i()*4)),d}}}function Zy(){const i=new Uint8Array(65536);let e=19473;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;const t=new Xi(i,256,256,Sa);return t.wrapS=t.wrapT=ei,t.magFilter=nn,t.minFilter=An,t.generateMipmaps=!0,t.needsUpdate=!0,t}const Qy=`
  varying vec3 ray;
  void main(){
    vec2 scale=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
    ray=vec3(position.xy/scale,-1.)*mat3(viewMatrix);
    gl_Position=vec4(position.xy,1.,1.);
  }
`,eM=`
  varying vec3 ray;
  uniform sampler2D field;
  uniform float warmth, twilight, travel, nightfall;
  float noise(vec2 p){return texture2D(field,p/256.).r;}
  float cloud(vec2 p){
    return .49*noise(p)+.255*noise(p*2.04+19.)+.14*noise(p*4.2+8.)+
      .075*noise(p*8.3+17.)+.04*noise(p*16.);
  }
  void main(){
    vec3 dir=normalize(ray);
    float h=max(0.,dir.y);
    vec2 p=vec2(atan(dir.x,-dir.z),h);
    vec2 sunPos=mix(vec2(-.22,.43),vec2(.011,.096),warmth);
    sunPos.y-=.05*twilight;
    float d=length((p-sunPos)*vec2(cos(h),1.));
    vec3 noon=mix(vec3(.73,.89,.995),vec3(.18,.55,.89),smoothstep(0.,.38,h));
    vec3 horizon=mix(vec3(1.,.73,.41),vec3(1.,.47,.34),twilight);
    vec3 gold=mix(horizon,vec3(.94,.405,.42),smoothstep(.018,.19,h));
    gold=mix(gold,vec3(.41,.29,.56),smoothstep(.11,.32,h));
    gold=mix(gold,vec3(.13,.15,.39),smoothstep(.24,.49,h));
    vec3 sky=mix(noon,gold,warmth);
    float halo=exp(-d*6.)*warmth;
    sky+=vec3(.33,.3,.08)*halo;
    // Long cloud banks with a fine sunlit lower rim and wispy high trails.
    vec2 q=p*vec2(4.1,21.)+vec2(travel*.00016,12.42);
    q.y+=.3*sin(q.x*2.1)+.48*noise(q*1.3);
    float n=cloud(q);
    float shape=smoothstep(.51,.7,n)*smoothstep(.015,.115,h);
    float rim=smoothstep(.48,.61,n)*(1.-smoothstep(.55,.69,n));
    vec3 under=mix(vec3(.91,.966,1.),vec3(.47,.265,.48),warmth);
    vec3 edge=mix(vec3(1.),vec3(1.,.67,.38),warmth);
    sky=mix(sky,under,shape*.78);
    sky=mix(sky,edge,rim*.84*smoothstep(.018,.12,h));
    float wisp=cloud(p*vec2(6.,74.)+vec2(23.,travel*.00015));
    sky=mix(sky,edge,.43*smoothstep(.53,.74,wisp)*smoothstep(.045,.22,h));
    float radius=mix(.023,.044,warmth);
    float disc=1.-smoothstep(radius-.0014,radius+.0014,d);
    sky=mix(sky,vec3(1.,.76,.35),.83*exp(-d*16.));
    sky=mix(sky,mix(vec3(1.,.76,.37),vec3(1.,1.,.91),smoothstep(-radius,radius,h-sunPos.y)),disc);
    sky+=vec3(.18,.13,.05)*exp(-abs(h-sunPos.y)*160.-abs(p.x-sunPos.x)*4.)*warmth;
    sky=mix(sky,vec3(.14,.26,.46),nightfall);
    // Artist palette above is in sRGB.
    gl_FragColor=vec4(pow(clamp(sky,0.,1.),vec3(2.2)),1.);
    #include <colorspace_fragment>
  }
`;function tM(i){const e={field:{value:Zy()},warmth:{value:0},twilight:{value:0},travel:{value:0},nightfall:{value:0}},t=new Ye(new hi(2,2),new fi({vertexShader:Qy,fragmentShader:eM,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1}));t.frustumCulled=!1,t.renderOrder=-1e3,t.name="residential-sky",t.raycast=()=>{},i.add(t);const n=i.children.find(x=>x.isDirectionalLight),s=i.children.find(x=>x.isHemisphereLight),r=["#d5e7ef","#ffc490","#d78590","#234477","#fff4e3","#ffbe75","#ffe6f8","#dcecff","#ffd4bd","#8adfff","#b8a68b","#a06c78","#b388cd"].map(x=>new He(x)),[o,a,c,l,u,f,h,d,p,_,m,g,M]=r,v=dt.smoothstep;return(x,y)=>{const b=v(x,240,3e3),A=v(x,3050,y),C=v(x,y-15,y+26);e.travel.value=x,e.warmth.value=b,e.twilight.value=A,e.nightfall.value=C,ty(.13+.87*v(x,1610,3450)),n.color.copy(u).lerp(f,b).lerp(h,C),n.intensity=dt.lerp(3.1-.74*b-.86*A,.71,C),n.position.set(-30+24*b,45-28*b,28-76*b),s.color.copy(d).lerp(p,b).lerp(_,C),s.groundColor.copy(m).lerp(g,b).lerp(M,C),s.intensity=dt.lerp(1.48-.3*b,1.19,C),i.fog.color.copy(o).lerp(a,b).lerp(c,A*.72).lerp(l,C),i.fog.near=78-27*b-15*C,i.fog.far=210-58*C,i.environmentIntensity=dt.lerp(.46-.14*b,.15,C)}}const Gr=_n-wt,nM=Gr+26;function Bc(i,e){i.traverse(t=>{t.isMesh&&(t.material.clippingPlanes=[e],t.material.clipShadows=!0)})}function iM(i){for(const e of i){let t;if(e.type==="token")t=cp(!0);else if(["train","stairs","oncoming","gate","barrier"].includes(e.type))t=Qd(e.type,0,e);else continue;const n=e.mesh;t.position.copy(n.position),t.quaternion.copy(n.quaternion),t.visible=n.visible,n.parent.add(t),n.removeFromParent(),e.mesh=t}}function sM(i,e){const t=new no,n=new no;dh(t,i,{night:!1});const s=tM(t);dh(n,i,{reflectionTarget:t.userData.reflectionTarget});const r=xy(t),o=Dy(n,Math.random,_n),a=new si(new D(0,0,1),1e3),c=new si(new D(0,0,-1),1e3);i.localClippingEnabled=!0,Bc(r.track,a),Bc(o.track,c),Bc(o.sleepers,c);const l=o.passage;l.name="sunset-passage";const u=new Ye(new Jt(9.6,.075,.34),new Nt({color:"#415975",roughness:.32,metalness:.61}));u.position.set(0,.081,-wt),l.add(u),t.add(l),l.visible=!1,t.add(e);let f=t,h=0;return{get scene(){return f},prepareNight(d){return i.compileAsync(n,d)},obstacle(d,p,_){return h<_n?Ny(d,p,_):Qd(d,p,_)},coin(){return cp(h>=_n)},reset(){h=0,s(0,Gr),t.add(r.track,l),a.constant=1e3,c.constant=1e3,l.visible=!1,f!==t&&(f=t,t.add(e)),r.reset()},update(d,p,_){h=d;const m=Tt+h-Gr;if(l.visible=m>-230&&h<_n+36,l.position.z=m,f===t&&s(h,Gr),h<_n+36&&r.update(p,m),f===t&&h>=nM){o.reset(),o.update(h-_n);const g=Tt+h-p-_n;iM(_.filter(M=>M.z+(M.length??0)/2<=g)),n.add(e,r.track,l),f=n}else f===n&&o.update(p);if(f===n){const g=Tt+h-_n;a.constant=-g,c.constant=g,h>=_n+36&&r.track.removeFromParent()}return h>=_n&&h-p<_n}}}const Lu=500,hp=.5,dp=9.6,nr=dt.smoothstep;function rM(i,e=Math.random){let t=0;return n=>{if(n.index!==t||n.family!=="classic")return null;t+=6+Math.floor(e()*4);const s=wt-6;return n.index*wt+s+Lu+32>i?null:{lane:n.entryLane,offset:s}}}const oM=new Nt({color:"#f2f7ff",roughness:.27,metalness:.32}),lo=new Nt({color:"#ff6522",roughness:.36,metalness:.23}),Wr=new Nt({color:"#1c3659",roughness:.31,metalness:.57}),pp=new zt({color:"#ffbe38",toneMapped:!1}),Ql=new zt({color:"#8cfeff",toneMapped:!1}),Iu=new zt({color:"#fffbd7",toneMapped:!1}),aM=new zt({color:"#34baff",transparent:!0,opacity:.65,depthWrite:!1,blending:ca,toneMapped:!1}),fo=(i,e,t)=>new Bn(i,e,t,16),cM=fo(.218,.215,.89),lM=fo(.043,.218,.34),Rh=fo(.234,.234,.097),uM=fo(.14,.224,.23),Ch=fo(.23,.23,.046),ai=new Jt,Ph=new wa(.168,1,14),fM=new Wi(.96,.035,8,40);function Kt(i,e,t,n,s,r){const o=new Ye(e,t);return o.position.set(n,s,r),i.add(o),o}function eu(i,e){const t=new ot;t.position.x=e,i.add(t),Kt(t,cM,oM,0,0,0),Kt(t,lM,lo,0,.607,0),Kt(t,Rh,Wr,0,.394,0),Kt(t,Ch,pp,0,.3,0),Kt(t,Rh,lo,0,-.37,0),Kt(t,uM,Wr,0,-.545,0),Kt(t,Ch,Ql,0,-.66,0);for(const o of[-1,1])Kt(t,ai,Wr,0,-.008,.213*o).scale.set(.18,.45,.035),Kt(t,ai,Ql,0,-.01,.237*o).scale.set(.085,.32,.02);const n=new ot;n.position.y=-.68,t.add(n);const s=Kt(n,Ph,aM,0,-.61,0);s.rotation.x=Math.PI,s.scale.set(1.28,1.22,1.28);const r=Kt(n,Ph,Iu,0,-.35,0);return r.rotation.x=Math.PI,r.scale.set(.77,.72,.77),n}function hM(){const i=new ot;i.scale.setScalar(hp);const e=new ot;i.add(e);for(const t of[-1,1])eu(e,t*.275).scale.y=.25,Kt(e,ai,lo,t*.531,-.24,0).scale.set(.13,.37,.14);e.position.y=.125,Kt(e,ai,Wr,0,0,0).scale.set(.51,.56,.29),Kt(i,fM,pp,0,0,0);for(const t of[-1,1]){const n=Kt(i,ai,Iu,t*.19,1.27,0);n.rotation.z=-t*.55,n.scale.set(.52,.123,.1)}return i}function dM(){const i=new ot;i.scale.setScalar(hp),i.name="twin-jetpack",i.position.set(0,1.52,-.66),Kt(i,ai,Wr,0,0,0).scale.set(1.23,.72,.34),Kt(i,ai,lo,0,0,-.19).scale.set(.77,.59,.16);for(const t of[-1,1]){const n=Kt(i,ai,lo,t*.89,.03,.02);n.rotation.z=t*.24,n.scale.set(.61,.13,.54),Kt(i,ai,Ql,t*1.16,.097,.02).scale.set(.074,.156,.55);const s=Kt(i,ai,Iu,t*.11,.025,-.28);s.rotation.z=-t*.52,s.scale.set(.28,.071,.023)}const e=[eu(i,-.59),eu(i,.59)];return{wear(t){t.body.add(i)},clear(){const t=i.parent;t&&(t.rotation.x=0,t.position.set(0,0,0),i.removeFromParent())},pose(t,n){const s=n*Math.PI/2,r=1.35;t.body.rotation.x=s,t.body.position.y=r*(1-Math.cos(s))-.32*n,t.body.position.z=-r*Math.sin(s)},burn(t,n){e.forEach((s,r)=>{s.scale.y=n?1.08:1.12+.16*Math.sin(t*32+r*2)+.09*Math.sin(t*53+r)})}}}function pM(i,e){const t=i+Lu;return{start:i,end:t,landingIndex:Math.floor(t/wt),landingLane:e,trailLane:e,trailIndex:0}}function mM(i,e){return dp*nr(e-i.start,0,24)*nr(i.end-e,0,37)}function Lh(i,e){return i?nr(e-i.start,0,20)*nr(i.end-e,2,32):0}function gM(i,e){return i?33*nr(e-i.start,0,34)*nr(i.end-e,0,50):0}function _M(i,e,t){for(;i.trailIndex<11;){const n=i.trailIndex,s=i.start+38+n*38;if(s>e+106)return;n>0&&(i.trailLane=i.trailLane===1?n%4<2?2:0:1);for(let r=0;r<6;r++)t(i.trailLane,Tt+e-s-r*3,dp+.88);i.trailIndex++}}function xM(i,e,t,n,s){const r=t>=i.end,o=mM(i,t);return Object.assign(e,{height:o,base:o,velocity:0,grounded:r,surface:r?"ground":"air",supportHeight:0,supportType:"ground",roofTransfer:null}),{lane:s,x:r?bt[s]:n,support:{height:0},impact:null}}const Ko=i=>`/audio/voices/${i}.mp3`,Ih={start:[Ko("start")],caught:[Ko("caught")],hurt:[1,2,3].map(i=>Ko(`hurt-0${i}`)),laugh:Array.from({length:9},(i,e)=>Ko(`laugh-0${e+1}`))};function vM(i){const e=Array.from({length:i.numberOfChannels},(r,o)=>i.getChannelData(o));let t=0;for(const r of e)for(const o of r)t=Math.max(t,Math.abs(o));const n=Math.max(.003,t*.012),s=Math.max(16,Math.round(i.sampleRate*.004));for(let r=0;r<i.length;r+=s){const o=Math.min(s,i.length-r);for(const a of e){let c=0;for(let l=0;l<o;l++)c+=a[r+l]**2;if(Math.sqrt(c/o)>n)return Math.max(0,r/i.sampleRate-.012)}}return 0}function yM(i,{random:e=()=>Math.random(),loadBuffer:t}={}){const n=i.createGain();n.gain.value=.9,n.connect(i.destination);const s=new Map,r=new Map;let o=null,a=!1,c=!1,l=0;t??=async _=>{const m=await fetch(_);if(!m.ok)throw new Error(`Voice load failed: ${m.status}`);return i.decodeAudioData(await m.arrayBuffer())};const u=Promise.allSettled(Object.values(Ih).flat().map(async _=>{const m=await t(_);s.set(_,{buffer:m,offset:vM(m)})}));function f(){if(!o?.source)return;l++;const _=o.source;o.source=null,_.onended=null;try{_.stop()}catch{}_.disconnect()}function h(){l++,f(),o=null}function d(){if(!o||a||c)return;if(o.offset>=o.buffer.duration-.002){h();return}const _=i.createBufferSource(),m=++l;_.buffer=o.buffer,_.connect(n),o.source=_,o.startedAt=i.currentTime,_.onended=()=>{_.disconnect(),l===m&&(o=null)},_.start(0,o.offset)}function p(_){if(a||c)return!1;const m=Ih[_]?.filter(x=>s.has(x));if(!m?.length)return!1;const g=m.length>1?m.filter(x=>x!==r.get(_)):m,M=g[Math.min(g.length-1,Math.max(0,Math.floor(e()*g.length)))];r.set(_,M),h();const v=s.get(M);return o={path:M,event:_,...v,source:null,startedAt:i.currentTime},d(),!0}return{ready:u,get loadedCount(){return s.size},get active(){return o?{path:o.path,event:o.event,paused:c,startedAt:o.startedAt,offset:Math.min(o.buffer.duration,o.offset+(c?0:i.currentTime-o.startedAt))}:null},say:p,damage(_){return _==="warning"||_==="shielded"?p("hurt"):_==="caught"?p("caught"):!1},reset(){h(),c=!1},setMuted(_){a=!!_,n.gain.value=a?0:.9,a&&h()},setPaused(_){c!==!!_&&(_&&o&&(o.offset=Math.min(o.buffer.duration,o.offset+i.currentTime-o.startedAt),f()),c=!!_,c||d())}}}const kc=new WeakMap,MM=1e-4,bM=.32,SM=24;function EM(i){if(kc.has(i))return kc.get(i);const e={},t=[["foot",.17,2343432205],["cloth",.42,1899272753],["strike",.04,311227969]];for(const[n,s,r]of t){const o=i.createBuffer(1,Math.ceil(i.sampleRate*s),i.sampleRate),a=o.getChannelData(0);let c=r>>>0,l=0;for(let u=0;u<a.length;u++){c=Math.imul(c,1664525)+1013904223>>>0;const f=c/2147483648-1;l=n==="strike"?f:l*.42+f*.58,a[u]=l*.78}e[n]=o}return kc.set(i,e),e}function TM(i){if(!i||typeof i.createGain!="function"||typeof i.createBuffer!="function")throw new TypeError("createActionSounds requires an AudioContext");const e=EM(i),t=typeof i.startRendering=="function",n=i.createGain();n.gain.value=bM,n.connect(i.destination);const s=new Set;let r=!1,o=!1,a=0,c=!1,l=0;function u(k=!1){a=0,c=!1,k&&(l=0)}function f(k){s.delete(k),k.source.onended=null;for(const z of[k.source,...k.nodes])try{z.disconnect()}catch{}}function h(k){try{k.source.stop(i.currentTime)}catch{}f(k)}function d(k,z){for(const P of[...s])(!k||P.kind===k)&&P.kind!==z&&h(P)}function p(k=!1){d(void 0,k?"train-impact":void 0),u(!0)}function _(){return r&&!o&&(i.state==="running"||t&&i.state!=="closed"||i.state===void 0)}function m(k,z,P){if(P&&typeof i.createStereoPanner=="function"){const B=i.createStereoPanner();B.pan.value=P,k.connect(B),B.connect(n),z.push(B)}else k.connect(n)}function g(k,z,P,B=0,I=[]){const O=i.createGain(),V=i.currentTime;O.gain.setValueAtTime(0,V),O.gain.linearRampToValueAtTime(k,V+z);for(const[X,ie]of I)O.gain.linearRampToValueAtTime(k*ie,V+X);O.gain.exponentialRampToValueAtTime(MM,V+P);const j=[O];return m(O,j,B),{gain:O,nodes:j,t:V}}function M(k,z,P,B,I=0){for(;s.size>=SM;)h(s.values().next().value);const O={source:k,nodes:z,kind:P};s.add(O),k.onended=()=>f(O);const V=i.currentTime;k.buffer?k.start(V,I):k.start(V),k.stop(V+B+.008)}function v(k,z,P,B,I,O,V=0,j="sine",X){const ie=i.createOscillator();ie.type=j;const Te=g(B,O,I,V,X);ie.frequency.setValueAtTime(z,Te.t),ie.frequency.exponentialRampToValueAtTime(P,Te.t+I*.82),ie.connect(Te.gain),M(ie,Te.nodes,k,I)}function x(k,z,P,B,I,O={}){const V=i.createBufferSource();V.buffer=e[z];const j=g(P,I,B,O.pan||0,O.contour);let X=V;if(O.highpass){const Te=i.createBiquadFilter();Te.type="highpass",Te.frequency.setValueAtTime(O.highpass,j.t),Te.Q.value=.6,X.connect(Te),X=Te,j.nodes.push(Te)}const ie=i.createBiquadFilter();ie.type=O.bandpass?"bandpass":"lowpass",ie.Q.value=O.bandpass?.65:.6,ie.frequency.setValueAtTime(O.cutoff||1100,j.t),O.endCutoff&&ie.frequency.exponentialRampToValueAtTime(O.endCutoff,j.t+B*.8),X.connect(ie),ie.connect(j.gain),j.nodes.push(ie),M(V,j.nodes,k,B,O.offset||0)}function y(k){const z=k==="train",P=k==="stairs",B=l++%2,I=B?.12:-.12,O=B?.96:1.04;x("footstep","foot",(z?.034:P?.024:.027)*O,z?.095:.108,.005,{cutoff:z?1450:P?840:980,endCutoff:z?750:460,highpass:105,pan:I,offset:B?.019:0}),v("footstep",z?133:96,z?76:54,(P?.042:.048)*O,.105,.006,I),z&&v("footstep",245,182,.009,.058,.003,I,"triangle")}function b(k,z={}){if(z||={},!_()||!z.running)return p(),!1;if(!z.grounded||z.sliding)return d("footstep"),u(),!1;const P=Number(k);if(!Number.isFinite(P)||P<=0)return!1;if(P>.25)return d("footstep"),u(),!1;const B=Number.isFinite(Number(z.speed))?Number(z.speed):16,O=.255-Math.max(0,Math.min(1,(B-16)/13))*.03;return c||(c=!0,a=O-.06),a+=Math.min(P,.05),a<O?!1:(a=0,y(z.surface||"ground"),!0)}function A(){return _()?(d("footstep"),u(),v("roll",135,64,.31,.2,.008,0,"sine",[[.044,.6],[.1,.15]]),x("roll","cloth",1.08,.37,.026,{cutoff:3600,endCutoff:670,highpass:190,offset:.02,contour:[[.062,.78],[.105,.23],[.17,.9],[.24,.5],[.29,.16]]}),v("roll",415,145,.14,.31,.028,0,"triangle",[[.095,.12],[.17,.88],[.226,.32]]),!0):(p(),!1)}function C(){return _()?(d("footstep"),u(),v("jump",330,870,.29,.225,.009,0,"triangle",[[.056,.9],[.113,.58],[.155,.18]]),x("jump","cloth",.79,.265,.045,{bandpass:!0,cutoff:880,endCutoff:3400,highpass:350,offset:.09,contour:[[.1,.85],[.17,.43],[.2,.15]]}),!0):(p(),!1)}function S(){if(!_())return p(),!1;const k=1174.66;return v("token",k,k*.993,.123,.325,.0018),v("token",k*2.756,k*2.748,.026,.19,.0014),v("token",k*4.103,k*4.092,.01,.115,.001),x("token","strike",.01,.022,.001,{cutoff:5100,endCutoff:2800,highpass:1800}),!0}function E(){return _()?(d("footstep"),u(),v("train-impact",138,49,.188,.16,.004),v("train-impact",244,117,.052,.095,.002,0,"triangle"),x("train-impact","foot",.156,.105,.003,{cutoff:1390,endCutoff:395,highpass:100}),!0):!1}function T(k){const z=!!k;return(z||z!==o)&&p(),o=z,o}function N(k,{keepTrainImpact:z=!1}={}){const P=!!k;return(!P||P!==r)&&p(!P&&z),r=P,r}function F(){p()}return{update:b,roll:A,token:S,jump:C,trainImpact:E,setMuted:T,setEnabled:N,reset:F}}const Dh=1,wM=.28,Nh=Math.PI*2;function AM(){const i=new or;for(let n=0;n<10;n++){const s=Math.PI/2+n*Math.PI/5,r=n%2===0?.12:.052,o=Math.cos(s)*r,a=Math.sin(s)*r;n===0?i.moveTo(o,a):i.lineTo(o,a)}i.closePath();const e=.032,t=new ar(i,{depth:e,bevelEnabled:!0,bevelThickness:.009,bevelSize:.009,bevelSegments:1});return t.translate(0,0,-e/2),t}function RM({reducedMotion:i=!1}={}){const e=new ot;e.name="train-impact-stars",e.visible=!1;const t=AM(),n={transparent:!0,depthWrite:!1,toneMapped:!1},s=new zt({...n,color:"#ffe27b"}),r=new zt({...n,color:"#f3a634"}),o=Array.from({length:3},()=>{const h=new Ye(t,[s,r]);return e.add(h),h});let a=0;function c(h){for(let d=0;d<o.length;d++){const p=.29+Nh*(d/o.length+1.25*h),_=o[d];_.position.set(.39*Math.cos(p),.085*Math.sin(p),.3*Math.sin(p)),_.rotation.set(0,.35*Math.sin(p),-.19+d*.2+h*Nh*.65)}}function l(){a=Dh,e.visible=!0,s.opacity=r.opacity=1,c(0)}function u(){a=0,e.visible=!1}function f(h,d,p,_){if(e.position.set(d,p,_),!!e.visible){if(a-=Math.max(0,h),a<=1e-8){u();return}i||c(Dh-a),s.opacity=r.opacity=Math.min(1,a/wM)}}return{root:e,trigger:l,update:f,reset:u}}let ns;function CM(){if(!ns){ns=Zd(),ns.name="iron-basin-shield";for(const e of[...ns.children])e.material.metalness<.9&&ns.remove(e);const i=new Ye(new Wi(.5,.016,6,40),new zt({color:"#80dfff",transparent:!0,opacity:.85,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=-.08,ns.add(i)}return ns.clone()}const Xr=.41,qr=.2,Uh=.275;let zc;function mp(i,e,t,n=8){return new ar(i,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:1,curveSegments:n}).translate(0,0,-e/2)}function Fh(i,e){const t=new or,n=i>0?0:-Math.PI;t.moveTo(0,-Xr),t.absarc(0,0,Xr,-Math.PI/2,n,i<0),t.lineTo(i*Xr,Uh),t.lineTo(i*qr,Uh),t.lineTo(i*qr,0),t.absarc(0,0,qr,n,-Math.PI/2,i>0),t.closePath();const s=mp(t,.168,.014),r=new Float32Array(s.attributes.position.count*3),o=new He(e);for(let a=0;a<r.length;a+=3)o.toArray(r,a);return s.setAttribute("color",new Yt(r,3)),s}function Oh(i){const e=Xr-qr,t=new or;return t.moveTo(-e/2,.258),t.lineTo(e/2,.258),t.lineTo(e/2,.39),t.lineTo(-e/2,.39),t.closePath(),mp(t,.19,.013).translate(i*(Xr+qr)/2,0,0)}function Bh(i,e,t){const n=qi(i,!1);for(const r of i)r.dispose();if(!n)throw new Error("Could not merge magnet "+e);n.clearGroups(),n.computeBoundingBox(),n.computeBoundingSphere();const s=new Ye(n,t);return s.name=e,s}function PM(){const i=new ot;i.name="magnet-pickup",i.userData={collectible:"magnet"};const e=new Nt({vertexColors:!0,roughness:.34,metalness:.22}),t=Bh([Fh(-1,"#f04743"),Fh(1,"#266bea")],"enamel-horseshoe",e);t.castShadow=!0,t.receiveShadow=!0;const n=new Nt({color:"#edf4fa",roughness:.24,metalness:.77}),s=Bh([Oh(-1),Oh(1)],"silver-pole-tips",n);s.receiveShadow=!0;const r=new Wi(.47,.011,5,28).rotateX(Math.PI/2),o=new Ye(r,new zt({color:"#76e6ff",transparent:!0,opacity:.7,depthWrite:!1,toneMapped:!1}));return o.name="cyan-magnet-halo",o.position.y=-.435,i.add(t,s,o),i}function LM(){return zc||(zc=PM()),zc.clone()}class gp extends ur{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new FM(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new qM(t)}),this.register(function(t){return new YM(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new kM(t)}),this.register(function(t){return new zM(t)}),this.register(function(t){return new HM(t)}),this.register(function(t){return new VM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new GM(t)}),this.register(function(t){return new BM(t)}),this.register(function(t){return new XM(t)}),this.register(function(t){return new WM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new KM(t)}),this.register(function(t){return new $M(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Fr.extractUrlBase(e);o=Fr.resolveURL(l,this.path)}else o=Fr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Dd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_p){try{o[pt.KHR_BINARY_GLTF]=new JM(e)}catch(f){s&&s(f);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ub(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case pt.KHR_MATERIALS_UNLIT:o[f]=new NM;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[f]=new ZM(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[f]=new QM;break;case pt.KHR_MESH_QUANTIZATION:o[f]=new eb;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function IM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class DM{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new He(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],dn);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new zi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Nd(u),l.distance=f;break;case"spot":l=new tg(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class NM{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){const s=[];e.color=new He(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}}class UM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class FM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}}class OM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class BM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class kM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ft)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class zM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class HM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],dn),Promise.all(r)}}class VM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class GM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ft)),Promise.all(r)}}class WM{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class XM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class qM{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class YM{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class jM{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class KM{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}}class $M{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Un.TRIANGLES&&l.mode!==Un.TRIANGLE_STRIP&&l.mode!==Un.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(const p of f){const _=new it,m=new D,g=new kn,M=new D(1,1,1),v=new us(p.geometry,p.material,h);for(let x=0;x<h;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,_.compose(m,g,M));for(const x in c)if(x==="_COLOR_0"){const y=c[x];v.instanceColor=new Ul(y.array,y.itemSize,y.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,c[x]);Dt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const _p="glTF",wr=12,kh={JSON:1313821514,BIN:5130562};class JM{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_p)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-wr,r=new DataView(e,wr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===kh.JSON){const l=new Uint8Array(e,wr+o,a);this.content=n.decode(l)}else if(c===kh.BIN){const l=wr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ZM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=tu[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=tu[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],d=Ws[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(const p in d.attributes){const _=d.attributes[p],m=c[p];m!==void 0&&(_.normalized=m)}f(d)},a,l,dn,h)})})}}class QM{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class eb{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}}class xp extends uo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*l,_=p-l,m=-2*d+3*h,g=d-h,M=1-m,v=g-h+f;for(let x=0;x!==a;x++){const y=o[_+x+a],b=o[_+x+c]*u,A=o[p+x+a],C=o[p+x]*u;r[x]=M*y+v*b+m*A+g*C}return r}}const tb=new kn;class nb extends xp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return tb.fromArray(r).normalize().toArray(r),r}}const Un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zh={9728:hn,9729:nn,9984:Kh,9985:Zo,9986:Rr,9987:An},Hh={33071:Oi,33648:la,10497:ei},Hc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ib={CUBICSPLINE:void 0,LINEAR:Qr,STEP:Zr},Vc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),i.DefaultMaterial}function is(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function ob(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ab(i){let e;const t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gc(t.attributes):e=i.indices+":"+Gc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Gc(i.targets[n]);return e}function Gc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const lb=new it;class ub{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new IM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Q0(this.options.manager):this.textureLoader=new sg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return is(r,a,s),ii(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Fr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Hc[s.type],a=Ws[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Yt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Hc[s.type],l=Ws[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,m;if(d&&d!==f){const g=Math.floor(h/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let v=t.cache.get(M);v||(_=new l(a,g*d,s.count*d/u),v=new $m(_,d/u),t.cache.add(M,v)),m=new pu(v,c,h%d/u,p)}else a===null?_=new l(s.count*c):_=new l(a,h,s.count*c),m=new Yt(_,c,p);if(s.sparse!==void 0){const g=Hc.SCALAR,M=Ws[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,y=new M(o[1],v,s.sparse.count*g),b=new l(o[2],x,s.sparse.count*c);a!==null&&(m=new Yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,C=y.length;A<C;A++){const S=y[A];if(m.setX(S,b[A*c]),c>=2&&m.setY(S,b[A*c+1]),c>=3&&m.setZ(S,b[A*c+2]),c>=4&&m.setW(S,b[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=zh[h.magFilter]||nn,u.minFilter=zh[h.minFilter]||An,u.wrapS=Hh[h.wrapS]||ei,u.wrapT=Hh[h.wrapT]||ei,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==hn&&u.minFilter!==nn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,d){let p=h;t.isImageBitmapLoader===!0&&(p=function(_){const m=new $t(_);m.needsUpdate=!0,h(m)}),t.load(Fr.resolveURL(f,r.path),p,void 0,d)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),ii(f,o),f.userData.mimeType=o.mimeType||cb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new xd,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new _d,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Nt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){const f=s[pt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],dn),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Ft)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Fn);const u=r.alphaMode||Vc.OPAQUE;if(u===Vc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Vc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zt){const f=r.emissiveFactor;a.emissive=new He().setRGB(f[0],f[1],f[2],dn)}return r.emissiveTexture!==void 0&&o!==zt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),ii(f,r),t.associations.set(f,{materials:e}),r.extensions&&is(s,f,r),f})}createUniqueName(e){const t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Vh(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=ab(l),f=s[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Vh(new Ot,l,t),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?sb(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,p=u.length;d<p;d++){const _=u[d],m=o[d];let g;const M=l[d];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new md(_,M):new Ye(_,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Un.TRIANGLE_STRIP?g.geometry=uh(g.geometry,id):m.mode===Un.TRIANGLE_FAN&&(g.geometry=uh(g.geometry,Dl));else if(m.mode===Un.LINES)g=new i0(_,M);else if(m.mode===Un.LINE_STRIP)g=new _u(_,M);else if(m.mode===Un.LINE_LOOP)g=new s0(_,M);else if(m.mode===Un.POINTS)g=new r0(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&ob(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ii(g,r),m.extensions&&is(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&is(s,f[0],r),f[0];const h=new ot;r.extensions&&is(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(dt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ca(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ii(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new it;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new mu(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){const d=s.channels[f],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",M)),l.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],d=f[1],p=f[2],_=f[3],m=f[4],g=[];for(let v=0,x=h.length;v<x;v++){const y=h[v],b=d[v],A=p[v],C=_[v],S=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const E=n._createAnimationTracks(y,b,A,C,S);if(E)for(let T=0;T<E.length;T++)g.push(E[T])}const M=new q0(r,void 0,g);return ii(M,s),M})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,lb)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new gd:l.length>1?u=new ot:l.length===1?u=l[0]:u=new Dt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),ii(u,r),r.extensions&&is(n,u,r),r.matrix!==void 0){const f=new it;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new ot;n.name&&(r.name=s.createUniqueName(n.name)),ii(r,n),n.extensions&&is(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,d]of s.associations)(h instanceof Qn||h instanceof $t)&&f.set(h,d);return u.traverse(h=>{const d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Ui[r.path]===Ui.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Ui[r.path]){case Ui.weights:l=Js;break;case Ui.rotation:l=Zs;break;case Ui.translation:case Ui.scale:l=Qs;break;default:switch(n.itemSize){case 1:l=Js;break;case 2:case 3:default:l=Qs;break}break}const u=s.interpolation!==void 0?ib[s.interpolation]:Qr,f=this._getArrayFromAccessor(n);for(let h=0,d=c.length;h<d;h++){const p=new l(c[h]+"."+Ui[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=nu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Zs?nb:xp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function fb(i,e,t){const n=e.attributes,s=new Ai;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){const u=nu(Ws[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new D,c=new D;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){const _=nu(Ws[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new di;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Vh(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=tu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return _t.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),ii(i,e),fb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?rb(i,e.targets,t):i})}const hb={idle:{drop:.36,bend:.14,swing:-.12},run:{drop:.3,bend:.82,swing:.12},jump:{drop:.02,bend:.3,swing:-.45},fly:{drop:-.32,bend:.1,swing:-.08},slide:{drop:.22,bend:.46,swing:-.69}};function db(i){const e=new Map(i.map(f=>[f.name,f])),t=new Map(i.map(f=>[f,f.quaternion.clone()])),n=new pn,s=new kn,r=i.filter(f=>f.name.startsWith("J_Sec_Hair1_")),o=i.filter(f=>/^dress_0_\d+$/.test(f.name)),a=["左","右"].map((f,h)=>{const d=h===0?-1:1,p=e.get(f+"ひじ"),_=new D(-.574,d*.819,0),m=e.get(f+"手首");if(p&&m){const g=p.worldToLocal(m.getWorldPosition(new D));_.set(g.y,-g.x,0)}return{side:f,sign:d,elbow:p,axis:_.normalize(),phase:h*Math.PI}});function c(f,h=0,d=0,p=0,_=1){const m=typeof f=="string"?e.get(f):f;m&&(s.setFromEuler(n.set(h,d,p,"XYZ")).premultiply(t.get(m)),m.quaternion.slerp(s,_))}function l(f,h="idle",d=1/60){const p=1-Math.exp(-18*d),_=h==="run",m=h==="jump",g=h==="slide",M=h==="fly",v=f*(_?12:2),x=_?.65:0;c("上半身",g?.52:_?.1:0,0,_?Math.sin(v)*.025:0,p),c("上半身2",g?.22:0,0,0,p),c("頭",M?-.49:0,0,Math.sin(f*1.6)*.016,p);const y=hb[h];for(const{side:b,sign:A,elbow:C,axis:S,phase:E}of a){const T=Math.sin(v+E);c(b+"腕",y.swing-T*x*.75,0,A*y.drop,p),C&&(s.setFromAxisAngle(S,y.bend).premultiply(t.get(C)),C.quaternion.slerp(s,p)),c(b+"足D",M?-.04+T*.025:g?-.95:m?-.38:T*x,0,0,p),c(b+"ひざD",M?.1:g?1.65:m?.95:_?.18+Math.max(0,T)*.85:0,0,0,p),c(b+"足首D",M?.32:g?-.45:m?-.2:_?-.1-Math.max(0,T)*.25:0,0,0,p)}r.forEach((b,A)=>c(b,(_?.065:0)+Math.sin(v*.6+A)*.032,0,Math.sin(v*.45+A)*.02,p)),o.forEach((b,A)=>c(b,Math.sin(v+A*.37)*(_?.032:.012),0,Math.cos(v+A*.37)*(_?.025:.008),p)),c("J_Opt_C_FoxTail1_01_1",Math.sin(v*.6)*.045,Math.sin(v*.55)*.07,0,p)}function u(){for(const f of i)f.quaternion.copy(t.get(f));l(0,"idle",10)}return u(),{update:l,reset:u}}async function pb(i){const e=await new gp().loadAsync("/models/whale-girl.glb",i),t=[];if(e.scene.traverse(m=>{m.isSkinnedMesh&&t.push(m)}),!t.length)throw new Error("模型没有可用的骨骼网格");const n=t[0],s=new Ot;for(const[m,g]of Object.entries(n.geometry.attributes))s.setAttribute(m,g);s.morphAttributes=n.geometry.morphAttributes,s.morphTargetsRelative=!0;const r=[],o=[];for(const m of t){const g=m.material;g.opacity<.01||(s.addGroup(r.length,m.geometry.index.count,o.length),r.push(...m.geometry.index.array),o.push(g))}s.setIndex(r),s.computeBoundingBox(),s.computeBoundingSphere();const a=new md(s,o);a.name="WhaleGirl",a.bind(n.skeleton,n.bindMatrix),a.castShadow=!0,a.frustumCulled=!1,a.morphTargetDictionary={blink:0},a.morphTargetInfluences=[0],n.parent.add(a);for(const m of t)m.parent.remove(m);const c=new ot,l=new ot;c.add(l),l.add(e.scene);const u=e.parser.json.extras.visibleBounds,f=3.15/(u.max[1]-u.min[1]);e.scene.scale.setScalar(f),e.scene.position.y=-u.min[1]*f;const h=a.skeleton.bones,d=db(h),p=h.find(m=>m.name==="頭");if(!p)throw new Error("模型缺少头部骨骼");const _={root:c,body:l,head:p,bones:h,mesh:a,resetPose:d.reset};return _.animate=(m,g,M,v,x=1/60,y=!1)=>{d.update(m,y?"fly":v?"slide":M>0?"jump":g?"run":"idle",x),l.position.y=dt.damp(l.position.y,v?-.42:g?Math.abs(Math.sin(m*12))*.043:Math.sin(m*2)*.028,18,x),l.rotation.x=dt.damp(l.rotation.x,v?.28:M>0?-.045:0,16,x);const b=m%4.2;a.morphTargetInfluences[0]=b>3.92&&b<4.1?Math.sin((b-3.92)/.18*Math.PI):0},_}const mb={idle:{lean:0,elbow:-.1,tail:.09,frontFold:0},run:{lean:.13,elbow:-.94,tail:.3,frontFold:-.16},jump:{lean:.14,elbow:-.72,tail:.09,frontFold:-.26},fly:{lean:0,elbow:-.13,tail:.04,frontFold:0},slide:{lean:.63,elbow:-1.05,tail:.56,frontFold:-.48}};function gb(i){const e=new Map(i.map(l=>[l.name,l])),t=new pn,n=new kn,s=i.filter(l=>/^hair_.*_01(?:_[LR])?$/.test(l.name)),r=i.filter(l=>/^skirt_.*_01(?:_[LR])?$/.test(l.name)),o=["L","R"].map((l,u)=>({sign:u===0?1:-1,shoulder:e.get("DEF-upper_arm_"+l),elbow:e.get("DEF-forearm_"+l),thigh:e.get("DEF-thigh_"+l),knee:e.get("DEF-shin_"+l),ankle:e.get("DEF-foot_"+l)}));function a(l,u,f){const h=1-Math.exp(-19*f),d=mb[u],p=u==="run",_=u==="jump",m=u==="slide",g=p?Math.sin(12*l):0,M=Math.sin(l*2.1);function v(b,A,C=0,S=0){n.setFromEuler(t.set(A,C,S)),b.quaternion.slerp(n,h)}const x=u==="idle"?.01*M:d.lean;v(e.get("DEF-spine_002"),x,.09*g),v(e.get("DEF-spine_006"),u==="fly"?-.49:-x*.48,-.06*g,.025*M);for(const b of o){const A=b.sign*g;if(v(b.elbow,d.elbow),u==="fly")v(b.shoulder,.06,0,.73*b.sign),v(b.thigh,-.04+b.sign*M*.025),v(b.knee,.1),v(b.ankle,.32);else if(m)v(b.shoulder,.32,0,-.095*b.sign),v(b.thigh,-1.18),v(b.knee,1.89),v(b.ankle,-.53);else if(_)v(b.shoulder,.15,0,.48*b.sign),v(b.thigh,-.65+b.sign*.14),v(b.knee,1.2),v(b.ankle,.17);else{const C=Math.max(0,A),S=p?-.2:-.095+.035*M;v(b.shoulder,A*.63,0,b.sign*S),v(b.thigh,-A*.35-C*.14),v(b.knee,p?.14+C*.22+Math.max(0,-A)*.58:0),v(b.ankle,-.18*A)}}for(const[b,A]of s.entries()){const C=Math.sin(l*(p?10:2.2)+b*.58);v(A,(p?.12:0)+C*.03,0,.027*M)}const y=d.frontFold*(p?Math.abs(g):1);for(const b of r){const A=b.name.includes("front"),C=b.name.includes("back");v(b,(A?y:0)+(p&&C?.16:0)+.02*g,0,.028*g)}v(e.get("tail_01"),d.tail,.09*M,.1*M),v(e.get("tail_03"),.08*Math.sin(l*3),0,.16*Math.sin(l*3.3))}function c(){for(const l of i)l.quaternion.identity();a(0,"idle",1)}return c(),{update:a,reset:c}}const vp="deepseek-rice-run.character.v1",Lr={classic:{name:"经典鲸鱼娘",credit:"模型：水原镜 · MMD 绑定：耶栗Yaki",load:pb},maid:{name:"鲸尾女仆",credit:"DeepSeek · 模型：xxxxxxur",load:vb}};function _b(i){try{const e=(i??globalThis.localStorage).getItem(vp);if(Object.hasOwn(Lr,e))return e}catch{}return"classic"}function xb(i,e){try{(e??globalThis.localStorage).setItem(vp,i)}catch{}}async function vb(i){const e=await new gp().loadAsync("/models/whale-maid.glb",i),t=new ot,n=new ot;t.add(n),n.add(e.scene);const s=e.parser.json.extras.visibleBounds,r=3.15/(s.max[1]-s.min[1]);e.scene.scale.setScalar(r),e.scene.position.y=-s.min[1]*r;const o=[],a=[];e.scene.traverse(f=>{f.isBone&&o.push(f),f.isSkinnedMesh&&(f.frustumCulled=!1,f.castShadow=!0,f.morphTargetDictionary?.blink!==void 0&&a.push(f))});const c=o.find(f=>f.name==="DEF-spine_006");if(!c)throw new Error("鲸尾女仆缺少头部骨骼");const l=gb(o);function u(f,h,d,p,_=1/60,m=!1){const g=m?"fly":p?"slide":d>0?"jump":h?"run":"idle";l.update(f,g,_);const M=h?Math.abs(Math.sin(f*12))*.065:Math.sin(f*2.1)*.018;n.position.y=dt.damp(n.position.y,p?-.61:M,18,_);const v=f%4.5,x=v>4.1&&v<4.28?Math.sin((v-4.1)*Math.PI/.18):0;for(const y of a)y.morphTargetInfluences[y.morphTargetDictionary.blink]=x}return{root:t,body:n,head:c,animate:u,resetPose:l.reset,impactHeadOffset:.84}}function yb(i,e,t,n,s){const r=i.image,o=Math.min(2,window.devicePixelRatio,2048/Math.max(e,t)),a=Math.round(e*o),c=Math.round(t*o);(r.width!==a||r.height!==c)&&i.dispose(),r.width=a,r.height=c;const l=r.getContext("2d");l.scale(o,o);const u=e/2,f=n+s*.48,h=l.createLinearGradient(0,0,0,t);h.addColorStop(0,"#103869"),h.addColorStop(.48,"#176e9c"),h.addColorStop(1,"#081c3c"),l.fillStyle=h,l.fillRect(0,0,e,t);const d=l.createRadialGradient(u,n,0,u,n,s*.74);d.addColorStop(0,"#aaf5ffcf"),d.addColorStop(.57,"#5bd6ef62"),d.addColorStop(1,"#48ccff00"),l.fillStyle=d,l.fillRect(0,0,e,t);function p(m,g,M,v,x){l.beginPath(),l.ellipse(u,m,g,M,0,0,Math.PI*2),v&&(l.fillStyle=v,l.fill()),x&&(l.strokeStyle=x,l.stroke())}for(let m=0;m<60;m++){const g=e*(m*.61803399%1),M=t*(m*.40731%1),v=m%6===0?4+m%7:1+m%3*.5;l.beginPath(),l.arc(g,M,v,0,Math.PI*2),l.strokeStyle="#d3f8ff40",l.stroke(),l.fillStyle="#c3fbff1c",l.fill()}const _=Math.min(e*.38,s*.36);p(f+s*.018,_,s*.065,"#082e51ad","#89e5ff4d"),p(f,_,s*.065,"#2380a5","#9aeaff"),p(f,_*.93,s*.056,"#69c8e4","#c4f8ffb0"),p(f,_*.66,s*.041,null,"#e4fbff77"),p(f,_*.4,s*.023,"#17447655"),i.needsUpdate=!0}function Mb(){const i=new no,e=new tn(32,1,.1,50),t=new rr(document.createElement("canvas"));t.colorSpace=Ft,i.background=t;const n=new zi("#fff3e5",1.85),s=new zi("#c7e5ff",2.1);n.position.set(-3,6,8),s.position.set(3,3,-5),i.add(n,s,new ga("#ffffff","#d5e1ff",2.08));const r=document.getElementById("character-stage");function o(){const a=r.getBoundingClientRect(),c=window.innerWidth,l=window.innerHeight,u=a.top+a.height*.495,f=window.matchMedia("(max-width:700px) and (orientation:portrait)").matches,h=Math.max(1,Math.min(a.height*.83,c*(f?1.22:.68),690)),d=dt.degToRad(e.fov/2),p=l*1.575/(h*Math.tan(d));e.setViewOffset(c,l,0,l/2-u,c,l),e.position.set(0,1.62,p),e.lookAt(0,1.56,0),yb(t,c,l,u,h)}return{scene:i,camera:e,resize:o}}async function bb(i,e,t){const n=b=>document.getElementById(b),s=n("character-panel"),r=[...s.querySelectorAll('input[name="character"]')],o=n("character-confirm"),a=n("character-message"),c=new Map;let l,u,f=_b(),h,d=0,p=0,_=null;function m(b,A){if(!c.has(b)){const C=Lr[b].load(A).catch(S=>{throw c.delete(b),S});c.set(b,C)}return c.get(b)}function g(){const b=Lr[f];h.root.position.set(0,.17,3),h.root.rotation.set(0,0,0),h.root.visible=!0,h.resetPose(),e.add(h.root),t(h),n("current-portrait").src="/models/"+f+"-portrait.webp",n("current-character").textContent=b.name,n("model-credit").textContent=b.credit}async function M(b){const A=++d,C=Lr[b];o.disabled=!0,o.textContent="确认选择",p=0,a.textContent="正在加载"+C.name+"…",n("character-credit").textContent=C.credit,n("character-notice").href=b==="maid"?"/models/whale-maid-NOTICE.txt":"/models/MODEL-NOTICE.txt",u&&l.scene.remove(u.root),u=null;try{const S=await m(b);if(A!==d)return;u=S,S.root.position.set(0,0,0),S.root.rotation.set(0,0,0),S.resetPose(),l.scene.add(S.root),a.textContent="左右拖动，旋转查看",o.disabled=!1}catch{if(A!==d)return;a.textContent="角色加载失败，请重试或选择另一个角色。",o.textContent="重新加载",o.disabled=!1}}function v(){l??=Mb(),e.remove(h.root),document.body.classList.add("selecting-character"),s.showModal(),l.resize();const b=r.find(A=>A.value===f);b.checked=!0,b.focus({preventScroll:!0}),M(f)}function x(){++d,_=null,u&&l.scene.remove(u.root),u=null,document.body.classList.remove("selecting-character"),g(),s.close(),n("character-open").focus({preventScroll:!0})}n("character-close").onclick=x,s.addEventListener("cancel",b=>{b.preventDefault(),x()});for(const b of r)b.onchange=()=>void M(b.value);o.onclick=()=>{const b=r.find(A=>A.checked);if(!u){b.focus({preventScroll:!0}),M(b.value);return}f=b.value,h=u,xb(f),x()};const y=n("character-stage");y.addEventListener("touchmove",b=>{b.cancelable&&b.preventDefault()},{passive:!1}),y.onpointerdown=b=>{!b.isPrimary||!u||(y.setPointerCapture(b.pointerId),_={id:b.pointerId,start:b.clientX,angle:p})},y.onpointermove=b=>{_?.id===b.pointerId&&(p=_.angle+(b.clientX-_.start)*.013)},y.onlostpointercapture=()=>{_=null},window.addEventListener("resize",()=>{s.open&&l.resize()});try{h=await m(f,b=>{b.total&&(n("loading").textContent="正在加载"+Lr[f].name+"… "+Math.round(b.loaded/b.total*100)+"%")})}catch(b){if(f==="classic")throw b;f="classic",h=await m(f)}return g(),n("character-open").onclick=v,n("character-open").disabled=!1,{get isOpen(){return s.open},render(b,A){u&&(u.root.rotation.y=p,u.animate(b,!1,0,!1,A)),i.render(l.scene,l.camera)}}}const Gh=i=>Number.isFinite(i)&&i>=0?Math.floor(i):0;function Sb(i,e,t){e=Gh(e),t=Gh(t);const n=i.played===0;return{distance:e,rice:t,distanceRecord:n||e>i.maxDistance,riceRecord:n||t>i.maxRice,records:{played:i.played+1,maxDistance:Math.max(i.maxDistance,e),maxRice:Math.max(i.maxRice,t)}}}function yp(i){if(typeof i!="string")throw new TypeError("请输入昵称");const e=i.normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g,"").replace(/\s+/gu," ").trim();if(!e)throw new RangeError("请输入昵称");if(Array.from(e).length>16)throw new RangeError("昵称最多 16 个字符");return e}const Eb="https://api.deepseek-rice-run.xyz/api",$o="deepseek-rice-run.account-active.v2",Wh="deepseek-rice-run.account-scores.v2.",Wc="deepseek-rice-run.account-run.v2.",Mp=/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/,Du=["played","maxDistance","maxRice","totalRice","totalTokens"],Xc="暂时连不上服务器，请稍后重试",Yr=i=>Number.isSafeInteger(i)&&i>=0;function qc(i){if(typeof i?.id!="string"||!Mp.test(i.id))return null;try{return{id:i.id,nickname:yp(i.nickname)}}catch{return null}}function Ar(i){return Object.fromEntries(Du.map(e=>[e,Yr(i?.[e])?i[e]:0]))}function Yc(i,e){return Object.fromEntries(Du.map(t=>[t,Math.max(i[t],e[t])]))}function Tb(i){return typeof i?.runId=="string"&&Mp.test(i.runId)&&[i.distance,i.rice,i.tokens].every(Yr)}function wb(i,{distance:e,rice:t,tokens:n}){const s=(r,o)=>Math.min(Number.MAX_SAFE_INTEGER,r+o);return{played:s(i.played,1),maxDistance:Math.max(i.maxDistance,e),maxRice:Math.max(i.maxRice,t),totalRice:s(i.totalRice,t),totalTokens:s(i.totalTokens,n)}}function Ab({baseUrl:i,storage:e,fetcher:t=globalThis.fetch}={}){const n=["localhost","127.0.0.1"].includes(globalThis.location?.hostname),s=(i??(n?"/api":Eb)).replace(/\/$/,"")+"/accounts",r=new Map,o=new Map,a=new Map,c=()=>e??globalThis.localStorage;let l=qc(h($o)),u=!!l,f=0;function h(S){try{return JSON.parse(c().getItem(S))}catch{return null}}function d(S,E){try{return c().setItem(S,JSON.stringify(E)),!0}catch{return!1}}function p(S){const E=Wc+S+".",T=new Map;try{const N=c();for(let F=0;F<N.length;F++){const k=N.key(F);k?.startsWith(E)&&T.set(k,h(k))}}catch{}for(const[N,F]of o)N.startsWith(E)&&T.set(N,F);return[...T.values()].filter(Tb)}function _(S){let E=Yc(Ar(h(Wh+S)),Ar(r.get(S)));const T=[];for(const N of p(S))N.acknowledged?E=Yc(E,Ar(N.acknowledged)):T.push(N);return{scores:E,pending:T}}function m(S,E){return d(Wh+S,E)?(r.delete(S),!0):(r.set(S,E),!1)}function g(S,E){d(S,E)?o.delete(S):o.set(S,E)}function M(S,E,T){const N=Wc+S+"."+E.runId;if(g(N,{...E,acknowledged:T}),m(S,_(S).scores))try{c().removeItem(N),o.delete(N)}catch{}}async function v(S,E){const T=new AbortController,N=setTimeout(()=>T.abort(),15e3);try{const F={Accept:"application/json"};E&&(F["Content-Type"]="application/json");const k=await t(s+S,{method:E?"POST":"GET",headers:F,body:E?JSON.stringify(E):void 0,credentials:"omit",cache:"no-store",signal:T.signal}),z=await k.json();if(!k.ok)throw Object.assign(new Error(typeof z?.error=="string"?z.error:Xc),{status:k.status});return z}catch(F){throw Number.isInteger(F?.status)?F:new Error(Xc,{cause:F})}finally{clearTimeout(N)}}function x(S,E){const T=qc(S?.profile);if(!T||E&&T.id!==E||!Du.every(N=>Yr(S.scores?.[N])))throw new Error("服务器返回的账号资料无效，请重试");return{profile:T,scores:Ar(S.scores)}}function y(S){l=S.profile;const E=_(l.id);E.pending.length||m(l.id,Yc(E.scores,S.scores))}async function b(S,E){const T=yp(E),N=++f,F=x(await v(S,{nickname:T}));return N===f&&(y(F),u=d($o,l),C(l.id)),l}async function A(){if(!l)return null;const S=l.id,E=++f;try{const T=x(await v("/"+S),S);E===f&&(y(T),C(S))}catch(T){if(E!==f)return l;if(T.status!==404)throw T;if(l=null,u=!1,qc(h($o))?.id===S)try{c().removeItem($o)}catch{}}return l}function C(S){if(a.has(S))return a.get(S);const E=_(S).pending[0];if(!E)return Promise.resolve(!0);const T=(async()=>{try{for(let N=E;N;N=_(S).pending[0]){const F=x(await v("/"+S+"/runs",N),S);M(S,N,F.scores)}return!0}catch{return!1}finally{a.delete(S)}})();return a.set(S,T),T}return{getProfile:()=>l,isRemembered:()=>u,getScores(){if(!l)return Ar();const{scores:S,pending:E}=_(l.id);return E.reduce(wb,S)},register:S=>b("/register",S),login:S=>b("/login",S),restore:A,flush:()=>l?C(l.id):Promise.resolve(!1),submitRun({distance:S,rice:E,tokens:T}){if(!l||![S,E,T].every(Yr))return Promise.resolve(!1);const N=l.id,F={runId:crypto.randomUUID(),distance:S,rice:E,tokens:T};return g(Wc+N+"."+F.runId,F),C(N)},async getLeaderboard(S="distance",E=1){l&&await C(l.id);const T=await v("/leaderboard?"+new URLSearchParams({board:S,page:String(E),pageSize:"50"}));if(!Array.isArray(T?.entries)||!Yr(T.total)||T.board!==S)throw new Error(Xc);return T}}}function Rb(i){const e=F=>document.getElementById(F);let t=!1,n=!1,s="distance",r=1,o=0,a=0,c=()=>{},l,u="register",f=!1,h=!!i.getProfile(),d=!1;const p=F=>!e(F).classList.contains("hidden"),_=()=>p("nickname-panel")||p("leaderboard-panel"),m=()=>t&&!h&&!!i.getProfile()&&!_();function g(){e("start").disabled=!m()}function M(){const F=i.getProfile();e("player-name").textContent=F?.nickname??"小鲸鱼",e("player-name").title=F?.nickname??"",e("profile-storage-warning").classList.toggle("hidden",!F||i.isRemembered()),e("change-nickname").disabled=h,e("change-nickname").textContent=h?"恢复登录中…":"切换玩家",g()}function v(){c(i.getProfile(),i.getScores())}function x(F){u=F;const k=u==="login";e("nickname-title").textContent=k?"登录玩家":"注册玩家",e("nickname-help").textContent=k?"输入原来的昵称，继续使用你的成绩。":"用一个昵称创建玩家，保存你的成绩。",e("nickname-save").textContent=k?"登录":"注册",e("nickname-mode").textContent=k?"新玩家？注册":"已有昵称？登录",e("nickname-error").textContent=""}function y(F=!1){h||f||(n=F,l=document.activeElement,e("nickname-input").value="",x(F?"register":"login"),e("nickname-cancel").classList.toggle("hidden",F),e("nickname-panel").classList.remove("hidden"),g(),e("nickname-input").focus({preventScroll:!0}))}function b(){e("nickname-panel").classList.add("hidden"),M(),[l,e("start"),e("change-nickname")].find(k=>k?.isConnected&&!k.disabled&&k.offsetParent!==null&&k.tabIndex>=0)?.focus({preventScroll:!0})}function A(F){f=F,e("nickname-form").setAttribute("aria-busy",String(F)),e("nickname-input").readOnly=F;for(const k of["nickname-save","nickname-mode","nickname-cancel"])e(k).disabled=F;e("nickname-save").textContent=F?u==="login"?"登录中…":"注册中…":u==="login"?"登录":"注册"}e("nickname-form").addEventListener("submit",async F=>{if(F.preventDefault(),!f){e("nickname-error").textContent="",A(!0),e("nickname-input").focus({preventScroll:!0});try{const k=e("nickname-input").value;u==="login"?await i.login(k):await i.register(k)}catch(k){e("nickname-error").textContent=k.message;return}finally{A(!1)}b(),v(),T()}}),e("nickname-mode").onclick=()=>{f||(x(u==="register"?"login":"register"),e("nickname-input").focus({preventScroll:!0}))},e("nickname-cancel").onclick=()=>{!n&&!f&&b()},e("change-nickname").onclick=()=>y();function C(){e("leaderboard-distance").setAttribute("aria-selected",String(s==="distance")),e("leaderboard-rice").setAttribute("aria-selected",String(s==="rice"))}async function S(){const F=++a,k=s,z=r;e("leaderboard-list").replaceChildren(),e("leaderboard-status").textContent="正在加载排行榜…",["leaderboard-refresh","leaderboard-prev","leaderboard-next"].some(P=>e(P)===document.activeElement)&&e("leaderboard-close").focus({preventScroll:!0}),e("leaderboard-refresh").disabled=!0,e("leaderboard-prev").disabled=!0,e("leaderboard-next").disabled=!0;try{const P=await i.getLeaderboard(k,z);if(F!==a||!p("leaderboard-panel"))return;o=P.total,e("leaderboard-status").textContent=o?"共 "+o+" 位玩家":"还没有成绩，跑一局来冲榜吧。";for(const B of P.entries){const I=document.createElement("li"),O=document.createElement("span"),V=document.createElement("span"),j=document.createElement("strong");O.className="rank-position",O.textContent=String(B.rank).padStart(2,"0"),V.className="rank-name",V.textContent=B.nickname,V.title=B.nickname,j.className="rank-score",j.textContent=(k==="distance"?"最远距离：":"吃白饭数：")+Number(B.value).toLocaleString("zh-CN")+(k==="distance"?" 米":" 盆"),I.classList.toggle("is-me",B.playerId===i.getProfile()?.id),I.classList.toggle("top-three",B.rank<=3),I.append(O,V,j),e("leaderboard-list").append(I)}e("leaderboard-page").textContent="第 "+r+" / "+Math.max(1,Math.ceil(o/50))+" 页",e("leaderboard-prev").disabled=r<=1,e("leaderboard-next").disabled=r*50>=o}catch{if(F!==a||!p("leaderboard-panel"))return;e("leaderboard-status").textContent="排行榜暂时连接不上，请点击刷新重试。",e("leaderboard-page").textContent="第 "+r+" 页"}finally{F===a&&(e("leaderboard-refresh").disabled=!1)}}function E(){++a,e("leaderboard-panel").classList.add("hidden"),g(),e("leaderboard-toggle").focus({preventScroll:!0})}e("leaderboard-toggle").onclick=()=>{if(!i.getProfile()){y(!0);return}r=1,e("leaderboard-panel").classList.remove("hidden"),C(),g(),S(),e("leaderboard-close").focus({preventScroll:!0})},e("leaderboard-close").onclick=E;for(const[F,k]of[["leaderboard-distance","distance"],["leaderboard-rice","rice"]])e(F).onclick=()=>{s!==k&&(s=k,r=1,C(),S())};e("leaderboard-refresh").onclick=()=>void S(),e("leaderboard-prev").onclick=()=>{r>1&&(r--,S())},e("leaderboard-next").onclick=()=>{r*50<o&&(r++,S())},e("leaderboard-panel").addEventListener("pointerdown",F=>{F.target===e("leaderboard-panel")&&E()}),window.addEventListener("keydown",F=>{if(_()&&(F.key==="Escape"&&(F.preventDefault(),p("leaderboard-panel")?E():!n&&!f&&b()),F.key==="Tab")){const z=[...(p("nickname-panel")?e("nickname-panel"):e("leaderboard-panel")).querySelectorAll("button:not([disabled]),input:not([disabled])")].filter(I=>I.offsetParent!==null),P=z[0],B=z.at(-1);z.includes(document.activeElement)?F.shiftKey&&document.activeElement===P?(F.preventDefault(),B?.focus()):!F.shiftKey&&document.activeElement===B&&(F.preventDefault(),P?.focus()):(F.preventDefault(),(F.shiftKey?B:P)?.focus())}});async function T(){const F=i.getProfile()?.id;if(!F)return;const k=i.getScores();if(await i.flush(),i.getProfile()?.id!==F)return;const z=i.getScores();Object.keys(z).some(P=>z[P]!==k[P])&&v()}window.addEventListener("online",()=>void T());async function N(){try{await i.restore()}catch{}h=!1,M(),i.getProfile()||(p("leaderboard-panel")&&E(),y(!0)),v(),T()}return M(),i.getProfile()||y(!0),{modalOpen:_,canStart:m,requireNickname(){return i.getProfile()||y(!0),m()},setReady(F){t=F,g()},setProfileCallback(F){c=F,i.getProfile()&&v(),h&&!d&&(d=!0,N())}}}const xe=i=>document.getElementById(i),Cb=1.45,aa=Ab(),Jo=Rb(aa),qn=xe("world");let un;try{un=new Zv({canvas:qn,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{xe("loading").classList.add("hidden"),xe("error").classList.remove("hidden"),xe("error-message").textContent="浏览器未能启用 3D 图形，请开启硬件加速后刷新。"}xe("reload").onclick=()=>location.reload();un&&Pb().catch(i=>{xe("loading").classList.add("hidden"),xe("error").classList.remove("hidden"),xe("error-message").textContent="角色加载失败，请刷新重试。"+(i?.message||"")});async function Pb(){un.setPixelRatio(Math.min(devicePixelRatio,1.7)),un.shadowMap.enabled=!0,un.shadowMap.type=qh,un.outputColorSpace=Ft,un.toneMapping=Yh;const i=new ot,e=sM(un,i),t=e.scene.fog.far,n=new tn(52,1,.1,230),s=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),r=yM(s),o=TM(s),a=()=>{s.state==="suspended"&&s.resume().catch(()=>{})};xe("start").disabled=!0,xe("loading").textContent="鲸鱼娘正在赶来…";let c;const l=await bb(un,i,Y=>{c=Y});await r.ready;const u=Y2(),f=new no,h=new Ca(-1,1,1,-1,.1,30);h.position.z=8;const d=new zi("#fff3e4",2.05),p=new zi("#c2deff",2.15);d.position.set(-4,5,6),p.position.set(3,3,-5),f.add(d,p,new ga("#f7faff","#c8d3fa",1.55));function _(){const Y=qn.getBoundingClientRect(),se=xe("over-panel").getBoundingClientRect(),pe=innerWidth>=740,Ve=pe?Math.min(Y.height*.75,se.left*1.32,675):Math.min(Y.width*.96,Math.max(0,se.top-53)*1.55),Xe=pe?se.left-Ve*.34-24:Y.width/2,Ue=pe?Y.height*.54+Ve*.5:se.top+Ve*.36,Ht=3.12/Math.max(Ve,1);h.left=-Xe*Ht,h.right=(Y.width-Xe)*Ht,h.top=Ue*Ht,h.bottom=(Ue-Y.height)*Ht,h.updateProjectionMatrix()}let m=1;const g=new Ye(new Ta(.65,32),new zt({color:"#354f67",transparent:!0,opacity:.17,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.set(0,.15,3),i.add(g);const M=new Ye(new hs(1,20,14),new zt({color:"#82dfff",transparent:!0,opacity:.04,depthWrite:!1}));M.scale.set(1.05,1.7,1.05),M.visible=!1,i.add(M);let v="ready",x=vc(),y=1,b=0,A=0,C=0,S=0,E=0,T=0,N=null,F=0,k=y;const z={height:0,velocity:0,grounded:!0,surface:"ground",base:0,supportHeight:0,supportType:"ground"},P={height:0,velocity:0,grounded:!0,surface:"ground",base:0,supportHeight:0,supportType:"ground"};let B;const I=$y(),O=[],V=[],j=[],X=dM();let ie=null,Te,we=!1,Z=0,Q=!1;const _e=xe("bgm");_e.volume=.25;const Ie=[{id:"b-robo",title:"おさんぽ、ビーロボ三悪",src:"/audio/background.mp3"},{id:"let-me-go",title:"大肥鱼 · Let Me Go",src:"/audio/let-me-go.m4a"}],Ee="deepseek-rice-run.music.v1";let tt=0;try{tt=Math.max(0,Ie.findIndex(Y=>Y.id===localStorage.getItem(Ee)))}catch{}function yt(Y,se=!1){tt=Y;const pe=Ie[tt],Ve=Ie[(tt+1)%Ie.length];if(_e.pause(),_e.src=pe.src,_e.load(),xe("music-title").textContent=pe.title,xe("music-title").title=pe.title,xe("next-music").title=`下一首：${Ve.title}`,xe("next-music").setAttribute("aria-label",`切换背景音乐，下一首：${Ve.title}`),se)try{localStorage.setItem(Ee,pe.id)}catch{}}yt(tt),xe("next-music").onclick=()=>{yt((tt+1)%Ie.length,!0),ue(),v==="playing"&&qn.focus({preventScroll:!0})};const U=matchMedia("(prefers-reduced-motion: reduce)").matches,ce=RM({reducedMotion:U}),re=new D;i.add(ce.root);const ne=new D,te=new D;function be(){un.setSize(innerWidth,Math.max(innerHeight,innerWidth<=600?580:540),!1),n.aspect=qn.clientWidth/qn.clientHeight,n.updateProjectionMatrix(),v==="over"&&_()}window.addEventListener("resize",be),be();function ue(){we||v==="paused"||document.hidden||(Q=!0,_e.play()?.catch(()=>{}))}xe("sound").onclick=()=>{we=!we,xe("sound").textContent=we?"♪":"♫",xe("sound").setAttribute("aria-label",we?"开启声音":"关闭声音"),xe("sound").setAttribute("aria-pressed",String(!we)),xe("sound").title=we?"开启背景音乐和音效":"关闭背景音乐和音效",r.setMuted(we),o.setMuted(we),we?_e.pause():(a(),ue())};function Me(Y,se=2){xe("toast").textContent=Y,xe("toast").classList.remove("hidden"),S=se}function Ze(Y,se,pe,Ve={}){const Xe=e.obstacle(Y,C,Ve);Xe.position.set(bt[se],.17+(Ve.base??0),pe),Xe.visible=pe+(Ve.length??8)/2>-t,i.add(Xe),O.push({mesh:Xe,type:Y,lane:se,z:pe,previousZ:pe,checked:!1,...Ve})}function Qe(Y,se,pe=.9,Ve=null,Xe=0){const Ue=Zd();Ue.position.set(bt[Y],pe,se),i.add(Ue),O.push({mesh:Ue,type:"rice",lane:Y,z:se,y:pe,carrier:Ve,carrierOffset:Xe,phase:Math.random()*6.28})}function L(Y,se,pe=.9){const Ve=e.coin();Ve.position.set(bt[Y],pe,se),i.add(Ve),O.push({mesh:Ve,type:"token",lane:Y,z:se,y:pe,phase:Math.random()*6.28})}function w(Y,se,pe=.9){const Ve=CM();Ve.position.set(bt[Y],pe,se),i.add(Ve),O.push({mesh:Ve,type:"shield",lane:Y,z:se,y:pe,phase:Math.random()*6.28})}function q(Y,se,pe=.9){const Ve=LM();Ve.position.set(bt[Y],pe,se),i.add(Ve),O.push({mesh:Ve,type:"magnet",lane:Y,z:se,y:pe,phase:Math.random()*6.28})}function J(Y,se){const pe=hM();pe.position.set(bt[Y],1.14,se),i.add(pe),O.push({type:"jetpack",mesh:pe,lane:Y,z:se,previousZ:se,y:1.14})}function le(Y,se=x.distance){const pe=B.next(),Ve=Tt+se-Y*wt;C=Y;const Xe=Te(pe);Xe&&J(Xe.lane,Ve-Xe.offset),ie?.landingIndex===Y&&(ie.landingLane=pe.entryLane);for(const Ue of pe.obstacles)if(Ue.type==="oncoming"){const Ht=xa(Ue,Y*wt,se);Ze(Ue.type,Ue.lane,Ht.z,Ht)}else Ze(Ue.type,Ue.lane,Ve-Ue.offset,Ue);for(const Ue of pe.rice){const Ht=Ue.carrierId?O.find(Vn=>Vn.trainId===Ue.carrierId):null,Rt=Ht?ih(Ue,Ht):{lane:Ue.lane,z:Ve-Ue.offset,y:Ue.y};Qe(Rt.lane,Rt.z,Rt.y,Ht,Ue.carrierOffset)}for(const Ue of pe.tokens)L(Ue.lane,Ve-Ue.offset,Ue.y);for(const Ue of pe.shields)w(Ue.lane,Ve-Ue.offset,Ue.y);for(const Ue of pe.magnets??[])q(Ue.lane,Ve-Ue.offset,Ue.y)}function ee(Y){i.remove(Y.mesh)}function Oe(Y){ee(O[Y]),O.splice(Y,1)}function ye(){X.clear(),ie=null,document.body.classList.remove("flying"),g.visible=!0,c.root.rotation.x=0;for(const Y of O)ee(Y);O.length=0;for(const Y of j)i.remove(Y.mesh);j.length=0;for(const Y of V)i.remove(Y.mesh),Y.mesh.geometry.dispose(),Y.mesh.material.dispose();V.length=0}function Pe(){xe("distance").innerHTML=`${Math.floor(x.distance)} <small>m</small>`,xe("rice").innerHTML=`${x.rice} <small>盆</small>`,xe("tokens").innerHTML=`${x.tokens} <small>枚</small>`,xe("shields").textContent=`${x.shields}/3`,xe("shield-stock").classList.toggle("full",x.shields===3);const Y=Math.ceil($l(x));if(xe("magnet-status").classList.toggle("hidden",Y===0),Y>0&&(xe("magnet-countdown").textContent=`${Y} 秒`),ie){const se=Math.max(0,ie.end-x.distance);xe("chase-text").textContent=se<=48?"准备降落":"喷气火箭",xe("chase-gap").textContent=Math.ceil(se)+" m",xe("chase-fill").style.width=se/Lu*100+"%"}}function Ne(){const Y=aa.getScores();xe("best-distance").innerHTML=`${Y.maxDistance} <small>米</small>`,xe("best-rice").innerHTML=`${Y.maxRice} <small>盆</small>`,xe("record-status").textContent=Y.played?"个人最佳":"等待第一局";const se=Y.totalRice.toLocaleString("zh-CN"),pe=Y.totalTokens.toLocaleString("zh-CN");xe("total-rice").textContent=se,xe("total-tokens").textContent=pe,xe("end-total-rice").textContent=se,xe("end-total-tokens").textContent=pe}function he(){const Y=innerWidth>innerHeight&&innerHeight<=530,se=innerWidth<=600&&!Y,pe=Y?-1.38:!se&&innerWidth<=1e3?-1.05:0;te.set(pe,se?2.2:1.95,se?10:9.1),ne.set(pe,se?.3:1.6,3)}function Ce(){e.reset(),r.reset(),o.setEnabled(!1),o.reset(),ce.reset(),F=0,M.visible=!1,ye(),v="ready",x=vc(),x.status="ready",y=1,b=0,A=0,S=0,T=0,N=null,k=y,Object.assign(z,{height:0,velocity:0,grounded:!0,surface:"ground",base:0,supportHeight:0,supportType:"ground",roofTransfer:null}),Object.assign(P,{height:0,velocity:0,grounded:!0,surface:"ground",base:0,supportHeight:0,supportType:"ground"}),c.root.visible=!0,c.root.position.set(0,.17,3),c.root.rotation.set(0,0,0),c.body.position.set(0,0,0),c.body.rotation.set(0,0,0),c.body.scale.set(1,1,1),c.resetPose?.(),u.root.visible=!1,u.root.position.set(0,.16,8.1),g.position.set(0,.15,3),g.scale.setScalar(1),g.material.opacity=.17;for(const Y of["over-panel","pause-panel","toast"])xe(Y).classList.add("hidden");xe("start-panel").classList.remove("hidden"),xe("pause").disabled=!0,document.body.classList.remove("playing","game-over","hit"),document.body.classList.add("is-home"),Pe(),Ne();for(let Y=0;Y<5;Y++)L(1,-9-Y*2.5);Qe(1,-28),Ze("train",0,-22),Ze("barrier",2,-15),he(),n.position.copy(te),n.lookAt(ne)}function je(){if(!(l.isOpen||!Jo.requireNickname())){e.reset(),a(),r.reset(),o.reset(),o.setEnabled(!0),ce.reset(),F=0,M.visible=!1,ye(),x=vc(),v="playing",y=1,b=0,A=0,C=0,E=2,T=0,N=null,k=y,B=I(),Te=rM(Gr),Object.assign(z,{height:0,velocity:0,grounded:!0,surface:"ground",base:0,supportHeight:0,supportType:"ground",roofTransfer:null}),Object.assign(P,{height:0,velocity:0,grounded:!0,surface:"ground",base:0,supportHeight:0,supportType:"ground"}),c.root.position.set(0,.17,3),c.root.rotation.set(0,Math.PI,0),c.body.rotation.set(0,0,0),c.body.scale.set(1,1,1),c.head.rotation.set(0,0,0),c.resetPose?.(),i.add(u.root),u.root.visible=!0,u.root.rotation.y=Math.PI,u.root.position.set(0,.16,8.1);for(const Y of["start-panel","over-panel","pause-panel"])xe(Y).classList.add("hidden");document.body.classList.remove("is-home","game-over"),document.body.classList.add("playing"),xe("pause").disabled=!1,xe("pause").textContent="Ⅱ",xe("pause").setAttribute("aria-label","暂停游戏"),xe("chase-fill").style.width="25%",xe("chase-fill").style.background="#a5e4ff",xe("chase-text").textContent="梁武峰正在追你",xe("chase-gap").textContent="保持距离",Pe(),le(0),le(1),Pe(),r.say("start"),ue(),qn.focus({preventScroll:!0})}}xe("start").onclick=je,xe("restart").onclick=je,xe("home").onclick=()=>{Ce(),xe("start").focus({preventScroll:!0})};function Be(){v==="playing"?(v="paused",x.status="paused",_e.pause(),r.setPaused(!0),o.setEnabled(!1),xe("pause-panel").classList.remove("hidden"),xe("pause").textContent="▷",xe("pause").setAttribute("aria-label","继续游戏")):v==="paused"&&(v="playing",x.status="playing",a(),r.setPaused(!1),o.setEnabled(!0),ue(),xe("pause-panel").classList.add("hidden"),xe("pause").textContent="Ⅱ",xe("pause").setAttribute("aria-label","暂停游戏"),qn.focus({preventScroll:!0}))}xe("pause").onclick=Be,xe("resume").onclick=Be,document.addEventListener("visibilitychange",()=>{document.hidden?(_e.pause(),r.setPaused(!0),o.setEnabled(!1),v==="playing"&&Be()):v!=="paused"&&(a(),r.setPaused(!1),o.setEnabled(v==="playing"),Q&&ue())}),window.addEventListener("blur",()=>{v==="playing"&&Be()});async function Ae(Y){if(!we){if(s.state==="suspended"){const se=performance.now(),pe=x;try{await s.resume()}catch{return}if(v!=="playing"||x!==pe||performance.now()-se>180)return}Y()}}function nt(Y){if(v==="playing"){if(ie){ie.end-x.distance>48&&(Y==="left"&&(y=Math.max(0,y-1)),Y==="right"&&(y=Math.min(2,y+1)));return}if(Y==="left"||Y==="right"){const se=Math.max(0,Math.min(2,y+(Y==="left"?-1:1)));if(N=null,se!==y){const pe=oh(z,O,y,se,Tt,x.speed,c.root.position.x);y=pe.lane,N=pe.pending}}Y==="jump"&&ah(z)&&(N!==null&&(y=N,N=null),A=0,Ae(o.jump)),Y==="slide"&&(z.grounded||z.roofTransfer)&&(A<=0&&Ae(o.roll),A=.8),Y==="slide"&&!z.grounded&&!z.roofTransfer&&(z.velocity=-12)}}const H={ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right",ArrowUp:"jump",w:"jump",W:"jump"," ":"jump",ArrowDown:"slide",s:"slide",S:"slide"};window.addEventListener("keydown",Y=>{if(!(l.isOpen||Y.target instanceof HTMLInputElement||Y.target instanceof HTMLTextAreaElement||Y.target.isContentEditable||Jo.modalOpen())&&!(Y.target instanceof HTMLButtonElement&&[" ","Enter"].includes(Y.key))){if(H[Y.key]){if(Y.preventDefault(),Y.repeat)return;v==="ready"&&(Y.key===" "||Y.key==="ArrowUp")?je():nt(H[Y.key])}(Y.key==="p"||Y.key==="P"||Y.key==="Escape")&&!Y.repeat&&Be(),Y.key==="Enter"&&v==="over"&&je()}});for(const Y of document.querySelectorAll("[data-action]"))Y.addEventListener("pointerdown",se=>{se.preventDefault(),nt(Y.dataset.action)});let fe;qn.addEventListener("pointerdown",Y=>{fe={x:Y.clientX,y:Y.clientY},qn.setPointerCapture(Y.pointerId)}),qn.addEventListener("pointerup",Y=>{if(!fe)return;const se=Y.clientX-fe.x,pe=Y.clientY-fe.y;fe=null,Math.max(Math.abs(se),Math.abs(pe))>24?nt(Math.abs(se)>Math.abs(pe)?se<0?"left":"right":pe<0?"jump":"slide"):v==="playing"&&nt("jump")}),qn.addEventListener("pointercancel",()=>{fe=null});function Se(Y,se,pe){if(!U)for(let Ve=0;Ve<7;Ve++){const Xe=new Ye(new hs(.06,5,4),new zt({color:Ve%2?"#fff5d6":"#8adfff"}));Xe.position.set(Y,se,pe),i.add(Xe),V.push({mesh:Xe,vx:(Math.random()-.5)*3,vy:2+Math.random()*2,vz:(Math.random()-.5)*3,life:.5})}}function De(Y,se){return Y.previousZ<Tt+.55&&Y.z>=Tt-.55&&Math.abs(se-bt[Y.lane])<1&&Math.abs(b+.88-Y.y)<.83}function de(Y){const se=O[Y];Se(se.mesh.position.x,se.mesh.position.y,se.z),Oe(Y),Wy(x),o.token(),Pe()}function ae(Y){Oe(Y),ie=pM(x.distance,y),A=0,N=null,z.roofTransfer=null,X.wear(c),g.visible=!1,u.root.visible=!1,xe("chase-fill").style.background="#ffc067",document.body.classList.add("flying"),Ae(o.jump),Me("喷气火箭点火！左右换道收集银币",1.65),Pe()}function ke(){X.clear(),ie=null,u.root.visible=!0,g.visible=!0,c.root.rotation.x=0,u.root.position.set(bt[y],.16,x.hits?6.45:7.65),Object.assign(P,{height:0,velocity:0,grounded:!0,surface:"ground",base:0,supportHeight:0,supportType:"ground"}),k=y,document.body.classList.remove("flying"),xe("chase-text").textContent=x.hits?"梁武峰追上来了！":"梁武峰正在追你",xe("chase-gap").textContent=x.hits?"就要被抓了":"保持距离",xe("chase-fill").style.width=x.hits?"88%":"25%",xe("chase-fill").style.background=x.hits?"#ffb291":"#a5e4ff",Pe()}function st(Y){const se={x:Y,y:b+.88,z:Tt},pe=Xy(x,O,se);if(!pe.length)return;const Ve=new Set(pe);for(let Xe=O.length-1;Xe>=0;Xe--){const Ue=O[Xe];if(!Ve.has(Ue))continue;const Ht=Ue.mesh,Rt=Ht.position.clone(),Vn=Math.hypot(Rt.x-se.x,Rt.y-se.y,Rt.z-se.z),mn=U?.24:.32+.19*Math.min(1,Vn/Vr),sn=U?0:Math.min(2.35,.42+Vn*.13);j.push({mesh:Ht,from:Rt,scale:Ht.scale.clone(),time:0,duration:mn,lift:sn}),O.splice(Xe,1)}pe.some(Xe=>Xe.type==="rice")&&r.say("laugh"),Pe()}function At(Y){for(let se=j.length-1;se>=0;se--){const pe=j[se];pe.time+=Y;const Ve=Math.min(1,pe.time/pe.duration),Xe=U?Ve:Ve*(.64+.36*Ve),Ue=4*Ve*(1-Ve)*pe.lift;pe.mesh.position.set(dt.lerp(pe.from.x,c.root.position.x,Xe),dt.lerp(pe.from.y,c.root.position.y+(A>0?.65:1.35),Xe)+Ue,dt.lerp(pe.from.z,Tt,Xe)),U||(pe.mesh.rotation.y+=Y*5),pe.mesh.scale.copy(pe.scale).multiplyScalar(1-.68*dt.smoothstep(Ve,.72,1)),Ve===1&&(i.remove(pe.mesh),j.splice(se,1))}}function xt(Y=!1){const se=t2(x);if(se!=="ignored"){if(r.damage(se),se==="shielded"){F=.5,Pe(),Me(`铁盆挡住了！还剩 ${x.shields} 个`,1.5);return}if(document.body.classList.add("hit"),setTimeout(()=>document.body.classList.remove("hit"),450),xe("chase-fill").style.width="88%",xe("chase-fill").style.background="#ffb291",xe("chase-gap").textContent="就要被抓了",xe("chase-text").textContent="梁武峰追上来了！",se==="caught"){v="over",o.setEnabled(!1,{keepTrainImpact:Y}),xe("pause").disabled=!0,xe("toast").classList.add("hidden"),S=0,document.body.classList.remove("playing"),document.body.classList.add("game-over"),Pe();const pe=Sb(aa.getScores(),x.distance,x.rice);aa.submitRun({distance:pe.distance,rice:pe.rice,tokens:x.tokens}).then(Ne),Ne(),xe("end-distance").textContent=pe.distance,xe("end-rice").textContent=pe.rice,xe("end-tokens").textContent=x.tokens;for(const[Ve,Xe]of[["distance-record",pe.distanceRecord],["rice-record",pe.riceRecord]])xe(Ve).textContent=Xe?"✦ 新纪录":"未破纪录",xe(Ve).classList.toggle("new-record",Xe);xe("over-title").textContent=pe.distanceRecord||pe.riceRecord?"新纪录，饭没白吃！":"这顿饭，值了。",xe("over-panel").classList.remove("hidden"),xe("restart").focus({preventScroll:!0}),f.add(u.root),u.root.position.set(0,0,0),u.root.rotation.y=.6,m=1,_(),xe("chase-text").textContent="梁武峰抓到你了",xe("chase-gap").textContent="再来一局",xe("chase-fill").style.width="100%"}else Me("撞到了！再撞一次就会被梁武峰抓住",2.3)}}function Pn(Y,se,pe,Ve=0,Xe=!1,Ue=1/60,Ht=!1){if(Y.animate){Y.animate(se,pe,Ve,Xe,Ue,Ht);return}const Rt=se*(pe?13:2),Vn=pe?.72:.07;Y.arms.forEach((mn,sn)=>mn.rotation.x=Math.sin(Rt+sn*Math.PI)*Vn),Y.legs.forEach((mn,sn)=>mn.rotation.x=Math.sin(Rt+sn*Math.PI)*Vn),Y.body.position.y=pe?Math.abs(Math.sin(Rt))*.048:Math.sin(Rt)*.035,Y.head&&(Y.body.rotation.x=Xe?-.75:Ve>0?-.1:pe?.07:0,Y.body.scale.y=Xe?.49:1,Ve>0&&(Y.legs[0].rotation.x=-.63,Y.legs[1].rotation.x=.36,Y.arms[0].rotation.x=-1,Y.arms[1].rotation.x=-.85),Y.locks.forEach((mn,sn)=>{mn.rotation.x=Math.sin(Rt*.72+sn)*.08+(pe?.12:0),mn.rotation.z=Math.sin(Rt*.55+sn*2)*.06}),Y.tail.rotation.x=Math.sin(Rt*.65)*.14,Y.tail.rotation.z=Math.sin(Rt*.6)*.18,Y.head.rotation.z=Math.sin(Rt*.4)*.022)}const Ln=new og;let zn=0;function Hn(){const Y=Ln.getDelta(),se=Math.min(Y,.04);if(zn+=se,l.isOpen){l.render(zn,se),requestAnimationFrame(Hn);return}let pe=!1;if(v==="playing"){e2(x,se,gM(ie,x.distance));const Xe=x.speed*se;if(e.update(x.distance,Xe,O)&&Pe(),(E<fp||x.distance>=_n)&&x.distance+t+30>=E*wt&&le(E++,x.distance-Xe),N!==null){const rt=oh(z,O,y,N,Tt,x.speed,c.root.position.x);y=rt.lane,N=rt.pending}for(const rt of O)rt.previousZ=rt.z,rt.type==="oncoming"?qd(rt,x.distance):rt.type==="roller"?(rt.trackZ=(rt.trackZ??rt.z)+Xe,rt.z=k2(rt.trackZ)):rt.carrier?rt.z=ih(rt,rt.carrier,x.distance).z:rt.z+=Xe,(rt.type==="drone"||rt.type==="roller"||rt.type==="shutter")&&z2(rt,x.speed,x.time),rt.mesh.position.z=rt.z,rt.mesh.visible=rt.z+(rt.length??1)/2>-t;A=Math.max(0,A-se),ie&&(ie.end-x.distance<=48&&(y=ie.landingLane),_M(ie,x.distance,L),X.burn(x.time,U));const Ue=c.root.position.x,Ht=dt.damp(Ue,bt[y],16,se),{x:Rt,lane:Vn,support:mn,impact:sn}=ie?xM(ie,z,x.distance,Ht,y):F2(z,O,{x:Ht,lane:y,returnLane:k,dt:se});if(ie&&x.distance>=ie.end&&ke(),y=Vn,c.root.position.x=Rt,b=z.height,(sn||Math.abs(Rt-bt[y])<.04)&&(k=y),sn&&(N=null,A=0,pe=!0,ce.trigger(),o.trainImpact(),sn.checked||(sn.checked=!0,xt(!0))),c.root.position.y=.17+b,c.root.rotation.z=dt.damp(c.root.rotation.z,(Ue-bt[y])*.07,10,se),ie&&(T=b),c.root.visible=!!sn||x.invulnerable<=0||Math.floor(zn*14)%2===0,g.position.set(c.root.position.x,.15+mn.height,Tt),g.scale.setScalar(Math.max(.4,1-(b-mn.height)*.13)),g.material.opacity=Math.max(.03,.17-(b-mn.height)*.05),Pn(c,x.time,!0,z.grounded?0:.1,A>0,se,!!ie),ie&&X.pose(c,Lh(ie,x.distance)),v==="playing"){const rt=u.root.position;rt.x=dt.damp(rt.x,c.root.position.x,4,se),rt.z=dt.damp(rt.z,x.hits?6.45:7.65,4,se),P.grounded&&P.surface==="train"&&Da(O,rt.x,rt.z-3).height<P.height-.5&&ah(P),Xl(P,O,rt.x,rt.z,se),rt.y=.16+P.height,u.animate(x.time,!0,se);const gt=O.findIndex(R=>R.type==="magnet"&&De(R,Rt));gt>=0&&de(gt);const ds=O.findIndex(R=>R.type==="jetpack"&&De(R,Rt));ds>=0&&!ie&&ae(ds),$l(x)>0&&st(Rt)}for(let rt=O.length-1;rt>=0&&v==="playing";rt--){const gt=O[rt],ds=gt.previousZ,R=up(gt.type);if(gt.type==="jetpack")gt.mesh.rotation.y=Math.sin(zn*2)*.48,gt.mesh.position.y=gt.y+Math.sin(zn*3)*.09;else if(R||gt.type==="magnet"){if(gt.mesh.rotation.y+=se*(gt.type==="token"?1.8:1.2),gt.mesh.position.y=gt.y+Math.sin(zn*3+gt.phase)*.06,R&&De(gt,Rt)&&zd(x,gt.type)){gt.type==="rice"?r.say("laugh"):o.token(),gt.type==="shield"&&Pe(),Se(gt.mesh.position.x,gt.mesh.position.y,gt.z),Oe(rt);continue}}else if(!ie&&!Kd(gt)){const G=(gt.length??.7)/2,K=ds<=Tt+G&&gt.z>=Tt-G,$=gt.z>Tt+G?{...gt,z:Tt}:gt;!gt.checked&&K&&$d({x:c.root.position.x,height:b,sliding:A>0},$)&&(gt.checked=!0,xt())}gt.z-(gt.length??1)/2>24&&Oe(rt)}Z+=se,Z>.1&&(Pe(),Z=0),v==="playing"&&o.update(se,{running:!0,grounded:z.grounded,sliding:A>0,speed:x.speed,surface:z.surface})}else v==="ready"?(Pn(c,zn,!1,0,!1,se),c.root.rotation.y=0):v==="over"&&(c.root.visible=!0,c.head.rotation.y=dt.damp(c.head.rotation.y,-.65,3,se),u.root.rotation.y=dt.damp(u.root.rotation.y,.29,7,se),u.animate(zn,!1,se));if(v!=="paused"&&(F=Math.max(0,F-se)),ce.root.visible&&(c.head.getWorldPosition(re),ce.update(pe||v==="paused"?0:Y,re.x,re.y+(c.impactHeadOffset??Cb),re.z)),M.visible=v!=="ready"&&(x.shields>0||F>0),M.position.copy(c.root.position),M.position.y+=1.55,M.material.opacity=.04+F*.3,v!=="paused"){At(se);for(let Xe=V.length-1;Xe>=0;Xe--){const Ue=V[Xe];Ue.life-=se,Ue.vy-=5*se,Ue.mesh.position.x+=Ue.vx*se,Ue.mesh.position.y+=Ue.vy*se,Ue.mesh.position.z+=Ue.vz*se,Ue.mesh.scale.setScalar(Math.max(.01,Ue.life*2)),Ue.life<=0&&(i.remove(Ue.mesh),Ue.mesh.geometry.dispose(),Ue.mesh.material.dispose(),V.splice(Xe,1))}S>0&&(S-=se,S<=0&&xe("toast").classList.add("hidden"))}const Ve=v==="playing"&&(P.height>b+.4||O.some(Xe=>Cn(Xe)&&Math.abs(u.root.position.x-bt[Xe.lane])<1.04&&Math.abs(u.root.position.z-Xe.z)<(Xe.length??8)/2&&P.height<(Xe.roof??3)-.015));if(m=dt.damp(m,Ve?.2:1,12,se),u.material.opacity=m,u.material.depthWrite=m>.98,v==="ready")he();else{const Xe=Lh(ie,x.distance);T=dt.damp(T,z.base??0,4,se),te.set(c.root.position.x*.22,6.3+T+Xe*1.15,14.3),ne.set(c.root.position.x*.18,1.15+T-Xe*2.8,-13)}n.position.lerp(te,1-Math.exp(-se*3)),n.lookAt(ne),un.render(e.scene,n),v==="over"&&(un.autoClear=!1,un.clearDepth(),un.render(f,h),un.autoClear=!0),requestAnimationFrame(Hn)}Ce(),e.prepareNight(n).catch(Y=>console.warn("Night scene precompile failed",Y)),Jo.setProfileCallback(Ne),Jo.setReady(!0),xe("loading").classList.add("hidden"),requestAnimationFrame(Hn)}
