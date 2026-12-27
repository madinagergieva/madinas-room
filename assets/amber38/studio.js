(()=>{function fl(s){if(s<=0||s>=1)return s<=0?0:1;let e=.28,t=s>.5?1-s:s,n=t/e,i=(t<e?e*n*n*n*(1-.5*n):t-.5*e)/(1-e);return s>.5?1-i:i}function Wm(s,e,t,n,i){let r={...s},o={...s,...e},a=0,c=i;function l(u,h,f,d){if(u===0||u===1){Object.assign(d,u?o:r);return}let _=fl(u),g=y=>Math.min(h/y.w,f/y.h),p=g(r)*r.zoom,m=g(o)*o.zoom,M=Math.log(m/p),w=Math.abs(M)<1e-6?_:Math.expm1(-M*_)/Math.expm1(-M);for(let y of["x","y","z","yaw","a","w","h"]){let x=y==="x"||y==="y"||y==="z"?w:_;d[y]=r[y]+(o[y]-r[y])*x}d.zoom=p*Math.exp(M*_-n*16*_*_*(1-_)*(1-_))/g(d)}return{sample:l,resume:u=>{c=u},step(u,h,f,d){let _=Math.max(0,u-c);c=u;let g=fl(a),p=_>160?.201:.135,m=Math.min(1,a+_/(1e3*t));if(fl(m)-g>p){let M=a,w=m;for(let y=0;y<16;y++){let x=.5*(M+w);fl(x)-g>p?w=x:M=x}m=M}return a=m,1-fl(a)<1e-5&&(a=1),l(a,h,f,d),a}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var C1=0,Jf=1,P1=2;var $f=1,I1=2,ws=3,bi=0,Wn=1,qt=2,Zs=0,Qr=1,Yl=2,Qf=3,ed=4,L1=5,vr=100,D1=101,k1=102,U1=103,N1=104,F1=200,O1=201,B1=202,z1=203,uu=204,hu=205,V1=206,H1=207,G1=208,W1=209,X1=210,q1=211,Y1=212,j1=213,Z1=214,Pu=0,Ma=1,Iu=2,eo=3,Lu=4,Du=5,ku=6,Uu=7,td=0,K1=1,J1=2,Ks=0,$1=1,Q1=2,e0=3,t0=4,n0=5,i0=6,jl=7,Hf="attached",s0="detached",nd=300,uo=301,ho=302,Nu=303,Fu=304,Zl=306,yr=1e3,ps=1001,ca=1002,Sn=1003,Ou=1004;var fo=1005;var bn=1006,wa=1007;var ss=1008;var rs=1009,id=1010,sd=1011,Sa=1012,Bu=1013,Ni=1014,Fi=1015,Ta=1016,zu=1017,Vu=1018,Aa=1020,rd=35902,od=1021,ad=1022,Xn=1023,ua=1026,Ea=1027,Hu=1028,Gu=1029,Kl=1030,Wu=1031;var Xu=1033,Jl=33776,$l=33777,Ql=33778,ec=33779,qu=35840,Yu=35841,ju=35842,Zu=35843,Ku=36196,Ju=37492,$u=37496,Qu=37808,eh=37809,th=37810,nh=37811,ih=37812,sh=37813,rh=37814,oh=37815,ah=37816,lh=37817,ch=37818,uh=37819,hh=37820,fh=37821,tc=36492,dh=36494,ph=36495,ld=36283,mh=36284,gh=36285,_h=36286,r0=2200,o0=2201,a0=2202,to=2300,no=2301,cu=2302,Jr=2400,$r=2401,wl=2402,vh=2500,l0=2501,cd=0,nc=1,Ra=2,c0=3200,u0=3201;var ud=0,h0=1,Js="",un="srgb",Tn="srgb-linear",Sl="linear",_t="srgb";var Kr=7680;var Gf=519,f0=512,d0=513,p0=514,hd=515,m0=516,g0=517,_0=518,v0=519,fu=35044,ic=35048;var fd="300 es",ts=2e3,Tl=2001;var gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xm=1234567,bl=Math.PI/180,io=180/Math.PI;function is(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function dd(s,e){return(s%e+e)%e}function q3(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Y3(s,e,t){return s!==e?(t-s)/(e-s):0}function Ml(s,e,t){return(1-t)*s+t*e}function j3(s,e,t,n){return Ml(s,e,1-Math.exp(-t*n))}function Z3(s,e=1){return e-Math.abs(dd(s,e*2)-e)}function K3(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function J3(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function $3(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Q3(s,e){return s+Math.random()*(e-s)}function e_(s){return s*(.5-Math.random())}function t_(s){s!==void 0&&(Xm=s);let e=Xm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n_(s){return s*bl}function i_(s){return s*io}function s_(s){return(s&s-1)===0&&s!==0}function r_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function o_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function a_(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*_,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*_,a*l);break;case"ZYZ":s.set(c*_,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function es(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var po={DEG2RAD:bl,RAD2DEG:io,generateUUID:is,clamp:st,euclideanModulo:dd,mapLinear:q3,inverseLerp:Y3,lerp:Ml,damp:j3,pingpong:Z3,smoothstep:K3,smootherstep:J3,randInt:$3,randFloat:Q3,randFloatSpread:e_,seededRandom:t_,degToRad:n_,radToDeg:i_,isPowerOfTwo:s_,ceilPowerOfTwo:r_,floorPowerOfTwo:o_,setQuaternionFromProperEuler:a_,normalize:gt,denormalize:es},Ke=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==_){let p=1-a,m=c*f+l*d+u*_+h*g,M=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let x=Math.sqrt(w),T=Math.atan2(x,m*M);p=Math.sin(p*T)/x,a=Math.sin(a*T)/x}let y=a*M;if(c=c*p+f*y,l=l*p+d*y,u=u*p+_*y,h=h*p+g*y,p===1-a){let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return e[t]=a*_+u*h+c*d-l*f,e[t+1]=c*_+u*f+l*h-a*d,e[t+2]=l*_+u*d+a*f-c*h,e[t+3]=u*_-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"YZX":this._x=f*u*h+l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h-f*d*_;break;case"XZY":this._x=f*u*h-l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mf.copy(this).projectOnVector(e),this.sub(mf)}reflect(e){return this.sub(mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mf=new U,qm=new vt,Je=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],g=i[0],p=i[3],m=i[6],M=i[1],w=i[4],y=i[7],x=i[2],T=i[5],S=i[8];return r[0]=o*g+a*M+c*x,r[3]=o*p+a*w+c*T,r[6]=o*m+a*y+c*S,r[1]=l*g+u*M+h*x,r[4]=l*p+u*w+h*T,r[7]=l*m+u*y+h*S,r[2]=f*g+d*M+_*x,r[5]=f*p+d*w+_*T,r[8]=f*m+d*y+_*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,_=t*h+n*f+i*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=h*g,e[1]=(i*l-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(u*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gf.makeScale(e,t)),this}rotate(e){return this.premultiply(gf.makeRotation(-e)),this}translate(e,t){return this.premultiply(gf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gf=new Je;function pd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ha(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function y0(){let s=ha("canvas");return s.style.display="block",s}var Ym={};function so(s){s in Ym||(Ym[s]=!0,console.warn(s))}function x0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jm=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zm=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l_(){let s={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(i.r=la(i.r),i.g=la(i.g),i.b=la(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Js?Sl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Tn]:{primaries:e,whitePoint:n,transfer:Sl,toXYZ:jm,fromXYZ:Zm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:jm,fromXYZ:Zm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var at=l_();function Gs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function la(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var jo,du=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jo===void 0&&(jo=ha("canvas")),jo.width=e.width,jo.height=e.height;let i=jo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=jo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Gs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gs(t[n]/255)*255):t[n]=Gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c_=0,fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(_f(i[o].image)):r.push(_f(i[o]))}else r=_f(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function _f(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?du.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u_=0,vf=new U,hn=class s extends gs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ps,i=ps,r=bn,o=ss,a=Xn,c=rs,l=s.DEFAULT_ANISOTROPY,u=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=is(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vf).x}get height(){return this.source.getSize(vf).y}get depth(){return this.source.getSize(vf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yr:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yr:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=nd;hn.DEFAULT_ANISOTROPY=1;var lt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],_=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(d+1)/2,x=(m+1)/2,T=(u+f)/4,S=(h+g)/4,A=(_+p)/4;return w>y&&w>x?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=S/n):y>x?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=A/i):x<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(x),n=S/r,i=A/r),this.set(n,i,r,t),this}let M=Math.sqrt((p-_)*(p-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(h-g)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pu=class extends gs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new hn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new fa(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends pu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Al=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mu=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ji):Ji.fromBufferAttribute(r,o),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bc.copy(n.boundingBox)),Bc.applyMatrix4(e.matrixWorld),this.union(Bc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dl),zc.subVectors(this.max,dl),Zo.subVectors(e.a,dl),Ko.subVectors(e.b,dl),Jo.subVectors(e.c,dl),hr.subVectors(Ko,Zo),fr.subVectors(Jo,Ko),qr.subVectors(Zo,Jo);let t=[0,-hr.z,hr.y,0,-fr.z,fr.y,0,-qr.z,qr.y,hr.z,0,-hr.x,fr.z,0,-fr.x,qr.z,0,-qr.x,-hr.y,hr.x,0,-fr.y,fr.x,0,-qr.y,qr.x,0];return!yf(t,Zo,Ko,Jo,zc)||(t=[1,0,0,0,1,0,0,0,1],!yf(t,Zo,Ko,Jo,zc))?!1:(Vc.crossVectors(hr,fr),t=[Vc.x,Vc.y,Vc.z],yf(t,Zo,Ko,Jo,zc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fs=[new U,new U,new U,new U,new U,new U,new U,new U],Ji=new U,Bc=new En,Zo=new U,Ko=new U,Jo=new U,hr=new U,fr=new U,qr=new U,dl=new U,zc=new U,Vc=new U,Yr=new U;function yf(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yr.fromArray(s,r);let a=i.x*Math.abs(Yr.x)+i.y*Math.abs(Yr.y)+i.z*Math.abs(Yr.z),c=e.dot(Yr),l=t.dot(Yr),u=n.dot(Yr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var h_=new En,pl=new U,xf=new U,ni=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):h_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pl.subVectors(e,this.center);let t=pl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(pl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pl.copy(e.center).add(xf)),this.expandByPoint(pl.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Os=new U,bf=new U,Hc=new U,dr=new U,Mf=new U,Gc=new U,wf=new U,_s=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Os.copy(this.origin).addScaledVector(this.direction,t),Os.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bf.copy(e).add(t).multiplyScalar(.5),Hc.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(bf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Hc),a=dr.dot(this.direction),c=-dr.dot(Hc),l=dr.lengthSq(),u=Math.abs(1-o*o),h,f,d,_;if(u>0)if(h=o*c-a,f=o*a-c,_=r*u,h>=0)if(f>=-_)if(f<=_){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(bf).addScaledVector(Hc,f),d}intersectSphere(e,t){Os.subVectors(e.center,this.origin);let n=Os.dot(this.direction),i=Os.dot(Os)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Os)!==null}intersectTriangle(e,t,n,i,r){Mf.subVectors(t,e),Gc.subVectors(n,e),wf.crossVectors(Mf,Gc);let o=this.direction.dot(wf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,e);let c=a*this.direction.dot(Gc.crossVectors(dr,Gc));if(c<0)return null;let l=a*this.direction.dot(Mf.cross(dr));if(l<0||c+l>o)return null;let u=-a*dr.dot(wf);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,_,g,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,_,g,p)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,_,g,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=_,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/$o.setFromMatrixColumn(e,0).length(),r=1/$o.setFromMatrixColumn(e,1).length(),o=1/$o.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,_=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+_*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=_+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,_=l*u,g=l*h;t[0]=f+g*a,t[4]=_*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,_=l*u,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,_=a*u,g=a*h;t[0]=c*u,t[4]=_*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+_,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*c,d=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f_,e,d_)}lookAt(e,t,n){let i=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),pr.crossVectors(n,yi),pr.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),pr.crossVectors(n,yi)),pr.normalize(),Wc.crossVectors(yi,pr),i[0]=pr.x,i[4]=Wc.x,i[8]=yi.x,i[1]=pr.y,i[5]=Wc.y,i[9]=yi.y,i[2]=pr.z,i[6]=Wc.z,i[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],g=n[6],p=n[10],m=n[14],M=n[3],w=n[7],y=n[11],x=n[15],T=i[0],S=i[4],A=i[8],v=i[12],b=i[1],R=i[5],P=i[9],D=i[13],k=i[2],H=i[6],N=i[10],O=i[14],F=i[3],Y=i[7],Q=i[11],W=i[15];return r[0]=o*T+a*b+c*k+l*F,r[4]=o*S+a*R+c*H+l*Y,r[8]=o*A+a*P+c*N+l*Q,r[12]=o*v+a*D+c*O+l*W,r[1]=u*T+h*b+f*k+d*F,r[5]=u*S+h*R+f*H+d*Y,r[9]=u*A+h*P+f*N+d*Q,r[13]=u*v+h*D+f*O+d*W,r[2]=_*T+g*b+p*k+m*F,r[6]=_*S+g*R+p*H+m*Y,r[10]=_*A+g*P+p*N+m*Q,r[14]=_*v+g*D+p*O+m*W,r[3]=M*T+w*b+y*k+x*F,r[7]=M*S+w*R+y*H+x*Y,r[11]=M*A+w*P+y*N+x*Q,r[15]=M*v+w*D+y*O+x*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],g=e[7],p=e[11],m=e[15];return _*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+g*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+p*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+m*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],g=e[13],p=e[14],m=e[15],M=h*p*l-g*f*l+g*c*d-a*p*d-h*c*m+a*f*m,w=_*f*l-u*p*l-_*c*d+o*p*d+u*c*m-o*f*m,y=u*g*l-_*h*l+_*a*d-o*g*d-u*a*m+o*h*m,x=_*h*c-u*g*c-_*a*f+o*g*f+u*a*p-o*h*p,T=t*M+n*w+i*y+r*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=M*S,e[1]=(g*f*r-h*p*r-g*i*d+n*p*d+h*i*m-n*f*m)*S,e[2]=(a*p*r-g*c*r+g*i*l-n*p*l-a*i*m+n*c*m)*S,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*S,e[4]=w*S,e[5]=(u*p*r-_*f*r+_*i*d-t*p*d-u*i*m+t*f*m)*S,e[6]=(_*c*r-o*p*r-_*i*l+t*p*l+o*i*m-t*c*m)*S,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*S,e[8]=y*S,e[9]=(_*h*r-u*g*r-_*n*d+t*g*d+u*n*m-t*h*m)*S,e[10]=(o*g*r-_*a*r+_*n*l-t*g*l-o*n*m+t*a*m)*S,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*S,e[12]=x*S,e[13]=(u*g*i-_*h*i+_*n*f-t*g*f-u*n*p+t*h*p)*S,e[14]=(_*a*i-o*g*i-_*n*c+t*g*c+o*n*p-t*a*p)*S,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,_=r*h,g=o*u,p=o*h,m=a*h,M=c*l,w=c*u,y=c*h,x=n.x,T=n.y,S=n.z;return i[0]=(1-(g+m))*x,i[1]=(d+y)*x,i[2]=(_-w)*x,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+m))*T,i[6]=(p+M)*T,i[7]=0,i[8]=(_+w)*S,i[9]=(p-M)*S,i[10]=(1-(f+g))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=$o.set(i[0],i[1],i[2]).length(),o=$o.set(i[4],i[5],i[6]).length(),a=$o.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$i.copy(this);let l=1/r,u=1/o,h=1/a;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=u,$i.elements[5]*=u,$i.elements[6]*=u,$i.elements[8]*=h,$i.elements[9]*=h,$i.elements[10]*=h,t.setFromRotationMatrix($i),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ts,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),_,g;if(c)_=r/(o-r),g=o*r/(o-r);else if(a===ts)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Tl)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ts,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),_,g;if(c)_=1/(o-r),g=o/(o-r);else if(a===ts)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===Tl)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$o=new U,$i=new De,f_=new U(0,0,0),d_=new U(1,1,1),pr=new U,Wc=new U,yi=new U,Km=new De,Jm=new vt,Hn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Km,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jm.setFromEuler(this),this.setFromQuaternion(Jm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p_=0,$m=new U,Qo=new vt,Bs=new De,Xc=new U,ml=new U,m_=new U,g_=new vt,Qm=new U(1,0,0),e1=new U(0,1,0),t1=new U(0,0,1),n1={type:"added"},__={type:"removed"},ea={type:"childadded",child:null},Sf={type:"childremoved",child:null},Xt=class s extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Hn,n=new vt,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Je}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qo.setFromAxisAngle(e,t),this.quaternion.multiply(Qo),this}rotateOnWorldAxis(e,t){return Qo.setFromAxisAngle(e,t),this.quaternion.premultiply(Qo),this}rotateX(e){return this.rotateOnAxis(Qm,e)}rotateY(e){return this.rotateOnAxis(e1,e)}rotateZ(e){return this.rotateOnAxis(t1,e)}translateOnAxis(e,t){return $m.copy(e).applyQuaternion(this.quaternion),this.position.add($m.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qm,e)}translateY(e){return this.translateOnAxis(e1,e)}translateZ(e){return this.translateOnAxis(t1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xc.copy(e):Xc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bs.lookAt(ml,Xc,this.up):Bs.lookAt(Xc,ml,this.up),this.quaternion.setFromRotationMatrix(Bs),i&&(Bs.extractRotation(i.matrixWorld),Qo.setFromRotationMatrix(Bs),this.quaternion.premultiply(Qo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(n1),ea.child=e,this.dispatchEvent(ea),ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(__),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(n1),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,e,m_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,g_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Xt.DEFAULT_UP=new U(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=new U,zs=new U,Tf=new U,Vs=new U,ta=new U,na=new U,i1=new U,Af=new U,Ef=new U,Rf=new U,Cf=new lt,Pf=new lt,If=new lt,_r=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qi.subVectors(e,t),i.cross(Qi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qi.subVectors(i,t),zs.subVectors(n,t),Tf.subVectors(e,t);let o=Qi.dot(Qi),a=Qi.dot(zs),c=Qi.dot(Tf),l=zs.dot(zs),u=zs.dot(Tf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vs.x),c.addScaledVector(o,Vs.y),c.addScaledVector(a,Vs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Cf.setScalar(0),Pf.setScalar(0),If.setScalar(0),Cf.fromBufferAttribute(e,t),Pf.fromBufferAttribute(e,n),If.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Cf,r.x),o.addScaledVector(Pf,r.y),o.addScaledVector(If,r.z),o}static isFrontFacing(e,t,n,i){return Qi.subVectors(n,t),zs.subVectors(e,t),Qi.cross(zs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),Qi.cross(zs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ta.subVectors(i,n),na.subVectors(r,n),Af.subVectors(e,n);let c=ta.dot(Af),l=na.dot(Af);if(c<=0&&l<=0)return t.copy(n);Ef.subVectors(e,i);let u=ta.dot(Ef),h=na.dot(Ef);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ta,o);Rf.subVectors(e,r);let d=ta.dot(Rf),_=na.dot(Rf);if(_>=0&&d<=_)return t.copy(r);let g=d*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(na,a);let p=u*_-d*h;if(p<=0&&h-u>=0&&d-_>=0)return i1.subVectors(r,i),a=(h-u)/(h-u+(d-_)),t.copy(i).addScaledVector(i1,a);let m=1/(p+g+f);return o=g*m,a=f*m,t.copy(n).addScaledVector(ta,o).addScaledVector(na,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},qc={h:0,s:0,l:0};function Lf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=dd(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Lf(o,r,e+1/3),this.g=Lf(o,r,e),this.b=Lf(o,r,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=b0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return at.workingToColorSpace(Dn.copy(this),e),Math.round(st(Dn.r*255,0,255))*65536+Math.round(st(Dn.g*255,0,255))*256+Math.round(st(Dn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,i=Dn.g,r=Dn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=un){at.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,i=Dn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(qc);let n=Ml(mr.h,qc.h,t),i=Ml(mr.s,qc.s,t),r=Ml(mr.l,qc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Be;Be.NAMES=b0;var v_=0,ii=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Qr,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=hu,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uu&&(n.blendSrc=this.blendSrc),this.blendDst!==hu&&(n.blendDst=this.blendDst),this.blendEquation!==vr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mi=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new U,Yc=new Ke,y_=0,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yc.fromBufferAttribute(this,t),Yc.applyMatrix3(e),this.setXY(t,Yc.x,Yc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=es(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=es(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=es(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=es(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fu&&(e.usage=this.usage),e}};var El=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rl=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vn=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},x_=0,ki=new De,Df=new Xt,ia=new U,xi=new En,gl=new En,xn=new U,Gn=class s extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pd(e)?Rl:El)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,n){return ki.makeTranslation(e,t,n),this.applyMatrix4(ki),this}scale(e,t,n){return ki.makeScale(e,t,n),this.applyMatrix4(ki),this}lookAt(e){return Df.lookAt(e),Df.updateMatrix(),this.applyMatrix4(Df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];gl.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(xi.min,gl.min),xi.expandByPoint(xn),xn.addVectors(xi.max,gl.max),xi.expandByPoint(xn)):(xi.expandByPoint(gl.min),xi.expandByPoint(gl.max))}xi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)xn.fromBufferAttribute(a,l),c&&(ia.fromBufferAttribute(e,l),xn.add(ia)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new U,c[A]=new U;let l=new U,u=new U,h=new U,f=new Ke,d=new Ke,_=new Ke,g=new U,p=new U;function m(A,v,b){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,v),_.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),_.sub(f);let R=1/(d.x*_.y-_.x*d.y);isFinite(R)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(R),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(R),a[A].add(g),a[v].add(g),a[b].add(g),c[A].add(p),c[v].add(p),c[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,v=M.length;A<v;++A){let b=M[A],R=b.start,P=b.count;for(let D=R,k=R+P;D<k;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let w=new U,y=new U,x=new U,T=new U;function S(A){x.fromBufferAttribute(i,A),T.copy(x);let v=a[A];w.copy(v),w.sub(x.multiplyScalar(x.dot(v))).normalize(),y.crossVectors(T,v);let R=y.dot(c[A])<0?-1:1;o.setXYZW(A,w.x,w.y,w.z,R)}for(let A=0,v=M.length;A<v;++A){let b=M[A],R=b.start,P=b.count;for(let D=R,k=R+P;D<k;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,_=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let m=0;m<u;m++)f[_++]=l[d++]}return new dt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},s1=new De,jr=new _s,jc=new ni,r1=new U,Zc=new U,Kc=new U,Jc=new U,kf=new U,$c=new U,o1=new U,Qc=new U,yt=class extends Xt{constructor(e=new Gn,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){$c.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(kf.fromBufferAttribute(h,e),o?$c.addScaledVector(kf,u):$c.addScaledVector(kf.sub(t),u))}t.add($c)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(r),jr.copy(e.ray).recast(e.near),!(jc.containsPoint(jr.origin)===!1&&(jr.intersectSphere(jc,r1)===null||jr.origin.distanceToSquared(r1)>(e.far-e.near)**2))&&(s1.copy(r).invert(),jr.copy(e.ray).applyMatrix4(s1),!(n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let p=f[_],m=o[p.materialIndex],M=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,x=w;y<x;y+=3){let T=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);i=eu(this,m,e,n,l,u,h,T,S,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=_,m=g;p<m;p+=3){let M=a.getX(p),w=a.getX(p+1),y=a.getX(p+2);i=eu(this,o,e,n,l,u,h,M,w,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let p=f[_],m=o[p.materialIndex],M=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,x=w;y<x;y+=3){let T=y,S=y+1,A=y+2;i=eu(this,m,e,n,l,u,h,T,S,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=_,m=g;p<m;p+=3){let M=p,w=p+1,y=p+2;i=eu(this,o,e,n,l,u,h,M,w,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function b_(s,e,t,n,i,r,o,a){let c;if(e.side===Wn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===bi,a),c===null)return null;Qc.copy(a),Qc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Qc);return l<t.near||l>t.far?null:{distance:l,point:Qc.clone(),object:s}}function eu(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Zc),s.getVertexPosition(c,Kc),s.getVertexPosition(l,Jc);let u=b_(s,e,t,n,Zc,Kc,Jc,o1);if(u){let h=new U;_r.getBarycoord(o1,Zc,Kc,Jc,h),i&&(u.uv=_r.getInterpolatedAttribute(i,a,c,l,h,new Ke)),r&&(u.uv1=_r.getInterpolatedAttribute(r,a,c,l,h,new Ke)),o&&(u.normal=_r.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};_r.getNormal(Zc,Kc,Jc,f.normal),u.face=f,u.barycoord=h}return u}var xr=class s extends Gn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Vn(l,3)),this.setAttribute("normal",new Vn(u,3)),this.setAttribute("uv",new Vn(h,2));function _(g,p,m,M,w,y,x,T,S,A,v){let b=y/S,R=x/A,P=y/2,D=x/2,k=T/2,H=S+1,N=A+1,O=0,F=0,Y=new U;for(let Q=0;Q<N;Q++){let W=Q*R-D;for(let j=0;j<H;j++){let ae=j*b-P;Y[g]=ae*M,Y[p]=W*w,Y[m]=k,l.push(Y.x,Y.y,Y.z),Y[g]=0,Y[p]=0,Y[m]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(j/S),h.push(1-Q/A),O+=1}}for(let Q=0;Q<A;Q++)for(let W=0;W<S;W++){let j=f+W+H*Q,ae=f+W+H*(Q+1),re=f+(W+1)+H*(Q+1),V=f+(W+1)+H*Q;c.push(j,ae,V),c.push(ae,re,V),F+=6}a.addGroup(d,F,v),d+=F,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mo(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function kn(s){let e={};for(let t=0;t<s.length;t++){let n=mo(s[t]);for(let i in n)e[i]=n[i]}return e}function M_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function md(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var M0={clone:mo,merge:kn},w_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w_,this.fragmentShader=S_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=M_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Cl=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ts,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new U,a1=new Ke,l1=new Ke,an=class extends Cl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,a1,l1),t.subVectors(l1,a1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sa=-90,ra=1,gu=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(sa,ra,e,t);i.layers=this.layers,this.add(i);let r=new an(sa,ra,e,t);r.layers=this.layers,this.add(r);let o=new an(sa,ra,e,t);o.layers=this.layers,this.add(o);let a=new an(sa,ra,e,t);a.layers=this.layers,this.add(a);let c=new an(sa,ra,e,t);c.layers=this.layers,this.add(c);let l=new an(sa,ra,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ts)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Pl=class extends hn{constructor(e=[],t=uo,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_u=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Pl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xr(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:mo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Zs});r.uniforms.tEquirect.value=t;let o=new yt(i,r),a=t.minFilter;return t.minFilter===ss&&(t.minFilter=bn),new gu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ns=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},T_={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ns;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ro=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ma=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new U,ga=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=es(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=es(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=es(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=es(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=es(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var c1=new U,u1=new lt,h1=new lt,A_=new U,f1=new De,tu=new U,Uf=new ni,d1=new De,Nf=new _s,Il=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hf,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tu),this.boundingBox.expandByPoint(tu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tu),this.boundingSphere.expandByPoint(tu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uf.copy(this.boundingSphere),Uf.applyMatrix4(i),e.ray.intersectsSphere(Uf)!==!1&&(d1.copy(i).invert(),Nf.copy(e.ray).applyMatrix4(d1),!(this.boundingBox!==null&&Nf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===s0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;u1.fromBufferAttribute(i.attributes.skinIndex,e),h1.fromBufferAttribute(i.attributes.skinWeight,e),c1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=h1.getComponent(r);if(o!==0){let a=u1.getComponent(r);f1.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(A_.copy(c1).applyMatrix4(f1),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},_a=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},br=class extends hn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Sn,u=Sn,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},p1=new De,E_=new De,Ll=class s{constructor(e=[],t=[]){this.uuid=is(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:E_;p1.multiplyMatrices(a,t[r]),p1.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new br(t,e,e,Xn,Fi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _a),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Mr=class extends dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new De,m1=new De,nu=[],g1=new En,R_=new De,_l=new yt,vl=new ni,oo=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,R_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),g1.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(g1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),vl.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),e.ray.intersectsSphere(vl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,oa),m1.multiplyMatrices(n,oa),_l.matrixWorld=m1,_l.raycast(e,nu);for(let o=0,a=nu.length;o<a;o++){let c=nu[o];c.instanceId=r,c.object=this,t.push(c)}nu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(i*this.count),i,this.count,Hu,Fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ff=new U,C_=new U,P_=new Je,Ui=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ff.subVectors(n,t).cross(C_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ff),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||P_.getNormalMatrix(e),i=this.coplanarPoint(Ff).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new ni,I_=new Ke(.5,.5),iu=new U,wr=class{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ts,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],g=r[9],p=r[10],m=r[11],M=r[12],w=r[13],y=r[14],x=r[15];if(i[0].setComponents(l-o,d-u,m-_,x-M).normalize(),i[1].setComponents(l+o,d+u,m+_,x+M).normalize(),i[2].setComponents(l+a,d+h,m+g,x+w).normalize(),i[3].setComponents(l-a,d-h,m-g,x-w).normalize(),n)i[4].setComponents(c,f,p,y).normalize(),i[5].setComponents(l-c,d-f,m-p,x-y).normalize();else if(i[4].setComponents(l-c,d-f,m-p,x-y).normalize(),t===ts)i[5].setComponents(l+c,d+f,m+p,x+y).normalize();else if(t===Tl)i[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);let t=I_.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(iu.x=i.normal.x>0?e.max.x:e.min.x,iu.y=i.normal.y>0?e.max.y:e.min.y,iu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(iu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var va=class extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vu=new U,yu=new U,_1=new De,yl=new _s,su=new ni,Of=new U,v1=new U,ao=class extends Xt{constructor(e=new Gn,t=new va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)vu.fromBufferAttribute(t,i-1),yu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=vu.distanceTo(yu);e.setAttribute("lineDistance",new Vn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(i),su.radius+=r,e.ray.intersectsSphere(su)===!1)return;_1.copy(i).invert(),yl.copy(e.ray).applyMatrix4(_1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=d,p=_-1;g<p;g+=l){let m=u.getX(g),M=u.getX(g+1),w=ru(this,e,yl,c,m,M,g);w&&t.push(w)}if(this.isLineLoop){let g=u.getX(_-1),p=u.getX(d),m=ru(this,e,yl,c,g,p,_-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let g=d,p=_-1;g<p;g+=l){let m=ru(this,e,yl,c,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=ru(this,e,yl,c,_-1,d,_-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ru(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(vu.fromBufferAttribute(a,i),yu.fromBufferAttribute(a,r),t.distanceSqToSegment(vu,yu,Of,v1)>n)return;Of.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Of);if(!(l<e.near||l>e.far))return{distance:l,point:v1.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var y1=new U,x1=new U,Dl=class extends ao{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)y1.fromBufferAttribute(t,i),x1.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+y1.distanceTo(x1);e.setAttribute("lineDistance",new Vn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},kl=class extends ao{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ya=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},b1=new De,Wf=new _s,ou=new ni,au=new U,Ul=class extends Xt{constructor(e=new Gn,t=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(i),ou.radius+=r,e.ray.intersectsSphere(ou)===!1)return;b1.copy(i).invert(),Wf.copy(e.ray).applyMatrix4(b1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=f,g=d;_<g;_++){let p=l.getX(_);au.fromBufferAttribute(h,p),M1(au,p,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,g=d;_<g;_++)au.fromBufferAttribute(h,_),M1(au,_,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function M1(s,e,t,n,i,r,o){let a=Wf.distanceSqToPoint(s);if(a<t){let c=new U;Wf.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Nl=class extends hn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends hn{constructor(e,t,n=Ni,i,r,o,a=Sn,c=Sn,l,u=ua,h=1){if(u!==ua&&u!==Ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var si=class s extends Gn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],_=[],g=[],p=[];for(let m=0;m<u;m++){let M=m*f-o;for(let w=0;w<l;w++){let y=w*h-r;_.push(y,-M,0),g.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let w=M+l*m,y=M+l*(m+1),x=M+1+l*(m+1),T=M+1+l*m;d.push(w,y,T),d.push(y,x,T)}this.setIndex(d),this.setAttribute("position",new Vn(_,3)),this.setAttribute("normal",new Vn(g,3)),this.setAttribute("uv",new Vn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var lo=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ud,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends lo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xu=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bu=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lu(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function L_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function D_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function w1(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function w0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Xs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mu=class extends Xs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jr,endingEnd:Jr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $r:r=e,a=2*t-n;break;case wl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $r:o=e,c=2*n-t;break;case wl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(i-t),g=_*_,p=g*_,m=-f*p+2*f*g-f*_,M=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*_+1,w=(-1-d)*p+(1.5+d)*g+.5*_,y=d*p-d*g;for(let x=0;x!==a;++x)r[x]=m*o[u+x]+M*o[l+x]+w*o[c+x]+y*o[h+x];return r}},Fl=class extends Xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},wu=class extends Xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lu(t,this.TimeBufferType),this.values=lu(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lu(e.times,Array),values:lu(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case cu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&L_(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===cu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){let g=t[h+_];if(g!==t[f+_]||g!==t[d+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=no;var qs=class extends oi{constructor(e,t,n){super(e,t,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=to;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}};Ol.prototype.ValueTypeName="color";var vs=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}};vs.prototype.ValueTypeName="number";var Su=class extends Xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},ys=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends oi{constructor(e,t,n){super(e,t,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=to;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}};xs.prototype.ValueTypeName="vector";var co=class{constructor(e="",t=-1,n=[],i=vh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=is(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(U_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(oi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=D_(c);c=w1(c,1,u),l=w1(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new vs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,_,g){if(d.length!==0){let p=[],m=[];w0(d,p,m,_),p.length!==0&&g.push(new h(f,p,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let g=0;g<f[_].morphTargets.length;g++)d[f[_].morphTargets[g]]=-1;for(let g in d){let p=[],m=[];for(let M=0;M!==f[_].morphTargets.length;++M){let w=f[_];p.push(w.time),m.push(w.morphTarget===g?1:0)}i.push(new vs(".morphTargetInfluence["+g+"]",p,m))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(xs,d+".position",f,"pos",i),n(ys,d+".quaternion",f,"rot",i),n(xs,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function k_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vs;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return Ol;case"quaternion":return ys;case"bool":case"boolean":return qs;case"string":return Ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function U_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=k_(s.type);if(s.times===void 0){let t=[],n=[];w0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ms={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Tu=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],_=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},S0=new Tu,bs=class{constructor(e){this.manager=e!==void 0?e:S0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs={},Xf=class extends Error{constructor(e,t){super(e),this.response=t}},xa=class extends bs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ms.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hs[e]!==void 0){Hs[e].push({onLoad:t,onProgress:n,onError:i});return}Hs[e]=[],Hs[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Hs[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0,g=0,p=new ReadableStream({start(m){M();function M(){h.read().then(({done:w,value:y})=>{if(w)m.close();else{g+=y.byteLength;let x=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:d});for(let T=0,S=u.length;T<S;T++){let A=u[T];A.onProgress&&A.onProgress(x)}m.enqueue(y),M()}},w=>{m.error(w)})}}});return new Response(p)}else throw new Xf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(_=>d.decode(_))}}}).then(l=>{ms.add(`file:${e}`,l);let u=Hs[e];delete Hs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Hs[e];if(u===void 0)throw this.manager.itemError(e),l;delete Hs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var aa=new WeakMap,Au=class extends bs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ms.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=aa.get(o);h===void 0&&(h=[],aa.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=ha("img");function c(){u(),t&&t(this);let h=aa.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}aa.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),ms.remove(`image:${e}`);let f=aa.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(h)}aa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ms.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Bl=class extends bs{constructor(e){super(e)}load(e,t,n,i){let r=new hn,o=new Au(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ba=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Bf=new De,S1=new U,T1=new U,zl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=rs,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;S1.setFromMatrixPosition(e.matrixWorld),t.position.copy(S1),T1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(T1),t.updateMatrixWorld(),Bf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qf=class extends zl{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=io*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Vl=class extends ba{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},A1=new De,xl=new U,zf=new U,Yf=class extends zl{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xl.setFromMatrixPosition(e.matrixWorld),n.position.copy(xl),zf.copy(n.position),zf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zf),n.updateMatrixWorld(),i.makeTranslation(-xl.x,-xl.y,-xl.z),A1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(A1,n.coordinateSystem,n.reversedDepth)}},Hl=class extends ba{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ms=class extends Cl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jf=class extends zl{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gl=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new jf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var js=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Vf=new WeakMap,Wl=class extends bs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ms.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Vf.has(o)===!0)i&&i(Vf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ms.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Vf.set(c,l),ms.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ms.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Eu=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ru=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){vt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;vt.multiplyQuaternionsFlat(e,o,e,t,e,n),vt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},gd="\\[\\]\\.:\\/",N_=new RegExp("["+gd+"]","g"),_d="[^"+gd+"]",F_="[^"+gd.replace("\\.","")+"]",O_=/((?:WC+[\/:])*)/.source.replace("WC",_d),B_=/(WCOD+)?/.source.replace("WCOD",F_),z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),V_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),H_=new RegExp("^"+O_+B_+z_+V_+"$"),G_=["material","materials","bones","map"],Zf=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N_,"")}static parseTrackName(e){let t=H_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);G_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Zf;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Jr,endingEnd:Jr};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=o0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case l0:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case vh:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===a0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===r0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=$r,i.endingEnd=$r):(e?i.endingStart=this.zeroSlopeAtStart?$r:Jr:i.endingStart=wl,t?i.endingEnd=this.zeroSlopeAtEnd?$r:Jr:i.endingEnd=wl)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},W_=new Float32Array(1),Xl=class extends gs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,_=u[d];if(_!==void 0)++_.referenceCount,o[h]=_;else{if(_=o[h],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,c,d));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;_=new Ru(St.create(n,d,g),f.ValueTypeName,f.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,c,d),o[h]=_}a[h].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Fl(new Float32Array(2),new Float32Array(2),1,W_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?co.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=vh),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Cu(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?co.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var E1=new De,ql=class{constructor(e,t,n=0,i=1/0){this.ray=new _s(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return E1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(E1),this}intersectObject(e,t=!0,n=[]){return Kf(e,this,n,t),n.sort(R1),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Kf(e[i],this,n,t);return n.sort(R1),n}};function R1(s,e){return s.distance-e.distance}function Kf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Kf(r[o],e,t,!0)}}function vd(s,e,t,n){let i=X_(n);switch(t){case od:return s*e;case Hu:return s*e/i.components*i.byteLength;case Gu:return s*e/i.components*i.byteLength;case Kl:return s*e*2/i.components*i.byteLength;case Wu:return s*e*2/i.components*i.byteLength;case ad:return s*e*3/i.components*i.byteLength;case Xn:return s*e*4/i.components*i.byteLength;case Xu:return s*e*4/i.components*i.byteLength;case Jl:case $l:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ql:case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yu:case Zu:return Math.max(s,16)*Math.max(e,8)/4;case qu:case ju:return Math.max(s,8)*Math.max(e,8)/2;case Ku:case Ju:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $u:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case sh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case rh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ch:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case hh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case tc:case dh:case ph:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ld:case mh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case gh:case _h:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X_(s){switch(s){case rs:case id:return{byteLength:1,components:1};case Sa:case sd:case Ta:return{byteLength:2,components:1};case zu:case Vu:return{byteLength:2,components:4};case Ni:case Bu:case Fi:return{byteLength:4,components:1};case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function j0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Y_(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],g=h[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let g=h[d];s.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var j_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z_=`#ifdef USE_ALPHAHASH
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
#endif`,K_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ev=`#ifdef USE_AOMAP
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
#endif`,tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nv=`#ifdef USE_BATCHING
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
#endif`,iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,av=`#ifdef USE_IRIDESCENCE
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
#endif`,lv=`#ifdef USE_BUMPMAP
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_v=`#define PI 3.141592653589793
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
} // validated`,vv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Av=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uv=`#ifdef USE_GRADIENTMAP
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
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bv=`uniform bool receiveShadow;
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
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xv=`PhysicalMaterial material;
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
#endif`,qv=`struct PhysicalMaterial {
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
}`,Yv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ey=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iy=`#if defined( USE_POINTS_UV )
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
#endif`,sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ay=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`#ifdef USE_MORPHTARGETS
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
#endif`,uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gy=`#ifdef USE_NORMALMAP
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
#endif`,_y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,by=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,My=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ly=`float getShadowMask() {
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
}`,Dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,By=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,tx=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,xx=`#define TOON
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
}`,bx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:j_,alphahash_pars_fragment:Z_,alphamap_fragment:K_,alphamap_pars_fragment:J_,alphatest_fragment:$_,alphatest_pars_fragment:Q_,aomap_fragment:ev,aomap_pars_fragment:tv,batching_pars_vertex:nv,batching_vertex:iv,begin_vertex:sv,beginnormal_vertex:rv,bsdfs:ov,iridescence_fragment:av,bumpmap_pars_fragment:lv,clipping_planes_fragment:cv,clipping_planes_pars_fragment:uv,clipping_planes_pars_vertex:hv,clipping_planes_vertex:fv,color_fragment:dv,color_pars_fragment:pv,color_pars_vertex:mv,color_vertex:gv,common:_v,cube_uv_reflection_fragment:vv,defaultnormal_vertex:yv,displacementmap_pars_vertex:xv,displacementmap_vertex:bv,emissivemap_fragment:Mv,emissivemap_pars_fragment:wv,colorspace_fragment:Sv,colorspace_pars_fragment:Tv,envmap_fragment:Av,envmap_common_pars_fragment:Ev,envmap_pars_fragment:Rv,envmap_pars_vertex:Cv,envmap_physical_pars_fragment:zv,envmap_vertex:Pv,fog_vertex:Iv,fog_pars_vertex:Lv,fog_fragment:Dv,fog_pars_fragment:kv,gradientmap_pars_fragment:Uv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:Ov,lights_pars_begin:Bv,lights_toon_fragment:Vv,lights_toon_pars_fragment:Hv,lights_phong_fragment:Gv,lights_phong_pars_fragment:Wv,lights_physical_fragment:Xv,lights_physical_pars_fragment:qv,lights_fragment_begin:Yv,lights_fragment_maps:jv,lights_fragment_end:Zv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Jv,logdepthbuf_pars_vertex:$v,logdepthbuf_vertex:Qv,map_fragment:ey,map_pars_fragment:ty,map_particle_fragment:ny,map_particle_pars_fragment:iy,metalnessmap_fragment:sy,metalnessmap_pars_fragment:ry,morphinstance_vertex:oy,morphcolor_vertex:ay,morphnormal_vertex:ly,morphtarget_pars_vertex:cy,morphtarget_vertex:uy,normal_fragment_begin:hy,normal_fragment_maps:fy,normal_pars_fragment:dy,normal_pars_vertex:py,normal_vertex:my,normalmap_pars_fragment:gy,clearcoat_normal_fragment_begin:_y,clearcoat_normal_fragment_maps:vy,clearcoat_pars_fragment:yy,iridescence_pars_fragment:xy,opaque_fragment:by,packing:My,premultiplied_alpha_fragment:wy,project_vertex:Sy,dithering_fragment:Ty,dithering_pars_fragment:Ay,roughnessmap_fragment:Ey,roughnessmap_pars_fragment:Ry,shadowmap_pars_fragment:Cy,shadowmap_pars_vertex:Py,shadowmap_vertex:Iy,shadowmask_pars_fragment:Ly,skinbase_vertex:Dy,skinning_pars_vertex:ky,skinning_vertex:Uy,skinnormal_vertex:Ny,specularmap_fragment:Fy,specularmap_pars_fragment:Oy,tonemapping_fragment:By,tonemapping_pars_fragment:zy,transmission_fragment:Vy,transmission_pars_fragment:Hy,uv_pars_fragment:Gy,uv_pars_vertex:Wy,uv_vertex:Xy,worldpos_vertex:qy,background_vert:Yy,background_frag:jy,backgroundCube_vert:Zy,backgroundCube_frag:Ky,cube_vert:Jy,cube_frag:$y,depth_vert:Qy,depth_frag:ex,distanceRGBA_vert:tx,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:ux,meshmatcap_vert:hx,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:_x,meshphysical_frag:vx,meshtoon_vert:yx,meshtoon_frag:xx,points_vert:bx,points_frag:Mx,shadow_vert:wx,shadow_frag:Sx,sprite_vert:Tx,sprite_frag:Ax},Me={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ss={basic:{uniforms:kn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:kn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Be(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:kn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:kn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:kn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Be(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:kn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:kn([Me.points,Me.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:kn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:kn([Me.common,Me.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:kn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:kn([Me.sprite,Me.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:kn([Me.common,Me.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:kn([Me.lights,Me.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ss.physical={uniforms:kn([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var yh={r:0,b:0,g:0},go=new Hn,Ex=new De;function Rx(s,e,t,n,i,r,o){let a=new Be(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function _(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function g(w){let y=!1,x=_(w);x===null?m(a,c):x&&x.isColor&&(m(x,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(w,y){let x=_(y);x&&(x.isCubeTexture||x.mapping===Zl)?(u===void 0&&(u=new yt(new xr(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:mo(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),go.copy(y.backgroundRotation),go.x*=-1,go.y*=-1,go.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(go)),u.material.toneMapped=at.getTransfer(x.colorSpace)!==_t,(h!==x||f!==x.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,d=s.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new yt(new si(2,2),new It({name:"BackgroundMaterial",uniforms:mo(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,y){w.getRGB(yh,md(s)),n.buffers.color.setClear(yh.r,yh.g,yh.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:g,addToRenderList:p,dispose:M}}function Cx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,R,P,D,k){let H=!1,N=h(D,P,R);r!==N&&(r=N,l(r.object)),H=d(b,D,P,k),H&&_(b,D,P,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(b,R,P,D),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,R,P){let D=P.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let H=k[R.id];H===void 0&&(H={},k[R.id]=H);let N=H[D];return N===void 0&&(N=f(c()),H[D]=N),N}function f(b){let R=[],P=[],D=[];for(let k=0;k<t;k++)R[k]=0,P[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,R,P,D){let k=r.attributes,H=R.attributes,N=0,O=P.getAttributes();for(let F in O)if(O[F].location>=0){let Q=k[F],W=H[F];if(W===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),Q===void 0||Q.attribute!==W||W&&Q.data!==W.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function _(b,R,P,D){let k={},H=R.attributes,N=0,O=P.getAttributes();for(let F in O)if(O[F].location>=0){let Q=H[F];Q===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor));let W={};W.attribute=Q,Q&&Q.data&&(W.data=Q.data),k[F]=W,N++}r.attributes=k,r.attributesNum=N,r.index=D}function g(){let b=r.newAttributes;for(let R=0,P=b.length;R<P;R++)b[R]=0}function p(b){m(b,0)}function m(b,R){let P=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;P[b]=1,D[b]===0&&(s.enableVertexAttribArray(b),D[b]=1),k[b]!==R&&(s.vertexAttribDivisor(b,R),k[b]=R)}function M(){let b=r.newAttributes,R=r.enabledAttributes;for(let P=0,D=R.length;P<D;P++)R[P]!==b[P]&&(s.disableVertexAttribArray(P),R[P]=0)}function w(b,R,P,D,k,H,N){N===!0?s.vertexAttribIPointer(b,R,P,k,H):s.vertexAttribPointer(b,R,P,D,k,H)}function y(b,R,P,D){g();let k=D.attributes,H=P.getAttributes(),N=R.defaultAttributeValues;for(let O in H){let F=H[O];if(F.location>=0){let Y=k[O];if(Y===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){let Q=Y.normalized,W=Y.itemSize,j=e.get(Y);if(j===void 0)continue;let ae=j.buffer,re=j.type,V=j.bytesPerElement,te=re===s.INT||re===s.UNSIGNED_INT||Y.gpuType===Bu;if(Y.isInterleavedBufferAttribute){let ne=Y.data,he=ne.stride,Ee=Y.offset;if(ne.isInstancedInterleavedBuffer){for(let Pe=0;Pe<F.locationSize;Pe++)m(F.location+Pe,ne.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Pe=0;Pe<F.locationSize;Pe++)p(F.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let Pe=0;Pe<F.locationSize;Pe++)w(F.location+Pe,W/F.locationSize,re,Q,he*V,(Ee+W/F.locationSize*Pe)*V,te)}else{if(Y.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)m(F.location+ne,Y.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ne=0;ne<F.locationSize;ne++)p(F.location+ne);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let ne=0;ne<F.locationSize;ne++)w(F.location+ne,W/F.locationSize,re,Q,W*V,W/F.locationSize*ne*V,te)}}else if(N!==void 0){let Q=N[O];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(F.location,Q);break;case 3:s.vertexAttrib3fv(F.location,Q);break;case 4:s.vertexAttrib4fv(F.location,Q);break;default:s.vertexAttrib1fv(F.location,Q)}}}}M()}function x(){A();for(let b in n){let R=n[b];for(let P in R){let D=R[P];for(let k in D)u(D[k].object),delete D[k];delete R[P]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let P in R){let D=R[P];for(let k in D)u(D[k].object),delete D[k];delete R[P]}delete n[b.id]}function S(b){for(let R in n){let P=n[R];if(P[b.id]===void 0)continue;let D=P[b.id];for(let k in D)u(D[k].object),delete D[k];delete P[b.id]}}function A(){v(),o=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:x,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function Px(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*f[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ix(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Xn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==rs&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Fi&&!A)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=_>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:x,maxSamples:T}}function Lx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ui,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||_===null||_.length===0||r&&!p)r?u(null):l();else{let M=r?0:n,w=M*4,y=m.clippingState||null;c.value=y,y=u(_,f,w,d);for(let x=0;x!==w;++x)y[x]=t[x];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,_!==!0||p===null){let m=d+g*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,y=d;w!==g;++w,y+=4)o.copy(h[w]).applyMatrix4(M,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Dx(s){let e=new WeakMap;function t(o,a){return a===Nu?o.mapping=uo:a===Fu&&(o.mapping=ho),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nu||a===Fu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _u(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Pa=4,T0=[.125,.215,.35,.446,.526,.582],yo=20,yd=new Ms,A0=new Be,xd=null,bd=0,Md=0,wd=!1,vo=(1+Math.sqrt(5))/2,Ca=1/vo,E0=[new U(-vo,Ca,0),new U(vo,Ca,0),new U(-Ca,0,vo),new U(Ca,0,vo),new U(0,vo,-Ca),new U(0,vo,Ca),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],kx=new U,Mh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=kx}=r;xd=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xd,bd,Md),this._renderer.xr.enabled=wd,e.scissorTest=!1,xh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===uo||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xd=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Ta,format:Xn,colorSpace:Tn,depthBuffer:!1},i=R0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=R0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ux(r)),this._blurMaterial=Nx(r,e,t)}return i}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,yd)}_sceneToCubeUV(e,t,n,i,r){let c=new an(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(A0),h.toneMapping=Ks,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let g=new Mi({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),p=new yt(new xr,g),m=!1,M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,m=!0):(g.color.copy(A0),m=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):y===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));let x=this._cubeSize;xh(i,y*x,w>2?x:0,x,x),h.setRenderTarget(i),m&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===uo||e.mapping===ho;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=P0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=C0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,yd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=E0[(i-r-1)%E0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new yt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*yo-1),g=r/_,p=isFinite(r)?1+Math.floor(u*g):yo;p>yo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${yo}`);let m=[],M=0;for(let S=0;S<yo;++S){let A=S/g,v=Math.exp(-A*A/2);m.push(v),S===0?M+=v:S<p&&(M+=2*v)}for(let S=0;S<m.length;S++)m[S]=m[S]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-n;let y=this._sizeLods[i],x=3*y*(i>w-Pa?i-w+Pa:0),T=4*(this._cubeSize-y);xh(t,x,T,3*y,2*y),c.setRenderTarget(t),c.render(h,yd)}};function Ux(s){let e=[],t=[],n=[],i=s,r=s-Pa+1+T0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Pa?c=T0[o-s+Pa-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,g=3,p=2,m=1,M=new Float32Array(g*_*d),w=new Float32Array(p*_*d),y=new Float32Array(m*_*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,A=T>2?0:-1,v=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];M.set(v,g*_*T),w.set(f,p*_*T);let b=[T,T,T,T,T,T];y.set(b,m*_*T)}let x=new Gn;x.setAttribute("position",new dt(M,g)),x.setAttribute("uv",new dt(w,p)),x.setAttribute("faceIndex",new dt(y,m)),e.push(x),i>Pa&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function R0(s,e,t){let n=new An(s,e,t);return n.texture.mapping=Zl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Nx(s,e,t){let n=new Float32Array(yo),i=new U(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:yo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function C0(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function P0(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function Dd(){return`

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
	`}function Fx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Nu||c===Fu,u=c===uo||c===ho;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Mh(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Mh(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ox(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Bx(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,_=h.attributes.position,g=0;if(d!==null){let M=d.array;g=d.version;for(let w=0,y=M.length;w<y;w+=3){let x=M[w+0],T=M[w+1],S=M[w+2];f.push(x,T,T,S,S,x)}}else if(_!==void 0){let M=_.array;g=_.version;for(let w=0,y=M.length/3-1;w<y;w+=3){let x=w+0,T=w+1,S=w+2;f.push(x,T,T,S,S,x)}}else return;let p=new(pd(f)?Rl:El)(f,1);p.version=g;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function zx(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,_){_!==0&&(s.drawElementsInstanced(n,d,r,f*o,_),t.update(d,n,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let p=0;for(let m=0;m<_;m++)p+=d[m];t.update(p,n,1)}function h(f,d,_,g){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,_);let m=0;for(let M=0;M<_;M++)m+=d[M]*g[M];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Vx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Hx(s,e,t){let n=new WeakMap,i=new lt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;d===!0&&(w=1),_===!0&&(w=2),g===!0&&(w=3);let y=a.attributes.position.count*w,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*x*4*h),S=new Al(T,y,x,h);S.type=Fi,S.needsUpdate=!0;let A=w*4;for(let b=0;b<h;b++){let R=p[b],P=m[b],D=M[b],k=y*x*4*b;for(let H=0;H<R.count;H++){let N=H*A;d===!0&&(i.fromBufferAttribute(R,H),T[k+N+0]=i.x,T[k+N+1]=i.y,T[k+N+2]=i.z,T[k+N+3]=0),_===!0&&(i.fromBufferAttribute(P,H),T[k+N+4]=i.x,T[k+N+5]=i.y,T[k+N+6]=i.z,T[k+N+7]=0),g===!0&&(i.fromBufferAttribute(D,H),T[k+N+8]=i.x,T[k+N+9]=i.y,T[k+N+10]=i.z,T[k+N+11]=D.itemSize===4?i.w:1)}}f={count:h,texture:S,size:new Ke(y,x)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Gx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Z0=new hn,I0=new Ws(1,1),K0=new Al,J0=new mu,$0=new Pl,L0=[],D0=[],k0=new Float32Array(16),U0=new Float32Array(9),N0=new Float32Array(4);function La(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=L0[i];if(r===void 0&&(r=new Float32Array(i),L0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function fn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Th(s,e){let t=D0[e];t===void 0&&(t=new Int32Array(e),D0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Wx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2fv(this.addr,e),dn(t,e)}}function qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;s.uniform3fv(this.addr,e),dn(t,e)}}function Yx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4fv(this.addr,e),dn(t,e)}}function jx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;N0.set(n),s.uniformMatrix2fv(this.addr,!1,N0),dn(t,n)}}function Zx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;U0.set(n),s.uniformMatrix3fv(this.addr,!1,U0),dn(t,n)}}function Kx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;k0.set(n),s.uniformMatrix4fv(this.addr,!1,k0),dn(t,n)}}function Jx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2iv(this.addr,e),dn(t,e)}}function Qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3iv(this.addr,e),dn(t,e)}}function eb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4iv(this.addr,e),dn(t,e)}}function tb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function nb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2uiv(this.addr,e),dn(t,e)}}function ib(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3uiv(this.addr,e),dn(t,e)}}function sb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4uiv(this.addr,e),dn(t,e)}}function rb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(I0.compareFunction=hd,r=I0):r=Z0,t.setTexture2D(e||r,i)}function ob(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||J0,i)}function ab(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||$0,i)}function lb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||K0,i)}function cb(s){switch(s){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return jx;case 35675:return Zx;case 35676:return Kx;case 5124:case 35670:return Jx;case 35667:case 35671:return $x;case 35668:case 35672:return Qx;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return lb}}function ub(s,e){s.uniform1fv(this.addr,e)}function hb(s,e){let t=La(e,this.size,2);s.uniform2fv(this.addr,t)}function fb(s,e){let t=La(e,this.size,3);s.uniform3fv(this.addr,t)}function db(s,e){let t=La(e,this.size,4);s.uniform4fv(this.addr,t)}function pb(s,e){let t=La(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mb(s,e){let t=La(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gb(s,e){let t=La(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _b(s,e){s.uniform1iv(this.addr,e)}function vb(s,e){s.uniform2iv(this.addr,e)}function yb(s,e){s.uniform3iv(this.addr,e)}function xb(s,e){s.uniform4iv(this.addr,e)}function bb(s,e){s.uniform1uiv(this.addr,e)}function Mb(s,e){s.uniform2uiv(this.addr,e)}function wb(s,e){s.uniform3uiv(this.addr,e)}function Sb(s,e){s.uniform4uiv(this.addr,e)}function Tb(s,e,t){let n=this.cache,i=e.length,r=Th(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Z0,r[o])}function Ab(s,e,t){let n=this.cache,i=e.length,r=Th(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||J0,r[o])}function Eb(s,e,t){let n=this.cache,i=e.length,r=Th(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||$0,r[o])}function Rb(s,e,t){let n=this.cache,i=e.length,r=Th(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||K0,r[o])}function Cb(s){switch(s){case 5126:return ub;case 35664:return hb;case 35665:return fb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return _b;case 35667:case 35671:return vb;case 35668:case 35672:return yb;case 35669:case 35673:return xb;case 5125:return bb;case 36294:return Mb;case 36295:return wb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return Rb}}var Td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cb(t.type)}},Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cb(t.type)}},Ed=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Sd=/(\w+)(\])?(\[|\.)?/g;function F0(s,e){s.seq.push(e),s.map[e.id]=e}function Pb(s,e,t){let n=s.name,i=n.length;for(Sd.lastIndex=0;;){let r=Sd.exec(n),o=Sd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){F0(t,l===void 0?new Td(a,s,e):new Ad(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Ed(a),F0(t,h)),t=h}}}var Ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Pb(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function O0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ib=37297,Lb=0;function Db(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var B0=new Je;function kb(s){at._getMatrix(B0,at.workingColorSpace,s);let e=`mat3( ${B0.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case Sl:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function z0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Db(s.getShaderSource(e),a)}else return r}function Ub(s,e){let t=kb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Nb(s,e){let t;switch(e){case $1:t="Linear";break;case Q1:t="Reinhard";break;case e0:t="Cineon";break;case t0:t="ACESFilmic";break;case i0:t="AgX";break;case jl:t="Neutral";break;case n0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bh=new U;function Fb(){at.getLuminanceCoefficients(bh);let s=bh.x.toFixed(4),e=bh.y.toFixed(4),t=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ob(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sc).join(`
`)}function Bb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function sc(s){return s!==""}function V0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function H0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(s){return s.replace(Vb,Gb)}var Hb=new Map;function Gb(s,e){let t=tt[e];if(t===void 0){let n=Hb.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rd(t)}var Wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G0(s){return s.replace(Wb,Xb)}function Xb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function W0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function qb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===$f?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===I1?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ws&&(e="SHADOWMAP_TYPE_VSM"),e}function Yb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case uo:case ho:e="ENVMAP_TYPE_CUBE";break;case Zl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ho:e="ENVMAP_MODE_REFRACTION";break}return e}function Zb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case td:e="ENVMAP_BLENDING_MULTIPLY";break;case K1:e="ENVMAP_BLENDING_MIX";break;case J1:e="ENVMAP_BLENDING_ADD";break}return e}function Kb(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Jb(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=qb(t),l=Yb(t),u=jb(t),h=Zb(t),f=Kb(t),d=Ob(t),_=Bb(r),g=i.createProgram(),p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(sc).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(sc).join(`
`),m.length>0&&(m+=`
`)):(p=[W0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sc).join(`
`),m=[W0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ks?"#define TONE_MAPPING":"",t.toneMapping!==Ks?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ks?Nb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Ub("linearToOutputTexel",t.outputColorSpace),Fb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sc).join(`
`)),o=Rd(o),o=V0(o,t),o=H0(o,t),a=Rd(a),a=V0(a,t),a=H0(a,t),o=G0(o),a=G0(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=M+p+o,y=M+m+a,x=O0(i,i.VERTEX_SHADER,w),T=O0(i,i.FRAGMENT_SHADER,y);i.attachShader(g,x),i.attachShader(g,T),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(R){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(x)||"",k=i.getShaderInfoLog(T)||"",H=P.trim(),N=D.trim(),O=k.trim(),F=!0,Y=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,x,T);else{let Q=z0(i,x,"vertex"),W=z0(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+Q+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||O==="")&&(Y=!1);Y&&(R.diagnostics={runnable:F,programLog:H,vertexShader:{log:N,prefix:p},fragmentShader:{log:O,prefix:m}})}i.deleteShader(x),i.deleteShader(T),A=new Ia(i,g),v=zb(i,g)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(g,Ib)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=T,this}var $b=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pd(e),t.set(e,n)),n}},Pd=class{constructor(e){this.id=$b++,this.code=e,this.usedTimes=0}};function Qb(s,e,t,n,i,r,o){let a=new da,c=new Cd,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,R,P,D){let k=P.fog,H=D.geometry,N=v.isMeshStandardMaterial?P.environment:null,O=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),F=O&&O.mapping===Zl?O.image.height:null,Y=_[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,W=Q!==void 0?Q.length:0,j=0;H.morphAttributes.position!==void 0&&(j=1),H.morphAttributes.normal!==void 0&&(j=2),H.morphAttributes.color!==void 0&&(j=3);let ae,re,V,te;if(Y){let pt=Ss[Y];ae=pt.vertexShader,re=pt.fragmentShader}else ae=v.vertexShader,re=v.fragmentShader,c.update(v),V=c.getVertexShaderID(v),te=c.getFragmentShaderID(v);let ne=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),Ee=D.isInstancedMesh===!0,Pe=D.isBatchedMesh===!0,nt=!!v.map,He=!!v.matcap,I=!!O,J=!!v.aoMap,le=!!v.lightMap,ye=!!v.bumpMap,ee=!!v.normalMap,we=!!v.displacementMap,de=!!v.emissiveMap,Fe=!!v.metalnessMap,it=!!v.roughnessMap,Mt=v.anisotropy>0,L=v.clearcoat>0,E=v.dispersion>0,q=v.iridescence>0,se=v.sheen>0,ue=v.transmission>0,ie=Mt&&!!v.anisotropyMap,Oe=L&&!!v.clearcoatMap,ve=L&&!!v.clearcoatNormalMap,ke=L&&!!v.clearcoatRoughnessMap,Ue=q&&!!v.iridescenceMap,ge=q&&!!v.iridescenceThicknessMap,Ae=se&&!!v.sheenColorMap,qe=se&&!!v.sheenRoughnessMap,Ne=!!v.specularMap,Se=!!v.specularColorMap,et=!!v.specularIntensityMap,B=ue&&!!v.transmissionMap,_e=ue&&!!v.thicknessMap,xe=!!v.gradientMap,Ce=!!v.alphaMap,pe=v.alphaTest>0,oe=!!v.alphaHash,Le=!!v.extensions,Ze=Ks;v.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ze=s.toneMapping);let Pt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:ae,fragmentShader:re,defines:v.defines,customVertexShaderID:V,customFragmentShaderID:te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&D._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&D.instanceColor!==null,instancingMorph:Ee&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?s.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Tn,alphaToCoverage:!!v.alphaToCoverage,map:nt,matcap:He,envMap:I,envMapMode:I&&O.mapping,envMapCubeUVHeight:F,aoMap:J,lightMap:le,bumpMap:ye,normalMap:ee,displacementMap:f&&we,emissiveMap:de,normalMapObjectSpace:ee&&v.normalMapType===h0,normalMapTangentSpace:ee&&v.normalMapType===ud,metalnessMap:Fe,roughnessMap:it,anisotropy:Mt,anisotropyMap:ie,clearcoat:L,clearcoatMap:Oe,clearcoatNormalMap:ve,clearcoatRoughnessMap:ke,dispersion:E,iridescence:q,iridescenceMap:Ue,iridescenceThicknessMap:ge,sheen:se,sheenColorMap:Ae,sheenRoughnessMap:qe,specularMap:Ne,specularColorMap:Se,specularIntensityMap:et,transmission:ue,transmissionMap:B,thicknessMap:_e,gradientMap:xe,opaque:v.transparent===!1&&v.blending===Qr&&v.alphaToCoverage===!1,alphaMap:Ce,alphaTest:pe,alphaHash:oe,combine:v.combine,mapUv:nt&&g(v.map.channel),aoMapUv:J&&g(v.aoMap.channel),lightMapUv:le&&g(v.lightMap.channel),bumpMapUv:ye&&g(v.bumpMap.channel),normalMapUv:ee&&g(v.normalMap.channel),displacementMapUv:we&&g(v.displacementMap.channel),emissiveMapUv:de&&g(v.emissiveMap.channel),metalnessMapUv:Fe&&g(v.metalnessMap.channel),roughnessMapUv:it&&g(v.roughnessMap.channel),anisotropyMapUv:ie&&g(v.anisotropyMap.channel),clearcoatMapUv:Oe&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:qe&&g(v.sheenRoughnessMap.channel),specularMapUv:Ne&&g(v.specularMap.channel),specularColorMapUv:Se&&g(v.specularColorMap.channel),specularIntensityMapUv:et&&g(v.specularIntensityMap.channel),transmissionMapUv:B&&g(v.transmissionMap.channel),thicknessMapUv:_e&&g(v.thicknessMap.channel),alphaMapUv:Ce&&g(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ee||Mt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(nt||Ce),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:j,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ze,decodeVideoTexture:nt&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:de&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===qt,flipSided:v.side===Wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function m(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(M(b,v),w(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function M(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function w(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let b=_[v.type],R;if(b){let P=Ss[b];R=M0.clone(P.uniforms)}else R=v.uniforms;return R}function x(v,b){let R;for(let P=0,D=u.length;P<D;P++){let k=u[P];if(k.cacheKey===b){R=k,++R.usedTimes;break}}return R===void 0&&(R=new Jb(s,b,v,r),u.push(R)),R}function T(v){if(--v.usedTimes===0){let b=u.indexOf(v);u[b]=u[u.length-1],u.pop(),v.destroy()}}function S(v){c.remove(v)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:x,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:A}}function e8(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function t8(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function X0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function q0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,_,g,p){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},s[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=_,m.renderOrder=h.renderOrder,m.z=g,m.group=p),e++,m}function a(h,f,d,_,g,p){let m=o(h,f,d,_,g,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function c(h,f,d,_,g,p){let m=o(h,f,d,_,g,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||t8),n.length>1&&n.sort(f||X0),i.length>1&&i.sort(f||X0)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function n8(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new q0,s.set(n,[o])):i>=r.length?(o=new q0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function i8(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Be};break;case"SpotLight":t={position:new U,direction:new U,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function s8(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var r8=0;function o8(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function a8(s){let e=new i8,t=s8(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,r=new De,o=new De;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,_=0,g=0,p=0,m=0,M=0,w=0,y=0,x=0,T=0,S=0;l.sort(o8);for(let v=0,b=l.length;v<b;v++){let R=l[v],P=R.color,D=R.intensity,k=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=P.r*D,h+=P.g*D,f+=P.b*D;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],D);S++}else if(R.isDirectionalLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,F=t.get(R);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=N,d++}else if(R.isSpotLight){let N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(P).multiplyScalar(D),N.distance=k,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[g]=N;let O=R.shadow;if(R.map&&(n.spotLightMap[x]=R.map,x++,O.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[g]=O.matrix,R.castShadow){let F=t.get(R);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=H,y++}g++}else if(R.isRectAreaLight){let N=e.get(R);N.color.copy(P).multiplyScalar(D),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=N,p++}else if(R.isPointLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let O=R.shadow,F=t.get(R);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[_]=F,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=R.shadow.matrix,w++}n.point[_]=N,_++}else if(R.isHemisphereLight){let N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(D),N.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[m]=N,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==_||A.spotLength!==g||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==M||A.numPointShadows!==w||A.numSpotShadows!==y||A.numSpotMaps!==x||A.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+x-T,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,A.directionalLength=d,A.pointLength=_,A.spotLength=g,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=M,A.numPointShadows=w,A.numSpotShadows=y,A.numSpotMaps=x,A.numLightProbes=S,n.version=r8++)}function c(l,u){let h=0,f=0,d=0,_=0,g=0,p=u.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let w=l[m];if(w.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),h++}else if(w.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),d++}else if(w.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Y0(s){let e=new a8(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function l8(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Y0(s),e.set(i,[a])):r>=o.length?(a=new Y0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var c8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u8=`uniform sampler2D shadow_pass;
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
}`;function h8(s,e,t){let n=new wr,i=new Ke,r=new Ke,o=new lt,a=new xu({depthPacking:u0}),c=new bu,l={},u=t.maxTextureSize,h={[bi]:Wn,[Wn]:bi,[qt]:qt},f=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:c8,fragmentShader:u8}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new Gn;_.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new yt(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$f;let m=this.type;this.render=function(T,S,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let v=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Zs),P.buffers.depth.getReversed()?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=m!==ws&&this.type===ws,k=m===ws&&this.type!==ws;for(let H=0,N=T.length;H<N;H++){let O=T[H],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let Y=F.getFrameExtents();if(i.multiply(Y),r.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Y.x),i.x=r.x*Y.x,F.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Y.y),i.y=r.y*Y.y,F.mapSize.y=r.y)),F.map===null||D===!0||k===!0){let W=this.type!==ws?{minFilter:Sn,magFilter:Sn}:{};F.map!==null&&F.map.dispose(),F.map=new An(i.x,i.y,W),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let Q=F.getViewportCount();for(let W=0;W<Q;W++){let j=F.getViewport(W);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),P.viewport(o),F.updateMatrices(O,W),n=F.getFrustum(),y(S,A,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===ws&&M(F,A),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(v,b,R)};function M(T,S){let A=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new An(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(S,null,A,f,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(S,null,A,d,g,null)}function w(T,S,A,v){let b=null,R=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=b.uuid,D=S.uuid,k=l[P];k===void 0&&(k={},l[P]=k);let H=k[D];H===void 0&&(H=b.clone(),k[D]=H,S.addEventListener("dispose",x)),b=H}if(b.visible=S.visible,b.wireframe=S.wireframe,v===ws?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:h[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=s.properties.get(b);P.light=A}return b}function y(T,S,A,v,b){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ws)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let D=e.update(T),k=T.material;if(Array.isArray(k)){let H=D.groups;for(let N=0,O=H.length;N<O;N++){let F=H[N],Y=k[F.materialIndex];if(Y&&Y.visible){let Q=w(T,Y,v,b);T.onBeforeShadow(s,T,S,A,D,Q,F),s.renderBufferDirect(A,null,D,Q,T,F),T.onAfterShadow(s,T,S,A,D,Q,F)}}}else if(k.visible){let H=w(T,k,v,b);T.onBeforeShadow(s,T,S,A,D,H,null),s.renderBufferDirect(A,null,D,H,T,null),T.onAfterShadow(s,T,S,A,D,H,null)}}let P=T.children;for(let D=0,k=P.length;D<k;D++)y(P[D],S,A,v,b)}function x(T){T.target.removeEventListener("dispose",x);for(let A in l){let v=l[A],b=T.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var f8={[Pu]:Ma,[Iu]:ku,[Lu]:Uu,[eo]:Du,[Ma]:Pu,[ku]:Iu,[Uu]:Lu,[Du]:eo};function d8(s,e){function t(){let B=!1,_e=new lt,xe=null,Ce=new lt(0,0,0,0);return{setMask:function(pe){xe!==pe&&!B&&(s.colorMask(pe,pe,pe,pe),xe=pe)},setLocked:function(pe){B=pe},setClear:function(pe,oe,Le,Ze,Pt){Pt===!0&&(pe*=Ze,oe*=Ze,Le*=Ze),_e.set(pe,oe,Le,Ze),Ce.equals(_e)===!1&&(s.clearColor(pe,oe,Le,Ze),Ce.copy(_e))},reset:function(){B=!1,xe=null,Ce.set(-1,0,0,0)}}}function n(){let B=!1,_e=!1,xe=null,Ce=null,pe=null;return{setReversed:function(oe){if(_e!==oe){let Le=e.get("EXT_clip_control");oe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),_e=oe;let Ze=pe;pe=null,this.setClear(Ze)}},getReversed:function(){return _e},setTest:function(oe){oe?ne(s.DEPTH_TEST):he(s.DEPTH_TEST)},setMask:function(oe){xe!==oe&&!B&&(s.depthMask(oe),xe=oe)},setFunc:function(oe){if(_e&&(oe=f8[oe]),Ce!==oe){switch(oe){case Pu:s.depthFunc(s.NEVER);break;case Ma:s.depthFunc(s.ALWAYS);break;case Iu:s.depthFunc(s.LESS);break;case eo:s.depthFunc(s.LEQUAL);break;case Lu:s.depthFunc(s.EQUAL);break;case Du:s.depthFunc(s.GEQUAL);break;case ku:s.depthFunc(s.GREATER);break;case Uu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=oe}},setLocked:function(oe){B=oe},setClear:function(oe){pe!==oe&&(_e&&(oe=1-oe),s.clearDepth(oe),pe=oe)},reset:function(){B=!1,xe=null,Ce=null,pe=null,_e=!1}}}function i(){let B=!1,_e=null,xe=null,Ce=null,pe=null,oe=null,Le=null,Ze=null,Pt=null;return{setTest:function(pt){B||(pt?ne(s.STENCIL_TEST):he(s.STENCIL_TEST))},setMask:function(pt){_e!==pt&&!B&&(s.stencilMask(pt),_e=pt)},setFunc:function(pt,Ns,ds){(xe!==pt||Ce!==Ns||pe!==ds)&&(s.stencilFunc(pt,Ns,ds),xe=pt,Ce=Ns,pe=ds)},setOp:function(pt,Ns,ds){(oe!==pt||Le!==Ns||Ze!==ds)&&(s.stencilOp(pt,Ns,ds),oe=pt,Le=Ns,Ze=ds)},setLocked:function(pt){B=pt},setClear:function(pt){Pt!==pt&&(s.clearStencil(pt),Pt=pt)},reset:function(){B=!1,_e=null,xe=null,Ce=null,pe=null,oe=null,Le=null,Ze=null,Pt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],_=null,g=!1,p=null,m=null,M=null,w=null,y=null,x=null,T=null,S=new Be(0,0,0),A=0,v=!1,b=null,R=null,P=null,D=null,k=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=O>=2);let Y=null,Q={},W=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),ae=new lt().fromArray(W),re=new lt().fromArray(j);function V(B,_e,xe,Ce){let pe=new Uint8Array(4),oe=s.createTexture();s.bindTexture(B,oe),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<xe;Le++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(_e+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return oe}let te={};te[s.TEXTURE_2D]=V(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=V(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=V(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=V(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(s.DEPTH_TEST),o.setFunc(eo),ye(!1),ee(Jf),ne(s.CULL_FACE),J(Zs);function ne(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function he(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function Ee(B,_e){return h[B]!==_e?(s.bindFramebuffer(B,_e),h[B]=_e,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=_e),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function Pe(B,_e){let xe=d,Ce=!1;if(B){xe=f.get(_e),xe===void 0&&(xe=[],f.set(_e,xe));let pe=B.textures;if(xe.length!==pe.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let oe=0,Le=pe.length;oe<Le;oe++)xe[oe]=s.COLOR_ATTACHMENT0+oe;xe.length=pe.length,Ce=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(xe)}function nt(B){return _!==B?(s.useProgram(B),_=B,!0):!1}let He={[vr]:s.FUNC_ADD,[D1]:s.FUNC_SUBTRACT,[k1]:s.FUNC_REVERSE_SUBTRACT};He[U1]=s.MIN,He[N1]=s.MAX;let I={[F1]:s.ZERO,[O1]:s.ONE,[B1]:s.SRC_COLOR,[uu]:s.SRC_ALPHA,[X1]:s.SRC_ALPHA_SATURATE,[G1]:s.DST_COLOR,[V1]:s.DST_ALPHA,[z1]:s.ONE_MINUS_SRC_COLOR,[hu]:s.ONE_MINUS_SRC_ALPHA,[W1]:s.ONE_MINUS_DST_COLOR,[H1]:s.ONE_MINUS_DST_ALPHA,[q1]:s.CONSTANT_COLOR,[Y1]:s.ONE_MINUS_CONSTANT_COLOR,[j1]:s.CONSTANT_ALPHA,[Z1]:s.ONE_MINUS_CONSTANT_ALPHA};function J(B,_e,xe,Ce,pe,oe,Le,Ze,Pt,pt){if(B===Zs){g===!0&&(he(s.BLEND),g=!1);return}if(g===!1&&(ne(s.BLEND),g=!0),B!==L1){if(B!==p||pt!==v){if((m!==vr||y!==vr)&&(s.blendEquation(s.FUNC_ADD),m=vr,y=vr),pt)switch(B){case Qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yl:s.blendFunc(s.ONE,s.ONE);break;case Qf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ed:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ed:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,w=null,x=null,T=null,S.set(0,0,0),A=0,p=B,v=pt}return}pe=pe||_e,oe=oe||xe,Le=Le||Ce,(_e!==m||pe!==y)&&(s.blendEquationSeparate(He[_e],He[pe]),m=_e,y=pe),(xe!==M||Ce!==w||oe!==x||Le!==T)&&(s.blendFuncSeparate(I[xe],I[Ce],I[oe],I[Le]),M=xe,w=Ce,x=oe,T=Le),(Ze.equals(S)===!1||Pt!==A)&&(s.blendColor(Ze.r,Ze.g,Ze.b,Pt),S.copy(Ze),A=Pt),p=B,v=!1}function le(B,_e){B.side===qt?he(s.CULL_FACE):ne(s.CULL_FACE);let xe=B.side===Wn;_e&&(xe=!xe),ye(xe),B.blending===Qr&&B.transparent===!1?J(Zs):J(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ce=B.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),de(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):he(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(B){b!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),b=B)}function ee(B){B!==C1?(ne(s.CULL_FACE),B!==R&&(B===Jf?s.cullFace(s.BACK):B===P1?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):he(s.CULL_FACE),R=B}function we(B){B!==P&&(N&&s.lineWidth(B),P=B)}function de(B,_e,xe){B?(ne(s.POLYGON_OFFSET_FILL),(D!==_e||k!==xe)&&(s.polygonOffset(_e,xe),D=_e,k=xe)):he(s.POLYGON_OFFSET_FILL)}function Fe(B){B?ne(s.SCISSOR_TEST):he(s.SCISSOR_TEST)}function it(B){B===void 0&&(B=s.TEXTURE0+H-1),Y!==B&&(s.activeTexture(B),Y=B)}function Mt(B,_e,xe){xe===void 0&&(Y===null?xe=s.TEXTURE0+H-1:xe=Y);let Ce=Q[xe];Ce===void 0&&(Ce={type:void 0,texture:void 0},Q[xe]=Ce),(Ce.type!==B||Ce.texture!==_e)&&(Y!==xe&&(s.activeTexture(xe),Y=xe),s.bindTexture(B,_e||te[B]),Ce.type=B,Ce.texture=_e)}function L(){let B=Q[Y];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ke(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(B){ae.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ae.copy(B))}function qe(B){re.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),re.copy(B))}function Ne(B,_e){let xe=l.get(_e);xe===void 0&&(xe=new WeakMap,l.set(_e,xe));let Ce=xe.get(B);Ce===void 0&&(Ce=s.getUniformBlockIndex(_e,B.name),xe.set(B,Ce))}function Se(B,_e){let Ce=l.get(_e).get(B);c.get(_e)!==Ce&&(s.uniformBlockBinding(_e,Ce,B.__bindingPointIndex),c.set(_e,Ce))}function et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Y=null,Q={},h={},f=new WeakMap,d=[],_=null,g=!1,p=null,m=null,M=null,w=null,y=null,x=null,T=null,S=new Be(0,0,0),A=0,v=!1,b=null,R=null,P=null,D=null,k=null,ae.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:he,bindFramebuffer:Ee,drawBuffers:Pe,useProgram:nt,setBlending:J,setMaterial:le,setFlipSided:ye,setCullFace:ee,setLineWidth:we,setPolygonOffset:de,setScissorTest:Fe,activeTexture:it,bindTexture:Mt,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:Ue,texImage3D:ge,updateUBOMapping:Ne,uniformBlockBinding:Se,texStorage2D:ve,texStorage3D:ke,texSubImage2D:se,texSubImage3D:ue,compressedTexSubImage2D:ie,compressedTexSubImage3D:Oe,scissor:Ae,viewport:qe,reset:et}}function p8(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,E){return d?new OffscreenCanvas(L,E):ha("canvas")}function g(L,E,q){let se=1,ue=Mt(L);if((ue.width>q||ue.height>q)&&(se=q/Math.max(ue.width,ue.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ie=Math.floor(se*ue.width),Oe=Math.floor(se*ue.height);h===void 0&&(h=_(ie,Oe));let ve=E?_(ie,Oe):h;return ve.width=ie,ve.height=Oe,ve.getContext("2d").drawImage(L,0,0,ie,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ie+"x"+Oe+")."),ve}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(L,E,q,se,ue=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=E;if(E===s.RED&&(q===s.FLOAT&&(ie=s.R32F),q===s.HALF_FLOAT&&(ie=s.R16F),q===s.UNSIGNED_BYTE&&(ie=s.R8)),E===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(ie=s.R8UI),q===s.UNSIGNED_SHORT&&(ie=s.R16UI),q===s.UNSIGNED_INT&&(ie=s.R32UI),q===s.BYTE&&(ie=s.R8I),q===s.SHORT&&(ie=s.R16I),q===s.INT&&(ie=s.R32I)),E===s.RG&&(q===s.FLOAT&&(ie=s.RG32F),q===s.HALF_FLOAT&&(ie=s.RG16F),q===s.UNSIGNED_BYTE&&(ie=s.RG8)),E===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(ie=s.RG8UI),q===s.UNSIGNED_SHORT&&(ie=s.RG16UI),q===s.UNSIGNED_INT&&(ie=s.RG32UI),q===s.BYTE&&(ie=s.RG8I),q===s.SHORT&&(ie=s.RG16I),q===s.INT&&(ie=s.RG32I)),E===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),q===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),q===s.UNSIGNED_INT&&(ie=s.RGB32UI),q===s.BYTE&&(ie=s.RGB8I),q===s.SHORT&&(ie=s.RGB16I),q===s.INT&&(ie=s.RGB32I)),E===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),q===s.UNSIGNED_INT&&(ie=s.RGBA32UI),q===s.BYTE&&(ie=s.RGBA8I),q===s.SHORT&&(ie=s.RGBA16I),q===s.INT&&(ie=s.RGBA32I)),E===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),E===s.RGBA){let Oe=ue?Sl:at.getTransfer(se);q===s.FLOAT&&(ie=s.RGBA32F),q===s.HALF_FLOAT&&(ie=s.RGBA16F),q===s.UNSIGNED_BYTE&&(ie=Oe===_t?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(L,E){let q;return L?E===null||E===Ni||E===Aa?q=s.DEPTH24_STENCIL8:E===Fi?q=s.DEPTH32F_STENCIL8:E===Sa&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===Aa?q=s.DEPTH_COMPONENT24:E===Fi?q=s.DEPTH_COMPONENT32F:E===Sa&&(q=s.DEPTH_COMPONENT16),q}function x(L,E){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function T(L){let E=L.target;E.removeEventListener("dispose",T),A(E),E.isVideoTexture&&u.delete(E)}function S(L){let E=L.target;E.removeEventListener("dispose",S),b(E)}function A(L){let E=n.get(L);if(E.__webglInit===void 0)return;let q=L.source,se=f.get(q);if(se){let ue=se[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&v(L),Object.keys(se).length===0&&f.delete(q)}n.remove(L)}function v(L){let E=n.get(L);s.deleteTexture(E.__webglTexture);let q=L.source,se=f.get(q);delete se[E.__cacheKey],o.memory.textures--}function b(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let ue=0;ue<E.__webglFramebuffer[se].length;ue++)s.deleteFramebuffer(E.__webglFramebuffer[se][ue]);else s.deleteFramebuffer(E.__webglFramebuffer[se]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)s.deleteFramebuffer(E.__webglFramebuffer[se]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let se=0;se<E.__webglColorRenderbuffer.length;se++)E.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[se]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=L.textures;for(let se=0,ue=q.length;se<ue;se++){let ie=n.get(q[se]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(q[se])}n.remove(L)}let R=0;function P(){R=0}function D(){let L=R;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),R+=1,L}function k(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function H(L,E){let q=n.get(L);if(L.isVideoTexture&&Fe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let se=L.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(q,L,E);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+E)}function N(L,E){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){te(q,L,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+E)}function O(L,E){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){te(q,L,E);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+E)}function F(L,E){let q=n.get(L);if(L.version>0&&q.__version!==L.version){ne(q,L,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+E)}let Y={[yr]:s.REPEAT,[ps]:s.CLAMP_TO_EDGE,[ca]:s.MIRRORED_REPEAT},Q={[Sn]:s.NEAREST,[Ou]:s.NEAREST_MIPMAP_NEAREST,[fo]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[wa]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},W={[f0]:s.NEVER,[v0]:s.ALWAYS,[d0]:s.LESS,[hd]:s.LEQUAL,[p0]:s.EQUAL,[_0]:s.GEQUAL,[m0]:s.GREATER,[g0]:s.NOTEQUAL};function j(L,E){if(E.type===Fi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===bn||E.magFilter===wa||E.magFilter===fo||E.magFilter===ss||E.minFilter===bn||E.minFilter===wa||E.minFilter===fo||E.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Y[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Y[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Y[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Q[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,W[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==fo&&E.minFilter!==ss||E.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ae(L,E){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",T));let se=E.source,ue=f.get(se);ue===void 0&&(ue={},f.set(se,ue));let ie=k(E);if(ie!==L.__cacheKey){ue[ie]===void 0&&(ue[ie]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ue[ie].usedTimes++;let Oe=ue[L.__cacheKey];Oe!==void 0&&(ue[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&v(E)),L.__cacheKey=ie,L.__webglTexture=ue[ie].texture}return q}function re(L,E,q){return Math.floor(Math.floor(L/q)/E)}function V(L,E,q,se){let ie=L.updateRanges;if(ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,q,se,E.data);else{ie.sort((ge,Ae)=>ge.start-Ae.start);let Oe=0;for(let ge=1;ge<ie.length;ge++){let Ae=ie[Oe],qe=ie[ge],Ne=Ae.start+Ae.count,Se=re(qe.start,E.width,4),et=re(Ae.start,E.width,4);qe.start<=Ne+1&&Se===et&&re(qe.start+qe.count-1,E.width,4)===Se?Ae.count=Math.max(Ae.count,qe.start+qe.count-Ae.start):(++Oe,ie[Oe]=qe)}ie.length=Oe+1;let ve=s.getParameter(s.UNPACK_ROW_LENGTH),ke=s.getParameter(s.UNPACK_SKIP_PIXELS),Ue=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let ge=0,Ae=ie.length;ge<Ae;ge++){let qe=ie[ge],Ne=Math.floor(qe.start/4),Se=Math.ceil(qe.count/4),et=Ne%E.width,B=Math.floor(Ne/E.width),_e=Se,xe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,et),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,et,B,_e,xe,q,se,E.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ve),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function te(L,E,q){let se=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=s.TEXTURE_3D);let ue=ae(L,E),ie=E.source;t.bindTexture(se,L.__webglTexture,s.TEXTURE0+q);let Oe=n.get(ie);if(ie.version!==Oe.__version||ue===!0){t.activeTexture(s.TEXTURE0+q);let ve=at.getPrimaries(at.workingColorSpace),ke=E.colorSpace===Js?null:at.getPrimaries(E.colorSpace),Ue=E.colorSpace===Js||ve===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ge=g(E.image,!1,i.maxTextureSize);ge=it(E,ge);let Ae=r.convert(E.format,E.colorSpace),qe=r.convert(E.type),Ne=w(E.internalFormat,Ae,qe,E.colorSpace,E.isVideoTexture);j(se,E);let Se,et=E.mipmaps,B=E.isVideoTexture!==!0,_e=Oe.__version===void 0||ue===!0,xe=ie.dataReady,Ce=x(E,ge);if(E.isDepthTexture)Ne=y(E.format===Ea,E.type),_e&&(B?t.texStorage2D(s.TEXTURE_2D,1,Ne,ge.width,ge.height):t.texImage2D(s.TEXTURE_2D,0,Ne,ge.width,ge.height,0,Ae,qe,null));else if(E.isDataTexture)if(et.length>0){B&&_e&&t.texStorage2D(s.TEXTURE_2D,Ce,Ne,et[0].width,et[0].height);for(let pe=0,oe=et.length;pe<oe;pe++)Se=et[pe],B?xe&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Se.width,Se.height,Ae,qe,Se.data):t.texImage2D(s.TEXTURE_2D,pe,Ne,Se.width,Se.height,0,Ae,qe,Se.data);E.generateMipmaps=!1}else B?(_e&&t.texStorage2D(s.TEXTURE_2D,Ce,Ne,ge.width,ge.height),xe&&V(E,ge,Ae,qe)):t.texImage2D(s.TEXTURE_2D,0,Ne,ge.width,ge.height,0,Ae,qe,ge.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Ne,et[0].width,et[0].height,ge.depth);for(let pe=0,oe=et.length;pe<oe;pe++)if(Se=et[pe],E.format!==Xn)if(Ae!==null)if(B){if(xe)if(E.layerUpdates.size>0){let Le=vd(Se.width,Se.height,E.format,E.type);for(let Ze of E.layerUpdates){let Pt=Se.data.subarray(Ze*Le/Se.data.BYTES_PER_ELEMENT,(Ze+1)*Le/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,Ze,Se.width,Se.height,1,Ae,Pt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,Se.width,Se.height,ge.depth,Ae,Se.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,Ne,Se.width,Se.height,ge.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?xe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,Se.width,Se.height,ge.depth,Ae,qe,Se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,Ne,Se.width,Se.height,ge.depth,0,Ae,qe,Se.data)}else{B&&_e&&t.texStorage2D(s.TEXTURE_2D,Ce,Ne,et[0].width,et[0].height);for(let pe=0,oe=et.length;pe<oe;pe++)Se=et[pe],E.format!==Xn?Ae!==null?B?xe&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,Se.width,Se.height,Ae,Se.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,Ne,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?xe&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Se.width,Se.height,Ae,qe,Se.data):t.texImage2D(s.TEXTURE_2D,pe,Ne,Se.width,Se.height,0,Ae,qe,Se.data)}else if(E.isDataArrayTexture)if(B){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Ne,ge.width,ge.height,ge.depth),xe)if(E.layerUpdates.size>0){let pe=vd(ge.width,ge.height,E.format,E.type);for(let oe of E.layerUpdates){let Le=ge.data.subarray(oe*pe/ge.data.BYTES_PER_ELEMENT,(oe+1)*pe/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,oe,ge.width,ge.height,1,Ae,qe,Le)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ae,qe,ge.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,ge.width,ge.height,ge.depth,0,Ae,qe,ge.data);else if(E.isData3DTexture)B?(_e&&t.texStorage3D(s.TEXTURE_3D,Ce,Ne,ge.width,ge.height,ge.depth),xe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ae,qe,ge.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,ge.width,ge.height,ge.depth,0,Ae,qe,ge.data);else if(E.isFramebufferTexture){if(_e)if(B)t.texStorage2D(s.TEXTURE_2D,Ce,Ne,ge.width,ge.height);else{let pe=ge.width,oe=ge.height;for(let Le=0;Le<Ce;Le++)t.texImage2D(s.TEXTURE_2D,Le,Ne,pe,oe,0,Ae,qe,null),pe>>=1,oe>>=1}}else if(et.length>0){if(B&&_e){let pe=Mt(et[0]);t.texStorage2D(s.TEXTURE_2D,Ce,Ne,pe.width,pe.height)}for(let pe=0,oe=et.length;pe<oe;pe++)Se=et[pe],B?xe&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Ae,qe,Se):t.texImage2D(s.TEXTURE_2D,pe,Ne,Ae,qe,Se);E.generateMipmaps=!1}else if(B){if(_e){let pe=Mt(ge);t.texStorage2D(s.TEXTURE_2D,Ce,Ne,pe.width,pe.height)}xe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,qe,ge)}else t.texImage2D(s.TEXTURE_2D,0,Ne,Ae,qe,ge);p(E)&&m(se),Oe.__version=ie.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ne(L,E,q){if(E.image.length!==6)return;let se=ae(L,E),ue=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+q);let ie=n.get(ue);if(ue.version!==ie.__version||se===!0){t.activeTexture(s.TEXTURE0+q);let Oe=at.getPrimaries(at.workingColorSpace),ve=E.colorSpace===Js?null:at.getPrimaries(E.colorSpace),ke=E.colorSpace===Js||Oe===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ue=E.isCompressedTexture||E.image[0].isCompressedTexture,ge=E.image[0]&&E.image[0].isDataTexture,Ae=[];for(let oe=0;oe<6;oe++)!Ue&&!ge?Ae[oe]=g(E.image[oe],!0,i.maxCubemapSize):Ae[oe]=ge?E.image[oe].image:E.image[oe],Ae[oe]=it(E,Ae[oe]);let qe=Ae[0],Ne=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),et=w(E.internalFormat,Ne,Se,E.colorSpace),B=E.isVideoTexture!==!0,_e=ie.__version===void 0||se===!0,xe=ue.dataReady,Ce=x(E,qe);j(s.TEXTURE_CUBE_MAP,E);let pe;if(Ue){B&&_e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,et,qe.width,qe.height);for(let oe=0;oe<6;oe++){pe=Ae[oe].mipmaps;for(let Le=0;Le<pe.length;Le++){let Ze=pe[Le];E.format!==Xn?Ne!==null?B?xe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,Ze.width,Ze.height,Ne,Ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,et,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,Ze.width,Ze.height,Ne,Se,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,et,Ze.width,Ze.height,0,Ne,Se,Ze.data)}}}else{if(pe=E.mipmaps,B&&_e){pe.length>0&&Ce++;let oe=Mt(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,et,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ge){B?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ae[oe].width,Ae[oe].height,Ne,Se,Ae[oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,et,Ae[oe].width,Ae[oe].height,0,Ne,Se,Ae[oe].data);for(let Le=0;Le<pe.length;Le++){let Pt=pe[Le].image[oe].image;B?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,Pt.width,Pt.height,Ne,Se,Pt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,et,Pt.width,Pt.height,0,Ne,Se,Pt.data)}}else{B?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ne,Se,Ae[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,et,Ne,Se,Ae[oe]);for(let Le=0;Le<pe.length;Le++){let Ze=pe[Le];B?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,Ne,Se,Ze.image[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,et,Ne,Se,Ze.image[oe])}}}p(E)&&m(s.TEXTURE_CUBE_MAP),ie.__version=ue.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function he(L,E,q,se,ue,ie){let Oe=r.convert(q.format,q.colorSpace),ve=r.convert(q.type),ke=w(q.internalFormat,Oe,ve,q.colorSpace),Ue=n.get(E),ge=n.get(q);if(ge.__renderTarget=E,!Ue.__hasExternalTextures){let Ae=Math.max(1,E.width>>ie),qe=Math.max(1,E.height>>ie);ue===s.TEXTURE_3D||ue===s.TEXTURE_2D_ARRAY?t.texImage3D(ue,ie,ke,Ae,qe,E.depth,0,Oe,ve,null):t.texImage2D(ue,ie,ke,Ae,qe,0,Oe,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),de(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,ue,ge.__webglTexture,0,we(E)):(ue===s.TEXTURE_2D||ue>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,ue,ge.__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(L,E,q){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let se=E.depthTexture,ue=se&&se.isDepthTexture?se.type:null,ie=y(E.stencilBuffer,ue),Oe=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=we(E);de(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,ie,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,ie,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ie,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,L)}else{let se=E.textures;for(let ue=0;ue<se.length;ue++){let ie=se[ue],Oe=r.convert(ie.format,ie.colorSpace),ve=r.convert(ie.type),ke=w(ie.internalFormat,Oe,ve,ie.colorSpace),Ue=we(E);q&&de(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,ke,E.width,E.height):de(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,ke,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ke,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(E.depthTexture);se.__renderTarget=E,(!se.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let ue=se.__webglTexture,ie=we(E);if(E.depthTexture.format===ua)de(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0);else if(E.depthTexture.format===Ea)de(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function nt(L){let E=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let se=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",ue)};se.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=se}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let se=L.texture.mipmaps;se&&se.length>0?Pe(E.__webglFramebuffer[0],L):Pe(E.__webglFramebuffer,L)}else if(q){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=s.createRenderbuffer(),Ee(E.__webglDepthbuffer[se],L,!1);else{let ue=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,ie)}}else{let se=L.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ee(E.__webglDepthbuffer,L,!1);else{let ue=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,ie)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(L,E,q){let se=n.get(L);E!==void 0&&he(se.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&nt(L)}function I(L){let E=L.texture,q=n.get(L),se=n.get(E);L.addEventListener("dispose",S);let ue=L.textures,ie=L.isWebGLCubeRenderTarget===!0,Oe=ue.length>1;if(Oe||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=E.version,o.memory.textures++),ie){q.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[ve]=[];for(let ke=0;ke<E.mipmaps.length;ke++)q.__webglFramebuffer[ve][ke]=s.createFramebuffer()}else q.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let ve=0;ve<E.mipmaps.length;ve++)q.__webglFramebuffer[ve]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let ve=0,ke=ue.length;ve<ke;ve++){let Ue=n.get(ue[ve]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&de(L)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ve=0;ve<ue.length;ve++){let ke=ue[ve];q.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[ve]);let Ue=r.convert(ke.format,ke.colorSpace),ge=r.convert(ke.type),Ae=w(ke.internalFormat,Ue,ge,ke.colorSpace,L.isXRRenderTarget===!0),qe=we(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,Ae,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,q.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),Ee(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),j(s.TEXTURE_CUBE_MAP,E);for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0)for(let ke=0;ke<E.mipmaps.length;ke++)he(q.__webglFramebuffer[ve][ke],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke);else he(q.__webglFramebuffer[ve],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(E)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let ve=0,ke=ue.length;ve<ke;ve++){let Ue=ue[ve],ge=n.get(Ue),Ae=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ge.__webglTexture),j(Ae,Ue),he(q.__webglFramebuffer,L,Ue,s.COLOR_ATTACHMENT0+ve,Ae,0),p(Ue)&&m(Ae)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,se.__webglTexture),j(ve,E),E.mipmaps&&E.mipmaps.length>0)for(let ke=0;ke<E.mipmaps.length;ke++)he(q.__webglFramebuffer[ke],L,E,s.COLOR_ATTACHMENT0,ve,ke);else he(q.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,ve,0);p(E)&&m(ve),t.unbindTexture()}L.depthBuffer&&nt(L)}function J(L){let E=L.textures;for(let q=0,se=E.length;q<se;q++){let ue=E[q];if(p(ue)){let ie=M(L),Oe=n.get(ue).__webglTexture;t.bindTexture(ie,Oe),m(ie),t.unbindTexture()}}}let le=[],ye=[];function ee(L){if(L.samples>0){if(de(L)===!1){let E=L.textures,q=L.width,se=L.height,ue=s.COLOR_BUFFER_BIT,ie=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=n.get(L),ve=E.length>1;if(ve)for(let Ue=0;Ue<E.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);let ke=L.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ue=0;Ue<E.length;Ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let ge=n.get(E[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ge,0)}s.blitFramebuffer(0,0,q,se,0,0,q,se,ue,s.NEAREST),c===!0&&(le.length=0,ye.length=0,le.push(s.COLOR_ATTACHMENT0+Ue),L.depthBuffer&&L.resolveDepthBuffer===!1&&(le.push(ie),ye.push(ie),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ye)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Ue=0;Ue<E.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let ge=n.get(E[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function we(L){return Math.min(i.maxSamples,L.samples)}function de(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Fe(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function it(L,E){let q=L.colorSpace,se=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Tn&&q!==Js&&(at.getTransfer(q)===_t?(se!==Xn||ue!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=He,this.setupRenderTarget=I,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=he,this.useMultisampledRTT=de}function m8(s,e){function t(n,i=Js){let r,o=at.getTransfer(i);if(n===rs)return s.UNSIGNED_BYTE;if(n===zu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return s.BYTE;if(n===sd)return s.SHORT;if(n===Sa)return s.UNSIGNED_SHORT;if(n===Bu)return s.INT;if(n===Ni)return s.UNSIGNED_INT;if(n===Fi)return s.FLOAT;if(n===Ta)return s.HALF_FLOAT;if(n===od)return s.ALPHA;if(n===ad)return s.RGB;if(n===Xn)return s.RGBA;if(n===ua)return s.DEPTH_COMPONENT;if(n===Ea)return s.DEPTH_STENCIL;if(n===Hu)return s.RED;if(n===Gu)return s.RED_INTEGER;if(n===Kl)return s.RG;if(n===Wu)return s.RG_INTEGER;if(n===Xu)return s.RGBA_INTEGER;if(n===Jl||n===$l||n===Ql||n===ec)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qu||n===Yu||n===ju||n===Zu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ju)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ku||n===Ju||n===$u)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ku||n===Ju)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$u)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qu||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===uh||n===hh||n===fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ah)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ch)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===dh||n===ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ld||n===mh||n===gh||n===_h)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Aa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var wh=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},g8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_8=`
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

}`,Id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:g8,fragmentShader:_8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ld=class extends gs{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,_=null,g=new Id,p={},m=t.getContextAttributes(),M=null,w=null,y=[],x=[],T=new Ke,S=null,A=new an;A.viewport=new lt;let v=new an;v.viewport=new lt;let b=[A,v],R=new Eu,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let te=y[V];return te===void 0&&(te=new pa,y[V]=te),te.getTargetRaySpace()},this.getControllerGrip=function(V){let te=y[V];return te===void 0&&(te=new pa,y[V]=te),te.getGripSpace()},this.getHand=function(V){let te=y[V];return te===void 0&&(te=new pa,y[V]=te),te.getHandSpace()};function k(V){let te=x.indexOf(V.inputSource);if(te===-1)return;let ne=y[te];ne!==void 0&&(ne.update(V.inputSource,V.frame,l||o),ne.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",N);for(let V=0;V<y.length;V++){let te=x[V];te!==null&&(x[V]=null,y[V].disconnect(te))}P=null,D=null,g.reset();for(let V in p)delete p[V];e.setRenderTarget(M),d=null,f=null,h=null,i=null,w=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(i,t)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,he=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?Ea:ua,he=m.stencil?Aa:Ni);let Pe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};f=h.createProjectionLayer(Pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new An(f.textureWidth,f.textureHeight,{format:Xn,type:rs,depthTexture:new Ws(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new An(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:rs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(V){for(let te=0;te<V.removed.length;te++){let ne=V.removed[te],he=x.indexOf(ne);he>=0&&(x[he]=null,y[he].disconnect(ne))}for(let te=0;te<V.added.length;te++){let ne=V.added[te],he=x.indexOf(ne);if(he===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=x.length){x.push(ne),he=Pe;break}else if(x[Pe]===null){x[Pe]=ne,he=Pe;break}if(he===-1)break}let Ee=y[he];Ee&&Ee.connect(ne)}}let O=new U,F=new U;function Y(V,te,ne){O.setFromMatrixPosition(te.matrixWorld),F.setFromMatrixPosition(ne.matrixWorld);let he=O.distanceTo(F),Ee=te.projectionMatrix.elements,Pe=ne.projectionMatrix.elements,nt=Ee[14]/(Ee[10]-1),He=Ee[14]/(Ee[10]+1),I=(Ee[9]+1)/Ee[5],J=(Ee[9]-1)/Ee[5],le=(Ee[8]-1)/Ee[0],ye=(Pe[8]+1)/Pe[0],ee=nt*le,we=nt*ye,de=he/(-le+ye),Fe=de*-le;if(te.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Fe),V.translateZ(de),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ee[10]===-1)V.projectionMatrix.copy(te.projectionMatrix),V.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let it=nt+de,Mt=He+de,L=ee-Fe,E=we+(he-Fe),q=I*He/Mt*it,se=J*He/Mt*it;V.projectionMatrix.makePerspective(L,E,q,se,it,Mt),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Q(V,te){te===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(te.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let te=V.near,ne=V.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),R.near=v.near=A.near=te,R.far=v.far=A.far=ne,(P!==R.near||D!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,D=R.far),R.layers.mask=V.layers.mask|6,A.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;let he=V.parent,Ee=R.cameras;Q(R,he);for(let Pe=0;Pe<Ee.length;Pe++)Q(Ee[Pe],he);Ee.length===2?Y(R,A,v):R.projectionMatrix.copy(A.projectionMatrix),W(V,R,he)};function W(V,te,ne){ne===null?V.matrix.copy(te.matrixWorld):(V.matrix.copy(ne.matrixWorld),V.matrix.invert(),V.matrix.multiply(te.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(te.projectionMatrix),V.projectionMatrixInverse.copy(te.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=io*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(V){return p[V]};let j=null;function ae(V,te){if(u=te.getViewerPose(l||o),_=te,u!==null){let ne=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let he=!1;ne.length!==R.cameras.length&&(R.cameras.length=0,he=!0);for(let He=0;He<ne.length;He++){let I=ne[He],J=null;if(d!==null)J=d.getViewport(I);else{let ye=h.getViewSubImage(f,I);J=ye.viewport,He===0&&(e.setRenderTargetTextures(w,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(w))}let le=b[He];le===void 0&&(le=new an,le.layers.enable(He),le.viewport=new lt,b[He]=le),le.matrix.fromArray(I.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(I.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(J.x,J.y,J.width,J.height),He===0&&(R.matrix.copy(le.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),he===!0&&R.cameras.push(le)}let Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let He=h.getDepthInformation(ne[0]);He&&He.isValid&&He.texture&&g.init(He,i.renderState)}if(Ee&&Ee.includes("camera-access")&&(e.state.unbindTexture(),h))for(let He=0;He<ne.length;He++){let I=ne[He].camera;if(I){let J=p[I];J||(J=new wh,p[I]=J);let le=h.getCameraImage(I);J.sourceTexture=le}}}for(let ne=0;ne<y.length;ne++){let he=x[ne],Ee=y[ne];he!==null&&Ee!==void 0&&Ee.update(he,te,l||o)}j&&j(V,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),_=null}let re=new j0;re.setAnimationLoop(ae),this.setAnimationLoop=function(V){j=V},this.dispose=function(){}}},_o=new Hn,v8=new De;function y8(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,md(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,M,w,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),w=M.envMap,y=M.envMapRotation;w&&(p.envMap.value=w,_o.copy(y),_o.x*=-1,_o.y*=-1,_o.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_o.y*=-1,_o.z*=-1),p.envMapRotation.value.setFromMatrix4(v8.makeRotationFromEuler(_o)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function x8(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){let y=w.program;n.uniformBlockBinding(M,y)}function l(M,w){let y=i[M.id];y===void 0&&(_(M),y=u(M),i[M.id]=y,M.addEventListener("dispose",p));let x=w.program;n.updateUBOMapping(M,x);let T=e.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function u(M){let w=h();M.__bindingPointIndex=w;let y=s.createBuffer(),x=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,x,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,y),y}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let w=i[M.id],y=M.uniforms,x=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,S=y.length;T<S;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let v=0,b=A.length;v<b;v++){let R=A[v];if(d(R,T,v,x)===!0){let P=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],k=0;for(let H=0;H<D.length;H++){let N=D[H],O=g(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,P+k,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,k),k+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,w,y,x){let T=M.value,S=w+"_"+y;if(x[S]===void 0)return typeof T=="number"||typeof T=="boolean"?x[S]=T:x[S]=T.clone(),!0;{let A=x[S];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return x[S]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function _(M){let w=M.uniforms,y=0,x=16;for(let S=0,A=w.length;S<A;S++){let v=Array.isArray(w[S])?w[S]:[w[S]];for(let b=0,R=v.length;b<R;b++){let P=v[b],D=Array.isArray(P.value)?P.value:[P.value];for(let k=0,H=D.length;k<H;k++){let N=D[k],O=g(N),F=y%x,Y=F%O.boundary,Q=F+Y;y+=Y,Q!==0&&x-Q<O.storage&&(y+=x-Q),P.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=O.storage}}}let T=y%x;return T>0&&(y+=x-T),M.__size=y,M.__cache={},this}function g(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function p(M){let w=M.target;w.removeEventListener("dispose",p);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var Sh=class{constructor(e={}){let{canvas:t=y0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),g=new Int32Array(4),p=null,m=null,M=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,x=!1;this._outputColorSpace=un;let T=0,S=0,A=null,v=-1,b=null,R=new lt,P=new lt,D=null,k=new Be(0),H=0,N=t.width,O=t.height,F=1,Y=null,Q=null,W=new lt(0,0,N,O),j=new lt(0,0,N,O),ae=!1,re=new wr,V=!1,te=!1,ne=new De,he=new U,Ee=new lt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function He(){return A===null?F:1}let I=n;function J(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",pe,!1),I===null){let G="webgl2";if(I=J(G,C),I===null)throw J(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let le,ye,ee,we,de,Fe,it,Mt,L,E,q,se,ue,ie,Oe,ve,ke,Ue,ge,Ae,qe,Ne,Se,et;function B(){le=new Ox(I),le.init(),Ne=new m8(I,le),ye=new Ix(I,le,e,Ne),ee=new d8(I,le),ye.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),we=new Vx(I),de=new e8,Fe=new p8(I,le,ee,de,ye,Ne,we),it=new Dx(y),Mt=new Fx(y),L=new Y_(I),Se=new Cx(I,L),E=new Bx(I,L,we,Se),q=new Gx(I,E,L,we),ge=new Hx(I,ye,Fe),ve=new Lx(de),se=new Qb(y,it,Mt,le,ye,Se,ve),ue=new y8(y,de),ie=new n8,Oe=new l8(le),Ue=new Rx(y,it,Mt,ee,q,d,c),ke=new h8(y,q,ye),et=new x8(I,we,ye,ee),Ae=new Px(I,le,we),qe=new zx(I,le,we),we.programs=se.programs,y.capabilities=ye,y.extensions=le,y.properties=de,y.renderLists=ie,y.shadowMap=ke,y.state=ee,y.info=we}B();let _e=new Ld(y,I);this.xr=_e,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(N,O,!1))},this.getSize=function(C){return C.set(N,O)},this.setSize=function(C,G,K=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,O=G,t.width=Math.floor(C*F),t.height=Math.floor(G*F),K===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(N*F,O*F).floor()},this.setDrawingBufferSize=function(C,G,K){N=C,O=G,F=K,t.width=Math.floor(C*K),t.height=Math.floor(G*K),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(W)},this.setViewport=function(C,G,K,$){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,G,K,$),ee.viewport(R.copy(W).multiplyScalar(F).round())},this.getScissor=function(C){return C.copy(j)},this.setScissor=function(C,G,K,$){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,G,K,$),ee.scissor(P.copy(j).multiplyScalar(F).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(C){ee.setScissorTest(ae=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,K=!0){let $=0;if(C){let X=!1;if(A!==null){let me=A.texture.format;X=me===Xu||me===Wu||me===Gu}if(X){let me=A.texture.type,Te=me===rs||me===Ni||me===Sa||me===Aa||me===zu||me===Vu,Ie=Ue.getClearColor(),Re=Ue.getClearAlpha(),We=Ie.r,Ye=Ie.g,ze=Ie.b;Te?(_[0]=We,_[1]=Ye,_[2]=ze,_[3]=Re,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=We,g[1]=Ye,g[2]=ze,g[3]=Re,I.clearBufferiv(I.COLOR,0,g))}else $|=I.COLOR_BUFFER_BIT}G&&($|=I.DEPTH_BUFFER_BIT),K&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ue.dispose(),ie.dispose(),Oe.dispose(),de.dispose(),it.dispose(),Mt.dispose(),q.dispose(),Se.dispose(),et.dispose(),se.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",ds),_e.removeEventListener("sessionend",Om),Wr.stop()};function xe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let C=we.autoReset,G=ke.enabled,K=ke.autoUpdate,$=ke.needsUpdate,X=ke.type;B(),we.autoReset=C,ke.enabled=G,ke.autoUpdate=K,ke.needsUpdate=$,ke.type=X}function pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){let G=C.target;G.removeEventListener("dispose",oe),Le(G)}function Le(C){Ze(C),de.remove(C)}function Ze(C){let G=de.get(C).programs;G!==void 0&&(G.forEach(function(K){se.releaseProgram(K)}),C.isShaderMaterial&&se.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,$,X,me){G===null&&(G=Pe);let Te=X.isMesh&&X.matrixWorld.determinant()<0,Ie=z3(C,G,K,$,X);ee.setMaterial($,Te);let Re=K.index,We=1;if($.wireframe===!0){if(Re=E.getWireframeAttribute(K),Re===void 0)return;We=2}let Ye=K.drawRange,ze=K.attributes.position,ot=Ye.start*We,wt=(Ye.start+Ye.count)*We;me!==null&&(ot=Math.max(ot,me.start*We),wt=Math.min(wt,(me.start+me.count)*We)),Re!==null?(ot=Math.max(ot,0),wt=Math.min(wt,Re.count)):ze!=null&&(ot=Math.max(ot,0),wt=Math.min(wt,ze.count));let Kt=wt-ot;if(Kt<0||Kt===1/0)return;Se.setup(X,$,Ie,K,Re);let Dt,Et=Ae;if(Re!==null&&(Dt=L.get(Re),Et=qe,Et.setIndex(Dt)),X.isMesh)$.wireframe===!0?(ee.setLineWidth($.wireframeLinewidth*He()),Et.setMode(I.LINES)):Et.setMode(I.TRIANGLES);else if(X.isLine){let Ge=$.linewidth;Ge===void 0&&(Ge=1),ee.setLineWidth(Ge*He()),X.isLineSegments?Et.setMode(I.LINES):X.isLineLoop?Et.setMode(I.LINE_LOOP):Et.setMode(I.LINE_STRIP)}else X.isPoints?Et.setMode(I.POINTS):X.isSprite&&Et.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Et.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ge=X._multiDrawStarts,Gt=X._multiDrawCounts,ft=X._multiDrawCount,_i=Re?L.get(Re).bytesPerElement:1,Yo=de.get($).currentProgram.getUniforms();for(let vi=0;vi<ft;vi++)Yo.setValue(I,"_gl_DrawID",vi),Et.render(Ge[vi]/_i,Gt[vi])}else if(X.isInstancedMesh)Et.renderInstances(ot,Kt,X.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Gt=Math.min(K.instanceCount,Ge);Et.renderInstances(ot,Kt,Gt)}else Et.render(ot,Kt)};function Pt(C,G,K){C.transparent===!0&&C.side===qt&&C.forceSinglePass===!1?(C.side=Wn,C.needsUpdate=!0,Oc(C,G,K),C.side=bi,C.needsUpdate=!0,Oc(C,G,K),C.side=qt):Oc(C,G,K)}this.compile=function(C,G,K=null){K===null&&(K=C),m=Oe.get(K),m.init(G),w.push(m),K.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),C!==K&&C.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let $=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let Ie=me[Te];Pt(Ie,K,X),$.add(Ie)}else Pt(me,K,X),$.add(me)}),m=w.pop(),$},this.compileAsync=function(C,G,K=null){let $=this.compile(C,G,K);return new Promise(X=>{function me(){if($.forEach(function(Te){de.get(Te).currentProgram.isReady()&&$.delete(Te)}),$.size===0){X(C);return}setTimeout(me,10)}le.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let pt=null;function Ns(C){pt&&pt(C)}function ds(){Wr.stop()}function Om(){Wr.start()}let Wr=new j0;Wr.setAnimationLoop(Ns),typeof self<"u"&&Wr.setContext(self),this.setAnimationLoop=function(C){pt=C,_e.setAnimationLoop(C),C===null?Wr.stop():Wr.start()},_e.addEventListener("sessionstart",ds),_e.addEventListener("sessionend",Om),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(G),G=_e.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,G,A),m=Oe.get(C,w.length),m.init(G),w.push(m),ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),re.setFromProjectionMatrix(ne,ts,G.reversedDepth),te=this.localClippingEnabled,V=ve.init(this.clippingPlanes,te),p=ie.get(C,M.length),p.init(),M.push(p),_e.enabled===!0&&_e.isPresenting===!0){let me=y.xr.getDepthSensingMesh();me!==null&&df(me,G,-1/0,y.sortObjects)}df(C,G,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(Y,Q),nt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,nt&&Ue.addToRenderList(p,C),this.info.render.frame++,V===!0&&ve.beginShadows();let K=m.state.shadowsArray;ke.render(K,C,G),V===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,X=p.transmissive;if(m.setupLights(),G.isArrayCamera){let me=G.cameras;if(X.length>0)for(let Te=0,Ie=me.length;Te<Ie;Te++){let Re=me[Te];zm($,X,C,Re)}nt&&Ue.render(C);for(let Te=0,Ie=me.length;Te<Ie;Te++){let Re=me[Te];Bm(p,C,Re,Re.viewport)}}else X.length>0&&zm($,X,C,G),nt&&Ue.render(C),Bm(p,C,G);A!==null&&S===0&&(Fe.updateMultisampleRenderTarget(A),Fe.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,G),Se.resetDefaultState(),v=-1,b=null,w.pop(),w.length>0?(m=w[w.length-1],V===!0&&ve.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function df(C,G,K,$){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||re.intersectsSprite(C)){$&&Ee.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ne);let Te=q.update(C),Ie=C.material;Ie.visible&&p.push(C,Te,Ie,K,Ee.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||re.intersectsObject(C))){let Te=q.update(C),Ie=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ee.copy(C.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ee.copy(Te.boundingSphere.center)),Ee.applyMatrix4(C.matrixWorld).applyMatrix4(ne)),Array.isArray(Ie)){let Re=Te.groups;for(let We=0,Ye=Re.length;We<Ye;We++){let ze=Re[We],ot=Ie[ze.materialIndex];ot&&ot.visible&&p.push(C,Te,ot,K,Ee.z,ze)}}else Ie.visible&&p.push(C,Te,Ie,K,Ee.z,null)}}let me=C.children;for(let Te=0,Ie=me.length;Te<Ie;Te++)df(me[Te],G,K,$)}function Bm(C,G,K,$){let X=C.opaque,me=C.transmissive,Te=C.transparent;m.setupLightsView(K),V===!0&&ve.setGlobalState(y.clippingPlanes,K),$&&ee.viewport(R.copy($)),X.length>0&&Fc(X,G,K),me.length>0&&Fc(me,G,K),Te.length>0&&Fc(Te,G,K),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function zm(C,G,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new An(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Ta:rs,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let me=m.state.transmissionRenderTarget[$.id],Te=$.viewport||R;me.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);let Ie=y.getRenderTarget(),Re=y.getActiveCubeFace(),We=y.getActiveMipmapLevel();y.setRenderTarget(me),y.getClearColor(k),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),nt&&Ue.render(K);let Ye=y.toneMapping;y.toneMapping=Ks;let ze=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),V===!0&&ve.setGlobalState(y.clippingPlanes,$),Fc(C,K,$),Fe.updateMultisampleRenderTarget(me),Fe.updateRenderTargetMipmap(me),le.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let wt=0,Kt=G.length;wt<Kt;wt++){let Dt=G[wt],Et=Dt.object,Ge=Dt.geometry,Gt=Dt.material,ft=Dt.group;if(Gt.side===qt&&Et.layers.test($.layers)){let _i=Gt.side;Gt.side=Wn,Gt.needsUpdate=!0,Vm(Et,K,$,Ge,Gt,ft),Gt.side=_i,Gt.needsUpdate=!0,ot=!0}}ot===!0&&(Fe.updateMultisampleRenderTarget(me),Fe.updateRenderTargetMipmap(me))}y.setRenderTarget(Ie,Re,We),y.setClearColor(k,H),ze!==void 0&&($.viewport=ze),y.toneMapping=Ye}function Fc(C,G,K){let $=G.isScene===!0?G.overrideMaterial:null;for(let X=0,me=C.length;X<me;X++){let Te=C[X],Ie=Te.object,Re=Te.geometry,We=Te.group,Ye=Te.material;Ye.allowOverride===!0&&$!==null&&(Ye=$),Ie.layers.test(K.layers)&&Vm(Ie,G,K,Re,Ye,We)}}function Vm(C,G,K,$,X,me){C.onBeforeRender(y,G,K,$,X,me),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(y,G,K,$,C,me),X.transparent===!0&&X.side===qt&&X.forceSinglePass===!1?(X.side=Wn,X.needsUpdate=!0,y.renderBufferDirect(K,G,$,X,C,me),X.side=bi,X.needsUpdate=!0,y.renderBufferDirect(K,G,$,X,C,me),X.side=qt):y.renderBufferDirect(K,G,$,X,C,me),C.onAfterRender(y,G,K,$,X,me)}function Oc(C,G,K){G.isScene!==!0&&(G=Pe);let $=de.get(C),X=m.state.lights,me=m.state.shadowsArray,Te=X.state.version,Ie=se.getParameters(C,X.state,me,G,K),Re=se.getProgramCacheKey(Ie),We=$.programs;$.environment=C.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(C.isMeshStandardMaterial?Mt:it).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",oe),We=new Map,$.programs=We);let Ye=We.get(Re);if(Ye!==void 0){if($.currentProgram===Ye&&$.lightsStateVersion===Te)return Gm(C,Ie),Ye}else Ie.uniforms=se.getUniforms(C),C.onBeforeCompile(Ie,y),Ye=se.acquireProgram(Ie,Re),We.set(Re,Ye),$.uniforms=Ie.uniforms;let ze=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=ve.uniform),Gm(C,Ie),$.needsLights=H3(C),$.lightsStateVersion=Te,$.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.lightProbe.value=X.state.probe,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.directionalShadowMap.value=X.state.directionalShadowMap,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotShadowMap.value=X.state.spotShadowMap,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMap.value=X.state.pointShadowMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=Ye,$.uniformsList=null,Ye}function Hm(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Ia.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Gm(C,G){let K=de.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function z3(C,G,K,$,X){G.isScene!==!0&&(G=Pe),Fe.resetTextureUnits();let me=G.fog,Te=$.isMeshStandardMaterial?G.environment:null,Ie=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Tn,Re=($.isMeshStandardMaterial?Mt:it).get($.envMap||Te),We=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ye=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ze=!!K.morphAttributes.position,ot=!!K.morphAttributes.normal,wt=!!K.morphAttributes.color,Kt=Ks;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Kt=y.toneMapping);let Dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Et=Dt!==void 0?Dt.length:0,Ge=de.get($),Gt=m.state.lights;if(V===!0&&(te===!0||C!==b)){let Bn=C===b&&$.id===v;ve.setState($,C,Bn)}let ft=!1;$.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Gt.state.version||Ge.outputColorSpace!==Ie||X.isBatchedMesh&&Ge.batching===!1||!X.isBatchedMesh&&Ge.batching===!0||X.isBatchedMesh&&Ge.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ge.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ge.instancing===!1||!X.isInstancedMesh&&Ge.instancing===!0||X.isSkinnedMesh&&Ge.skinning===!1||!X.isSkinnedMesh&&Ge.skinning===!0||X.isInstancedMesh&&Ge.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ge.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ge.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ge.instancingMorph===!1&&X.morphTexture!==null||Ge.envMap!==Re||$.fog===!0&&Ge.fog!==me||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ve.numPlanes||Ge.numIntersection!==ve.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==Ye||Ge.morphTargets!==ze||Ge.morphNormals!==ot||Ge.morphColors!==wt||Ge.toneMapping!==Kt||Ge.morphTargetsCount!==Et)&&(ft=!0):(ft=!0,Ge.__version=$.version);let _i=Ge.currentProgram;ft===!0&&(_i=Oc($,G,X));let Yo=!1,vi=!1,hl=!1,Wt=_i.getUniforms(),Li=Ge.uniforms;if(ee.useProgram(_i.program)&&(Yo=!0,vi=!0,hl=!0),$.id!==v&&(v=$.id,vi=!0),Yo||b!==C){ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Wt.setValue(I,"projectionMatrix",C.projectionMatrix),Wt.setValue(I,"viewMatrix",C.matrixWorldInverse);let ti=Wt.map.cameraPosition;ti!==void 0&&ti.setValue(I,he.setFromMatrixPosition(C.matrixWorld)),ye.logarithmicDepthBuffer&&Wt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Wt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,vi=!0,hl=!0)}if(X.isSkinnedMesh){Wt.setOptional(I,X,"bindMatrix"),Wt.setOptional(I,X,"bindMatrixInverse");let Bn=X.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Wt.setValue(I,"boneTexture",Bn.boneTexture,Fe))}X.isBatchedMesh&&(Wt.setOptional(I,X,"batchingTexture"),Wt.setValue(I,"batchingTexture",X._matricesTexture,Fe),Wt.setOptional(I,X,"batchingIdTexture"),Wt.setValue(I,"batchingIdTexture",X._indirectTexture,Fe),Wt.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&Wt.setValue(I,"batchingColorTexture",X._colorsTexture,Fe));let Di=K.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&ge.update(X,K,_i),(vi||Ge.receiveShadow!==X.receiveShadow)&&(Ge.receiveShadow=X.receiveShadow,Wt.setValue(I,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Li.envMap.value=Re,Li.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Li.envMapIntensity.value=G.environmentIntensity),vi&&(Wt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&V3(Li,hl),me&&$.fog===!0&&ue.refreshFogUniforms(Li,me),ue.refreshMaterialUniforms(Li,$,F,O,m.state.transmissionRenderTarget[C.id]),Ia.upload(I,Hm(Ge),Li,Fe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ia.upload(I,Hm(Ge),Li,Fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Wt.setValue(I,"center",X.center),Wt.setValue(I,"modelViewMatrix",X.modelViewMatrix),Wt.setValue(I,"normalMatrix",X.normalMatrix),Wt.setValue(I,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Bn=$.uniformsGroups;for(let ti=0,pf=Bn.length;ti<pf;ti++){let Xr=Bn[ti];et.update(Xr,_i),et.bind(Xr,_i)}}return _i}function V3(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function H3(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,G,K){let $=de.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),de.get(C.texture).__webglTexture=G,de.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let K=de.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let G3=I.createFramebuffer();this.setRenderTarget=function(C,G=0,K=0){A=C,T=G,S=K;let $=!0,X=null,me=!1,Te=!1;if(C){let Re=de.get(C);if(Re.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Re.__webglFramebuffer===void 0)Fe.setupRenderTarget(C);else if(Re.__hasExternalTextures)Fe.rebindTextures(C,de.get(C.texture).__webglTexture,de.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ze=C.depthTexture;if(Re.__boundDepthTexture!==ze){if(ze!==null&&de.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(C)}}let We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Te=!0);let Ye=de.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[G])?X=Ye[G][K]:X=Ye[G],me=!0):C.samples>0&&Fe.useMultisampledRTT(C)===!1?X=de.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?X=Ye[K]:X=Ye,R.copy(C.viewport),P.copy(C.scissor),D=C.scissorTest}else R.copy(W).multiplyScalar(F).floor(),P.copy(j).multiplyScalar(F).floor(),D=ae;if(K!==0&&(X=G3),ee.bindFramebuffer(I.FRAMEBUFFER,X)&&$&&ee.drawBuffers(C,X),ee.viewport(R),ee.scissor(P),ee.setScissorTest(D),me){let Re=de.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,K)}else if(Te){let Re=G;for(let We=0;We<C.textures.length;We++){let Ye=de.get(C.textures[We]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+We,Ye.__webglTexture,K,Re)}}else if(C!==null&&K!==0){let Re=de.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re.__webglTexture,K)}v=-1},this.readRenderTargetPixels=function(C,G,K,$,X,me,Te,Ie=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re){ee.bindFramebuffer(I.FRAMEBUFFER,Re);try{let We=C.textures[Ie],Ye=We.format,ze=We.type;if(!ye.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-$&&K>=0&&K<=C.height-X&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(G,K,$,X,Ne.convert(Ye),Ne.convert(ze),me))}finally{let We=A!==null?de.get(A).__webglFramebuffer:null;ee.bindFramebuffer(I.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,$,X,me,Te,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re)if(G>=0&&G<=C.width-$&&K>=0&&K<=C.height-X){ee.bindFramebuffer(I.FRAMEBUFFER,Re);let We=C.textures[Ie],Ye=We.format,ze=We.type;if(!ye.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.bufferData(I.PIXEL_PACK_BUFFER,me.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(G,K,$,X,Ne.convert(Ye),Ne.convert(ze),0);let wt=A!==null?de.get(A).__webglFramebuffer:null;ee.bindFramebuffer(I.FRAMEBUFFER,wt);let Kt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await x0(I,Kt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,me),I.deleteBuffer(ot),I.deleteSync(Kt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,K=0){let $=Math.pow(2,-K),X=Math.floor(C.image.width*$),me=Math.floor(C.image.height*$),Te=G!==null?G.x:0,Ie=G!==null?G.y:0;Fe.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Te,Ie,X,me),ee.unbindTexture()};let W3=I.createFramebuffer(),X3=I.createFramebuffer();this.copyTextureToTexture=function(C,G,K=null,$=null,X=0,me=null){me===null&&(X!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=X,X=0):me=0);let Te,Ie,Re,We,Ye,ze,ot,wt,Kt,Dt=C.isCompressedTexture?C.mipmaps[me]:C.image;if(K!==null)Te=K.max.x-K.min.x,Ie=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,We=K.min.x,Ye=K.min.y,ze=K.isBox3?K.min.z:0;else{let Di=Math.pow(2,-X);Te=Math.floor(Dt.width*Di),Ie=Math.floor(Dt.height*Di),C.isDataArrayTexture?Re=Dt.depth:C.isData3DTexture?Re=Math.floor(Dt.depth*Di):Re=1,We=0,Ye=0,ze=0}$!==null?(ot=$.x,wt=$.y,Kt=$.z):(ot=0,wt=0,Kt=0);let Et=Ne.convert(G.format),Ge=Ne.convert(G.type),Gt;G.isData3DTexture?(Fe.setTexture3D(G,0),Gt=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Fe.setTexture2DArray(G,0),Gt=I.TEXTURE_2D_ARRAY):(Fe.setTexture2D(G,0),Gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let ft=I.getParameter(I.UNPACK_ROW_LENGTH),_i=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Yo=I.getParameter(I.UNPACK_SKIP_PIXELS),vi=I.getParameter(I.UNPACK_SKIP_ROWS),hl=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,We),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ze);let Wt=C.isDataArrayTexture||C.isData3DTexture,Li=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let Di=de.get(C),Bn=de.get(G),ti=de.get(Di.__renderTarget),pf=de.get(Bn.__renderTarget);ee.bindFramebuffer(I.READ_FRAMEBUFFER,ti.__webglFramebuffer),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,pf.__webglFramebuffer);for(let Xr=0;Xr<Re;Xr++)Wt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,de.get(C).__webglTexture,X,ze+Xr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,de.get(G).__webglTexture,me,Kt+Xr)),I.blitFramebuffer(We,Ye,Te,Ie,ot,wt,Te,Ie,I.DEPTH_BUFFER_BIT,I.NEAREST);ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||de.has(C)){let Di=de.get(C),Bn=de.get(G);ee.bindFramebuffer(I.READ_FRAMEBUFFER,W3),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,X3);for(let ti=0;ti<Re;ti++)Wt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Di.__webglTexture,X,ze+ti):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Di.__webglTexture,X),Li?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bn.__webglTexture,me,Kt+ti):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Bn.__webglTexture,me),X!==0?I.blitFramebuffer(We,Ye,Te,Ie,ot,wt,Te,Ie,I.COLOR_BUFFER_BIT,I.NEAREST):Li?I.copyTexSubImage3D(Gt,me,ot,wt,Kt+ti,We,Ye,Te,Ie):I.copyTexSubImage2D(Gt,me,ot,wt,We,Ye,Te,Ie);ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Li?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Gt,me,ot,wt,Kt,Te,Ie,Re,Et,Ge,Dt.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(Gt,me,ot,wt,Kt,Te,Ie,Re,Et,Dt.data):I.texSubImage3D(Gt,me,ot,wt,Kt,Te,Ie,Re,Et,Ge,Dt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,me,ot,wt,Te,Ie,Et,Ge,Dt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,me,ot,wt,Dt.width,Dt.height,Et,Dt.data):I.texSubImage2D(I.TEXTURE_2D,me,ot,wt,Te,Ie,Et,Ge,Dt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_i),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yo),I.pixelStorei(I.UNPACK_SKIP_ROWS,vi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hl),me===0&&G.generateMipmaps&&I.generateMipmap(Gt),ee.unbindTexture()},this.copyTextureToTexture3D=function(C,G,K=null,$=null,X=0){return so('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,K,$,X)},this.initRenderTarget=function(C){de.get(C).__webglFramebuffer===void 0&&Fe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Fe.setTextureCube(C,0):C.isData3DTexture?Fe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Fe.setTexture2DArray(C,0):Fe.setTexture2D(C,0),ee.unbindTexture()},this.resetState=function(){T=0,S=0,A=null,ee.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function b8(s){let e=s.geometry,{position:t,skinIndex:n,skinWeight:i}=e.attributes,r=e.morphAttributes.position||[];if(!n||!i||!e.index||r.length&&!e.morphTargetsRelative)return null;let o=new Map,a=[],c=new Uint32Array(t.count),l=new Float64Array(3),u=new Float64Array(3);for(let h=0;h<t.count;h++){let f=t.getX(h),d=t.getY(h),_=t.getZ(h),g=Math.floor(f*32)+Math.floor(d*32)*256+Math.floor(_*32)*65536,p=o.get(g);p||(p={id:a.length,bounds:[],bones:new Map},a.push(p),o.set(g,p)),c[h]=p.id,l[0]=u[0]=f,l[1]=u[1]=d,l[2]=u[2]=_;for(let M of r)for(let w=0;w<3;w++){let y=M.getComponent(h,w);l[w]-=Math.abs(y)*1.25,u[w]+=Math.abs(y)*1.25}let m=0;for(let M=0;M<4;M++){let w=i.getComponent(h,M);if(w<0)return null;if(!w)continue;m+=w;let y=n.getComponent(h,M),x=p.bones.get(y);x||(x=[y,1/0,1/0,1/0,-1/0,-1/0,-1/0],p.bones.set(y,x),p.bounds.push(x));for(let T=0;T<3;T++)x[T+1]=Math.min(x[T+1],l[T]),x[T+4]=Math.max(x[T+4],u[T])}if(Math.abs(m-1)>1e-5)return null}for(let h of a){h.bones=null;for(let f of h.bounds)for(let d=1;d<=3;d++){let _=.5*(f[d]+f[d+3]);f[d+3]-=_,f[d]=_}}return{cells:a,address:c,flags:new Uint8Array(a.length),indices:new WeakMap,generation:0,matrices:s.skeleton.bones.map(()=>new De)}}function M8(s,e,t,n){let i=s[0]*e[1]+s[4]*e[2]+s[8]*e[3]+s[12],r=s[1]*e[1]+s[5]*e[2]+s[9]*e[3]+s[13],o=Math.abs(s[0])*e[4]+Math.abs(s[4])*e[5]+Math.abs(s[8])*e[6],a=Math.abs(s[1])*e[4]+Math.abs(s[5])*e[5]+Math.abs(s[9])*e[6];return(i-o>t?1:i+o<-t?2:0)|(r-a>n?4:r+a<-n?8:0)}function Q0(s){let e=new WeakMap,t=[],n=new De,i=new De;function r(a,c,l){if(a.right-a.left>=5.8&&a.top-a.bottom>=5.3)return 0;i.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let u=1.0001+4/c,h=1.0001+4/l,f=0;for(let d of s){if(!d.visible||d.morphTargetInfluences?.some(P=>P<-1.25||P>1.25))continue;let _=d.geometry,g=_.index;e.has(d)||e.set(d,b8(d));let p=e.get(d);if(!p)continue;let{cells:m,flags:M,matrices:w,address:y,indices:x}=p,T=d.skeleton;n.multiplyMatrices(i,d.matrixWorld).multiply(d.bindMatrixInverse);for(let P=0;P<w.length;P++)w[P].multiplyMatrices(n,T.bones[P].matrixWorld).multiply(T.boneInverses[P]).multiply(d.bindMatrix);let S=!1,A=15,v=0;for(let P=0;P<m.length;P++){let D=15;for(let k of m[P].bounds)if(D&=M8(w[k[0]].elements,k,u,h),!D)break;M[P]!==D&&(M[P]=D,S=!0),A&=D,v|=D}if(S&&p.generation++,!v)continue;let b=0,R=g;if(!A){x.has(g)||x.set(g,{buffer:new dt(new g.array.constructor(g.count),1).setUsage(ic),generation:-1});let P=x.get(g);if(R=P.buffer,P.generation!==p.generation){let D=g.array,k=R.array,H=D.length,N=0;for(let O=0;O<D.length;O+=3){let F=D[O],Y=D[O+1],Q=D[O+2];M[y[F]]&M[y[Y]]&M[y[Q]]||((k[b]!==F||k[b+1]!==Y||k[b+2]!==Q)&&(b<H&&(H=b),k[b]=F,k[b+1]=Y,k[b+2]=Q,N=b+3),b+=3)}if(P.count=b,P.generation=p.generation,N>H){for(let O of R.updateRanges)H=Math.min(H,O.start),N=Math.max(N,O.start+O.count);R.clearUpdateRanges(),R.addUpdateRange(H,N-H),R.needsUpdate=!0}}else b=P.count}b!==g.count&&(f+=(g.count-b)/3,t.push([_,g,_.drawRange.start,_.drawRange.count]),_.setIndex(R),_.setDrawRange(0,b))}return f}function o(){for(let[a,c,l,u]of t)a.setIndex(c),a.setDrawRange(l,u);t.length=0}return{apply:r,restore:o}}function e2({t:s,icon:e,enter:t,leave:n,audible:i}){let r=b=>document.getElementById(b),o=r("verticalPoster"),a=r("verticalSrc"),c=r("vertical"),l=r("verticalPlayer"),u=r("backToRoom"),h=r("verticalFail"),f=r("verticalPlay"),d=r("verticalRetry"),_=null,g=!1,p=0,m=()=>s("\u0412\u0438\u0434\u0435\u043E \u0434\u043B\u044F \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","Portrait film"),M=(Number(a.dataset.bytes)/1e6).toFixed(1),w=()=>s("\u041C\u0438\u043D\u0443\u0442\u0430 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","A minute in the studio");function y(){if(a.dataset.src)return a.dataset.src;if(_)return _;let b=a.textContent,R=[];for(let P=0;P<b.length;P+=65536){let D=b.slice(P,P+65536);R.push(Uint8Array.fromBase64?Uint8Array.fromBase64(D):Uint8Array.from(atob(D),k=>k.charCodeAt(0)))}return _=URL.createObjectURL(new Blob(R,{type:"video/mp4"})),a.textContent="",_}function x(){c.open&&(h.hidden=!1,f.hidden=!0,l.hidden=!0)}function T(){let b=++p;f.hidden=!0,o.hidden=!0,h.hidden=!0,l.hidden=!1;try{l.src=y(),l.play().catch(R=>{if(!(!c.open||p!==b)){if(R.name==="NotAllowedError"){l.controls=!0;return}R.name!=="AbortError"&&x()}})}catch{x()}}function S(b){if(c.open)return;g=b;let R=g||i();t(g),u.innerHTML=e("cross")+s("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Open studio"),r("verticalTitle").textContent=w(),r("verticalMessage").textContent=s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u043C.","The film could not be loaded."),d.textContent=s("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437","Try again"),l.setAttribute("aria-label",w()),l.muted=!R,f.innerHTML=e("play")+s("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C","Play with sound"),o.hidden=!g,g&&(o.src=a.dataset.poster),h.hidden=!0,f.hidden=!g,l.hidden=g,c.showModal(),g?f.focus():T()}l.onerror=x,d.onclick=f.onclick=T,u.onclick=()=>c.close();let A=()=>{p++,o.hidden=!0,l.pause(),l.removeAttribute("src"),l.load(),n(g)};c.addEventListener("close",A);let v=()=>{document.hidden&&c.open&&l.pause()};return document.addEventListener("visibilitychange",v),{dispose(){document.removeEventListener("visibilitychange",v),c.removeEventListener("close",A),l.onerror=d.onclick=f.onclick=u.onclick=null},get open(){return c.open},route:()=>S(!0),button(b){let R=document.createElement("button");return R.id="playVertical",R.innerHTML=e("phone")+"<span>"+m()+"</span><small>"+s("1 \u043C\u0438\u043D \xB7 "+M.replace(".",",")+" \u041C\u0411","1 min \xB7 "+M+" MB")+"</small>",R.onclick=P=>{P.stopPropagation(),b.close(),S(!1)},R}}}var t2={wide:[1670,768,255.54333,654.72],mark:[155,529,265,524],smile:[305,592,371,610],leap:[236,316,338,568],hills:[395,1075,358,363],desk:[638,451,316,536],nightfall:[1670,768,255.54333,654.72]};var Oi={labels:["birds","garden","town","rain","snow","cricket","glide","clock","score"],levels:[.82,.81,.62],scenes:[[.27945,.05625,.06825,0,0,0,.3016,.0408,.6438],[.04554,.2295,.2093,0,0,0,.3744,.051,.6327],[.06831,.09,.19019,0,0,.0725,.3328,.0918,.7548],[0,.04125,.1365,0,0,.1735,.2496,.1054,.666],[0,0,.07189,0,.06889,.1185,.1664,.1734,.43068],[0,0,.04095,.31891,.04731,0,.25168,.07684,.43068],[0,0,.0364,0,.27307,0,.22152,.1496,.45177]],keyFrames:[151,180,302,420,536,757,861,892,1037,1117,1288,1386],mouse:[[40,47],[89,110],[145,150],[207,235],[272,277],[307,341],[352,357],[384,389],[563,587],[747,785],[820,825],[931,971],[1006,1011],[1054,1082],[1191,1229],[1266,1271]]};function n2(s,e=()=>{}){let t,n,i,r,o=[],a=[],c={},l,u=!1,h=!1,f=!1,d=!0,_=!1,g=Oi.levels.slice(),p=-1,m=0,M=Oi.scenes[2],w=0,y=-10,x=0,T=0,S=!1,A=!1,v=!1,b=[],R=null,P=0,D=[...Oi.labels,"key","guitar"],k=new Set,H=I=>document.getElementById(I),N=(I,J,le=.033)=>{Math.abs((I.targetValue??-1)-J)<15e-5||(I.targetValue=J,I.gain.setTargetAtTime(J,t.currentTime,le))};function O(I,J=0){let le=t.createGain();return le.gain.value=J,le.connect(I),le}function F(){if(n){N(n,f&&h&&!S&&!v?1.44:0,.024),o.forEach((I,J)=>N(I,g[J]*(J!==2||d?1:0),.046));for(let I=0;I<a.length;I++){let J=M[I];I===6&&(J*=m),I===8&&(J*=1-w*.28),I<6&&(J*=1+w*.36),N(a[I],J,I===6?.026:.086)}}}async function Y(){let I=H("samples").textContent.trim(),J=I?JSON.parse(I):null;async function le(we){let de;if(J){let it=J[we];de=Uint8Array.fromBase64?Uint8Array.fromBase64(it):Uint8Array.from(atob(it),Mt=>Mt.charCodeAt(0))}else{let it=await fetch("./assets/amber38/"+we+".mp3");if(!it.ok)throw Error("Missing audio "+we);de=new Uint8Array(await it.arrayBuffer())}let Fe=await t.decodeAudioData(de.buffer);if(!Fe.length||Fe.numberOfChannels<1)throw Error("Invalid recording "+we);return[we,Fe]}let ye=[await le("score")],ee=D.filter(we=>we!=="score");for(let we=0;we<ee.length;we+=2){let de=await Promise.all(ee.slice(we,we+2).map(le));ye.push(...de)}c=Object.fromEntries(ye),a=Oi.labels.map((we,de)=>O(o[de<6?0:de<8?1:2])),Q(e()??0),H("samples").textContent="",h=!0}function Q(I){for(let le of b)le.stop(),le.disconnect();let J=t.currentTime+.018;P=J-I,b=Oi.labels.map((le,ye)=>{let ee=t.createBufferSource();return ee.buffer=c[le],ee.loop=!0,ee.connect(a[ye]),ee.start(J,I%ee.buffer.duration),ee})}function W(I,J){if(v=J,I!==null&&(p=y=-10),!!h){for(let le of k)le.stop();I!==null?(R===null&&(R=Math.max(0,t.currentTime-P)),J||Q(I)):R!==null&&(Q(R),R=null),F()}}function j(){t=new(window.AudioContext||window.webkitAudioContext),i=t.createDynamicsCompressor(),i.threshold.value=-5,i.knee.value=4,i.ratio.value=8,i.attack.value=.003,i.release.value=.15,r=t.createAnalyser(),r.fftSize=2048,i.connect(r),r.connect(t.destination),n=O(i),o=[O(n),O(n),O(n)]}let ae;function re(){clearTimeout(ae),t&&(ae=setTimeout(()=>{(!f||S)&&t.suspend().catch(()=>{})},190))}async function V(I){if(f=I,u=!1,clearTimeout(ae),!f){F(),re(),s();return}try{t||j(),h&&e()!==void 0&&!v&&Q(e());let J=t.resume();l||(l=Y().catch(le=>{throw l=null,le})),s(),await Promise.all([J,l]),F()}catch(J){u=!0,f=!1,re(),console.warn("Sound unavailable",J.message)}s()}function te(I,J,le=0,ye=1){if(!h||!f||S||v||!g[1])return;let ee=t.createBufferSource(),we=O(o[1],J);ee.buffer=c[I],ee.playbackRate.value=ye,ee.connect(we),k.add(ee),ee.onended=()=>{k.delete(ee),ee.disconnect(),we.disconnect()},ee.start(t.currentTime+le),I==="key"?x++:T++}function ne(I,J,le){if(m=le?J*J:0,le&&p>=0&&I>p&&I-p<48){let ye=ee=>ee>p&&ee<=I;Oi.keyFrames.some(ye)&&te("key",.21);for(let[ee,we]of Oi.mouse)ye(ee)&&te("key",.145,0,1.66),ye(we)&&te("key",.096,ye(ee)?.075:0,1.93)}p=I,F()}function he(I){let[J,le,ye,ee,we,,,de]=I,Fe=Math.min(1,Math.max(0,we-.94*J-le-.28*de-.14*ee)),it=Math.max(0,1-Fe-J-le-ye-ee-de),Mt=[J,le,Fe,it,ye,de,ee];M=Oi.labels.map((L,E)=>Mt.reduce((q,se,ue)=>q+se*Oi.scenes[ue][E],0)),F()}function Ee(){let I=0;if(r){let J=new Float32Array(r.fftSize);r.getFloatTimeDomainData(J);for(let le of J)I=Math.max(I,Math.abs(le))}return{...Pe(),tracks:a.length,buffers:Object.keys(c).length,peak:I,scene:M,glide:m,keys:x,plucks:T,hidden:S,clock:t?.currentTime||0,context:t?.state||"off"}}function Pe(){return{on:f,ready:h,radio:d,levels:g.slice(),failed:u,busy:f&&!h}}async function nt(){!f||!g[2]?(d=!0,g[2]||(g[2]=Oi.levels[2]),await V(!0)):(d=!d,F(),s())}function He(){S=A||document.hidden,t&&(F(),S?re():f&&(clearTimeout(ae),t.resume().catch(()=>{f=!1,s()})))}return document.addEventListener("visibilitychange",He),{external:I=>{A=I,He()},sample:Ee,pose:ne,status:Pe,switchAir:he,toggleRadio:nt,enable:V,movie:W,volume:(I,J)=>{g[I]=Math.min(1,Math.max(0,J)),I===2&&(d=J>0),F(),s()},focus:I=>{w=+I,F()},guitar:(I=-1)=>{if(!h||!f||S||!g[1]||t.currentTime-y<.055)return;y=t.currentTime,[82.4069,110,146.8324,195.9977,246.9417,329.6276].forEach((le,ye)=>{(I<0||I===ye)&&te("guitar",I<0?.29:.56,I<0?.054*ye:0,le/97.55)})},reset:()=>{g=Oi.levels.slice(),d=!0,F(),s()}}}var ai=[{name:"Morning",ru:"\u0423\u0442\u0440\u043E",en:"Morning",v:[1,0,0,0,.94,1,1,0,.51,.42,.45,.24,.17,.24]},{name:"Day",ru:"\u0414\u0435\u043D\u044C",en:"Day",v:[0,1,0,0,1,1,1,0,.37,.54,.57,.119,.23,.3]},{name:"Sunset",ru:"\u0417\u0430\u043A\u0430\u0442",en:"Sunset",v:[0,0,0,0,1,1,1,0,.243,.138,.182,.108,.058,.103]},{name:"Evening",ru:"\u0412\u0435\u0447\u0435\u0440",en:"Evening",v:[0,0,0,0,0,1,1,0,.131,.091,.205,.037,.038,.09]},{name:"Night",ru:"\u041D\u043E\u0447\u044C",en:"Night",v:[0,0,1,0,0,1,1,0,.061,.092,.199,.012,.019,.061]},{name:"Rain",ru:"\u0414\u043E\u0436\u0434\u044C",en:"Rain",v:[0,0,0,0,.28,1,1,1,.188,.273,.317,.049,.089,.13]},{name:"Snow",ru:"\u0421\u043D\u0435\u0433",en:"Snow",v:[0,0,0,1,.14,1,1,0,.31,.355,.5,.102,.126,.244]}];var A8=`
varying vec2 pane;
void main(){
 pane=position.xy;
 vec3 p=vec3(1074.884,391.,315.37)+vec3(pane.x*.70710678,pane.y,pane.x*.70710678);
 gl_Position=projectionMatrix*viewMatrix*vec4(p/270.,1.);
}`,E8=`
uniform float seconds;
uniform vec4 switches,climate;
varying vec2 pane;
float hsh(vec2 p){
 vec3 j=fract(p.xyx*vec3(.1433,.1231,.1177));j+=dot(j,j.yzx+31.71);return fract((j.x+j.y)*j.z);
}
float flurry(vec2 p,vec2 size,float repeatN,float seed,float r){
 float time=seconds/60.;
 p.y+=time*repeatN*size.y*9.;
 p.x+=sin(time*6.2831853*3.+seed)*8.+p.y*.062;
 vec2 id=floor(p/size),u=fract(p/size);
 vec2 tag=vec2(id.x-seed,mod(id.y,9.));
 float n=hsh(tag);
 vec2 c=.23+.54*vec2(hsh(tag+9.),hsh(tag+18.));
 c.x+=.143*sin(seed+time*6.2831853*(2.+floor(4.*n))+n*37.);
 vec2 q=(u-c)*size;
 float rad=r*(.52+.71*n);
 return (1.-smoothstep(rad*.35,rad+1.12,length(q)))*(.47+.52*hsh(tag+3.));
}
float downpour(vec2 p,float freq,float seed){
 vec2 span=vec2(16.,61.);
 p.x-=p.y*.31;
 p.y+=seconds/60.*freq*span.y*7.;
 vec2 id=floor(p/span),q=fract(p/span);
 vec2 tag=vec2(id.x,mod(id.y,7.))+seed;
 float r=hsh(tag);
 vec2 center=vec2(.17+.66*r,.26+.48*hsh(tag+4.));
 vec2 v=(q-center)*span;
 return (1.-smoothstep(.18,1.14,abs(v.x)))*(1.-smoothstep(1.,13.,abs(v.y)))*(.31+.5*r);
}
vec3 drops(vec2 p,float seed){
 vec2 grid=vec2(26.,50.);
 vec2 cell=floor(p/grid)+seed;
 vec2 u=(fract(p/grid)-.5)*grid;
 float noise=hsh(cell);
 float t=fract(seconds/60.*(3.+floor(noise*6.))+noise*17.);
 float slide=smoothstep(.22,.91,t);
 u.x+=12.*(hsh(cell+8.)-.5)+.78*sin(u.y*.33+noise*4.);
 u.y+=32.*(slide-.5);
 float size=(.82+2.35*noise);
 vec2 q=u/vec2(size,size*1.29);
 float mask=smoothstep(.0,.11,t)*(1.-smoothstep(.79,1.,t));
 float line=(1.-smoothstep(.19,.62,abs(u.x)))*smoothstep(0.,2.,u.y)*(1.-smoothstep(3.,16.,u.y))*slide;
 float d=length(q);
 float body=1.-smoothstep(.72,1.24,d);
 float lens=1.-smoothstep(.066,.55,length(q-vec2(-.26,.41)));
 float edge=(1.-smoothstep(.08,.38,abs(d-.8)))*smoothstep(-.17,.73,-q.y);
 return mask*vec3(body,lens+.39*edge,line);
}
vec4 atmosphere(){
 float snow=climate.w,wet=switches.w;
 if(wet+snow<=.001)discard;
 vec2 p=pane;
 float mask=1.-smoothstep(.972,1.,max(abs(p.x)/275.,abs(p.y)/158.));
 vec3 rgb=vec3(0.);float alpha=0.;
 if(wet>0.){
   float streak=downpour(p,46.,1.)*.39+downpour(p*1.6,32.,6.)*.29;
   vec3 beads=drops(p,3.)+drops(p*1.55+9.,1.)*.87;
   float gloss=.105*(1.-smoothstep(8.,40.,abs(p.x-.62*p.y+125.)))+.088*(1.-smoothstep(11.,53.,abs(p.x-.6*p.y-163.)));
   float dark=beads.x*.44;
   float bright=streak+beads.y*.978+beads.z*.44+gloss;
   float op=dark+bright+.054;
   rgb+=wet*(vec3(.059,.121,.192)*dark+vec3(.813,.942,1.)*bright+vec3(.029,.044,.05));
   alpha+=op*wet;
 }
 if(snow>0.){
   float flake=flurry(p,vec2(21.,27.),9.,2.,1.47)*.76+
       flurry(p,vec2(35.,34.),10.,7.,2.21)+flurry(p,vec2(53.,46.),12.,21.,3.23);
   float drift=smoothstep(129.,150.,-p.y+4.*sin(p.x*.081)+3.*cos(p.x*.129));
   float op=clamp(flake+.87*drift,0.,1.);
   rgb+=snow*vec3(.977,.99,1.)*op;
   alpha+=snow*op;
 }
 return vec4(clamp(rgb/max(.0001,alpha),0.,1.),min(alpha,.989)*mask);
}`;function i2(s,e){let t=new It({vertexShader:A8,fragmentShader:E8+`
void main(){gl_FragColor=atmosphere();}`,uniforms:{seconds:s.clock,switches:s.switches,climate:s.climate},depthWrite:!1,transparent:!0,side:qt,forceSinglePass:!0}),n=new yt(new si(550,316),t);return n.name="Rain and snow behind the window",n.userData.airFX=!0,n.frustumCulled=!1,n.renderOrder=3,e.add(n),n}var s2=[[31,33,34,38],[138,140,141,145],[183,186,187,190],[284,286,287,291],[371,373,374,378],[416,418,419,424],[511,514,515,521],[615,616,617,619],[684,686,687,690],[717,718,719,722],[800,802,803,807],[893,896,897,901],[976,978,979,983],[1028,1030,1031,1035],[1106,1108,1109,1113],[1201,1204,1205,1210],[1283,1285,1286,1290],[1383,1386,1387,1392]];var Sr=(s,e,t)=>Math.max(e,Math.min(s,t));function r2(s,e,t){let n=Sr((s-e)/(t-e),0,1);return n*n*n*(n*(n*6-15)+10)}var os=(s,e,t,n,i)=>r2(s,e,t)-r2(s,n,i),oc=Math.PI/180,rc=(s=0,e=0,t=0)=>new vt().setFromEuler(new Hn(-e*oc,s*oc,t*oc,"YXZ")),C8=[[53,63],[92,101],[122,135],[148,193],[233,244],[272,281],[299,308],[326,345],[359,367],[378,388],[413,566],[597,730],[766,776],[810,821],[839,847],[861,912],[953,966],[999,1009],[1031,1041],[1062,1073],[1088,1096],[1108,1160],[1192,1204],[1235,1248],[1274,1444]];function o2(s){for(let[e,t]of C8){let n=t-(t-e>30?3:2);if(s>n)continue;if(e===597&&s>599)return s<615?Math.min(s+3,615):Math.max(724,Math.min(s+2,726));let i={148:162,413:432,597:600,861:869,1108:1129,1274:1296}[e]??Math.round(.5*(e+t));return s<=i?i:Math.min(s+3,n)}return 1498}var P8=s2.map(([s,e,t,n])=>[s,n]);function I8(s){let e=o2(s);for(let[t,n]of P8)e>t-1&&e<n+1&&(e=o2(n+1));return e}var xo=class{constructor(){this.visits=0,this.seek(0)}seek(e){this.frame=this.air=e,this.response=this.next=null,this.picked=-1,this.pluck=-1,this.mark=null}get active(){return!!(this.response||this.next||this.pluck>=0)}get state(){return{frame:this.frame,air:this.air,pluck:this.pluck,picked:this.picked,look:this.response,mark:this.mark}}tap(e,t,n=0,i=30){let r=t.slice();this.mark={id:e,pos:r,age:0},e==="E"&&(this.picked=-1,this.pluck=0);let o=["E","F","A","D"].includes(e);if(!o&&e!=="I"&&!/^0[1-9]$|^1[0-5]$/.test(e))return;let a={id:e,pos:r,yaw:n,pitch:i,age:0,start:this.frame,goal:I8(this.frame),hello:e==="I"};if(a.wait=Math.max(.1,Math.min(2.55,(a.goal-a.start)/24+.045)),a.glance=o,a.repeat=a.hello&&this.visits%2===1,a.duration=a.glance?2.16:a.hello?a.repeat?2.95:3.52:2.66,a.end=a.wait+a.duration,this.response){let c=this.response;if(c.id===e&&c.age<c.wait+.72)return;if(c.age<=c.wait)this.response=null,this.next=null;else{this.next=a;return}}a.hello&&this.visits++,this.response=a}leave(){this.next=null,this.response&&this.response.age<=this.response.wait&&(this.response=null)}step(e,t){this.mark&&(this.mark.age+=e)>.74&&(this.mark=null),this.pluck>=0&&(this.pluck+=e)>1.65&&(this.pluck=-1),(t||this.active)&&(this.air=(this.air+e*24)%1440);let n=this.response;if(!n){t&&(this.frame=(this.frame+e*24)%1440);return}n.age+=e;let i=Math.min(n.wait,.09),r=Math.min(n.age,n.wait),o=Math.max(0,r-n.wait+i),a=Math.min(1,(r-.5*o*o/i)/(n.wait-.5*i)),c=n.goal-n.start,l=Math.max(0,c-24*(n.wait-.5*i));if(this.frame=(n.start+c*a+(l>1e-6?l*(a*a*(3-2*a)-a):0))%1440,n.age>=n.end)if(this.response=null,this.next){let u=this.next;this.next=null,this.tap(u.id,u.pos,u.yaw,u.pitch)}else t&&(this.frame=(this.frame+24*(n.age-n.end))%1440)}},ac=["Spine","Chest","Neck","Head","Jaw","BrowL","BrowR","EyeL","EyeR",...["L","R"].flatMap(s=>["Clavicle","UpperArm","Forearm","Hand"].map(e=>e+s))],L8=new vt(0,Math.SQRT1_2,Math.SQRT1_2,0);function Ah(s){return[Math.atan2(s.x,s.z)/oc,Math.atan2(s.y,Math.hypot(s.x,s.z))/oc]}function kd(s,e,t,n=e){s.p.sub(e).applyQuaternion(t).add(n),s.q.premultiply(t)}function a2(s,e,t){s.q.premultiply(new vt().setFromUnitVectors(e.normalize(),t.normalize()))}function D8(s,e,t,n){let i=s["Clavicle"+e],r=s["UpperArm"+e],o=s["Forearm"+e],a=s["Hand"+e],c=r.p.clone(),l=o.p.clone(),u=l.clone().sub(c),h=a.p.clone().sub(l),f=u.length(),d=h.length();kd(i,n,t),kd(r,n,t),r.q.copy(s["orig"+e]);let _=a.p.clone().sub(r.p),g=_.length();_.normalize();let p=(f*f-d*d+g*g)/(2*g),m=Math.sqrt(Math.max(0,f*f-p*p)),M=l.clone().sub(r.p);M.addScaledVector(_,-M.dot(_)).normalize(),o.p.copy(r.p).addScaledVector(_,p).addScaledVector(M,m),a2(r,u,o.p.clone().sub(r.p)),a2(o,h,a.p.clone().sub(o.p))}function l2(s,e,t,n){if(!n)return;let i=n.age-n.wait,r=n.hello,o=n.duration??(r?3.52:2.66);if(i<=0||i>=o)return;let a=n.glance,c=n.repeat,l=os(i,.012,.16,o-.81,o-.53),u=os(i,a?.13:.105,a?.77:.95,o-.66,o-.035),h=os(i,.215,a?.9:1.13,o-.63,o),f=os(i,a?.32:.56,a?.91:1.34,o-(a?.78:1.04),o-.2),d=r?os(i,c?1.02:1.38,c?1.29:1.73,c?1.36:1.81,c?1.78:2.25):0,_=Math.sin(i*2.15+.6),g=s.Head,p=s.Neck,m=s.Chest,M=g.q.clone(),w=new U(...n.pos),[y,x]=r?[n.yaw,n.pitch]:Ah(w.clone().sub(g.p).add(new U(0,-29,0))),[T,S]=Ah(new U(0,0,1).applyQuaternion(M)),A=n.id==="01"||n.id==="02",v=Sr(y,A?-157:-118,82),b=Sr(x,-42,32),R=a?.55:1,P=T+Sr((Sr(v-(r?3.2:Math.sign(v-T)*7),A?-130:-108,65)-T)*R,-60,115),D=S+(b-S-(r?5.3:Math.sign(b-S)*4))*R-(r?c?3.5:5.1:2.3)*d,k=Sr((P-T)*.32+Math.max(0,P)*.26,-14,a?24:48);s.Spine.q.premultiply(rc(k*.42*h));let N=rc(k*h,h*((r?2.6:1.15)+.43*_),h*(c?-.85:1.16)),O=m.p.clone(),F=p.p.clone(),Y=g.p.clone();m.q.premultiply(N);for(let he of["L","R"])s["orig"+he]=s["UpperArm"+he].q.clone(),D8(s,he,N,O);p.p.sub(O).applyQuaternion(N).add(O);let Q=r?c?-3.2:4.15:-1.55,W=os(i,.44,1.18,o-.52,o-.03),j=rc((P-T)*.63*u,(D-S)*.46*u,W*Q*.35);p.q.premultiply(j),g.p.sub(F).applyQuaternion(j).add(p.p),g.q.slerp(rc(P+.69*_,D+.55*Math.sin(i*2.7),Q*W-(c?-1:1)*1.9*d),u);let ae=g.q.clone().multiply(M.clone().invert());for(let he of["Jaw","BrowL","BrowR","EyeL","EyeR"])kd(s[he],Y,ae,g.p);let[re,V]=Ah(new U(0,0,1).applyQuaternion(g.q));for(let he of[1,-1]){let Ee=s[he>0?"EyeL":"EyeR"],[Pe,nt]=r?[y,b]:Ah(w.clone().sub(Ee.p)),He=os(i,1.02,1.1,1.42,1.53),I=Sr(Pe-re,A?-21:-15,15)+he*(A?0:r?4.3:5.15)+(c?-.87:.82)*He,J=Sr(nt-V,-8,8)+.22*Math.sin(6.7*i);Ee.q.slerp(g.q.clone().multiply(rc(I,J)).multiply(L8),l),s[he>0?"BrowL":"BrowR"].p.add(new U(0,(1.27+.32*he)*os(i,.17,.69,1.01,1.83),0).applyQuaternion(g.q))}let te=(c||a?0:os(i,.045,.128,.156,.294))+os(i,o-.816,o-.727,o-.691,o-.55),ne=os(i,.02,.42,o-.54,o-.056);for(let he=0;he<2;he++){let Ee=(.078+.093*f+(he?.012:0))*ne,Pe=Ee+(1-Ee)*te,nt=Math.max(ne,te);t[he*2]+=(Math.min(2*Pe,2-2*Pe)-t[he*2])*nt,t[he*2+1]+=(Math.max(0,2*Pe-1)-t[he*2+1])*nt,e[he]+=((r?c?he?.72:.87:he?.87:.99:a?.19:.36)-e[he])*f}e[4]+=(.27*Math.sin(6*i)+.18*Math.sin(i*3))*u,e[5]=.5+.5*Math.sin(i*3.7)*h+(e[5]-.5)*(1-h)}var li=60,Ud=[[0,"wide",30,0,1650,1480,768,255.54333,654.72,1,1.065,"\u0417\u0430\u043A\u0430\u0442","Sunset"],[8,"mark",25,-34,238,151,523,266,541,1,1.092,"\u041F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0437\u044B","Adjusting a pose"],[16,"smile",14,-21,490,306,550,353,610,1,1.095,"\u0412\u0437\u0433\u043B\u044F\u0434","A glance"],[30,"leap",14,54,306,191,316,338,568,1,1.05,"\u041F\u0440\u044B\u0436\u043E\u043A \u043B\u0438\u0441\u044B","Fox leap"],[37,"hills",14,-29,736,460,1057,398,326,1,1.088,"\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","The window"],[46.5,"desk",27,23,735,460,443,323,552,1,1.036,"\u0417\u0430 \u0440\u0430\u0431\u043E\u0442\u043E\u0439","At work"],[54.5,"nightfall",30,0,1650,1480,768,255.54333,654.72,1.052,1,"\u0412\u0435\u0447\u0435\u0440","Evening"]],c2=s=>{let e=Math.min(1,Math.max(0,s));return e*e*e*(10+e*(6*e-15))};function Nd(s,e=!1){let t=Ud.findLastIndex(y=>y[0]<=s),[n,i,r,o,a,c,l,u,h,f,d,_,g]=Ud[t],p=Ud[t+1]?.[0]??li,m=c2((s-n)/(p-n)),M=e?1:f+(d-f)*m,w=u-62/.96;return{index:t,key:i,ru:_,en:g,zoom:M,weight:c2((s-33.5)/11.5),pan:!e&&m>0&&m<1,camera:{x:l,y:512-w*.96+h*.28,z:w*.28+h*.96,w:a,h:c,a:r,yaw:o,zoom:M}}}function u2(){let s=new xo,e=[];for(let t=0;t<=li*24;t++)t&&s.step(1/24,!0),t===411&&s.tap("I",[598,354,622],-21,14),e.push({frame:s.frame,air:s.air,pluck:s.pluck,picked:s.picked,response:s.response?{...s.response}:null});return t=>{let n=Math.max(0,Math.min(li,t))*24,i=Math.floor(n),r=e[i],o=new xo;return Object.assign(o,r),r.response&&(o.response={...r.response}),n!==i&&o.step((n-i)/24,!0),o}}var h2=[20,32,38,43,63,68,94],f2=`
uniform float seconds,pluckAge,drawingSeconds;
uniform vec4 pointer;
uniform float picked;
float phrase(float t,float a,float b,float c,float d){
 return smoothstep(a,b,t)-smoothstep(c,d,t);
}
vec3 perform(vec3 p,float part,int k){
 float t=seconds,u=t*.10471975512;
 if(part==94.){
  float j=floor(float(k)/104.);
  float a=pluckAge-(picked<0.?j*.054:0.);
  if(a>=0.&&(picked<0.||abs(j-picked)<.5)){
   float s=clamp((p.y-44.5)/189.5,0.,1.);
   p.x+=sin(s*3.14159265)*.96*exp(-3.2*a)*sin(45.*a+j*.38);
  }
  return p;
 }
 if(part==93.)return p;
 // Hide the printed reference art beneath the two active LCD panels.
 if(part>=61.&&part<=67.&&part!=63.){
  float a=part>=66.?0.198967535:0.174532925;
  vec3 n=vec3(0.,sin(a),cos(a));
  vec3 local=p-vec3(0.,86.,0.);
  if(dot(local,vec3(0.,n.z,-n.y))>-74.)p-=n*max(0.,dot(local,n)-9.25);
  return p;
 }
 if(part==20.){
  // The snow caps stay on the mountain. Only the two banks of clouds drift.
  if(k>=192){
   float farBank=k>=825?1.:0.;
   float drift=sin(u-.66-.42*farBank);
   p.x+=drift*(83.+22.*farBank)+sin(2.*u)*6.;
   p.y+=3.8*sin(u*2.+farBank+.005*p.x);
  }
  return p;
 }
 float gust=.71+.28*sin(u*3.-.65)+.19*sin(u*5.+1.4);
 if(part==32.&&k>=1085){
  // Pin the tacked top and the tie, and let the hem billow into the room.
  float side=sign(p.x),s=abs(p.x);
  float lower=1.-smoothstep(-162.,-30.,p.y);
  float upper=sin(3.14159265*clamp((p.y+30.)/214.,0.,1.));
  float wave=sin(8.*u-.015*p.y+side*.66+s*.024)+.4*sin(13.*u-.027*p.y-side*.75);
  float bow=gust*(.66+.48*wave);
  float push=lower*(13.+9.*wave*gust)+upper*(6.+5.2*wave*gust);
  p.z+=push*(.96+.12*sin(s*.37+.5*wave));
  p.x-=side*(lower*(6.4+7.*bow)+upper*4.2*bow);
  p.y+=lower*(.9*wave+push*.075);
  return p;
 }
 if(part==38.||part==43.){
  bool big=part==38.;
  float j=big?float(k-176):float(k-432);
  if(j<0.)return p;
  bool hanging=!big&&k>=1020;
  float leaf=hanging?(p.x<0.?9.:12.):floor(j/98.);
  float phase=leaf*2.39+float(hanging)*.73;
  float w=hanging?1.-smoothstep(-60.,86.,p.y):smoothstep(71.,big?179.:120.,p.y);
  float end=hanging?w:smoothstep(14.,big?114.:86.,length(p.xz));
  float wave=sin(u*9.+phase-.013*p.y)+.41*sin(u*14.+.7*phase);
  float breeze=gust*(sin(8.*u-.016*p.y+.004*p.x)+.39*sin(u*13.+.53*phase));
  p.x+=(big?1.:.77)*(w*6.2*breeze+end*4.8*wave*gust);
  p.z+=w*(2.1*wave+3.1*breeze);
  p.y+=end*(3.46*wave*gust+2.53*breeze);
 }
 return p;
}`,lc=`
uniform float seconds;
float aperture(vec3 p,float run,float spread){
 vec3 delta=p-vec3(1074.884,391.,315.37);
 float depth=.7071068*(delta.z-delta.x);
 float x=(delta.x+delta.z)*.7071068+depth*spread;
 float y=delta.y+depth*run;
 float blur=3.6+depth*.006;
 float bound=(1.-smoothstep(245.-blur,245.+blur,abs(x)))*(1.-smoothstep(136.-blur,136.+blur,abs(y)));
 float bar=smoothstep(5.,6.+blur,abs(x))*smoothstep(3.,6.+blur,abs(y-42.));
 float shade=smoothstep(-6.,13.,x+226.-11.*sin(.027*y))*(1.-smoothstep(202.,229.,x+17.*sin(y*.036)));
 return bound*bar*shade*smoothstep(74.,178.,depth);
}
vec3 windowLight(vec3 rgb,vec3 p,float day,float lamp,float wet){
 float u=seconds*.10471975512;
 float sky=.59+.19*sin(2.*u+.45)+.135*sin(5.*u-.65)+.08*cos(3.*u);
 float wind=sin(3.*u+.83)+.39*sin(8.*u);
 float cool=1.-day;
 float nearPane=1.-smoothstep(160.,560.,abs(p.x-983.)+.49*abs(p.z-443.));
 float throwX=(p.x-825.)+.56*(p.z-745.)-.14*p.y+37.*sin(u-.68);
 float mask=1.-smoothstep(238.,361.,abs(throwX+7.*wind));
 float bars=smoothstep(7.,23.,abs(throwX+9.*wind-48.))*(1.-.72*(1.-smoothstep(6.,21.,abs(throwX-142.+10.*wind))));
 float gradient=smoothstep(378.,640.,p.z)*(1.-smoothstep(1170.,1380.,p.z));
 float glint=mask*bars*gradient*(1.-smoothstep(164.,282.,p.y));
 float veil=day*(1.-wet*.7);
 rgb+=veil*glint*(vec3(.078,.047,.021)*(sky-.47));
 rgb+=nearPane*(sky-.57)*mix(vec3(.033,.035,.086),vec3(.123,.077,.043),day);
 if(p.x<835.&&p.y>230.&&p.z<942.){
   vec3 q=(p-vec3(241.,372.,688.))/vec3(294.,225.,278.);
   float radius=max(0.,1.-dot(q,q));
   float shadow=smoothstep(510.,658.,p.x)*smoothstep(104.,375.,p.z)*(1.-smoothstep(535.,715.,p.z));
   float leaf=smoothstep(.03,.94,sin(p.x*.063+.038*p.z+wind*.47)+.53*cos(.082*p.y+.4*wind));
   rgb*=1.-shadow*leaf*.115*(.45+.55*day);
   rgb+=radius*radius*lamp*(.6*sin(u*7.)+.39*cos(u*9.))*vec3(.022,.012,.006);
 }
 if((p.y<260.||p.x+p.z<847.)&&(wet>0.||dot(climate,vec4(1.))>0.)){
  float am=climate.x,mid=climate.y;
  float ray=aperture(p,.455,.14);
  float strong=aperture(p,.894,.49);
  float curl=(.88+.12*sin(p.x*.049+p.z*.019+wind));
  rgb+=am*ray*curl*(.74+.23*sky)*vec3(.413,.273,.114);
  rgb+=mid*strong*curl*vec3(.254,.208,.113);
  rgb+=climate.z*ray*vec3(.042,.095,.189)+climate.w*strong*vec3(.076,.097,.142);
  float shine=.33+.24*sin(.043*p.x+.074*p.z+8.*u)+.14*sin(.21*p.x+.193*p.z+16.*u);
  rgb+=wet*(.059+.18*shine)*ray*vec3(.49,.81,1.);
 }
 return rgb;
}
`,d2=`
uniform float seconds;
varying vec2 tile;
varying vec2 typeAlpha;
varying float warmth;
float randomV(float x){return fract(sin(x*12.98+5.72)*1547.848);}
void main(){
 float u=seconds*.10471975512;
 float index=position.z;
 vec2 quad=position.xy;
 vec3 side=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
 vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 vec3 p;
 tile=quad;
 if(index<.5){
  p=vec3(300.,299.1,797.)+side*quad.x*48.+vec3(0.,.5+.5*quad.y,0.)*115.;
  typeAlpha=vec2(0.,1.);warmth=1.;
 }else{
  float a=randomV(index),b=randomV(index+421.),c=randomV(index+215.),r=randomV(index+715.);
  float travel=fract(c+seconds/60.*(2.+floor(5.*r)));
  float drift=sin(u*(2.+floor(4.*c))+15.*b);
  p=mix(vec3(574.,68.,548.)+vec3(672.*a,travel*430.,566.*b),vec3(158.,267.,411.)+vec3(599.*a,travel*230.,399.*b),step(106.,index));
  p.x+=drift*28.+sin(b*5.+6.*u)*10.-48.*travel;
  p.z+=cos(6.*u+12.*a)*16.+travel*21.;
  p.y+=6.*sin(u*7.+c*16.);
  float fade=smoothstep(.0,.13,travel)*(1.-smoothstep(.76,1.,travel));
  float glimmer=pow(.5+.5*sin(u*(7.+floor(6.*b))+a*31.),2.);
  typeAlpha=vec2(1.,fade*(.2+.65*glimmer));
  warmth=float(index>106.);
  float rad=1.5+2.25*r+.91*glimmer;
  p+=(quad.x*side+quad.y*up)*rad;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(p/270.,1.);
}`,p2=`
uniform float seconds;
uniform vec4 switches;
uniform float teacup;
varying vec2 tile;
varying vec2 typeAlpha;
varying float warmth;
vec4 mist(float day){
 float u=seconds*.10471975512;
 if(typeAlpha.x>.5){
   float d=length(tile);
   float shape=.74*(1.-smoothstep(.06,.41,d))+.28*(1.-smoothstep(.12,1.,d));
   vec3 col=mix(vec3(.85,.823,1.),vec3(1.,.844,.535),max(day,warmth));
   return vec4(col,shape*typeAlpha.y*(.62+.27*day+.095*warmth));
 }
 float h=tile.y*.5+.5;
 float x=tile.x*48.;
 float haze=0.;
 for(int i=0;i<3;i++){
   float k=float(i);
   float phase=(13.+k)*u-9.2*h+2.54*k;
   float center=(k-1.)*7.+h*(8.+10.*sin(4.*u+.4))+(2.6+7.8*h)*sin(phase)+sin(4.3*k-14.*h+u*21.)*(1.9+3.1*h);
   float width=1.05+(.7+.5*sin(phase))*1.65+h*5.2;
   float d=(x-center)/width;
   float curl=(.44+.56*smoothstep(-1.,1.,sin(phase-2.+h*3.)));
   haze+=(.118*exp(-d*d)+.053*exp(-.12*d*d))*curl;
 }
 float fade=smoothstep(.0,.098,h)*(1.-smoothstep(.23,.98,h));
 return vec4(mix(vec3(.90,.82,1.),vec3(1.,.926,.753),day),min(.48,haze*fade*1.41)*teacup);
}`;function m2(s,e){let t=[];for(let o=0;o<166;o++)for(let[a,c]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.push(a,c,o);let n=new Gn;n.setAttribute("position",new Vn(t,3));let i=new It({vertexShader:d2,fragmentShader:p2+`
void main(){gl_FragColor=mist(switches.x);}`,uniforms:{seconds:s.clock,switches:s.switches,teacup:{value:1}},transparent:!0,depthWrite:!1,side:qt,forceSinglePass:!0}),r=new yt(n,i);return r.name="Dust in the light and tea steam",r.userData.airFX=!0,r.frustumCulled=!1,r.renderOrder=10,e.add(r),r}function g2(s,e,t,n,i,r,o,a){let c=i.filter(g=>g.material?.uniforms?.tablet?.value===1),l=new An(r,o,{samples:4,depthTexture:new Ws(r,o,Ni)}),u=new An(r,o),h=new yt(new si(2,2),new It({uniforms:{z:{value:l.depthTexture}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform highp sampler2D z; void main(){float v=texelFetch(z,ivec2(gl_FragCoord.xy),0).r;uint n=uint(v*16777215.);gl_FragColor=vec4(float(n&255u),float((n>>8)&255u),float((n>>16)&255u),255.)/255.;}"}));h.frustumCulled=!1;let f=new Uint8Array(r*o*4),d=g=>{s.readRenderTargetPixels(g,0,0,r,o,f);let p="";for(let m=0;m<f.length;m+=32768)p+=String.fromCharCode(...f.subarray(m,m+32768));return btoa(p)},_=[];e.traverse(g=>{g.visible&&(g.userData.airFX||[20,32,38,43,63,68,93,94].includes(g.material?.uniforms?.part?.value))&&_.push(g)});for(let g of _)g.visible=!1;c[0].material.uniforms.baking.value=1,n.hero.visible=!1;for(let g of c)g.material.uniforms.tablet.value=-1;e.background=new Be(a?2103343:4400952);try{return s.setRenderTarget(l),s.render(e,t),s.setRenderTarget(u),s.render(h,t),s.setRenderTarget(null),{w:r,h:o,color:d(l),depth:a?"":d(u),view:t.matrixWorldInverse.toArray(),projection:t.projectionMatrix.toArray(),display:c[0].matrixWorld.clone().invert().toArray(),switches:c[0].material.uniforms.switches.value.toArray()}}finally{s.setRenderTarget(null),c[0].material.uniforms.baking.value=0,e.background=null,n.hero.visible=!0;for(let g of _)g.visible=!0;for(let g of c)g.material.uniforms.tablet.value=1;l.dispose(),u.dispose(),h.geometry.dispose(),h.material.dispose()}}function _2(s){let e=new De,t=new WeakMap,n=[];function i(o,a,c){let l=0;for(let u of s){let h=u.geometry,f=h.index;if(!u.visible||f.count<1500)continue;let d=t.get(h),_=h.attributes.position;if(!d){let S=Math.max(f.count,u.userData.ranges.reduce((v,b)=>v+b[1],0));d={dst:new dt(new Uint16Array(S),1).setUsage(ic),x:new Float32Array(_.count),y:new Float32Array(_.count)},t.set(h,d)}let{dst:g,x:p,y:m}=d,M=f.array,w=g.array,y=_.array,x=e.multiplyMatrices(o,u.matrixWorld).elements;for(let S=0,A=0;S<_.count;S++,A+=3){let v=y[A],b=y[A+1],R=y[A+2];p[S]=(x[0]*v+x[4]*b+x[8]*R+x[12])*a,m[S]=(x[1]*v+x[5]*b+x[9]*R+x[13])*c}let T=0;for(let S=0;S<M.length;S+=3){let A=M[S],v=M[S+1],b=M[S+2],R=p[A],P=m[A],D=p[v],k=m[v],H=p[b],N=m[b];Math.min(R,D,H)>a+2||Math.max(R,D,H)<-a-2||Math.min(P,k,N)>c+2||Math.max(P,k,N)<-c-2||(w[T++]=A,w[T++]=v,w[T++]=b)}T!==f.count&&(l+=(f.count-T)/3,g.clearUpdateRanges(),T&&g.addUpdateRange(0,T),g.needsUpdate=!0,n.push([h,f]),h.setIndex(g),h.setDrawRange(0,T))}return l}function r(){for(let[o,a]of n)o.setIndex(a),o.setDrawRange(0,1/0);n.length=0}return{apply:i,restore:r}}function v2(s,e,t=!1,n=()=>0,i=()=>!1,r=()=>!1){let o=[],a=0,c=!1,l=0,u=0,h=!1,f=!1,d=0,_=!1,g=0,p=0,m=0,M=0,w=!1,y=0,x=0,T=0,S=0,A=0,v=!1,b=0,R=!1,P=0,D=!1,k=()=>performance.now();function H(){!a&&!document.hidden&&!f&&(c||o.length)&&(a=requestAnimationFrame(Y))}function N(){c&&l++,c=!0,H()}function O(){_=!1,g=p=m=M=0,y=S=A=x=0,v=w=R=D=!1,b=P=0}function F(){for(let W of o)s.deleteSync(W.sync);o.length=0,O()}function Y(){if(a=0,document.hidden||f)return;for(;o.length;){let j=o[0],ae=s.clientWaitSync(j.sync,0,0);if(ae===s.TIMEOUT_EXPIRED)break;if(ae===s.WAIT_FAILED){h=!0,F(),c=!0;break}s.deleteSync(j.sync),o.shift();let re=k(),V=re-j.end;if(j.done?.(re),j.visible&&j.reused){let te=re-j.begin,ne=r();m=ne&&te>48?m+1:0,M=ne&&te>88?M+1:0,g=te>155?g+1:0,p=re-j.begin<56?p+1:0,(g>=2||M>=4)&&(_=!0),p>=32&&(_=!1),b=re-j.begin>85?b+1:0,(b>=2||m>=4)&&(R=!0,P=0),P=R&&re-j.begin<25?P+1:0,P>=45&&(P=0,R=!1,D=!0)}if(j.visible&&!j.reused){let te=re-j.begin;te>80&&(w=!0),te<42&&(w=!1),y=te<21?y+1:0,x=re,S=te<27?S+1:0,A=te>44?A+1:0,S>=8&&(v=!0,R=!1),A>=2&&(v=!1)}}let W=t&&o.length===1&&y>=8&&k()-x<50&&o[0].visible&&!o[0].reused&&o[0].epoch===n()&&k()-o[0].begin<19;if(c&&!i()&&(!o.length||W)){W&&(y=0,T++),c=!1;let j=k(),ae=n(),re=e({id:++d,begin:j,combined:l,blocked:u,depth:o.length+1,high:v,costly:w,slow:R,severe:_,admitted:T,recovered:D});if(D=!1,l=u=0,!h){let V=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);V?(s.flush(),o.push({...re,begin:j,epoch:ae,sync:V,end:k(),visible:!0})):h=!0}}else c&&u++;H()}function Q(){O(),a&&cancelAnimationFrame(a),a=0;for(let W of o)W.visible=!1}return document.addEventListener("visibilitychange",()=>document.hidden?Q():N()),s.canvas.addEventListener("webglcontextlost",()=>{f=!0,Q(),o.length=0}),s.canvas.addEventListener("webglcontextrestored",()=>{f=h=!1,O(),N()}),{request:N,info:()=>({busy:!!(c||o.length),severe:_,limit:t?2:1,adaptive:t,admitted:T,costly:w,depth:o.length,seq:d,high:v,failed:h,blocked:u,combined:l})}}var y2=[[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,343,198,215,286],[315,280,341,198,215,286],[315,279,340,198,216,286],[315,278,339,198,216,286],[315,278,339,198,216,286],[314,278,339,198,216,286],[314,277,338,198,216,287],[314,276,337,198,216,286],[314,276,337,198,216,287],[315,277,337,198,216,286],[316,277,338,198,216,286],[317,278,339,198,216,286],[317,279,340,198,216,286],[318,279,340,198,216,286],[318,279,340,198,216,286],[317,278,339,198,215,287],[317,278,339,198,215,287],[318,278,339,198,215,287],[318,278,339,198,215,286],[318,279,340,198,215,286],[318,279,340,198,216,286],[318,280,341,198,216,286],[318,280,342,198,216,286],[318,280,342,198,216,286],[317,280,342,198,216,287],[317,280,342,198,216,286],[317,279,342,198,216,286],[317,279,341,198,216,286],[316,279,341,198,216,287],[315,278,340,199,216,287],[312,279,340,199,216,287],[311,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,217,288],[310,280,340,200,217,288],[310,280,340,200,217,288],[310,280,341,200,217,288],[311,281,341,200,217,288],[311,281,342,200,216,287],[311,281,342,200,216,287],[311,281,342,200,216,287],[312,282,343,200,216,287],[312,282,343,200,216,287],[312,282,343,200,216,287],[312,282,343,199,216,287],[312,282,343,199,216,287],[312,282,343,200,216,287],[313,282,343,200,216,287],[313,282,344,200,216,287],[313,282,344,200,216,287],[313,282,344,199,216,287],[313,283,344,199,216,287],[313,283,344,199,216,287],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,345,200,216,286],[312,283,345,200,216,286],[312,283,345,200,216,286],[312,283,344,200,216,287],[312,283,344,200,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,200,216,287],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,287],[312,283,344,200,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,345,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,345,199,216,287],[312,283,344,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,282,344,199,216,287],[311,282,343,199,216,287],[311,281,343,199,216,287],[311,281,343,199,216,287],[311,281,343,199,216,287],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,283,344,200,216,286],[312,283,345,200,216,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,216,286],[314,283,345,200,216,286],[314,283,345,200,216,286],[314,283,344,200,217,286],[314,283,344,200,217,287],[314,283,344,200,217,287],[314,283,343,200,217,287],[314,283,343,200,217,287],[314,283,343,200,217,287],[314,283,343,200,217,287],[314,282,343,200,216,287],[314,282,343,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,200,216,287],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[314,281,342,199,216,287],[315,279,340,199,216,287],[316,278,339,199,217,287],[316,278,339,199,217,287],[316,278,340,199,217,287],[316,278,340,199,217,288],[316,278,340,199,217,288],[315,278,340,199,217,287],[315,278,340,199,217,287],[315,278,339,199,217,287],[315,277,339,199,217,287],[315,278,339,199,217,287],[315,277,339,199,217,287],[315,277,339,199,217,287],[315,277,339,199,217,287],[316,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,288],[317,278,339,199,217,287],[317,278,339,199,217,287],[316,277,339,199,216,287],[317,277,339,199,216,287],[317,278,339,199,216,287],[317,278,339,198,216,287],[317,278,340,199,216,287],[317,279,341,199,217,287],[317,279,342,199,217,287],[317,279,342,199,217,287],[316,279,342,199,217,288],[316,279,342,199,217,287],[316,279,342,199,217,287],[316,279,341,199,217,287],[316,278,341,199,217,287],[315,278,340,199,217,287],[315,278,339,199,217,287],[315,277,339,199,217,287],[316,277,339,199,217,287],[316,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,288],[316,277,339,199,217,287],[317,277,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,216,287],[317,278,340,199,217,287],[317,279,341,199,217,287],[317,279,342,199,217,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,279,342,198,216,287],[316,279,341,198,216,287],[316,279,341,198,216,287],[316,278,340,198,216,287],[316,278,339,198,216,287],[316,278,339,198,216,287],[317,278,339,198,216,287],[317,279,339,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[318,278,339,198,216,286],[318,279,340,198,216,286],[318,279,340,198,216,287],[318,279,341,198,216,287],[318,280,342,198,216,287],[317,280,342,198,216,287],[317,280,343,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,279,342,198,216,287],[316,279,341,198,216,287],[316,279,341,198,216,287],[316,278,340,198,216,287],[316,278,339,198,216,287],[316,278,339,198,216,287],[317,278,339,198,216,287],[317,279,339,198,216,287],[318,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[318,278,339,198,216,286],[318,279,340,198,216,286],[318,279,340,198,216,287],[318,280,341,198,216,287],[318,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,279,342,198,216,287],[317,279,342,198,216,287],[316,279,341,198,216,287],[316,279,341,198,216,287],[316,278,340,198,216,287],[316,278,339,198,216,287],[316,278,339,198,216,287],[317,278,339,198,216,287],[317,279,339,198,216,287],[317,279,339,198,216,287],[317,279,339,198,216,287],[317,278,339,198,216,287],[316,278,339,198,216,287],[313,279,339,198,216,287],[312,280,339,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,340,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,340,199,216,287],[311,280,340,199,216,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[311,281,342,199,216,287],[311,281,342,199,216,287],[311,282,342,199,216,287],[311,282,342,199,216,287],[311,282,342,199,216,287],[311,282,342,199,216,287],[312,282,342,199,216,287],[312,282,342,199,216,287],[312,282,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,215,287],[312,281,341,199,215,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,215,287],[312,281,342,198,215,287],[312,281,342,198,215,287],[312,282,342,199,216,287],[311,282,343,199,216,287],[311,282,343,199,216,287],[311,282,343,199,216,287],[311,282,344,199,216,287],[310,282,344,199,216,287],[310,282,344,199,216,287],[309,282,345,199,216,287],[308,282,345,199,216,287],[308,282,345,199,216,287],[308,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,215,287],[307,281,345,199,215,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[305,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,215,286],[307,282,345,200,214,286],[307,281,345,201,213,285],[307,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[306,281,343,201,213,285],[306,280,343,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[307,281,343,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,201,213,285],[307,281,345,201,213,285],[307,281,345,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,280,344,201,214,286],[308,278,342,201,214,286],[310,277,341,201,214,286],[310,276,339,201,214,286],[310,275,339,201,214,286],[309,275,339,201,214,286],[309,275,338,201,214,286],[309,275,338,201,214,286],[309,275,338,201,214,286],[310,275,338,201,214,286],[311,276,338,201,214,286],[311,276,339,201,214,286],[311,277,340,201,214,286],[311,277,340,201,214,286],[311,276,339,201,214,286],[311,276,339,201,214,286],[311,276,339,201,214,286],[312,276,339,201,214,286],[312,276,339,201,214,286],[312,276,340,201,214,286],[313,277,340,201,214,286],[313,277,341,201,214,286],[312,277,341,201,214,286],[312,277,342,201,214,286],[311,277,342,201,214,286],[311,277,342,201,214,286],[311,277,342,201,214,286],[311,277,341,201,214,286],[311,277,341,201,214,286],[310,276,340,201,214,286],[310,276,340,201,214,286],[309,276,340,201,214,286],[307,277,340,202,214,286],[306,278,340,202,214,286],[306,278,341,202,214,286],[306,278,341,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,341,202,215,286],[306,279,341,201,216,287],[306,279,342,200,217,287],[306,279,342,200,217,288],[306,279,342,200,217,288],[306,279,342,200,217,288],[306,279,342,200,217,287],[306,279,342,200,217,287],[306,279,342,200,216,287],[306,279,342,200,217,287],[306,279,342,200,217,287],[306,279,342,200,217,288],[306,280,342,200,217,288],[306,280,343,200,217,287],[307,280,343,200,217,287],[307,280,343,200,216,287],[307,280,343,199,216,287],[307,280,343,199,216,287],[307,280,343,199,216,287],[307,280,343,199,216,287],[307,280,343,200,217,287],[307,281,344,200,217,287],[308,281,344,199,217,287],[308,281,344,199,217,287],[308,281,344,199,217,287],[308,281,344,199,217,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,200,216,287],[307,281,344,200,216,287],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,287],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[308,281,344,199,216,287],[308,281,345,199,216,287],[308,281,345,198,215,287],[308,281,345,198,215,287],[308,281,345,198,215,287],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,287],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,281,344,198,215,286],[307,281,344,198,215,286],[307,281,344,198,215,286],[307,281,345,198,215,286],[307,281,345,198,215,286],[307,281,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,281,344,198,215,286],[307,281,343,198,215,286],[307,281,343,198,215,286],[307,281,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,281,343,198,215,287],[308,281,344,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,345,198,215,286],[309,282,345,198,215,286],[309,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,345,198,215,286],[309,281,344,198,215,286],[310,279,342,198,216,286],[311,277,341,198,216,287],[311,276,340,198,216,287],[311,276,339,198,216,286],[311,276,339,198,216,287],[310,276,339,198,216,287],[310,276,338,198,216,287],[310,276,338,198,216,287],[311,276,339,198,216,287],[312,277,339,198,216,287],[312,277,340,198,216,287],[312,278,340,198,216,287],[312,277,340,198,216,286],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,215,287],[313,277,340,198,215,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[314,278,341,198,216,286],[314,278,341,198,216,287],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,277,341,198,216,287],[312,277,341,198,216,286],[311,277,341,198,216,286],[311,277,341,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[312,277,340,198,216,287],[312,277,341,198,216,287],[313,278,341,198,216,287],[313,278,341,198,216,287],[312,278,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,215,287],[312,277,340,198,215,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[314,278,341,198,216,286],[314,278,342,198,216,287],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,277,341,198,216,287],[312,277,341,198,216,286],[311,277,340,198,216,286],[311,277,340,198,216,287],[311,276,340,198,216,287],[311,276,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[313,278,341,198,216,287],[312,278,340,198,216,287],[312,277,340,198,216,286],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,215,287],[313,277,340,198,216,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[314,278,341,198,216,286],[313,278,341,198,216,287],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[310,280,343,198,216,287],[309,281,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,198,216,287],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[310,278,342,198,216,286],[311,277,340,198,216,287],[311,276,340,198,216,286],[311,276,339,198,216,286],[310,276,339,198,216,286],[310,276,339,198,216,287],[309,275,338,198,216,287],[310,275,338,198,216,287],[310,276,338,198,216,287],[311,276,339,198,216,286],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[311,277,340,198,216,287],[311,276,340,198,215,287],[312,277,340,198,216,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[313,277,341,198,216,286],[313,278,341,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[311,277,341,198,216,287],[311,277,341,198,216,286],[311,277,341,198,216,286],[311,277,341,198,216,287],[310,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[312,278,341,198,216,286],[312,278,341,198,216,287],[312,278,341,198,216,287],[312,277,340,198,216,286],[312,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,215,287],[312,277,340,198,215,286],[313,277,340,198,215,286],[313,277,340,198,215,286],[313,278,341,198,216,286],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[311,277,342,198,216,287],[311,277,341,198,216,286],[311,277,341,198,216,286],[311,277,341,198,216,286],[310,277,340,198,216,287],[310,276,340,198,216,287],[310,276,340,198,216,287],[311,277,340,198,216,287],[312,277,340,198,216,286],[312,277,341,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[311,276,340,198,215,287],[312,277,340,198,215,287],[312,277,340,198,215,286],[313,277,340,198,215,286],[313,277,341,198,216,286],[313,278,341,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[311,277,341,198,216,287],[311,277,341,198,216,286],[311,277,341,198,216,286],[310,277,341,198,216,287],[310,276,340,198,216,287],[310,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,286],[312,277,341,198,216,287],[312,277,341,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[311,276,340,198,215,287],[312,277,340,198,216,286],[312,277,340,198,215,286],[313,277,340,198,215,286],[313,277,341,198,216,286],[313,278,341,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[308,279,342,198,216,287],[307,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[307,280,343,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[308,281,344,199,216,286],[308,281,344,199,215,286],[308,281,344,199,215,286],[309,281,344,199,215,286],[309,281,344,199,215,286],[309,281,344,199,215,286],[309,282,344,199,215,286],[309,282,344,199,215,286],[310,282,344,199,215,286],[310,282,344,199,215,286],[310,282,344,198,215,286],[310,282,344,198,215,286],[310,282,344,198,215,286],[311,282,344,198,215,286],[311,282,344,198,215,286],[311,282,344,198,215,286],[311,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286]];var{sin:ci,cos:as,PI:cc,max:Eh,min:U8,abs:N8,sqrt:x2}=Math,b2=2*cc,Rh=(s,e,t)=>s.map((n,i)=>n+(e[i]-n)*t),Ch=(s,e)=>s.map((t,n)=>t+e[n]),Ph=[1,4,7,10,13,16,19,22,25];function bo(s,e,t,n){let r=e===0?[.27,.05,.22,.71,t,.72,.3,.095,.27]:e===1?[.45,.64,.52,.24,n,.38,.72,.64,.45]:[.34,.42,.7,.6,.34,.18,.36,.53,.34],o=((s-1)%24+24)%24/3,a=Math.floor(o),c=o-a,l=h=>r[(h+8)%8],u=h=>(l(h+1)-l(h))*(l(h)-l(h-1))>0?(l(h+1)-l(h-1))*.5:0;return l(a)+(l(a+1)-l(a))*c*c*(3-2*c)+c*(1-c)*((1-c)*u(a)-c*u(a+1))}function M2(s=13,e=.89,t=.21,n=0){let i=[],r=[],o=[],a={},c=[],l="";function u(W,j,ae,re){r.push([W,j,ae]),o.push(re),c.push(l)}let h=16218674,f=16750913,d=16773073,_=11814436,g=4663354,p=2365747,m=8861736;function M(W,j,ae=10){let re=i.length;for(let V=0;V<W.length;V++){let[te,ne,he,Ee,Pe]=W[V],nt=W[Eh(0,V-1)],He=W[U8(W.length-1,V+1)],I=He[0]-nt[0],J=He[1]-nt[1],le=Math.hypot(I,J)||1;for(let ye=0;ye<ae;ye++){let ee=ye*b2/ae,we=as(ee)*Ee;if(i.push([te-we*J/le,ne+we*I/le,he+Pe*ci(ee)]),V>0){let de=re+ae*(V-1)+ye,Fe=re+ae*(V-1)+(ye+1)%ae,it=typeof j=="number"?j:j(V-1,as(ee+cc/ae),ci(ee+cc/ae));u(de,Fe,Fe+ae,it),u(de,Fe+ae,de+ae,it)}}}for(let[V,te]of[[re,0],[re+ae*(W.length-1),W.length-2]])for(let ne=1;ne<ae-1;ne++)u(V,V+ne,V+ne+1,typeof j=="number"?j:j(te,0,0))}function w(W,j,ae,re,V,te=10){M([-.99,-.75,-.38,0,.38,.75,.99].map(ne=>[W[0]+ne*j,W[1],W[2],x2(1-ne*ne)*ae,x2(1-ne*ne)*re]),V,te)}let y=W=>bo(s,W,e,t),x=y(0),T=y(1),S=y(2),A=b2*(s-1)/24,v=42+x*40,b=(S-.43)*.67,R=(W,j,ae=0)=>[W*as(b)-j*ci(b),v+W*ci(b)+j*as(b),ae],P=(W,j,ae,re)=>[...R(W,j),ae,re],D=R(-24,0),k=R(23,1);a.root=R(0,0),a.hip=D,a.chest=k,l="Spine",M([P(-45,2,2,3),P(-40,1,11,11),P(-29,.2,16,15),P(-14,-.4,15,13),P(5,1,14,12),P(23,2,19,16),P(34,5,16,13),P(40,8,7,5)],(W,j)=>j<-.65?d:j>.54?f:h,12),l="Brush";let H=[];for(let W=0;W<=12;W++){let j=W/12,ae=bo(s-j*4.4,1,e,t),re=[D[0]-10-92*j,D[1]+4+(ae-.39)*j*55+14*ci(j*cc)+8*j*ci(cc*2*j-A+.5)+13*j*j,6*j*as(A-2*j)],V=[6,9,12,15,17,18,18.3,17,15,12,9,5,.3][W];H.push([...re,V,.81*V]),(W===5||W===11)&&(a[W===5?"brush":"tip"]=re)}M(H,(W,j,ae)=>W>=(N8(ae)>.8?8:9)?d:j<-.46?f:j>.6?14308649:h,12);for(let W of[-1,1]){let j=W<0;for(let ae of[!1,!0]){l=(ae?"Fore":"Hind")+(j?".R":".L");let V=A+(ae?-.34:.41)+(j?.43:-.43),te=R(ae?24:-25,0,W*9),ne=-as(V),he=Eh(0,(x-.24)/.76),Pe=(ae?1:-1)*ne*(ae?26:23)+(ae?6:-4)+(ae?n*he:0),nt=4+Eh(0,v+(ae?22:-22)*ci(b)-48)+11*Eh(0,ci(V*(ae?1:-1)))*he+he*(ae?8:4),He=[te[0]+Pe,nt,W*11],I=ae?-1:1,J=Ch(Rh(te,He,.43),[I*(ae?8:14)*(1-.47*he),3,0]),le=Ch(Rh(J,He,.63),[ae?-3:-9,1,0]),ye=(ee,we)=>[...ee,we,we*.87];M([ye(te,ae?8.7:11.5),ye(Rh(te,J,.55),ae?7.4:10),ye(J,ae?6:7),ye(Rh(J,le,.54),5),ye(le,4),ye(He,3.8)],(ee,we)=>ee>=3?g:ee===2?m:j?_:h,9),w(Ch(He,[2.8,.4,0]),7,4.35,4.6,g,8),j||(a[ae?"wrist":"hock"]=J,a[ae?"fore":"hind"]=He)}}l="Ruff",M([P(22,0,15,14),P(32,9,18,17),P(39,20,16,14),P(43,26,10,9)],(W,j)=>j<.3?d:f,12),l="Head";let N=.12+.115*ci(A-.55),O=.015+b*.33+.051*as(A),F=R(46,23);function Y(W,j,ae=0){let re=W*as(O)-j*ci(O);return Ch(F,[re*as(N)-ae*ci(N),W*ci(O)+j*as(O),re*ci(N)+ae*as(N)])}a.head=R(35,14);function Q(W,j,ae,re){return[...Y(W,j),ae,re]}M([Q(-21,2,4,3),Q(-17,2,13,13),Q(-8,2,19,19),Q(2,2,20,21),Q(11,1,16,18),Q(17,-1,11,11),Q(19,-3,6,6)],(W,j)=>j<-.45?d:j>.64?f:h,14);for(let W of[-1,1]){l="Ear"+(W<0?".R":".L");let j=2.3*ci(A+.7*W),ae=Y(-16,9,12*W),re=Y(5,13,12*W),V=Y(-3,12,20*W),te=Y(-9+j,37,18*W);M([[...ae,3,3],[...Y(-6,13,11*W),10,8],[...Y(-6+j*.45,24,15*W),7.3,5],[...Y(-8+j*.86,33,17*W),3,2],[...te,.55,.55]],(he,Ee)=>he>=2?g:h,9);let ne=i.length;i.push(Y(5,15,9*W),Y(3,16,20*W),Y(-5+j*.85,32,17*W),Y(2,21,15*W)),u(ne,ne+1,ne+3,16759701),u(ne+1,ne+2,ne+3,13456965),u(ne+2,ne,ne+3,16750978),l="Cheeks",M([[...Y(-20,-2,21*W),.4,.4],[...Y(-8,-7,15*W),6,5],[...Y(3,-9,14*W),6.2,6],[...Y(14,-7,9*W),4,4]],d,9),l="Eyes",w(Y(12.5,4,15.3*W),4.1,5.4,4.2,p,10),w(Y(14.5,5.5,18.3*W),1.45,1.6,1.45,16776437,7),M([[...Y(7,11,15*W),.55,.55],[...Y(11,10.5,14*W),1.15,1.4],[...Y(14,9,12*W),.4,.45]],m,6)}return l="Muzzle",M([Q(7,-7,9,14),Q(15,-7,8,12),Q(24,-6,5.2,8),Q(28,-5,3.6,5.7)],(W,j)=>j>.64?h:d,12),w(Y(28.3,-3),4.3,3.9,5.8,p),w(Y(30.6,-1.4,2.1),1.35,.86,1.6,11908816,7),{vertices:i,faces:r,names:c,colors:o,controls:a,height:x,arc:T}}var w2=s=>Math.max(0,Math.min(1,s)),F8=s=>s*s*(3-2*s),Tr=(s,e,t)=>F8(w2((s-e)/(t-e))),Mo=(s,e,t,n,i)=>Tr(s,e,t)-Tr(s,n,i),S2=[["root",0],["lift",0],["select",0],["height",1],["key",1],["scrub",1],["key",1],["jump",1],["orbit",0],["tail",0],["key",1],["tangent",1],["root",0],["reach",0],["scrub",0],["jump",0]],O8=[[151,180,13],[420,536,7],[861,892,13],[1117,1191,13],[1288,1386,13]];function T2(s,e){s=(s%1440+1440)%1440;let{clicks:t,keys:n,samples:i}=e,r=i[Math.round(s)];function o(y){let[x,T]=t[y];if(s<=x)return 0;if(s>=T)return 1;let S=i[x],A=i[T],v=A[0]-S[0],b=A[1]-S[1];return w2(((r[0]-S[0])*v+(r[1]-S[1])*b)/(v*v+b*b))}let a=t.findLastIndex(([y])=>y<=s),c=Mo(s,181,189,390,400)+Mo(s,797,807,827,838)+Mo(s,902,913,974,984),l=Mo(s,184,199,393,411)+Mo(s,800,819,831,851)+Mo(s,906,926,977,997),u=n.reduce((y,x)=>y+([302,757,1037].includes(x)?Mo(s,x-13,x-4,x+1,x+10):0),0),h=O8.find(([y,x])=>s>=y&&s<x),f=13;s>=180&&(f=18-Math.round(5*Tr(s,190,207))),s>=302&&(f=Math.round(13-6*o(5))),s>=536&&(f=3),s>=562&&(f=3+Math.round(10*o(8))),s>=892&&(f=20),s>=902&&(f=20-Math.round(7*Tr(s,902,931))),s>=1191&&(f=15-Math.round(2*o(14))),s>=1386&&(f=15-Math.round(2*Tr(s,1395,1426))),h&&(f=(h[2]-1+Math.floor(s-h[0]))%24+1);let d=Tr(s,1398,1440),_=.76+(.095*o(1)+.105*o(3)-.075*o(11))*(1-d),g=.235+.12*(o(9)-d),p=8*(o(13)-d),m=.38+.25*(o(8)-d)+.036*Math.sin(Math.PI*2*s/1440),M=n.findLast(y=>s>=y&&s<y+10);return{f:s,frame:f,index:a,rise:_,tail:g,reach:p,orbit:m,play:!!h,focus:c,turn:l,glance:u,mouse:r,shortcut:M===void 0?"":M===302?"I":M===757?"R":M===1037?"G":"Space",pressed:r[3]>.3,bone:s>=734&&s<1006?"Tail":s>=1006&&s<1257?"Foot.L":"Root",axis:s>=733&&s<902?1:0}}var{cos:A2,sin:E2,PI:B8,floor:R2,ceil:C2,min:Da,max:ka,round:LA}=Math,P2=2*B8,$s="#1b1c2a",Ih="#252638",Ua="#333448",Lh="#4b4d63",pn="#eaeaf6",sn="#b7bed6",ls="#6fc5ff",Bi="#ffb555",Ar="#ffd979",Na="#ff7188",wi="#55edd2",z8="#b795ff",uc=[wi,Na,ls],As=720,I2=496;function L2(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function V8(s){let e=560*s,t=320*s,n=L2(e,t),i=n.getContext("2d"),r=i.createImageData(e,t),o=r.data,a=new Float32Array(e*t),c="",l;return function(h){let f=[h.frame,h.rise,h.tail,h.reach,Math.round(h.orbit*100)].join();if(f===c)return[n,l];c=f;let d=M2(h.frame,h.rise,h.tail,h.reach),_=h.orbit,g=A2(_),p=E2(_),m=-.135,M=A2(m),w=E2(m),y=1.9;function x([S,A,v]){let b=g*S-p*v,R=p*S+g*v;return[313+b*y,286-(A*M+R*w)*y,(R*M-A*w)*y]}l=Object.fromEntries(Object.entries(d.controls).map(([S,A])=>[S,x(A)])),a.fill(-1e8),o.fill(0);let T=d.vertices.map(S=>x(S).map(A=>A*s));for(let S=0;S<d.faces.length;S++){let A=d.faces[S],v=T[A[0]],b=T[A[1]],R=T[A[2]],P=d.colors[S],D=b[0]-v[0],k=b[1]-v[1],H=b[2]-v[2],N=R[0]-v[0],O=R[1]-v[1],F=R[2]-v[2],Y=D*O-k*N;if(Math.abs(Y)<.01)continue;let Q=ka(0,C2(Da(v[0],b[0],R[0]))),W=Da(e-1,R2(ka(v[0],b[0],R[0]))),j=ka(0,C2(Da(v[1],b[1],R[1]))),ae=Da(t-1,R2(ka(v[1],b[1],R[1]))),re=(k*F-H*O)/Y,V=(H*N-D*F)/Y,te=1/Math.sqrt(1+re*re+V*V);re*=te,V*=te;let ne=Da(1,ka(0,.35-.79*V+.34*te+.35*re)),he=ka(0,(-V-re)*.58)*(1-te),Ee=(v[2]+b[2]+R[2])/3<-20*s&&d.names[S].endsWith(".R")?.72:1,Pe=(P>>16)*(.77+.3*ne)*Ee+34*he,nt=(P>>8&255)*(.61+.45*ne)*Ee+29*he,He=(P&255)*(.8+.24*ne)+9*(1-ne)+24*he;for(let I=j;I<=ae;I++){let J=e*I+Q,le=I-v[1];for(let ye=Q;ye<=W;ye++,J++){let ee=ye-v[0],we=(ee*O-le*N)/Y,de=(le*D-ee*k)/Y;if(we<-1e-5||de<-1e-5||we+de>1.00001)continue;let Fe=v[2]+we*H+de*F;if(Fe<=a[J])continue;a[J]=Fe;let it=J*4;o[it]=Pe,o[it+1]=nt,o[it+2]=He,o[it+3]=255}}}for(let S=1;S<t-1;S++)for(let A=1,v=e*S+1;A<e-1;A++,v++){if(a[v]<-1e7)continue;Da(a[v-1],a[v+1],a[v-e],a[v+e])<-1e7&&(o[v*4]*=.83,o[v*4+1]*=.79,o[v*4+2]*=.84)}return i.putImageData(r,0,0),[n,l]}}function D2(s=1){let e=L2(2*As*s,I2*s),t=e.getContext("2d",{alpha:!1}),n=V8(s);t.scale(s,s);let i=(p,m,M,w,y,x=0)=>{if(t.fillStyle=y,!x){t.fillRect(p,m,M,w);return}t.beginPath(),t.roundRect(p,m,M,w,x),t.fill()},r=(p,m,M,w)=>{t.fillStyle=w,t.beginPath(),t.arc(p,m,M,0,P2),t.fill()},o=(p,m,M,w,y,x=2,T=!1,S=0)=>{t.beginPath(),t.ellipse(p,m,M,w,S,0,P2),T?(t.fillStyle=y,t.fill()):(t.strokeStyle=y,t.lineWidth=x,t.stroke())};function a(p,m,M=1.5,w=!1){t.beginPath(),t.moveTo(p[0],p[1]);for(let y=2;y<p.length;y+=2)t.lineTo(p[y],p[y+1]);t.lineJoin="round",t.lineCap="round",w?(t.closePath(),t.fillStyle=m,t.fill()):(t.strokeStyle=m,t.lineWidth=M,t.stroke())}let c=(p,m,M,w)=>a([p,m-M,p+M,m,p,m+M,p-M,m],w,1,!0),l=(p,m,M,w=pn,y=14,x=!1)=>{t.font=(x?"bold ":"")+y+"px Arial, sans-serif",t.fillStyle=w,t.fillText(M,p,m)};function u(p,m){i(0,0,As,I2,$s),r(18,14,9,"#ff9348"),r(19,14,5,$s),r(19,14,3,ls),a([5,12,16,6,11,3],Bi,3),l(35,19,"Blender",pn,15,!0),l(106,19,"Fox  /  Leap.blend",sn),l(310,19,"Layout",sn,13),i(372,3,93,26,Ua,5),l(383,20,"Animation",pn,14,!0),i(379,26,78,2,Bi),l(478,19,"Rendering",sn,13),l(567,19,"Compositing",sn,13);for(let M=0;M<3;M++)r(674+15*M,14,4,[wi,Ar,Na][M]);if(i(0,29,As,27,Ua),i(9,34,17,17,Lh,3),a([12,48,16,41,20,45,24,37],m?wi:Bi,2),l(34,48,p,pn,14,!0),l(165,48,"View     Select     "+(m?"Marker     Channel     Key":"Pose"),sn),m)l(565,48,"F-Curve     Keyframes",sn,13);else for(let M=0;M<4;M++){let w=460+M*23;r(w,42,8,M===2?ls:Lh),o(w,42,5,5,M===2?$s:pn,1.3)}}function h(p,m,M,w=!1){let y=m,x=706-y,T=A=>y+(A-1)*x/24;i(0,M,As,469-M,Ih),i(0,M,As,24,Ua),l(12,M+17,w?"Timeline":"Dope Sheet",pn,14,!0),w||l(182,M+17,"Summary",sn,13);for(let A of Ph)if(i(T(A),M+25,1,443-M,Lh),l(T(A)-3,M+40,String(A),sn,12),w)c(T(A),M+52,4,A===13?Bi:pn);else for(let v=0;v<2;v++)c(T(A),M+54+v*20,A===13?5.8:4.2,A===13?Bi:v===0?pn:z8);w||(l(15,M+58,"Armature",Bi,13),l(24,M+78,p.bone,wi,13));let S=T(p.frame);i(S-1.3,M+23,2.6,466-M,ls),i(S-12,M+23,24,21,"#397abd",4),l(S-(p.frame<10?4:8),M+38,p.frame,"#fff",14,!0),i(0,470,As,26,Ua),l(13,488,"24 fps",pn,14,!0),l(83,488,"Start   1     End   24",sn,14),p.play?(i(342,476,5,14,wi),i(351,476,5,14,wi)):a([343,476,343,490,356,483],pn,1,!0);for(let A of[-1,1]){let v=350+A*27;a([v-A*6,477,v-A*6,489,v+A*3,483],sn,1,!0),i(v+A*5,477,2,12,sn)}l(474,488,p.play?"Playback":"Frame  "+String(p.frame).padStart(2,"0"),p.play?wi:ls,14,!0),l(613,488,"Fox  \xB7  Leap",sn,14)}function f(p){u("Pose Mode",!1);let m=t.createLinearGradient(0,56,0,380);m.addColorStop(0,"#38394e"),m.addColorStop(.7,"#525572"),m.addColorStop(1,"#474961"),i(0,56,558,322,m),t.save(),t.beginPath(),t.rect(0,56,558,322),t.clip();for(let T=-21;T<22;T++){let S=314+T*34,A=340+T*10;a([S-420,256,S+420,424],T===0?"#b95f72":"#676983",T===0?1.8:1),a([50,A+58,570,A-56],T===0?"#6da597":"#676983",T===0?1.8:1)}let[M,w]=n(p);if(o(298,341,132-bo(p.frame,0,p.rise,p.tail)*44,10,"#19152e63",1,!0,-.036),t.drawImage(M,0,56,560,320),!p.play){let T=(S,A)=>{let v=w[S],b=w[A];a([v[0],56+v[1],b[0],56+b[1]],"#e4fff5ae",1.55)};T("tip","brush"),T("brush","hip"),T("hip","root"),T("root","chest"),T("chest","head"),T("chest","wrist"),T("wrist","fore"),T("hip","hock"),T("hock","hind");for(let[S,[A,v]]of Object.entries(w)){let b=S==="root"||S==="tip"||S==="fore",R=S==={Root:"root",Tail:"tip","Foot.L":"fore"}[p.bone],P=R?Ar:wi;o(A,v+56,b?15:6,b?9:6,"#162b41ba",4),o(A,v+56,b?15:6,b?9:6,P,2.25),R&&(a([A,v+60,A,v+19],ls,3),a([A-5,v+22,A+5,v+22,A,v+12],ls,1,!0),a([A,v+56,A+36,v+56],Na,3),a([A+31,v+51,A+31,v+61,A+41,v+56],Na,1,!0))}o(308,341,86,17,wi,2)}t.restore(),l(46,78,"User Perspective","#f5effd",13,!0),l(46,96,"("+p.frame+")  Fox Rig   /   "+p.bone,p.play?sn:Ar,13);for(let T=0;T<6;T++){let S=66+T*32;i(5,S,30,30,T===1?"#4874b5":Ih,4),T===0?a([13,S+6,25,S+18,18,S+18,15,S+24,13,S+6],pn):T===1||T===4?(a([20,S+6,20,S+24],ls,2),a([11,S+15,28,S+15],Na,2),c(20,S+15,4,pn)):(o(20,S+15,8,8,T===2?wi:pn,1.7),r(20,S+15,2,pn))}a([518,94,518,72],ls,2),a([495,104,518,94,538,101],wi,2);for(let[T,S,A,v]of[[518,72,ls,"Z"],[495,104,wi,"Y"],[538,101,Na,"X"]])r(T,S,8,A),l(T-4,S+4,v,$s,11,!0);i(560,29,160,349,Ih),i(560,29,160,27,Ua),l(572,48,"Outliner",pn,14,!0),["Collection","Fox Rig","Body","Tail","Controls","Camera"].forEach((T,S)=>{let A=S<2?566:578,v=74+S*22;S===1&&i(561,v-16,158,22,"#425f90"),c(A+6,v-4,5,S<2?Bi:wi),l(A+18,v,T,S===1?Ar:pn,13),o(704,v-5,6,3,sn,1),r(704,v-5,1.7,sn)}),i(561,203,159,27,Ua),l(571,222,"Transform",pn,14,!0),l(571,251,p.bone,Bi,14,!0);let x=[p.reach*.018,.01,bo(p.frame,0,p.rise,p.tail)];for(let T=0;T<3;T++){let S=261+26*T;i(569,S,140,23,Lh,4),l(579,S+16,"XYZ"[T],uc[[1,0,2][T]],14,!0),l(616,S+16,x[T].toFixed(3)+" m",pn,13)}return l(574,362,"Local    /    XYZ",sn,13),h(p,118,378),w}function d(p){u("Graph Editor",!0),i(0,56,152,353,Ih),i(152,56,568,353,"#303245");let m=x=>169+(x-1)*22,M=x=>382-284*x;for(let x=0;x<=24;x++)i(m(x+1),56,1,350,x%3===0?"#555770":"#393b51");for(let x=0;x<17;x++)i(152,78+x*19,568,1,x%4===0?"#54566d":"#3e4056");i(152,382,568,1,"#a55d71");for(let x of Ph)l(m(x)-5,73,x,sn,12);["Fox Rig","Action","Root  /  Z","Tail  /  X","Chest  /  Y"].forEach((x,T)=>{let S=83+29*T,A=T-2===p.axis;A&&i(0,S-20,152,28,"#405276"),T<2?c(T===0?11:21,S-5,5,Bi):r(23,S-5,5,uc[T-2]),l(T===0?22:34,S,x,T<2?Ar:A?"#fff":sn,14,A),o(136,S-5,5,3,sn,1.2)}),l(14,290,"Selected key",sn,13),l(14,318,"Frame   13",pn,15,!0),l(14,344,(p.axis?p.tail:p.rise).toFixed(3),uc[p.axis],18,!0),l(14,379,"B\xE9zier",sn,14);for(let x of[2,1,0]){let T=uc[x],S=b=>bo(b,x,p.rise,p.tail),A=x===p.axis,v=[];for(let b=0;b<=240;b++){let R=b/10+1;v.push(m(R),M(S(R)))}a(v,$s,A?6:4),a(v,T,A?3.9:2.9);for(let b of Ph){let R=m(b),P=M(S(b));if(A&&b===13&&!p.play){a([R-42,P,R+42,P],Bi,2);for(let D of[-42,42])r(R+D,P,5,$s),r(R+D,P,3.8,Bi)}c(R,P,A?7:5,$s),c(R,P,A?5.4:3.6,b===13&&A?Ar:T)}}let y=m(p.frame);i(y-1.6,56,3.2,351,ls),i(y-13,56,26,22,"#367bc0",4),l(y-(p.frame<10?4:8),72,p.frame,"#fff",15,!0);for(let x=0;x<3;x++){let T=M(bo(p.frame,x,p.rise,p.tail));r(y,T,6,$s),r(y,T,4.2,uc[x])}h(p,169,407,!0)}function _(p,m,M){let w=N=>{let[O,F]=S2[N],[Y,Q]=M[O==="tail"?"tip":O==="reach"?"fore":"root"],W=Y,j=Q+56;return F&&(W=As+433,j=382-284*(p.axis?p.tail:p.rise)),O==="scrub"&&(W=F?As+169+22*(p.frame-1):118+24.5*(p.frame-1),j=F?437:410),O==="jump"&&(W=F?As+301:412,j=F?438:410),O==="orbit"&&(W=320+180*(p.orbit-.38),j=228),[W,j]},y=p.index,x=(y+1)%16,T=w(y<0?15:y),S=w(x),A=y<0?m.clicks[15][1]-1440:m.clicks[y][1],v=x===0?y===15?1440+m.clicks[0][0]:m.clicks[0][0]:m.clicks[x][0],b=m.samples[v%1440],R=m.samples[(A+1440)%1440],P=Tr(p.f,A,v),D=p.mouse,k=N=>p.f<=A?0:(D[N]-(R[N]+(b[N]-R[N])*P))*1.2;return T.map((N,O)=>N+(S[O]-N)*P+k(O))}function g(p,m){let M=T2(p,m),w=f(M);t.save(),t.translate(As,0),d(M),t.restore();let[y,x]=_(M,m,w);M.shortcut&&(i(46,325,86,35,"#17192ae8",7),l(58,349,M.shortcut,Ar,19,!0)),M.pressed&&o(y,x,15,15,Bi,3);let T=[y,x,y+2,x+24,y+8,x+18,y+14,x+28,y+19,x+25,y+13,x+15,y+22,x+14,y,x];return a(T,$s,4),a(T,M.pressed?Ar:"#fff",1,!0),M}return{canvas:e,paint:g}}var Fa,Dh,k2=s=>s*s*(3-2*s),Fd=new Float32Array(4);function U2(s){Fa=JSON.parse(new TextDecoder().decode(s)),Dh=Fa.samples.length-1}function H8(s){let e=Math.min(Dh,Math.max(0,s*Dh)),t=Math.min(Dh-1,Math.floor(e)),n=Fa.samples[t],i=Fa.samples[t+1],r=e-t,[o,a,c,l,u,h]=n.map((f,d)=>f+(i[d]-f)*r);return{x:o,z:a,yaw:c,click:l,key:u,left:h,speed:Math.min(1,Math.hypot(i[0]-n[0],i[1]-n[1])*1.15)}}function wo(s,e,t,n){let i=n===0?Math.floor(t*120)/120:n===1?k2(t):n===2?t*.9+.1*k2(t):t,r=H8(i);s.userData.seconds=i*60,s.userData.pointer=r,s.userData.stroke=r.speed,s.userData.left=1-r.left,s.userData.flex(i)}var G8=["Props","Floor","Desk","Wool","Wall","Wood","Cloth","Skin","Hair","Outside"],W8=`
 uniform float part;
 varying vec2 displayUV;
 void main(){
  vec3 p=position*270.;
  float a=part==68.?0.198967535:0.174532925;
  displayUV=vec2(p.x/191.+.5,((p.y-86.)*cos(a)-p.z*sin(a)+64.)/132.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,X8=`
 uniform sampler2D monitors;
 uniform float part,hovered;
 uniform vec4 climate,switches;
 varying vec2 displayUV;
 void main(){
  vec2 uv=clamp(displayUV,vec2(.002,.003),vec2(.998,.997));
  vec3 col=texture2D(monitors,vec2((uv.x+(part>65.?1.:0.))*.5,uv.y)).rgb;
  float sheen=smoothstep(.78,1.3,uv.y+.42*uv.x);
  float night=max(climate.z,1.-switches.x);
  vec3 glass=mix(vec3(.053,.028,.043),vec3(.024,.033,.074),night);
  col=col*(.938-.025*night)+glass*(.77+.52*sheen)+vec3(.021,.055,.08)*hovered;
  gl_FragColor=vec4(col,1.);
 }`,q8=`
 uniform float part;
 ${f2}
 attribute vec4 _bake;
 varying vec3 vP,vN,vColor,vLocal;
 varying vec2 vB;
 void main(){
   vec3 live=perform(position*270.,part,gl_VertexID)/270.;
   vP=(modelMatrix*vec4(live,1.)).xyz*270.;
   vLocal=position*270.;
   vN=normalize(mat3(modelMatrix)*normal);
   vColor=color.rgb;
   vB=_bake.rg;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(live,1.);
 }`,kh=`uniform float restHand;
 vec3 tabletPass(vec3 p,vec3 vLocal,vec3 lit){
    vec3 loc=(nibSpace*vec4(p/270.,1.)).xyz*270.;
    vec2 r=loc.xz;
    float mouse=.26*bell(r,vec2(2.,0.),vec2(19.,11.))+.56*(1.-smoothstep(.77,1.14,length(r/vec2(21.,11.))));
    float wrist=.28*bell(r,vec2(26.,0.),vec2(23.,15.));
    float l=restHand*(.34*bell(p.xz,vec2(526.,610.),vec2(27.,22.))+.31*bell(p.xz,vec2(510.,607.),vec2(11.,13.)));
    float finger=bell(r,vec2(-9.,1.),vec2(10.,13.));
    float reach=bell(r,vec2(32.,-2.),vec2(33.,14.));
    float tip=restHand*bell(p.xz,vec2(506.,595.),vec2(17.,30.));
    float shadow=min(.83,mouse+wrist+l+.15*finger+.18*tip+.14*reach);
    return lit*(1.-vec3(.95,1.,.84)*shadow);
 }`,Y8=`
 uniform float baking,pluckAge;
 uniform vec4 climate;
 ${lc}
 varying vec3 vP,vN,vColor,vLocal;
 varying vec2 vB;
 uniform mat4 nibSpace;

 uniform float lift,tablet,stroke;
 uniform vec4 switches;
 uniform float kind,hovered,mode,channel,part;
 uniform vec3 emission;
 uniform sampler2D floorAO,deskAO,rugAO,illum;
 float sat(float a){return clamp(a,0.,1.);}
 float glow(vec3 a,float r){a/=r;return 1./(1.+dot(a,a));}
 float halo(vec2 v){return 1./(1.+dot(v,v));}
 float grain(vec2 x){vec3 p=fract(vec3(x.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
 ${kh}
 // Coordinates of each receiver match src/bake30.cpp, independent of screen size.
 vec4 lightTile(vec2 origin,vec2 span,vec2 uv){
  return texture2D(illum,(origin+clamp(uv*span,vec2(.65),span-.65))/1024.);
 }
 float dryLine(float u,float r,float w){
  float f=.5*fwidth(u)+.04;
  return (1.-smoothstep(w,w+f,abs(u-r)))*(1.-smoothstep(1.,4.5,f));
 }
 // Long brush strokes turn around knots. Pigment is anchored to the board.
 vec3 walnut(vec3 col,vec2 st,float facingTop){
  vec2 p=st;
  float course=floor((p.y+15.)/55.);
  float off=grain(vec2(course,17.));
  vec2 knot=vec2(mod(p.x+off*392.,421.)-210.,mod(p.y+15.,55.)-27.);
  float swell=exp(-dot(knot/vec2(57.,10.),knot/vec2(57.,10.)));
  p.y+=knot.y*swell*1.7+1.6*sin(.026*p.x+off*3.)+.66*sin(.039*p.x+.063*p.y);
  float wave=p.y+.74*sin(.71*p.y+.008*p.x)+.046*p.x;
  float value=.5+.5*cos(wave*.52);
  float split=abs(fract(wave*.073)-.5)*13.7;
  float g=(1.-smoothstep(.15,.83,split))*(.5+.5*sin(p.x*.052+course*13.));
  float broad=sin(p.y*.19+p.x*.004+off*2.);
  float ring=length(knot/vec2(1.78,1.));
  float whorl=(dryLine(ring,3.8,.47)+.56*dryLine(ring,6.,.4))*(.55+.45*sin(.67*knot.x));
  float band=smoothstep(.15,.9,value)*.034+.016*broad;
  float fine=1.-smoothstep(2.,5.,fwidth(st.y));
  vec3 stroke=vec3(.99,.52,.245)*band-(g*.062+whorl*.115)*vec3(.89,.59,.32);
  return col+facingTop*(fine*stroke+vec3(.024,.012,.008)*broad);
 }

 float pool(vec2 p,vec2 c,vec2 halfSize){
   vec2 q=(p-c)/halfSize;return 1.-smoothstep(.52,1.08,dot(q,q));
 }
 vec3 landscape(vec3 p,float day,float wet){
   float dawn=climate.x,clear=climate.y,midnight=climate.z,snow=climate.w;
   float cloud=wet+snow;
   float skyDay=dawn+clear;
   float visible=clamp(day-dawn*.94-clear-wet*.28-snow*.14,0.,1.);
   float h=smoothstep(294.,499.,p.y);
   vec3 tint;
   vec2 coords=vLocal.xy;
   if(part==21.){
    // The sky is optically distant. Project its disc through the real glazing.
    vec3 dir=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
    vec2 shift=vec2(dir.x+dir.z,1.414214*dir.y)/max(.26,dir.z-dir.x);
    vec2 pane=coords-shift*vLocal.z;
    vec2 sunPos=vec2(-133.,112.)+vec2(212.,-3.)*dawn+vec2(210.,73.)*clear+vec2(225.,4.)*midnight;
    vec2 delta=(pane-sunPos)*vec2(.796,1.);
    float d=length(delta);
    tint=mix(mix(vec3(.875,.425,.505),vec3(.225,.216,.525),h),
             mix(vec3(1.,.823,.485),vec3(.93,.456,.566),h),day);
    float alt=smoothstep(-56.,151.,pane.y);
    vec3 blushing=mix(vec3(1.,.665,.506),vec3(.485,.798,.882),alt);
    blushing+=vec3(.13,.135,.118)*exp(-pow(abs((pane.y-48.)/47.),2.));
    vec3 daylight=mix(vec3(.941,.96,.91),vec3(.157,.661,.882),alt);
    vec3 dark=mix(vec3(.296,.253,.57),vec3(.022,.056,.21),alt);
    vec3 mist=mix(vec3(.753,.787,.81),vec3(.272,.404,.527),alt);
    vec3 arctic=mix(vec3(.863,.89,.977),vec3(.38,.484,.694),alt);
    tint=tint*(1.-dawn-clear-midnight-wet-snow)+dawn*blushing+clear*daylight+midnight*dark+wet*mist+snow*arctic;
    // Keep the sun in the upper pane. The wash and broken high cloud
    // strokes belong to the same distant plane at every orbit angle.
    float amber=max(0.,1.-skyDay-midnight-cloud);
    float blueHour=(1.-day)*amber;
    float altitude=smoothstep(8.,171.,pane.y);
    vec3 last=mix(vec3(1.,.765,.472),vec3(.785,.339,.529),altitude);
    last+=vec3(.084,.090,.026)*halo(vec2((pane.x+111.)/197.,(pane.y-66.)/38.));
    vec3 blue=mix(vec3(.836,.408,.476),vec3(.105,.142,.402),smoothstep(-2.,158.,pane.y));
    blue+=vec3(.085,.044,.187)*halo(vec2(pane.x/305.,(pane.y-88.)/37.));
    tint=mix(tint,mix(blue,last,day),amber);
    float line=pane.y+.033*pane.x+.92*sin(.079*pane.x);
    float daub=.5+.5*sin(pane.x*.031+1.6*sin(.08*line));
    float high=dryLine(line,120.,1.4)+dryLine(line,116.,.35)+.58*dryLine(line,83.,2.1);
    float low=dryLine(line,48.,2.2)+dryLine(line,52.,.37);
    tint+=amber*(high*daub+low*(1.-daub))*mix(vec3(.061,.039,.056),vec3(.094,.13,.087),day);
    vec3 scatter=mix(vec3(.29,.284,.405),vec3(.317,.223,.071),day);
    float disc=1.-smoothstep(18.9,20.8,d-3.*dawn+2.*midnight);
    tint+=scatter*(halo(delta/42.)+.34*halo(delta/88.))*(1.-cloud);
    vec2 st=pane/vec2(34.,23.);
    vec2 cell=floor(st);
    vec2 uv=fract(st)-vec2(.18+.64*grain(cell),.18+.64*grain(cell+15.));
    float size=grain(cell+3.);
    vec2 lens=uv*vec2(1.09,1.);
    float sparkle=1.-smoothstep(.0,.034+.042*size,length(lens));
    sparkle+=.38*max(0.,1.-length(uv*vec2(6.,48.)))+.5*max(0.,1.-length(uv*vec2(42.,6.)));
    float darkSky=(blueHour*.90+midnight)*smoothstep(43.,127.,pane.y);
    tint+=vec3(1.,.873,.665)*sparkle*darkSky*smoothstep(.35,.8,size);
    vec3 pearl=mix(vec3(1.,.929,.78),vec3(1.,.993,.803),day);
    pearl=mix(pearl,vec3(.899,.946,1.),midnight);
    tint=mix(tint,pearl,disc*(1.-cloud));
    return tint;

   }else if(part==20.)tint=mix(vec3(.57,.426,.68),vec3(1.,.813,.64),day)+.055*h;
   else if(part==18.)tint=mix(vec3(.235,.235,.498),vec3(.641,.324,.468),day);
   else if(part==19.)tint=mix(vec3(.367,.306,.588),vec3(.799,.424,.506),day);
   else if(part==29.)tint=mix(vec3(.315,.270,.548),vec3(.708,.347,.461),day);
   else if(part==30.)tint=mix(vec3(.413,.392,.729),vec3(.922,.512,.453),day);
   else if(part==31.)tint=mix(vec3(.701,.627,.891),vec3(1.,.733,.49),day);
   else if(part==27.)tint=mix(vec3(.12,.133,.328),vec3(.357,.217,.34),day);
   else if(part==28.)tint=mix(vec3(.167,.18,.4),vec3(.487,.25,.398),day);
   else if(part==23.)tint=mix(vec3(.104,.173,.286),vec3(.444,.377,.216),day);
   else if(part==22.)tint=mix(vec3(1.,.703,.332),vec3(.493,.246,.348),day);
   else if(part==25.)tint=mix(vec3(.526,.264,.394),vec3(.986,.543,.294),day);
   else if(part==24.)tint=mix(vec3(.967,.53,.195),vec3(1.,.718,.388),day);
   else tint=mix(vec3(.464,.397,.597),vec3(1.,.763,.573),day);
   tint+=vec3(.075,.054,.042)*(1.-h)*day;
   vec3 dawnTint,dayTint,nightTint,storm,frost;
   if(part==20.){
    dawnTint=vec3(1.,.925,.814);dayTint=vec3(.987,1.,1.);
    nightTint=vec3(.242,.274,.52);storm=vec3(.56,.646,.705);frost=vec3(.742,.803,.919);
   }else if(part<20.||part>=27.){
    float depth=part==19.?.98:part==18.?.82:part==29.?.59:part==30.?.83:part==31.?1.:part==28.?.39:.18;
    dawnTint=mix(vec3(.285,.354,.439),vec3(.772,.695,.734),depth);
    dayTint=mix(vec3(.112,.354,.373),vec3(.509,.781,.865),depth);
    nightTint=mix(vec3(.05,.074,.201),vec3(.219,.265,.494),depth);
    storm=mix(vec3(.143,.265,.324),vec3(.388,.51,.618),depth);
    frost=mix(vec3(.227,.289,.461),vec3(.607,.703,.835),depth);
    if(part==31.){dayTint=vec3(.899,.969,1.);frost=vec3(.939,.95,1.);dawnTint=vec3(1.,.866,.804);}
   }else if(part==22.){
    dawnTint=vec3(.989,.694,.376);dayTint=vec3(.349,.465,.52);
    nightTint=vec3(1.,.779,.352);storm=vec3(.974,.706,.456);frost=vec3(1.,.827,.52);
   }else if(part==23.){
    dawnTint=vec3(.246,.428,.369);dayTint=vec3(.137,.371,.244);
    nightTint=vec3(.061,.108,.237);storm=vec3(.112,.279,.272);frost=vec3(.212,.343,.468);
    frost+=vec3(.44,.49,.5)*smoothstep(.21,.57,vN.y);
   }else if(part==25.){
    dawnTint=vec3(.849,.438,.364);dayTint=vec3(.829,.372,.25);
    nightTint=vec3(.301,.212,.403);storm=vec3(.422,.327,.38);frost=vec3(.898,.933,.999);
    frost*=.925+.075*sin(.18*vLocal.x+.3*vLocal.y);
   }else if(part==24.){
    dawnTint=vec3(1.,.739,.269);dayTint=vec3(.966,.653,.185);
    nightTint=vec3(1.,.679,.255);storm=vec3(.924,.676,.327);frost=vec3(1.,.734,.295);
   }else{
    dawnTint=vec3(.971,.781,.651);dayTint=vec3(1.,.85,.669);
    nightTint=vec3(.189,.198,.367);storm=vec3(.528,.548,.566);frost=vec3(.553,.589,.719);
   }
   tint=tint*(1.-dawn-clear-midnight-cloud)+dawn*dawnTint+clear*dayTint+midnight*nightTint+wet*storm+snow*frost;
   float dusk=max(0.,1.-dawn-clear-midnight-cloud);
   vec2 ridge=vLocal.xy;
   float side=smoothstep(-124.,112.,ridge.x);
   float valley=ridge.y+4.*sin(.022*ridge.x)+1.55*sin(.058*ridge.x);
   // Three planes of air, following the existing mountain silhouettes.
   if(part==18.||part==19.||part>=27.){
     float distanceBand=part==18.||part==19.?.98:part>=29.?.72:part==28.?.45:.22;
     float haze=1.-smoothstep(-108.,-21.,valley);
     vec3 air=mix(vec3(.49,.391,.696),vec3(.994,.603,.451),day);
     tint=mix(tint,air,(.095+.37*haze)*distanceBand*(dusk+.65*(wet+snow)));
     tint+=vec3(.078,.039,.013)*dusk*day*(1.-side)*distanceBand;
     if(part>=29.){
       // The windward face catches warm light. Break up the old even stripes
       // with a continuous cap and alternating shadowed folds.
       float t=ridge.x+.46*ridge.y;
       float cuts=sin(.156*t+1.53*sin(.057*t))+.48*cos(.37*t)+.26*sin(.68*t);
       float summit=7.6+.103*ridge.x-4.*sin(.086*t)-3.*cuts;
       float snowcap=smoothstep(summit-1.,summit+1.6,ridge.y);
       float stria=smoothstep(-.4,.8,cuts);
       vec3 face=mix(vec3(.314,.272,.527),vec3(.75,.362,.412),day);
       face+=mix(vec3(.086,.098,.155),vec3(.193,.105,.052),day)*stria;
       vec3 crest=mix(vec3(.678,.647,.894),vec3(1.,.837,.622),day);
       if(part==31.)snowcap=max(snowcap,.19+.27*stria);
       if(part!=29.)tint=mix(tint,mix(face,crest,snowcap),.89*dusk);
       else tint+=dusk*stria*(1.-smoothstep(1.,58.,abs(valley)))*vec3(.046,.025,.032);
     }
   }else if(part==20.){
     float cloudEdge=smoothstep(.21,.76,vN.y);
     float bank=smoothstep(10.,61.,vLocal.y+.031*vLocal.x);
     vec3 sunCloud=mix(vec3(1.,.67,.536),vec3(1.,.845,.648),1.-bank);
     vec3 duskCloud=mix(vec3(.609,.426,.618),vec3(.354,.315,.605),bank);
     tint=mix(tint,mix(duskCloud,sunCloud,day)+vec3(.132,.082,.046)*cloudEdge,dusk*.84);
   }else if(part==22.){
     float room=grain(floor(vLocal.xy/vec2(14.,21.)));
     tint=mix(tint,mix(vec3(.967,.542,.297),vec3(1.,.901,.607),room),(1.-day)*.8);
   }else if(part==25.||part==26.){
     float border=smoothstep(.4,.8,vN.y);
     tint*=.914+.093*side+border*.1;
     tint+=dusk*(1.-day)*vec3(.079,.029,.019)*(1.-h);
   }
   return tint;

 }
 void main(){
  vec3 n=normalize(vN),p=vP;
  vec3 view=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
  if(dot(n,view)<0.)n=-n;
  float day=switches.x,lamp=switches.y,bulbs=switches.z,wet=switches.w;
  float sun=day*(1.-wet*.76);
  #ifdef LANDSCAPE
  // Clip the backdrop to the real opening at any orbit angle. This discard
  // exists only in the distant-landscape program, so the room keeps early Z.
  vec3 r=p-vec3(1074.884,391.,315.37);
  vec2 plane=vec2((r.x+r.z)*.70710678,r.y);
  vec2 through=vec2(view.x+view.z,1.414214*view.y)/max(.19,view.z-view.x);
  plane-=(r.z-r.x)*.70710678*through;
  if(abs(plane.x)>275.||abs(plane.y)>158.)discard;
  vec3 sky=landscape(p,day,wet)+hovered*vec3(.118,.08,.04);
  // Faint diagonal light on the glass, projected onto the window plane.
  float streak=plane.x-.46*plane.y;
  float sheen=(1.-smoothstep(7.,46.,abs(streak+141.)))+.47*(1.-smoothstep(1.,4.,abs(streak+109.)))+.62*(1.-smoothstep(4.,39.,abs(streak-159.)));
  float edges=max(smoothstep(210.,263.,abs(plane.x)),smoothstep(109.,155.,abs(plane.y)));
  sky=mix(sky,vec3(.728,.782,.969),.064*sheen*(1.-wet));
  sky+=lamp*vec3(.102,.039,.009)*edges*(1.-day);
  gl_FragColor=vec4(clamp(sky,0.,1.),1.);
  #else
  vec2 field=vB;
  vec3 base=vColor;
  bool floorboard=kind==1.,desk=kind==2.&&p.y>249.,rug=kind==3.,wall=kind==4.;
  bool wood=kind==5.||kind==2.||floorboard;
  bool hair=kind==8.,skin=kind==7.,fabric=kind==6.;
  bool plant=part==38.||part==43.;
  bool instrument=part==93.||part==94.;
  float top=smoothstep(.39,.91,n.y);
  vec2 st=p.xz;
  if(floorboard)field=texture2D(floorAO,st/1536.).rg;
  if(desk)field=texture2D(deskAO,st/960.).rg;
  if(rug)field=texture2D(rugAO,(st-448.)/960.).rg;
  float altitude=smoothstep(60.,630.,p.y);
  float night=1.-day;
  float facing=dot(n,view);
  float sk=dot(n,vec3(-.69,.662,.291));
  float back=dot(n,vec3(.534,.556,-.636));
  float key=.29*sat(sk*.78+.39)+.32*smoothstep(-.19,-.065,sk)+.39*smoothstep(.5,.645,sk);
  float face=dot(n,vec3(-.95,.25,.12));
  float edge=(1.-smoothstep(.07,.37,facing));
  float rim=edge*smoothstep(-.04,.46,back);
  float occl=.69+.31*smoothstep(.04,.91,field.x);
  float strength=.742+.252*key;
  float direct=smoothstep(.28,.72,field.g)*smoothstep(.06,.68,back);
  float shine=0.;
  float crest=0.;
  if(rug||floorboard||desk){
   strength=rug?1.:.92;
   occl=.48+.52*smoothstep(.01,.96,field.x);
   direct=.27*field.g+.73*smoothstep(.12,.86,field.g);
   if(floorboard)direct*=.19;
   if(rug){direct*=.10;occl=.61+.34*field.x;base*=vec3(.93,.975,.98);}
   if(floorboard){
    occl*=1.-.18*pool(st,vec2(602.,624.),vec2(176.,142.))-.24*pool(st,vec2(408.,1329.),vec2(149.,150.));
    occl*=1.-.17*pool(st,vec2(204.,1035.),vec2(223.,179.))-.14*pool(st,vec2(464.,651.),vec2(106.,72.));
   }
   if(desk){occl=.984;direct=.06;}
  }
  if(wood&&!wall){
   vec2 plank=vLocal.xz;
   float wobble=sin(plank.x*.027+plank.y*.013)*1.6+sin(plank.x*.055)*.71;
   float swath=sin((plank.y+wobble)*.375+sin(plank.y*.12)*3.);
   base*=1.+top*(.038*smoothstep(.68,.99,swath)*(.55+.45*sin(plank.x*.038))-.022*sin(plank.y*.125+plank.x*.012));
  }
  if(wall){
   strength=.86+.15*altitude;
   occl=.82+.17*smoothstep(190.,520.,p.y);
   direct=0.;
   if(part==0.){
    float slope=.25*p.x+p.y-369.;
    base=mix(vec3(.288,.167,.242),vec3(.459,.231,.265),altitude);
    direct=.51*smoothstep(-4.,5.,slope)*(1.-smoothstep(151.,161.,slope))*smoothstep(30.,400.,p.y);
   }
   if(part==34.){
      base+=vec3(.043,.027,.039)*altitude;
      vec2 wallPt=vLocal.xy;
      float clock=pool(wallPt,vec2(888.,511.),vec2(73.,74.));
      vec2 aperture=abs(wallPt-vec2(433.,387.))-vec2(296.,164.);
      occl*=1.-.27*clock-.25*(1.-smoothstep(1.,31.,length(max(aperture,0.))));
    }
  }
  if(part==1.||part==12.&&base.b>base.g){strength=.9+.14*top;occl=1.;direct=.16*top;}
  if(part==35.){occl=.94;direct=0.;strength=.94;}
  if(part==9.&&base.g>base.r){
   vec2 q=vLocal.xz-vec2(109.,24.);
   float book=length(max(abs(q)-vec2(43.,26.),0.));
   occl=.91-.43*(1.-smoothstep(.0,13.,book))-.37*pool((vLocal.xz-vec2(-30.,-28.)),vec2(0.),vec2(62.,26.));
   strength=.8+.23*top;direct=.45*top*smoothstep(360.,575.,p.z);
  }
  if(part==71.&&n.y>.65){
    occl=.98-.31*pool(st,vec2(1270.,653.),vec2(86.,59.))-.37*pool(st,vec2(1409.,746.),vec2(53.,51.));
  }
  if(part==88.&&n.y>.65&&p.y>101.){
   occl=.98-.50*pool(st,vec2(501.,1327.),vec2(43.,36.))-.31*pool(st,vec2(422.,1312.),vec2(62.,34.))-.29*pool(st,vec2(321.,1365.),vec2(75.,63.));
  }
  if(part==32.){strength=.95+.07*key;occl=.94;direct=.12+.21*altitude;}
  if(plant){
   strength=.81+.18*key;
   occl=.83+.17*field.x;
   direct=.34*sat(back+.35);shine=top*.11;
  }
  if(fabric||part==107.||part==116.||part==118.){
   strength=.76+.13*key+.12*smoothstep(-.025,.04,sk)+.052*top;
   occl=.80+.2*smoothstep(.04,.78,field.x);
   if(base.r>base.g*1.6){
    direct=.08*sat(back)+rim*.87;
    shine=.21*smoothstep(.73,.86,sk)+.09*top;
   }
  }
  if(instrument){
   occl=.91;strength=.92+.15*key;direct=.09*top;
   vec2 xy=vLocal.xy;
   if(vLocal.z>14.94&&vLocal.z<15.06&&base.r>.72&&xy.y<135.){
    float fibre=xy.x*.86+.28*sin(.039*xy.y)+.07*sin(.18*xy.y);
    float grain=.53*sin(fibre)+.27*sin(fibre*2.7+.3)+.2*sin(fibre*5.7);
    base*=1.+grain*.045+.03*cos(.21*xy.x);
    float rim=length(vec2(xy.x/54.,(xy.y-61.)/74.));
    base=mix(base,vec3(.69,.245,.102),.64*smoothstep(.62,1.08,rim));
    base*=1.-.23*exp(-.30*abs(xy.y-40.))*step(abs(xy.x),20.);
   }
  }
  if(part==85.||part==86.){
   occl=(.79+.18*field.x)*(1.-.34*pool(st,vec2(255.,1105.),vec2(68.,49.))*(1.-smoothstep(149.,190.,p.y)));
   occl*=1.-.33*bell(p.xz,vec2(260.,1107.),vec2(32.,19.))*(1.-smoothstep(149.,170.,p.y));
   occl*=1.-.22*bell(p.xy,vec2(228.,224.),vec2(55.,47.))*smoothstep(970.,1023.,p.z);
  }
  if(skin){
   if(part==102.){
    vec2 cheek=(vec2(vLocal.x,vLocal.y)-vec2(-24.,30.))/vec2(13.5,8.);
    base=mix(base,vec3(.995,.347,.274),.51*halo(cheek)*smoothstep(17.,34.,abs(vLocal.z)));
    base=mix(base,vec3(.933,.347,.241),.27*(1.-smoothstep(-52.,-46.,vLocal.x)));
   }
   strength=.86+.13*key+.055*smoothstep(.0,.08,face);
   direct=.26*rim;shine=.12*sat(sk);
   occl=.83+.17*smoothstep(.06,.69,field.x);
  }
  if(hair){
   // A narrow broken ribbon across the larger swept locks, plus light on the bun.
   float sweep=vLocal.y-.2*vLocal.x-.0015*vLocal.x*vLocal.x;
   crest=smoothstep(.26,.64,sk)*(.58*smoothstep(65.,68.,sweep)*(1.-smoothstep(73.,78.,sweep))+.39*smoothstep(116.,120.,sweep)*(1.-smoothstep(125.,130.,sweep)));
   occl=.82+.18*field.x;strength=.75+.36*key;
   direct=.60*rim+.17*sat(back);shine=.18*top+.30*crest;
  }
  // Light pools are in the same 3D space as the room, independent of the camera.
  vec3 bulb=vec3(180.,434.,739.);
  vec3 delta=p-bulb;
  float cone=smoothstep(0.,76.,-delta.y)*(1.-smoothstep(64.,236.,length(delta.xz)-.26*max(0.,-delta.y)));
  float deskLamp=lamp*(.76*glow(delta,153.)+.26*cone);
  float row=(p.x+p.z-817.)*.707;
  float cable=bulbs*halo(vec2(row/67.,(p.y-558.)/63.))*(1.-smoothstep(252.,349.,abs(p.x-395.)));
  float nearWire=(p.y-545.-15.*cos((p.x-236.)*.041));
  float halos=cable*(.78+.22*halo(vec2((mod(p.x-94.,32.)-16.)*.1,nearWire*.078)));
  if(part==1.)halos*=.14;
  float window=glow(p-vec3(1050.,409.,342.),269.);
  float keyboard=glow(p-vec3(345.,339.,559.),228.);
  float laptop=glow(p-vec3(467.,338.,432.),112.);
  float bounce=glow(p-vec3(622.,299.,575.),255.);
  float byScreen=keyboard*(.36+.64*sat(dot(n,vec3(-.83,-.2,-.50))))+.42*laptop;
  float lower=smoothstep(-12.,229.,p.y);
  float down=1.-lower;
  vec3 ink=mix(vec3(.104,.072,.191),vec3(.206,.087,.176),day);
  vec3 noon=base*vec3(1.,.948,.939)*(.94+.05*altitude)+vec3(.027,.006,.02);
  vec3 blue=base*vec3(.406,.426,.677)+vec3(.038,.037,.089);
  blue+=base*vec3(.51,.28,.126)*(lamp*.8*keyboard+.25*halos+.15*bounce);
  blue+=base*vec3(.145,.118,.09)*smoothstep(0.,.9,window);
  if(wall)blue*=vec3(.83,.88,1.04);
  vec3 albedo=mix(blue,noon,day);
  vec3 lit=mix(ink,albedo, .94)*strength;
  lit+=vec3(.052,.031,.023)*day*(lower+.3);
  lit+=vec3(.15,.077,.022)*sun*(window+.34*keyboard);
  lit+=vec3(.075,.141,.295)*night*window*(.19+.81*top);
  lit+=vec3(.262,.138,.049)*sun*direct*(.74+.39*base);
  lit+=vec3(.15,.071,.016)*shine*(.4+.6*sun);
  lit+=mix(vec3(.153,.174,.315),vec3(.35,.152,.04),day)*rim*(hair?.85:skin?.43:.215);
  if(hair)lit+=vec3(.155,.058,.022)*crest;
  lit+=vec3(.072,.103,.179)*byScreen*(.32+.88*night);
  float lampI=deskLamp*(.59+.42*sat(dot(n,normalize(-delta))))+.48*halos;
  lit+=lampI*mix(vec3(.84,.403,.116),vec3(.353,.167,.079),day)*(.54+.46*base);
  if(skin){
    lit+=vec3(.071,.032,.006)*keyboard+night*(.46*byScreen*vec3(.178,.139,.129)+.094*vec3(.91,.43,.27)*lamp);
  }
  if(hair)lit*=vec3(.87,.86,.92);
  if(skin)lit*=vec3(.99,.97,.93-.095*night);
  if(part>=107.&&part<=118.&&base.r>base.g*1.6){
    lit=mix(lit,vec3(.44,.181,.142),.115);
    lit*=vec3(.93,.99,.97);
  }
  if(part==16.)lit=mix(lit,lit*vec3(.82,.81,.82),.75*day);
  if(plant&&base.g>base.b*1.41){
    lit*=vec3(.9,1.,1.);
    lit+=vec3(.003,.051,.035)*night;
  }
  if(part==33.||part==32.)lit*=vec3(.99,.94,.94);
  if(part==32.)lit+=vec3(.18,.087,.031)*night*window*(.32+.68*top);
  if(floorboard||rug){
    lit+=vec3(.09,.036,.014)*day*halo((p.xz-vec2(800.,1170.))/390.);
    lit+=night*(vec3(.055,.058,.132)*halo((p.xz-vec2(1020.,930.))/323.)+vec3(.16,.063,.021)*lamp*halo((p.xz-vec2(381.,885.))/249.));
  }
  if(part==46.||part==45.){
    float seat=bell(st,vec2(621.,656.),vec2(76.,35.))+bell(st,vec2(628.,587.),vec2(67.,31.));
    occl*=1.-.6*min(seat,1.)*smoothstep(122.,144.,p.y)*(1.-smoothstep(148.,169.,p.y));
    occl*=1.-.42*bell(p.yz,vec2(209.,627.),vec2(82.,51.))*smoothstep(663.,690.,p.x);
  }
  if(floorboard||rug){
    occl*=1.-.56*bell(st,vec2(480.,661.),vec2(49.,16.))-.51*bell(st,vec2(533.,586.),vec2(49.,15.));
  }
  if(desk){
    occl*=1.-.42*bell(st,vec2(569.,618.),vec2(35.,27.))-.19*bell(st,vec2(598.,514.),vec2(47.,29.));
  }
  lit=mix(ink*.57,lit,occl);
  
  if(part>=74.&&part<=83.){
     float nightLight=glow(p-vec3(1393.,214.,764.),94.);
     lit+=vec3(.286,.134,.034)*nightLight*night*lamp;
     if(part==75.)lit+=vec3(.221,.134,.052)*night*lamp;
  }
  if(part==70.||part==71.)lit+=vec3(.331,.154,.034)*night*lamp*glow(p-vec3(1393.,214.,764.),75.);
  if(part>=85.&&part<=94.){
    lit+=vec3(.11,.055,.033)*night*lamp*glow(p-vec3(279.,211.,1102.),190.);
  }
  if(part==51.)lit+=vec3(.083,.012,.0)*lamp;
  if(part==9.&&base.r>base.g*2.15){
   lit=mix(lit,vec3(.79,.241,.124)*(.53+.47*day),.33);
  }
  if(part==52.)lit=mix(vec3(.57,.295,.22),vec3(1.,.922,.629),lamp);
  if(part==7.||part==6.)lit=mix(vec3(.68,.35,.258),vec3(1.,.863,.431)+vec3(.0,.10,.26)*sat(-n.y),bulbs);
  if(part==63.)lit=mix(vec3(.202,.208,.361),vec3(.322,.434,.673),smoothstep(277.,407.,p.y));
  if(part==68.)lit=mix(vec3(.42,.526,.8),vec3(.75,.828,.983),smoothstep(291.,401.,p.y));
  if(part==64.)lit=vec3(1.,.383,.105)+vec3(0.,.154,.072)*smoothstep(320.,368.,p.y);
  if((part==61.||part==66.)&&base.r>.75)lit=mix(lit,base,.86);
  if(part==40.&&vLocal.y>5.7&&base.b>.56)lit=mix(lit,base*vec3(1.,1.08,1.12),.86);
  if(part!=52.&&part!=6.&&part!=7.&&part!=63.&&part!=64.&&part!=68.)lit+=min(emission,vec3(1.))*.54;
  if(part==69.&&p.y>249.){
    mat2 localDesk=mat2(.90475,-.42594,.42594,.90475);
    vec2 k=abs(localDesk*(p.xz-vec2(494.,602.)))-vec2(19.,42.);
    vec2 m=abs(localDesk*(p.xz-vec2(524.,516.)))-vec2(50.,35.);
    lit*=1.-.39*(1.-smoothstep(2.,11.,length(max(k,0.))))-.26*(1.-smoothstep(7.,13.,length(max(m,0.))));
  }
  if(tablet>0.)lit=tabletPass(p,vLocal,lit);
  if(part==32.&&vLocal.y<164.){
    float fold=.5+.5*cos(.48*vLocal.x+.007*vLocal.y+2.2*sin(3.14159265*vLocal.y/220.)+.52*sin(seconds*.837758));
    lit*=.925+.116*fold;
    if(vLocal.y< -145.)lit+=vec3(.072,.041,.016)*(1.-smoothstep(-150.,-146.,vLocal.y));
  }
  // Project the casement onto the studio in world space. A low sun reaches
  // the foreground rug. The midday patch sits nearer to the window seat.
  float dawn=climate.x,clear=climate.y,deep=climate.z,snow=climate.w;
  if(wet+dawn+clear+deep+snow>0.){
  float daylight=dawn+clear;
  float outside=window;
  float glowDesk=glow(p-vec3(268.,318.,700.),269.);
  float warmth=lamp*glowDesk+.7*halos;
  float upright=smoothstep(.05,.7,dot(n,vec3(.58,.65,-.53)));
  vec3 morning=base*(vec3(.818,.811,.873)*strength+.077)+vec3(.077,.067,.083);
  morning+=vec3(.297,.215,.126)*window*(.61+.62*upright)+vec3(.076,.03,.013)*warmth;
  vec3 daylightColor=base*vec3(.895,.958,.97)*(.87*strength+.14)+vec3(.014,.057,.086);
  daylightColor+=vec3(.089,.148,.176)*window+vec3(.157,.152,.117)*upright*(.31+direct);
  float exposed=smoothstep(-.4,.74,back);
  morning+=vec3(.069,.048,.03)*(direct+exposed*.6)+vec3(.122,.091,.053)*rim;
  if(wall){
    morning=mix(morning,vec3(.722,.475,.446),.18+.21*altitude);
    daylightColor=mix(daylightColor,vec3(.442,.571,.595),.23+.085*altitude);
  }
  if(plant){
    daylightColor+=vec3(.024,.1,.036)*exposed;
    morning+=vec3(.048,.092,.032)*exposed;
  }
  if(part==32.){
    morning+=vec3(.102,.092,.066);
    daylightColor+=vec3(.041,.067,.065);
  }
  morning*=mix(vec3(.59,.62,.75),vec3(1.),occl);
  daylightColor*=mix(vec3(.44,.57,.694),vec3(1.),occl);
  vec3 after=lit*vec3(.506,.616,.83)+vec3(.0,.004,.046);
  after+=vec3(.075,.171,.312)*window*(.24+.74*upright)+vec3(.058,.096,.178)*byScreen;
  after+=vec3(.458,.169,.026)*lampI+vec3(.203,.085,.023)*lamp*glowDesk;
  after+=vec3(.376,.138,.027)*lamp*glow(p-vec3(1393.,214.,764.),111.);
  after+=vec3(.055,.078,.164)*rim;
  vec3 rainy=base*vec3(.475,.583,.694)*strength+vec3(.055,.091,.128);
  rainy+=vec3(.078,.173,.181)*window+vec3(.084,.11,.165)*byScreen;
  rainy+=vec3(.702,.307,.077)*lampI+vec3(.215,.096,.058)*glowDesk*lamp;
  rainy*=.48+.52*occl;
  vec3 snowy=base*vec3(.599,.628,.825)*strength+vec3(.081,.081,.152);
  snowy+=vec3(.189,.26,.374)*window*(.61+.45*upright)+vec3(.062,.084,.144)*byScreen;
  snowy+=vec3(.696,.327,.109)*lampI+vec3(.224,.105,.054)*glowDesk*lamp;
  snowy*=.47+.53*occl;
  if(part>=70.&&part<=83.){
    rainy+=vec3(.373,.156,.01)*lamp*glow(p-vec3(1393.,214.,764.),106.);
    snowy+=vec3(.401,.182,.049)*lamp*glow(p-vec3(1393.,214.,764.),124.);
  }
  if(part==52.||part==6.||part==7.||part==63.||part==64.||part==68.||part==61.||part==66.||part==40.&&vLocal.y>5.7&&base.b>.56){
    morning=lit;daylightColor=lit;after=lit*vec3(1.,1.,1.056);rainy=lit;snowy=lit;
  }
  float coverage=daylight+deep+snow+wet;
  lit=lit*max(0.,1.-coverage)+dawn*morning+clear*daylightColor+deep*after+snow*snowy+wet*rainy;
  }
  // Painted light and textile finishes, applied before weather animation.
  float twilight=max(0.,1.-dawn-clear-deep-snow-wet);
  float lastSun=twilight*day,indigo=twilight*(1.-day);
  float shadowTone=max(.0,dot(lit,vec3(.24,.56,.20)));
  bool cushion=part==9.&&base.g>base.r&&p.y>162.;
  bool shelfTop=part==71.&&p.y>294.&&n.y>.69;
  bool cafe=part==87.&&n.y>.63;
  bool mapped=floorboard||rug||desk||wall||shelfTop||cafe||cushion;
  if(mapped){
    vec4 vis=vec4(0.);
    if(floorboard||rug)vis=lightTile(vec2(0.),vec2(640.),p.xz/1536.);
    else if(desk)vis=lightTile(vec2(0.,640.),vec2(800.,320.),vLocal.xz/vec2(800.,320.));
    else if(wall)vis=lightTile(vec2(640.,part==0.?0.:224.),vec2(384.,224.),vec2(abs(vLocal.x),vLocal.y)/vec2(1056.,616.));
    else if(cushion)vis=lightTile(vec2(640.,448.),vec2(384.,192.),.5+vLocal.xz/vec2(576.,288.));
    else if(cafe)vis=lightTile(vec2(800.,640.),vec2(224.),.5+vLocal.xz/320.);
    else vis=lightTile(vec2(800.,864.),vec2(224.,120.),.5+vLocal.xz/vec2(336.,180.));
    float poolWarm=lamp*vis.b*(desk?1.:wall?.6:.4)*glow(vec3(delta.x,delta.y*.42,delta.z),242.);
    // Two spatial scales are packed with window and lamp visibility.
    // The tight band keeps objects grounded while the broad lobe retains
    // the local surface colour and a little reflected light in the shadows.
    float closeAO=vis.a,roomAO=vis.r;
    float total=sat(.97*roomAO+.76*closeAO);
    float darkness=total*(desk?.69:wall?.58:cushion?.62:.55);
    vec3 bounced=mix(vec3(.028,.021,.072),vec3(.09,.021,.038),day);
    vec3 under=lit*mix(vec3(.345,.387,.58),vec3(.468,.287,.492),day)+bounced;
    lit=mix(lit,under,darkness);
    lit*=1.-closeAO*vec3(.24,.23,.17);
    float litPane=vis.g;
    if(floorboard||rug||cushion||desk||shelfTop){
     float occluded=(1.-litPane)*twilight;
     lit*=1.-occluded*mix(vec3(.095,.052,.045),vec3(.14,.12,.064),day);
     vec3 toSun=vec3(.39,.212,.068)+.12*base;
     vec3 toSky=vec3(.061,.108,.216)+vec3(.019,.057,.086)*base;
     float received=litPane*(.56+.44*top)*(1.-vis.r*.83);
     lit+=received*(toSun*lastSun+toSky*indigo)*(rug?.79:cushion?1.12:.9);
     // Break up the band at the bottom of the window seat.
     if(cushion){
       float edge=smoothstep(0.,.26,vis.g)*(1.-smoothstep(.72,1.,vis.g));
       lit+=lastSun*(vec3(.086,.042,.016)*edge+vec3(.106,.06,.025)*window*(1.-vis.r));
       lit+=indigo*vec3(.055,.078,.112)*window*top;
     }
     if(floorboard||rug){
       float fringe=smoothstep(.04,.44,litPane)*(1.-smoothstep(.49,1.,litPane));
       lit+=fringe*lastSun*vec3(.077,.037,.009);
       lit*=1.-.083*(1.-litPane)*(1.-lampI*.7)*twilight;
     }
    }
    if(desk||wall||cafe||floorboard){
     vec3 warmKey=mix(vec3(.20,.096,.037),vec3(.115,.058,.02),day);
     lit+=warmKey*poolWarm*(1.-vis.r);
     if(desk)lit*=1.-(.16+.075*night)*lamp*(1.-vis.b)*glow(vec3(delta.x,delta.y*.4,delta.z),258.);
    }
    if(wall){
     vec2 q=vLocal.xy;
     float plaster=.55*sin(q.y*.076+.14*sin(.041*q.x))+.45*sin(.097*q.x+.017*q.y);
     lit+=vec3(.014,.008,.015)*plaster;
     lit+=bulbs*vec3(.086,.042,.014)*halos*(.39+.61*night);
     if(part==34.)lit+=vec3(.03,.047,.09)*night*window*(1.-vis.r);
    }
  }
  if(wood||part==87.){
    vec2 board=vLocal.xz;
    float flatness=top;
    if(!floorboard&&abs(n.y)<.62){
      board=vec2(vLocal.y,vLocal.x+vLocal.z);
      flatness=.6;
    }
    lit=walnut(lit,board,flatness*(floorboard?.96:desk?.85:.65));
    // Cut marks in the varnish follow the board. A fwidth gate attenuates
    // the fine lines before they shimmer in the wide camera.
    if(desk||floorboard||cafe||shelfTop){
     float knot=.59*sin(.043*board.x)+.31*sin(.087*board.x+.033*board.y);
     float grainY=board.y+knot+.66*sin(.084*board.y+.009*board.x);
     float rowId=floor(grainY/7.);
     float seed=grain(vec2(rowId,13.3));
     float stroke=dryLine(fract(grainY/7.)*7.,1.4+seed*3.2,.27);
     float fade=(1.-smoothstep(.7,3.8,fwidth(board.y)))*flatness;
     float pigment=smoothstep(.1,.66,sin(board.x*.033+seed*14.));
     lit+=vec3(.156,.081,.037)*stroke*fade*pigment*(seed-.41)*1.6;
     float figure=sin(.156*grainY+.073*board.x+.6*knot);
     lit+=vec3(.023,.011,.004)*figure*flatness;
     float warmGlaze=lamp*bell(p.xz,vec2(247.,758.),vec2(149.,113.));
     float coolGlaze=bell(p.xz,vec2(392.,520.),vec2(161.,146.));
     if(desk){
       lit+=vec3(.10,.059,.02)*warmGlaze*top;
       lit+=vec3(.015,.055,.092)*coolGlaze*top*(.43+.58*night);
       lit+=.35*(.55+figure*.45)*warmGlaze*vec3(.093,.077,.046)*top;
     }
    }
    if((desk||part==87.||part==71.)&&facing<.58)lit+=vec3(.058,.024,.009)*top;
  }
  if(rug||fabric||cushion||part==85.||part==32.){
    vec2 cloth=(top>.5?vLocal.xz:vec2(vLocal.x+.22*vLocal.z,vLocal.y));
    float allow=1.-smoothstep(.8,2.1,max(fwidth(cloth.x),fwidth(cloth.y)));
    float yarn=.5*sin(2.5*cloth.x+.21*cloth.y)+.5*sin(2.9*cloth.y-.21*cloth.x);
    lit+=vec3(.027,.021,.026)*allow*yarn;
    float nap=.50*sin(.43*cloth.x+.21*cloth.y)+.5*sin(.59*cloth.y-.27*cloth.x);
    float veil=1.-smoothstep(2.4,6.,max(fwidth(cloth.x),fwidth(cloth.y)));
    lit+=vec3(.018,.012,.017)*nap*veil;
    if(part==85.||part==86.||part==46.||cushion){
      float fuzz=smoothstep(.17,.95,1.-facing)*(.76+.22*nap*veil);
      lit+=fuzz*mix(vec3(.043,.056,.099),vec3(.133,.065,.044),day);
      lit*=1.-.155*smoothstep(.38,.93,-n.y);
    }
    lit+=vec3(.011,.005,.009)*sin(.105*cloth.x+.035*cloth.y);
    if(rug){
      vec2 uv=abs(vLocal.xz);
      vec2 edgeDist=vec2(288.,309.)-uv;
      float d=min(edgeDist.x,edgeDist.y);
      float stitch=fract((edgeDist.x<edgeDist.y?uv.y:uv.x)*.125);
      float hem=dryLine(d,10.,.79)*smoothstep(.15,.33,stitch)*(1.-smoothstep(.71,.95,stitch));
      lit+=hem*vec3(.19,.109,.053)*(.55+.45*day);
      lit*=1.-.094*smoothstep(220.,310.,max(uv.x,uv.y));
    }
    if(part==32.){
      float y=vLocal.y;
      float line=dryLine(y,-134.,.86)+.6*dryLine(y,-138.,.48);
      lit+=vec3(.18,.118,.043)*line;
      lit+=vec3(.15,.084,.013)*lastSun*pow(sat(.69+.31*sin(.32*vLocal.x+.014*y)),4.);
      lit+=vec3(.046,.039,.096)*indigo*rim;
    }
    if(cushion)lit+=vec3(.016,.052,.061)*top;
    if(part==85.||part==86.)lit+=vec3(.109,.047,.024)*rim*(.44*lamp+.56*day);
  }
  if(plant&&base.g>base.b*1.32){
    float border=smoothstep(.48,.74,back);
    float translucent=.36+.64*sat(dot(n,vec3(.45,.3,-.84)));
    lit+=vec3(.118,.102,.018)*translucent*lastSun+vec3(.017,.048,.095)*indigo*border;
    lit+=vec3(.132,.082,.038)*edge*day;
    lit*=vec3(.95,1.02,1.015);
  }
  if(instrument){
   float wetVarnish=pow(sat(dot(normalize(view+vec3(-.2,.65,.79)),n)),13.);
   lit+=vec3(.098,.057,.032)*wetVarnish*(.24+.76*lamp);
   lit+=edge*vec3(.165,.102,.049)*(.65*day+.35*lamp);
   lit*=.64+.36*smoothstep(143.,175.,p.y);
   if(part==93.&&abs(vLocal.z-15.)<.08&&vLocal.y<135.){
     vec2 b=vLocal.xy;
     float ring=length(b-vec2(0.,85.));
     float stroke=.23*sin(.15*b.y)+.33*sin(.041*b.y+1.3);
     float slit=b.x+stroke;
     float edgeMask=1.-smoothstep(.55,1.8,fwidth(b.x));
     float ray=smoothstep(.46,.93,sin(.83*slit+.5*sin(.19*b.x)));
     float curl=length((b-vec2(-9.,80.))/vec2(48.,70.));
     float shine=(smoothstep(.41,.44,curl)-smoothstep(.89,.94,curl))*smoothstep(-2.,32.,-b.x);
     lit+=smoothstep(18.9,22.6,ring)*(vec3(.078,.053,.035)*(ray-.42)*edgeMask+
        vec3(.129,.066,.021)*shine*(.4+.6*lamp));
     lit+=vec3(.118,.076,.044)*dryLine(ring,19.5,.36)*lamp;
    }
   if(part==94.){
    float shimmer=pluckAge<0.?0.:exp(-3.2*pluckAge);
    lit=mix(lit,vec3(1.,.87,.66),.48)+vec3(.34,.21,.08)*shimmer;
   }
  }
  if(part==50.){
    vec3 upLamp=normalize(vec3(180.,434.,739.)-p);
    float gleam=pow(sat(dot(normalize(view+upLamp),n)),32.);
    lit+=lamp*vec3(.365,.225,.124)*gleam;
    float y=vLocal.y,r=length(vLocal.xz);
    float kiln=smoothstep(10.,21.,r)*smoothstep(4.,13.,y)*(1.-smoothstep(39.,44.,y));
    lit+=vec3(.035,.019,.016)*kiln*sin(.8*y+.23*sin(.45*vLocal.x));
    lit+=lamp*vec3(.181,.117,.052)*kiln*pow(sat(dot(normalize(view+upLamp),n)),10.);
    lit*=1.-.21*(1.-smoothstep(0.,6.,y));
    if(r>19.&&y>9.&&y<45.)lit+=.23*vec3(.94,.48,.19)*(dryLine(y,40.,.28)+.51*dryLine(y,38.8,.24));
    if(y>42.&&r<22.&&n.y>.62){
      float crescent=dryLine(r,19.,.41)*smoothstep(-2.,12.,dot(vLocal.xz,vec2(-.82,.54)));
      lit+=vec3(.54,.277,.11)*crescent*lamp;
    }
  }
  if(part==63.||part==68.){
    float r=vLocal.x-.34*vLocal.y;
    float wash=(smoothstep(-84.,-80.,r)-smoothstep(-50.,-48.,r))+.6*(smoothstep(-42.,-40.,r)-smoothstep(-37.,-35.,r));
    lit+=vec3(.028,.044,.069)*wash*(.6+.4*day);
  }
  if(part==61.||part==66.)lit+=vec3(.045,.037,.06)*(1.-sat(3.*shadowTone))*smoothstep(.15,.57,facing);
  if(part==51.||part==75.||part==89.||part==16.)lit+=vec3(.149,.077,.034)*pow(sat(dot(n,normalize(view+normalize(-delta)))),14.)*lamp;

  if(plant&&base.g>base.b*1.3){
    float softBack=smoothstep(-.1,.76,back);
    lit*=mix(vec3(.8,.87,.934),vec3(1.02,1.04,1.04),softBack);
    lit+=vec3(.151,.109,.029)*lastSun*softBack;
    lit+=vec3(.037,.096,.142)*indigo*softBack;
  }
  if(part==32.){
    float veil=smoothstep(-143.,138.,vLocal.y);
    lit+=vec3(.148,.066,.027)*lastSun*veil;
    lit+=vec3(.042,.051,.121)*indigo*veil;
  }
  if(part==34.||part==0.){
    float kick=glow(p-vec3(223.,451.,627.),165.);
    lit+=lamp*kick*vec3(.165,.064,.017);
    lit+=vec3(.043,.015,.014)*bulbs*halos;
  }
  if(baking<.5)lit=windowLight(lit,p,day,lamp,wet);
  lit+=hovered*vec3(.16,.119,.052);
  lit+=(grain(floor(p.xy*.91+vec2(.37,.99)*p.z))-.5)*.008;
  gl_FragColor=vec4(clamp(lit,0.,1.),tablet<0.?.5:1.);
  #endif
 }`;function N2(s,e,t){let n=0;function i(P){let D=new br(new Uint8Array(s,n,P*P*2),P,P,Kl);return n+=P*P*2,D.minFilter=D.magFilter=bn,D.needsUpdate=!0,{value:D}}let r={value:new lt(1,1,1,0)},o={value:0},a={climate:{value:new lt(0,0,0,0)},switches:r,mode:o,floorAO:i(768),deskAO:i(512),rugAO:i(448)},c=new br(new Uint8Array(s,n,1024*1024*4),1024,1024,Xn);c.magFilter=c.minFilter=bn,c.needsUpdate=!0,a.illum={value:c},Object.assign(a,{pointer:{value:new lt},picked:{value:-1},pluckAge:{value:-1},drawingSeconds:{value:0},seconds:{value:0},baking:{value:0},paths:{value:Fd},advance:{value:new Float32Array(Fd.length)},restHand:{value:1},nibSpace:{value:new De},lift:{value:0},stroke:{value:0}});let l={value:new U},u={value:new U},h=new Map;a.monitors={value:null};function f(P,D=!1,k=!1,H=!0){a.seconds.value=P.userData.ambient??P.userData.seconds??0,a.drawingSeconds.value=P.userData.seconds||0;let N=Math.round(a.drawingSeconds.value*24)%1440,O=k?.25:D?.5:1;(D||k)&&(N-=N%2);let F=y2[(N+1440)%1440];if(l.value.fromArray(F).multiplyScalar(.001),u.value.fromArray(F,3).multiplyScalar(.001),H){if(!h.has(O)){let W=D2(O),j=new Nl(W.canvas);h.set(O,{desk:W,texture:j,frame:-1})}let Q=h.get(O);Q.frame!==N&&(Q.desk.paint(N,Fa),Q.texture.needsUpdate=!0,Q.frame=N),a.monitors.value=Q.texture}a.picked.value=P.userData.picked??-1,a.pluckAge.value=P.userData.pluckAge??-1;let Y=P.userData.pointer;a.pointer.value.set(Y.x-525,Y.z-520,Y.click,Y.key),a.stroke.value=Y.click,a.restHand.value=P.userData.left,a.nibSpace.value.makeRotationY(Y.yaw*Math.PI/180).setPosition(Y.x/270,252/270,Y.z/270).invert(),a.lift.value=Y.key}function d(P){return P.userData.hit="16",P.material=new It({side:qt,uniforms:{...a,hovered:{value:0},tablet:{value:1}},vertexShader:`attribute vec3 color;varying vec3 rgb,P,N;
    void main(){rgb=1.055*pow(max(color,vec3(.00001)),vec3(1./2.4))-.055;P=position*270.;N=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float tablet,baking,hovered;uniform vec4 switches,climate;uniform mat4 nibSpace;
    varying vec3 rgb,P,N;
    float sat(float a){return clamp(a,0.,1.);}
    float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
    ${lc}
    ${kh}
    void main(){
     float day=switches.x;
     float gain=.73+.22*max(0.,dot(normalize(N),normalize(vec3(-.6,.93,.35))))+.09*smoothstep(249.,261.,P.y);
     vec3 col=rgb*mix(vec3(.70,.62,.9),vec3(1.,.86,.87),day)*gain+vec3(.022,.015,.04);
     col*=1.-.25*(1.-smoothstep(250.,252.,P.y));
     float lip=1.-abs(dot(normalize(N),vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2])));
     col+=vec3(.093,.066,.099)*lip*lip;
     col+=vec3(.042,.077,.139)*(1.-day)*(1.-smoothstep(448.,611.,P.z));
     col+=vec3(.075,.04,.026)*hovered;
     if(tablet>0.)col=tabletPass(P,P,col);
     if(baking<.5)col=windowLight(col,P,day,switches.y,switches.w);
     gl_FragColor=vec4(col,tablet<0.?.5:1.);
    }`}),P}let _=[],g=[],p=Uint8Array.from({length:256},(P,D)=>Math.round(255*(1.055*Math.pow(Math.max(D/255,.001),1/2.4)-.055)));function m(){for(let{arr:P}of _)P.needsUpdate=!0}function M(P,D){let k=P.material,H=k.emissive.clone().multiplyScalar(k.emissiveIntensity),N=D==="A"?1:D==="G"?2:0,O=G8.indexOf(P.userData.surface),F=Number(P.name.split("_")[1]);P.userData.living=h2.includes(F),P.userData.living&&(P.frustumCulled=!1);let Y=P.geometry.attributes.color.array;for(let re=0;re<Y.length;re+=4)Y[re]=p[Y[re]],Y[re+1]=p[Y[re+1]],Y[re+2]=p[Y[re+2]];P.material=new It({vertexShader:q8,fragmentShader:Y8,defines:O===9?{LANDSCAPE:1}:{},vertexColors:!0,side:qt,uniforms:{...a,part:{value:F},tablet:{value:0},emission:{value:H},channel:{value:N},kind:{value:O},hovered:{value:0}}}),(F===63||F===68)&&(P.material.vertexShader=W8,P.material.fragmentShader=X8);let Q=P.geometry,[W,j]=P.userData.coarse||[],ae=j?new dt(new Uint16Array(e,W*2,j),1):null;if(_.push({o:P,geo:Q,kind:O,hi:Q.index,coarse:ae,arr:P.material,cache:[]}),D==="G"&&k.name==="Glow"){let re=Q.attributes.position,V=new Map;for(let te=0;te<re.count;te++){let ne=new U().fromBufferAttribute(re,te).applyMatrix4(P.matrixWorld).multiplyScalar(270),he=Math.round((ne.x-110)/32);V.has(he)||V.set(he,new En),V.get(he).expandByPoint(ne)}y(P,[...V.values()].map(te=>te.getCenter(new U)),.383,N)}D==="A"&&k.name==="Lamp"&&y(P,[new U(185,426,765)],1.06,N)}let w=new si(1,1);function y(P,D,k,H){let N=new It({blending:Yl,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 vUV;
    void main(){vUV=2.*uv-1.;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*${k};p.z+=.044;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 vUV;
    void main(){float a=pow(max(1.-length(vUV),0.),3.1);gl_FragColor=vec4(1.,.421,.11,a*.52);}`}),O=new oo(w,N,D.length);D.forEach((F,Y)=>O.setMatrixAt(Y,new De().setPosition(P.worldToLocal(F.divideScalar(270))))),O.frustumCulled=!1,g.push({spr:O,channel:H}),P.add(O)}let x=new Uint8Array(t),T=-1,S=!1,A=0;function v(P){if(P===T)return;if(!A&&(_.sort((k,H)=>+k.o.name.split("_")[1]-H.o.name.split("_")[1]),A=Math.ceil(_.reduce((k,H)=>k+H.hi.count/3,0)/8),A*6!==x.length))throw Error("visibility size");T=P;let D=(P===7?5:P)*A*8;for(let k of _){let H=P===6&&k.coarse||k.hi,N=H;if(P>=0&&P<5||P===7){if(!k.cache[P]){let Y=H.array,Q=new Uint16Array(Y.length),W=0;for(let j=0,ae=D;j<Y.length;j+=3,ae++)x[ae>>3]&1<<(ae&7)&&(Q[W++]=Y[j],Q[W++]=Y[j+1],Q[W++]=Y[j+2]);k.cache[P]=W===Y.length?H:new dt(Q.slice(0,W),1)}D+=H.count/3,N=k.cache[P]}let O=Number(k.o.name.split("_")[1]),F=O===93||O<=4||O===9||O===36||O===38||O===43||O===48||O===49||O>=61&&O<=69;k.geo.setIndex(k.o.userData.living||F?k.hi:N)}}function b(P,D,k,H){r.value.set(+P,+D,+k,+H);for(let{spr:N,channel:O}of g)N.visible=O===1?D:k}function R(P,D=!1){o.value=P;for(let{o:k,geo:H,arr:N}of _)if(H.clearGroups(),k.material=N,D){for(let[O,F]of k.userData.ranges)H.addGroup(O,F,0);k.material=[N]}S=D}return{workstation:d,lcdA:l,lcdB:u,climate:a.climate,switches:r,set:M,update:b,trace:f,clock:a.seconds,choose:v,debug:R,resetPrograms:m,info:()=>({lift:a.lift.value,active:T,coarseOn:T===6,split:S,switches:r.value.toArray(),glows:g.reduce((P,D)=>P+(D.spr.visible?D.spr.count:0),0)})}}function F2(s,e,t,n){let i=s.getContext(),r=new Ke,o=n.filter(D=>D.material?.uniforms?.tablet?.value===1),a=o[0].material.uniforms,c=new De,l=new De,u=new yt(new si(2,2),new It({uniforms:{evening:{value:null},blend:{value:0},zoom:{value:1},climate:a.climate,seconds:a.seconds,switches:a.switches,rgb:{value:null},z:{value:null},screenInv:{value:c},displayInv:{value:l},nibSpace:a.nibSpace,lift:a.lift,stroke:a.stroke,paths:a.paths,advance:a.advance,restHand:a.restHand,repaint:{value:!1}},depthFunc:Ma,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D rgb,z,evening; uniform float zoom,blend;
  uniform mat4 screenInv,displayInv,nibSpace;
  uniform float lift,stroke;
  uniform bool repaint;
  float sat(float a){return clamp(a,0.,1.);}
  float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
  uniform vec4 switches,climate;
  ${lc}
  ${kh}
  void main(){
   // An orthographic push changes x/y only. Interpolate colour, never
   // depth or the display mask. Moving parts use the current 3D projection.
   vec2 dims=vec2(textureSize(z,0));
   vec2 uv=(gl_FragCoord.xy/dims-.5)/zoom+.5;
   ivec2 pixel=ivec2(uv*dims);
   vec4 state=texelFetch(rgb,pixel,0);
   float depth=texelFetch(z,pixel,0).r;
   if(zoom>1.){
    vec4 smoothSample=texture2D(rgb,uv);
    state.rgb=smoothSample.rgb;
    if(depth>=1.)state.a=smoothSample.a;
   }
   if(blend>0.){
    vec3 other=zoom>1.?texture2D(evening,uv).rgb:texelFetch(evening,pixel,0).rgb;
    state.rgb=mix(state.rgb,other,blend);
   }
   if(depth>=1.){gl_FragColor=state;gl_FragDepth=depth;return;}
    vec4 world=screenInv*vec4(vec3(uv,depth)*2.-1.,1.);
    world/=world.w;
   if(repaint&&depth<1.&&abs(state.a-.5)<.225){
    vec3 local=(displayInv*world).xyz*270.;
    if(world.y*270.>249.&&world.y*270.<261.)
     state.rgb=tabletPass(world.xyz*270.,local,state.rgb);
    state.a=1.;
   }
   if(depth<.99999)state.rgb=windowLight(state.rgb,world.xyz*270.,switches.x,switches.y,switches.w);
   gl_FragColor=state;gl_FragDepth=depth;
  }`}));u.frustumCulled=!1,u.renderOrder=-9999,u.layers.set(2),e.add(u);let h,f,d="",_="",g=[],p=!1,m=!1,M=0,w=n.map(D=>{if(D.userData.living)return[D,"life"];let k=[];for(let H=D;H;H=H.parent)k.push(H.userData.name||H.name);return[D,D.userData.performer?"actor":k.includes("HeadTurn")?"face":(k.includes("Pen display")||k.includes("DrawingHand")||k.includes("Sleeve.R"))&&!k.includes("RestingHand")?"pen":""]}),y=null,x,T=!1,S=0,A=0;function v(){y&&(y.dispose(),y=null,x.children[0].material.uniforms.frame.value=null)}function b(D,k,H){if(!D||T||k*H>5e5||!k||!H){v(),s.render(e,t),{triangles:S,calls:A}=s.info.render;return}if(!x){x=new ro;let N=new yt(new si(2,2),new It({uniforms:{frame:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D frame;
      void main(){
       vec2 size=vec2(textureSize(frame,0));
       vec2 uv=gl_FragCoord.xy/size;
       vec2 p=vec2(.45,.45)/size;
       vec4 c=texture2D(frame,uv);
       vec4 s=.25*(texture2D(frame,uv+p)+texture2D(frame,uv-p)+
        texture2D(frame,uv+vec2(p.x,-p.y))+texture2D(frame,uv+vec2(-p.x,p.y)));
       float contrast=max(abs(c.a-s.a),dot(abs(c.rgb-s.rgb),vec3(.25,.55,.2)));
       gl_FragColor=mix(c,s,.57*smoothstep(.04,.18,contrast));
      }`}));N.frustumCulled=!1,x.add(N)}if(y&&(y.width!==k||y.height!==H)&&v(),y)s.setRenderTarget(y);else{if(y=new An(k,H),s.setRenderTarget(y),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE){T=!0,s.setRenderTarget(null),b(!1,k,H);return}x.children[0].material.uniforms.frame.value=y.texture}try{s.render(e,t),{triangles:S,calls:A}=s.info.render}finally{s.setRenderTarget(null)}x.children[0].layers.mask=t.layers.mask,s.render(x,t),S+=2,A++}function R(){v(),_="",d="",p=!1,t.layers.set(0);for(let D of g)D.layers.set(0);g=[],f&&(f.dispose(),f=null,u.material.uniforms.evening.value=null),h&&(h.dispose(),h=null,u.material.uniforms.rgb.value=u.material.uniforms.z.value=null)}function P(D,k,H,N=t,O=1,F=null,Y=!1){p=!1,s.getDrawingBufferSize(r);let Q=r.x,W=r.y;if(!D||m||Q*W>26e5||!Q||!W){h&&R(),b(Y,Q,W);return}u.material.uniforms.zoom.value=O;let j=a.switches.value.x,ae=[D,F!==null,Q,W,...N.matrixWorld.elements,...N.projectionMatrix.elements,...k].join("/");if(_!==ae){h&&R(),_=ae,d=D;let re=D==="pen"||D==="stroke";u.material.uniforms.repaint.value=re;for(let[V,te]of w)!o.includes(V)&&te&&(te==="life"||te==="actor"&&D!=="fx"||D===te||D==="stroke"&&te==="pen"||D==="pen"&&te==="face")&&g.push(V);for(let V of H)V&&g.push(V);for(let V of g)V.layers.set(2);h=new An(Q,W,{samples:Math.min(4,i.getParameter(i.MAX_SAMPLES)),depthTexture:new Ws(Q,W,Ni)});try{if(s.setRenderTarget(h),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("MSAA");if(a.baking.value=1,c.multiplyMatrices(N.matrixWorld,N.projectionMatrixInverse),re){l.copy(o[0].matrixWorld).invert();for(let V of o)V.material.uniforms.tablet.value=-1}F!==null&&(a.switches.value.x=1),s.render(e,N),u.material.uniforms.rgb.value=h.texture,u.material.uniforms.z.value=h.depthTexture}catch{m=!0}finally{a.switches.value.x=j,a.baking.value=0,s.setRenderTarget(null);for(let V of o)V.material.uniforms.tablet.value=1}if(m){R(),b(!1,Q,W);return}}else(!F||f)&&(p=!0,M++);if(F>0&&!f){f=new An(Q,W,{samples:h.samples});try{if(s.setRenderTarget(f),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("dusk");a.baking.value=1,a.switches.value.x=0;for(let re of o)re.material.uniforms.tablet.value=-1;s.render(e,N),u.material.uniforms.evening.value=f.texture}catch{m=!0}finally{a.baking.value=0,a.switches.value.x=j,s.setRenderTarget(null);for(let re of o)re.material.uniforms.tablet.value=1}if(m){R(),b(!1,Q,W);return}}u.material.uniforms.blend.value=F||0,t.layers.set(2);try{b(Y,Q,W)}finally{t.layers.set(0)}}return{render:P,reset:R,info:()=>({hit:p,reuse:M,triangles:S,calls:A,quick:!!y,failed:m,dual:!!f,cache:!!h,live:g.length,mode:d})}}function O2(){let s=[],e=[],t,n,i=null,r=[],o,a,c,l=[],u=[],h=[],f=()=>performance.now(),d=x=>Math.round(x*100)/100,_=x=>d(x-o);function g(x){if(!i||r.length>=48e3||x.target.closest?.("#meterStop")||x.type==="pointermove"&&!x.buttons)return;let T=f(),S=x.timeStamp,A={type:x.type,trusted:x.isTrusted,input:S<=T&&S>=0?_(S):null,handler:_(T)};r.push(A),l.push(A)}for(let x of["click","pointerdown","pointermove","pointerup","wheel","keydown"])window.addEventListener(x,g,!0);document.addEventListener("visibilitychange",x=>{i&&u.push({t:_(f()),trusted:x?.isTrusted,hidden:document.hidden})});function p(x){let T=f();if(a??(a=d(T)),!i)return;let S=JSON.stringify([x.pose,x.face,x.hand,x.pluck,x.light,x.fairy,x.night,x.hover,x.buffer,x.rain,x.steam]),A=n===void 0?null:S!==n||x.rain||x.steam;n=S;let v={...x,changed:A,commands:_(x.commands),begin:_(x.begin),t:_(T),signal:null,display:null};for(let b of l)b.frame=x.id,b.commandsMs=d(v.commands-b.handler),b.submitMs=d(v.t-b.handler);return l=[],i.push(v),i.length>=24e3&&y(),b=>{v.signal=_(b)}}let m=document.createElement("button");m.id="meterStop",m.hidden=!0,document.body.append(m),m.onclick=y;function M(x){s=[],e=[],n=void 0,r=[],i=[],l=[],u=[],h=[],o=f(),m.hidden=!1,window.PerformanceObserver?.supportedEntryTypes?.includes("event")&&(t=new PerformanceObserver(T=>{for(let S of T.getEntries())i&&S.startTime>=o&&e.length<12e3&&e.push({name:S.name,input:_(S.startTime),handler:_(S.processingStart),end:_(S.processingEnd),duration:S.duration,interaction:S.interactionId})}),t.observe({type:"event",durationThreshold:16})),m.textContent=x?"\u25CF \u0421\u0442\u043E\u043F \xB7 \u0421\u043A\u0430\u0447\u0430\u0442\u044C JSON":"\u25CF Stop \xB7 Save JSON"}function w(x){return x=x.filter(Number.isFinite).map(d).sort((T,S)=>T-S),{n:x.length,medianMs:x.length?d((x[x.length-1>>1]+x[x.length>>1])/2):null,p95Ms:x[Math.ceil(.95*x.length)-1]??null,maxMs:x.at(-1)??null}}function y(){if(!i)return;m.hidden=!0;let x=i.slice(1).flatMap((v,b)=>v.motion&&i[b].motion&&!u.some(R=>R.t>=i[b].t&&R.t<=v.t)?[v.t-i[b].t]:[]);for(let v of h){let b=i.find(R=>R.begin>=v.goal&&R.full);b&&b.flight===v.flight&&(v.frame=b.id,v.fullSubmit=d(b.t-v.goal),v.fullSignal=b.signal==null?null:d(b.signal-v.goal))}t?.disconnect();let T=new Map(i.map(v=>[v.id,v]));for(let v of r){let b=T.get(v.frame);b?.changed&&b.signal!=null&&!u.some(R=>R.t>=v.handler&&R.t<=b.signal)&&(v.changedSignal=d(b.signal-v.handler))}for(let v of h){let b=i.findIndex(R=>R.flight===v.flight&&R.begin>=v.goal);if(!(b<0))for(let R of["lodFull","dprFull"]){let P=i.slice(b).find(D=>D[R]);P?.flight===v.flight&&P.signal!=null&&(v[R]=d(P.signal-v.goal))}}let S={version:"Amber-036",life:s,paint:e,combined:i.reduce((v,b)=>v+b.combined,0),changedSignal:w(r.map(v=>v.changedSignal)),inputToCommands:w(r.map(v=>v.commandsMs)),stateAgeAtFence:w(i.filter(v=>v.signal!==null).map(v=>v.signal-v.begin)),viewport:[innerWidth,innerHeight],dpr:devicePixelRatio,readyMs:c,firstSubmitMs:a,durationMs:_(f()),motion:w(x),inputToNextSubmit:w(r.map(v=>v.submitMs)),dispatch:w(r.filter(v=>v.input!==null).map(v=>v.handler-v.input)),prepare:w(i.map(v=>v.prep)),selectIndices:w(i.map(v=>v.prepareLOD)),resize:w(i.map(v=>v.prepareSize)),commandsToSubmit:w(i.map(v=>v.t-v.commands)),submission:w(i.map(v=>v.t-v.begin)),gpuObserved:w(i.filter(v=>v.signal!=null).map(v=>v.signal-v.t)),fullRecovery:w(h.map(v=>v.fullSignal)),estimatedMissed60Hz:x.reduce((v,b)=>v+Math.max(0,Math.round(b*.06)-1),0),note:"ms. DOM timestamp, capture, CPU start/end, first fence observation. changed = render state, not pixel proof. paint = Event Timing, not canvas display. Physical input and display unknown. Null = unavailable or pending at stop.",frames:i,events:r,hidden:u,rest:h};i=null,l=[];let A=document.createElement("a");A.download="Madinas-Room-v0.38-"+Date.now()+".json",A.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/json"})),A.click(),setTimeout(()=>URL.revokeObjectURL(A.href),3e4)}return{lifecycle:x=>{i&&s.push({type:x,t:_(f())})},submit:p,begin:M,loaded:()=>c=d(f()),active:()=>!!i,settle:x=>{i&&h.push({flight:x,goal:_(f())})}}}function B2(s){let e=s.skeleton.bones.length,t=new Float32Array(16*e),n=new De;function i(){let r=s.skeleton.boneMatrices;for(let o=0;o<t.length;o+=16)n.fromArray(r,o).premultiply(s.bindMatrixInverse).multiply(s.bindMatrix).toArray(t,o)}return s.onBeforeRender=i,{value:t}}function z2(s){let e=s.geometry.attributes.skinWeight;if(!e)return!1;for(let t=0;t<e.count;t++)if(e.getX(t)!==1||e.getY(t)!==0||e.getZ(t)!==0||e.getW(t)!==0)return!1;return!0}function V2(s,e){let t=new DataView(s),n=0,i=()=>{let o=t.getUint32(n,!0);return n+=4,o};if(i()!==13834||i()!==e.length)throw Error("Missing index tiers");let r=[];for(let o=0;o<7;o++){let a=i(),c=o<2||o>=4?Math.ceil(e.length/96)*4:0;if(a%3||a>e.length)throw Error("Invalid triangle count "+[o,n,a,e.length]);let l=new Uint16Array(a),u=0;if(c){let d=new Uint8Array(s,n,c);n+=c;for(let _=0,g=0;_<e.length;_+=3,g++)d[g>>3]&1<<(g&7)&&(l[u++]=e[_],l[u++]=e[_+1],l[u++]=e[_+2])}if(u>a)throw Error("Invalid triangle mask");let h=a-u,f=new Uint8Array(s,n,2*h);for(let d=0,_=0;d<h;d++){let g=f[d]|f[h+d]<<8;_=_+(g>>>1^-(g&1))&65535,l[u+d]=_}n+=2*(a-u)+3&-4,r.push(l)}if(n!==s.byteLength)throw Error("Index mismatch");return r}var j8=`
#ifdef OCULAR
attribute vec3 color; varying vec3 tint;
#endif

#include <common>
#ifdef LOCAL_SHAPES
 attribute vec4 change0,change1,change2;
 uniform float morphTargetInfluences[MORPHTARGETS_COUNT];
#else
 #include <morphtarget_pars_vertex>
#endif
#ifdef PALETTE_SIZE
 uniform mat4 bindMatrix,bindMatrixInverse;
 uniform mat4 palette[PALETTE_SIZE];
 mat4 getBoneMatrix(const in float i){return palette[int(i)];}
#else
 #include <skinning_pars_vertex>
#endif
varying vec3 N,P,original;
varying vec2 V;
void main(){
 V=uv;original=position*470.3833;
 #ifdef OCULAR
 tint=color;
 #endif
 #include <beginnormal_vertex>
 #ifdef PALETTE_SIZE
  // Skinned positions and normals use the same linear blend. Most of the
  // body has only one or two influences. A zero weight can be skipped.
  #ifdef ONE_BONE
    mat4 skinMatrix=getBoneMatrix(skinIndex.x);
  #else
    mat4 skinMatrix=skinWeight.x*getBoneMatrix(skinIndex.x);
    if(skinWeight.y!=0.)skinMatrix+=skinWeight.y*getBoneMatrix(skinIndex.y);
    if(skinWeight.z!=0.)skinMatrix+=skinWeight.z*getBoneMatrix(skinIndex.z);
    if(skinWeight.w!=0.)skinMatrix+=skinWeight.w*getBoneMatrix(skinIndex.w);
  #endif
  objectNormal=mat3(skinMatrix)*objectNormal;
 #else
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
 #endif
 #include <begin_vertex>
 #ifdef LOCAL_SHAPES
  transformed+=change0.xyz*morphTargetInfluences[int(change0.w)];
  transformed+=change1.xyz*morphTargetInfluences[int(change1.w)];
  transformed+=change2.xyz*morphTargetInfluences[int(change2.w)];
 #else
  #include <morphtarget_vertex>
 #endif
 #ifdef PALETTE_SIZE
  transformed=(skinMatrix*vec4(transformed,1.)).xyz;
 #else
  #include <skinning_vertex>
 #endif
 N=normalize(mat3(modelMatrix)*objectNormal);
 P=(modelMatrix*vec4(transformed,1.)).xyz*270.;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
}`,Z8=`
#ifdef OCULAR
varying vec3 tint;
#endif

varying vec3 N,P,original;
varying vec2 V;
uniform sampler2D skin;
uniform vec3 tool,penBase,penAxis,lcdA,lcdB;
uniform vec3 pads[5];
uniform vec4 switches,climate;
uniform float hovered,detail;
float sat(float v){return clamp(v,0.,1.);}
vec3 srgb(vec3 x){return 1.055*pow(max(x,vec3(.00001)),vec3(1./2.4))-.055;}
// Rectangle in the reflected view direction, softened at the panel bezel.
float highlight(vec3 r,vec3 d,vec3 axis,vec3 up){
 vec3 gap=r-normalize(d);
 vec2 halfSpan=vec2(95.5,66.)*inversesqrt(dot(d,d));
 vec2 uv=abs(vec2(dot(gap,axis),dot(gap,up)))/halfSpan;
 return smoothstep(.75,.91,dot(r,normalize(d)))*(1.-smoothstep(.59,1.3,max(uv.x,uv.y)));
}
void main(){
 vec3 n=normalize(N),v=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
 vec3 c=tool;
 if(detail==1.)c=srgb(texture2D(skin,V).rgb);
 // Painted expression anchored to the bind surface. Use reflected albedo
 // here, before the studio light, panel reflections and the dusk palette.
 if(detail==1. && original.y>810. && original.y<897. && original.z>39.){
   float u=original.x-2.45,a=abs(u),y=original.y,z=original.z;
   float fade=1.-smoothstep(34.,39.5,a);
   float sx=original.x>0.?1.:-1.;
   if(y>851.){
     float orbit=(1.-smoothstep(8.,14.,abs(y-868.)))*smoothstep(3.,8.,a)*fade;
     float orbitMask=orbit*(1.-smoothstep(59.,66.,z))*smoothstep(42.,46.,z);
     float crease=y-868.2-.078*(a-21.);
     float cup=1.-smoothstep(1.8,8.5,abs(crease));
     vec3 shadow=vec3(.059,.080,.062)*cup+vec3(.017,.046,.039)*smoothstep(865.,876.,y);
     c=mix(c,vec3(.959,.628,.454)-shadow,.949*orbitMask);
     float line=a-24.8;
     float dist=y-(881.52+sx*.18+2.86*(1.-line*line*.00468)-.027*line);
     float easeIn=smoothstep(6.7,12.7,a);
     float end=1.-smoothstep(23.5,39.6,a);
     float width=(1.68+.54*end)*(.27+.73*easeIn)*(.32+.68*end);
     float hairs=sin(4.1*a-3.1*dist+.67*sin(a*2.7)-.16*dist*dist)*.061;
     float brown=(1.-smoothstep(width-.71,width+.84,abs(dist)+hairs))*easeIn*(1.-smoothstep(33.4,37.2,a));
     float browZone=smoothstep(874.,879.4,y)*(1.-smoothstep(888.,893.,y))*smoothstep(2.,7.,a)*fade*smoothstep(47.,53.,z);
     float lifted=.41+.28*smoothstep(-1.6,2.1,dist)+.17*end;
     vec3 brow=mix(vec3(.18,.067,.067),vec3(.435,.219,.163),lifted)+.158*(c-.34)+.119*hairs;
     vec3 base=mix(c,vec3(.937,.596,.437)-vec3(.062,.086,.061)*(1.-smoothstep(876.,884.,y)),.92);
     c=mix(c,mix(base,brow,brown),browZone);
   }
   vec2 blushUV=(vec2(a,y)-vec2(23.4,849.))/vec2(12.,7.6);
   float flush=max(0.,1.-.39*dot(blushUV,blushUV))*fade*smoothstep(45.,57.,z);
   c+=vec3(.029,-.039,-.012)*flush*flush;
   if(y>818. && y<839. && a<23. && z>49.){
     float bow=y-829.4-.0092*a*a;
     float cupid=1.-smoothstep(.2,4.2,abs(a-3.5));
     float w=1.-smoothstep(5.,19.2,a);
     float line=1.-smoothstep(.0,.91,abs(bow));
     float upper=smoothstep(-.4,.51,bow)*(1.-smoothstep((1.05+cupid*.69)*w,(2.57+cupid*.92)*w+.5,bow));
     float lower=(1.-smoothstep(2.56*w,4.5*w+.6,abs(bow)))*(1.-smoothstep(-.5,.4,bow));
     float mouth=smoothstep(51.,59.,z)*(1.-smoothstep(14.,19.,a));
     c+=mouth*(upper*vec3(-.052,-.096,-.058)+lower*vec3(.041,-.052,-.017)-line*vec3(.136,.102,.069));
     float shine=1.-smoothstep(.06,.78,abs(bow+1.97));
     c+=mouth*shine*(1.-smoothstep(1.,7.,abs(u+1.)))*vec3(.101,.059,.044);
   }
 }
 float day=switches.x,lamp=switches.y,wet=switches.w;
 vec3 window=normalize(vec3(.33,.51,-.82)),screen=normalize(vec3(-.91,.12,-.32));
 float soft=smoothstep(-.48,.76,dot(screen,n));
 float sun=smoothstep(-.26,.95,dot(n,window));
 float edge=pow(1.-sat(dot(n,v)),2.3);
 vec3 rim=mix(vec3(.39,.4,.99),vec3(1.,.51,.205),day);
 float lampH=smoothstep(-.5,.92,dot(n,normalize(vec3(-.91,.54,.31))));
 vec3 noon=c*(vec3(.677,.538,.61)+soft*vec3(.306,.262,.245)+sun*vec3(.29,.215,.165));
 noon+=vec3(.035,.015,.029)+sun*sun*vec3(.123,.058,.018)*(1.-wet*.5);
 vec3 dusk=c*(vec3(.408,.37,.548)+vec3(.226,.255,.37)*soft+sun*vec3(.178,.152,.296))+vec3(.044,.045,.112);
 dusk+=lampH*lamp*(c*vec3(.229,.082,.026)+vec3(.051,.031,.009));
 vec3 rgb=mix(dusk,noon,day);
 rgb+=edge*(.071+.17*sun)*rim+vec3(.03,.025,.02)*pow(max(0.,dot(n,normalize(v+screen))),22.);
 rgb=mix(rgb,rgb*vec3(.90,.95,1.02),wet*.53);
 float atSeat=1.-smoothstep(145.,171.,P.y);
 float atFloor=1.-smoothstep(.0,15.,P.y);
 float seated=smoothstep(530.,586.,P.x)*smoothstep(90.,138.,P.y);
 rgb*=1.-.29*atSeat*seated-.25*atFloor;
 rgb*=1.-.086*(1.-smoothstep(250.,302.,P.y))*(1.-smoothstep(514.,560.,P.x))*smoothstep(243.,256.,P.y);
 rgb+=hovered*vec3(.096,.049,.025);
 #ifdef OCULAR
 c=srgb(tint);
 if(detail>2.5){
   float hi=pow(max(0.,dot(n,normalize(v+screen))),10.);
   rgb=c*mix(vec3(.71,.61,.90),vec3(.99,.84,.83),day)*(.68+.30*soft+.26*sun)+edge*rim*.14+vec3(.035,.024,.059)+hi*vec3(.13,.12,.14);
   float dark=0.;
   for(int j=0;j<5;j++){vec3 dp=pads[j]-P;dark+=exp(-dot(dp,dp)/39.);}
   rgb*=1.-min(.47,.35*dark);
   rgb*=.68+.32*smoothstep(251.,258.,P.y);
 }else if(detail>1.5){
   rgb=c*mix(vec3(.82,.77,.91),vec3(.99,.93,.938),day)*(.82+.18*soft);
   rgb+=vec3(.046,.015,.013)+vec3(.002,.021,.067)*(1.-day);
 }else{
   float lightSkin=smoothstep(.57,.84,c.r);
   float eyeHeight=original.y-868.6-.078*(abs(original.x-2.45)-21.);
   float cup=1.-smoothstep(1.8,8.5,abs(eyeHeight));
   vec3 target=vec3(.959,.628,.454)-vec3(.059,.080,.062)*cup-vec3(.017,.046,.039)*smoothstep(2.,9.,eyeHeight);
   c=mix(c,target,lightSkin*.97);
   vec3 litDay=c*(vec3(.677,.538,.61)+soft*vec3(.306,.262,.245)+sun*vec3(.29,.215,.165))+vec3(.035,.015,.029)+sun*sun*vec3(.123,.058,.018)*(1.-wet*.5);
   vec3 litEvening=c*(vec3(.408,.37,.548)+vec3(.226,.255,.37)*soft+sun*vec3(.178,.152,.296))+vec3(.044,.045,.112);
   litEvening+=lampH*lamp*(c*vec3(.229,.082,.026)+vec3(.051,.031,.009));
   rgb=mix(litEvening,litDay,day);
 }
 rgb+=hovered*vec3(.096,.049,.025);
 #endif
 // Contact around the mouse shell is evaluated in the animated mouse frame.
 if(detail==1.&&abs(original.x)>128.&&original.y<505.&&original.y>380.){
   vec3 rel=P-penBase;
   vec3 at=vec3(dot(rel,penAxis),rel.y-6.,dot(rel,cross(penAxis,vec3(0.,1.,0.))));
   float dist=max(0.,length(at/vec3(21.,8.,11.))-1.);
   float press=exp(-dist*dist*11.);
   float shade=0.;
   for(int j=0;j<5;j++){
    vec3 dp=pads[j]-P;
    shade+=sat(.11+dot(n,dp)*.14)*exp(-dot(dp,dp)/104.);
   }
   float mixHand=smoothstep(128.,155.,abs(original.x))*(1.-smoothstep(477.,505.,original.y));
   float ao=clamp(.24*press+.18*shade,0.,.39);
   rgb*=1.-mixHand*ao*vec3(.80,1.10,1.22);
   rgb+=mixHand*vec3(.035,.025,.02)*pow(sat(dot(n,normalize(v+screen))),7.);
 }
 // A warm grazing edge on the hair and wool, plus the soft cool fill from both screens.
 if(detail==1.||detail==1.25){
   float upright=smoothstep(645.,695.,original.y);
   float thread=smoothstep(.15,.83,c.r-c.b)*(1.-upright);
   float warm=smoothstep(.02,.85,dot(n,window));
   float nearWindow=pow(1.-sat(dot(n,v)),2.)*warm;
   float lampFill=lamp*smoothstep(-.04,.91,dot(n,normalize(vec3(-.81,.49,.27))));
   rgb+=nearWindow*mix(vec3(.132,.176,.28),vec3(.32,.147,.044),day)*(1.-wet*.76);
   rgb+=vec3(.079,.029,.009)*lampFill*(1.-.44*day);
   rgb+=vec3(.012,.036,.083)*soft*(1.-day)*(.54+.46*upright);
   rgb+=thread*vec3(.021,.009,.003)*sin(original.y*.28+.034*original.x);
 }
 float am=climate.x,noonWeight=climate.y,late=climate.z,ice=climate.w;
 vec3 keyTint=vec3(.92,.983,1.054)*am+vec3(.834,1.014,1.129)*noonWeight+vec3(.742,.836,.998)*late+vec3(.88,.993,1.064)*wet+vec3(.987,1.064,1.123)*ice;
 rgb*=vec3(1.-am-noonWeight-late-wet-ice)+keyTint;
 rgb+=am*vec3(.059,.057,.056)+noonWeight*vec3(.047,.054,.041);
 rgb+=sun*(am*vec3(.12,.098,.047)+noonWeight*vec3(.059,.089,.092));
 rgb+=late*(soft*vec3(.07,.058,.099)+sun*vec3(.049,.084,.23));
 rgb+=ice*(.29+sun)*vec3(.102,.125,.184)+wet*vec3(.033,.058,.073)*sun;
 // The LCDs have different positions, aspect and chroma. The two RGB
 // samples come from the same timeline as the fox and graph editor.
 if(detail>0.&&detail<2.5){
   vec3 da=vec3(316.169,337.823,567.875)-P;
   vec3 db=vec3(456.831,338.075,409.482)-P;
   vec3 a=normalize(da),b=normalize(db);
   float A=smoothstep(-.17,.97,dot(a,n))*min(1.34,96500./(dot(da,da)+18000.));
   float B=smoothstep(-.17,.97,dot(b,n))*min(1.34,80800./(dot(db,db)+18000.));
   vec3 castA=vec3(.052,.073,.126)+(lcdA-vec3(.31,.28,.343))*1.18;
   vec3 castB=vec3(.02,.068,.142)+(lcdB-vec3(.199,.215,.286))*1.21;
   float faceZone=smoothstep(324.,366.,P.y)*(1.-smoothstep(412.,439.,P.y));
   float atHands=(1.-smoothstep(266.,316.,P.y))*smoothstep(245.,256.,P.y);
   vec3 spill=(A*castA+B*castB)*(.34+.68*(1.-day))*(.31+.46*faceZone+.15*atHands);
   vec3 ray=reflect(-v,n);
   if(detail>1.5){
     float first=highlight(ray,da,vec3(.181,0.,-.983),vec3(-.171,.985,-.031));
     float second=highlight(ray,db,vec3(.824,0.,-.566),vec3(-.112,.980,-.163));
     rgb+=spill*.31+vec3(.144,.162,.213)*(first+.72*second)*(.77-.24*day);
   }else{
     float glossy=pow(sat(dot(normalize(v+a),n)),23.)+.62*pow(sat(dot(normalize(v+b),n)),18.);
     rgb+=spill*(.83+.28*glossy);
     if(detail==1.||detail==1.25){
       float jaw=smoothstep(763.,815.,original.y)*(1.-smoothstep(826.,845.,original.y));
       // Avoid a uniform pink wash on the face. Keep the warm key in the
       // light and a cooler penumbra below the chin and temples.
       float cheek=smoothstep(.43,.69,c.r)*faceZone;
       float warmKey=smoothstep(-.23,.54,dot(n,normalize(vec3(-.68,.37,.57))));
       rgb*=1.-.092*cheek*(1.-warmKey)-.172*jaw*smoothstep(-.26,.68,-n.y);
       rgb+=cheek*warmKey*lamp*vec3(.061,.020,.008);
       rgb+=cheek*glossy*vec3(.022,.015,.009);
       float bun=smoothstep(360.,438.,P.y)*(1.-smoothstep(.15,.43,c.g));
       rgb+=bun*(.65*edge+.23)*sun*mix(vec3(.067,.086,.21),vec3(.219,.090,.024),day);
       rgb*=1.-.073*bun*(1.-sun);
       // Short pairs of knit stitches. Object-space coordinates lock the
       // pattern to the undeformed sweater throughout the spine animation.
       float knit=smoothstep(.21,.41,c.r-c.g)*smoothstep(383.,519.,original.y)*(1.-smoothstep(702.,772.,original.y));
       vec2 stitch=vec2(.36*original.x+.16*original.z,.46*original.y);
       float falloff=1.-smoothstep(1.45,3.8,max(fwidth(stitch.x),fwidth(stitch.y)));
       float cord=sin(stitch.y+1.6*abs(sin(stitch.x)));
       float velvet=pow(sat(1.-dot(n,v)),1.6);
       rgb+=knit*(falloff*vec3(.021,.012,.007)*cord+vec3(.084,.038,.019)*velvet);
     }
   }
 }
 gl_FragColor=vec4(clamp(rgb,0.,1.),1.);
}`;function hc(s,e){let t=s.array,n=new Uint32Array(e+1),i=new t.constructor(t.length);for(let r=0;r<t.length;r+=3)n[1+Math.min(t[r],t[r+1],t[r+2])]+=3;for(let r=1;r<=e;r++)n[r]+=n[r-1];for(let r=0;r<t.length;r+=3){let o=t[r],a=t[r+1],c=t[r+2],l=Math.min(o,a,c),u=n[l];i[u]=o,i[u+1]=a,i[u+2]=c,n[l]+=3}return new dt(i,1)}function K8(s){let e=s.morphAttributes.position;if(!s.morphTargetsRelative||!e?.length||e.length>8||s.morphAttributes.normal)return!1;let t=s.attributes.position.count,n=Array.from({length:3},()=>new Float32Array(4*t));for(let i=0;i<t;i++){let r=0;for(let o=0;o<e.length;o++){let a=e[o],c=a.getX(i),l=a.getY(i),u=a.getZ(i);if(c===0&&l===0&&u===0)continue;if(r===3)return!1;let h=n[r++],f=i*4;h[f]=c,h[f+1]=l,h[f+2]=u,h[f+3]=o}}return n.forEach((i,r)=>s.setAttribute("change"+r,new dt(i,4))),!0}function H2(s,e,t,n,i=0){let r=s.scene;r.position.set(632/270,0,623/270),e.add(r);let o=new Xl(r),a=s.animations[0],c=o.clipAction(a);if(!a||a.duration<59.99)throw Error("Missing animation take");c.play(),o.update(0);let l=new U,u=new U,h=Array.from({length:5},()=>new U),f=[];r.traverse(J=>{if(!J.isSkinnedMesh)return;let le=J.material.map;le&&(le.anisotropy=4),J.frustumCulled=!1,J.userData.hit="I",J.userData.performer=!0;let ye=new U(.22,.2,.34),ee=J.name==="Eyes",we=J.name==="Lids",de=J.name==="Mouse",Fe=ee||we||de;J.material=new It({defines:Fe?{OCULAR:1}:{},side:Fe?qt:bi,vertexShader:j8,fragmentShader:Z8,uniforms:{lcdA:t.lcdA,lcdB:t.lcdB,penBase:{value:l},penAxis:{value:u},pads:{value:h},skin:{value:le},detail:{value:de?3:ee?2:we?1.25:+!!le},switches:t.switches,climate:t.climate,hovered:{value:0},tool:{value:ye}}}),K8(J.geometry)&&(J.material.defines.LOCAL_SHAPES=1);let it=J.skeleton,Mt=it.bones.length;Mt*4+64<=i&&(it.boneTexture||it.computeBoneTexture(),J.material.defines.PALETTE_SIZE=Mt,z2(J)&&(J.material.defines.ONE_BONE=1),J.material.uniforms.palette=B2(J)),f.push(J)});let d=f.find(J=>J.morphTargetInfluences?.length===6),_=d.geometry.index,[g,p,m,M,w,y,x]=V2(n,_.array).map(J=>new dt(J,1)),T=["Eyes","Lids"].map((J,le)=>{let ye=f.find(ee=>ee.name===J).geometry;return{g:ye,full:ye.index,low:le?M:m}}),S=d.geometry.attributes.position.count,A=hc(_,S),v=hc(g,S),b=hc(w,S),R=hc(y,S),P=hc(x,S),D=!0;function k(J,le=!1){d.geometry.setIndex(J===3?b:J===4?R:J===5?P:J===2?p:D?J?v:A:J?g:_);for(let ye of T)ye.g.setIndex(J===2||J===3||J===5||J===4&&le?ye.low:ye.full)}let H=J=>{D=J},N=r.getObjectByName("Head"),O=N.quaternion.clone(),F=new vt,Y=new U,Q=r.getObjectByName("MouseRoot"),W=["Thumb","Index","Middle","Ring","Little"].map(J=>r.getObjectByName(J+"03R")),j=ac.map(J=>r.getObjectByName(J)),ae=f.find(J=>J.morphTargetInfluences?.length===6).morphTargetInfluences,re=f.find(J=>J.name==="Lids").morphTargetInfluences,V=new U,te=new vt,ne=new vt,he=j.map(J=>({p:J.position.clone(),q:J.quaternion.clone()})),Ee=Object.fromEntries(ac.map(J=>[J,{p:new U,q:new vt}])),Pe=!1,nt=[],He=[];function I(J,le=0,ye){Pe&&(j.forEach((ee,we)=>{ee.position.copy(he[we].p),ee.quaternion.copy(he[we].q)}),nt.forEach((ee,we)=>ae[we]=ee),He.forEach((ee,we)=>re[we]=ee),Pe=!1),N.quaternion.copy(O),o.setTime(J*a.duration),O.copy(N.quaternion),le&&N.quaternion.multiply(F.setFromEuler(new Hn(0,le*.42,-le*.23))),r.updateMatrixWorld(!0),ye&&ye.age>ye.wait&&(Pe=!0,nt=ae.slice(),He=re.slice(),j.forEach((ee,we)=>{he[we].p.copy(ee.position),he[we].q.copy(ee.quaternion);let de=Ee[ac[we]];de.p.setFromMatrixPosition(ee.matrixWorld).multiplyScalar(270),de.q.setFromRotationMatrix(ee.matrixWorld).normalize()}),l2(Ee,ae,re,ye),j.forEach((ee,we)=>{let de=Ee[ac[we]];ee.position.copy(ee.parent.worldToLocal(V.copy(de.p).divideScalar(270))),ee.quaternion.copy(ee.parent.getWorldQuaternion(ne).invert().multiply(de.q)),ee.updateWorldMatrix(!1,!1)}),r.updateMatrixWorld(!0)),l.setFromMatrixPosition(Q.matrixWorld).multiplyScalar(270),u.set(1,0,0).transformDirection(Q.matrixWorld);for(let ee=0;ee<5;ee++){let we=W[ee];h[ee].set(0,(ee<3?3.63:2.72)/270,0).applyMatrix4(we.matrixWorld).multiplyScalar(270)}}return I(0),{sort:H,local:!!d.material.defines.LOCAL_SHAPES,uniformRig:!!d.material.uniforms.palette,overview:k,update:I,parts:f,hero:r,tip:Q,clip:a,check:()=>({face:ae.slice(),lid:re.slice(),bones:j.map(J=>J.getWorldPosition(V).multiplyScalar(270).toArray().concat(J.getWorldQuaternion(te).toArray()))}),spot:()=>Q.getWorldPosition(Y).multiplyScalar(270).toArray()}}function G2(s,e,t){let n=0,i=0;e.userData.flex=r=>{n=r,s.update(r,i,e.userData.reaction)},t.userData.greet=()=>{let r=t.rotation.y-t.userData.r0.y;Math.abs(r-i)>1e-5&&(i=r,s.update(n,i,e.userData.reaction))}}function W2(s){let e=new DataView(s),t=e.getUint32(0,!0),n=4+12*t,i=new Uint8Array(s,n),r=i.slice();for(let o=0;o<t;o++){let a=4+o*12,c=e.getUint32(a,!0),l=e.getUint32(a+4,!0),u=e.getUint32(a+8,!0),h=u&255;if(!h||c+l>r.length||l%h)throw Error("Asset format");if(u===1026){for(let d=0,_=0;d<l/2;d++){let g=i[c+d]|i[c+d+l/2]<<8;_=_+(g>>>1^-(g&1))&65535,r[c+2*d]=_,r[c+2*d+1]=_>>8}continue}let f=c;for(let d=0;d<h;d++){let _=0;for(let g=c+d;g<c+l;g+=h){let p=i[f++];_=u&512?_^p:u&256?_+p&255:p,r[g]=_}}}return r.buffer}function Od(s,e){if(e===cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ra||e===nc){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ra)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var dc=class extends bs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=js.extractUrlBase(e);o=js.resolveURL(l,this.path)}else o=js.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new xa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Z2){try{o[rt.KHR_BINARY_GLTF]=new op(e)}catch(h){i&&i(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new dp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new Gd;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new ap(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new lp;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new cp;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function J8(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hd=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Tn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gl(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hl(u),l.distance=h;break;case"spot":l=new Vl(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Qs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Gd=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Mi}extendParams(e,t,n){let i=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,un))}return Promise.all(i)}},Wd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Xd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(a,a)}return Promise.all(r)}},qd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Yd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,un)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],Tn),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},$d=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],Tn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,un)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},np=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ip=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},sp=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},rp=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==zi.TRIANGLES&&l.mode!==zi.TRIANGLE_STRIP&&l.mode!==zi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let _ of h){let g=new De,p=new U,m=new vt,M=new U(1,1,1),w=new oo(_.geometry,_.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),w.setMatrixAt(y,g.compose(p,m,M));for(let y in c)if(y==="_COLOR_0"){let x=c[y];w.instanceColor=new Mr(x.array,x.itemSize,x.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&_.geometry.setAttribute(y,c[y]);Xt.prototype.copy.call(w,_),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Z2="glTF",fc=12,X2={JSON:1313821514,BIN:5130562},op=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Z2)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-fc,r=new DataView(e,fc),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===X2.JSON){let l=new Uint8Array(e,fc+o,a);this.content=n.decode(l)}else if(c===X2.BIN){let l=fc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ap=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=hp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=hp[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Oa[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let _ in d.attributes){let g=d.attributes[_],p=c[_];p!==void 0&&(g.normalized=p)}h(d)},a,l,Tn,f)})})}},lp=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},cp=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Uh=class extends Xs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,_=e*l,g=_-l,p=-2*d+3*f,m=d-f,M=1-p,w=m-f+h;for(let y=0;y!==a;y++){let x=o[g+y+a],T=o[g+y+c]*u,S=o[_+y+a],A=o[_+y]*u;r[y]=M*x+w*T+p*S+m*A}return r}},$8=new vt,up=class extends Uh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return $8.fromArray(r).normalize().toArray(r),r}},zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},q2={9728:Sn,9729:bn,9984:Ou,9985:wa,9986:fo,9987:ss},Y2={33071:ps,33648:ca,10497:yr},Bd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Q8={CUBICSPLINE:void 0,LINEAR:no,STEP:to},zd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new lo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),s.DefaultMaterial}function So(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function tM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function nM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iM(s){let e,t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vd(t.attributes):e=s.indices+":"+Vd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Vd(s.targets[n]);return e}function Vd(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function fp(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var rM=new De,dp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J8,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Bl(this.options.manager):this.textureLoader=new Wl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return So(r,a,i),Qs(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(js.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Bd[i.type],a=Oa[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new dt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Bd[i.type],l=Oa[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,g,p;if(d&&d!==h){let m=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,w=t.cache.get(M);w||(g=new l(a,m*d,i.count*d/u),w=new ma(g,d/u),t.cache.add(M,w)),p=new ga(w,c,f%d/u,_)}else a===null?g=new l(i.count*c):g=new l(a,f,i.count*c),p=new dt(g,c,_);if(i.sparse!==void 0){let m=Bd.SCALAR,M=Oa[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,x=new M(o[1],w,i.sparse.count*m),T=new l(o[2],y,i.sparse.count*c);a!==null&&(p=new dt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,A=x.length;S<A;S++){let v=x[S];if(p.setX(v,T[S*c]),c>=2&&p.setY(v,T[S*c+1]),c>=3&&p.setZ(v,T[S*c+2]),c>=4&&p.setW(v,T[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=_}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=q2[f.magFilter]||bn,u.minFilter=q2[f.minFilter]||ss,u.wrapS=Y2[f.wrapS]||yr,u.wrapT=Y2[f.wrapT]||yr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Sn&&u.minFilter!==bn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let p=new hn(g);p.needsUpdate=!0,f(p)}),t.load(js.resolveURL(h,r.path),_,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Qs(h,o),h.userData.mimeType=o.mimeType||sM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ya,ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new va,ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return lo}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=i[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Tn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,un)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=qt);let u=r.alphaMode||zd.OPAQUE;if(u===zd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===zd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mi&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Mi&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mi){let h=r.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],Tn)}return r.emissiveTexture!==void 0&&o!==Mi&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,un)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Qs(h,r),t.associations.set(h,{materials:e}),r.extensions&&So(i,h,r),h})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return j2(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=iM(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=j2(new Gn,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?eM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,_=u.length;d<_;d++){let g=u[d],p=o[d],m,M=l[d];if(p.mode===zi.TRIANGLES||p.mode===zi.TRIANGLE_STRIP||p.mode===zi.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Il(g,M):new yt(g,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===zi.TRIANGLE_STRIP?m.geometry=Od(m.geometry,nc):p.mode===zi.TRIANGLE_FAN&&(m.geometry=Od(m.geometry,Ra));else if(p.mode===zi.LINES)m=new Dl(g,M);else if(p.mode===zi.LINE_STRIP)m=new ao(g,M);else if(p.mode===zi.LINE_LOOP)m=new kl(g,M);else if(p.mode===zi.POINTS)m=new Ul(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&nM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Qs(m,r),p.extensions&&So(i,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,_=h.length;d<_;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&So(i,h[0],r),h[0];let f=new ns;r.extensions&&So(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,_=h.length;d<_;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(po.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ms(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new De;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ll(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],_=i.samplers[d.sampler],g=d.target,p=g.node,m=i.parameters!==void 0?i.parameters[_.input]:_.input,M=i.parameters!==void 0?i.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",M)),l.push(_),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],_=h[2],g=h[3],p=h[4],m=[];for(let M=0,w=f.length;M<w;M++){let y=f[M],x=d[M],T=_[M],S=g[M],A=p[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let v=n._createAnimationTracks(y,x,T,S,A);if(v)for(let b=0;b<v.length;b++)m.push(v[b])}return new co(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,rM)});for(let d=0,_=h.length;d<_;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new _a:l.length>1?u=new ns:l.length===1?u=l[0]:u=new Xt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Qs(u,r),r.extensions&&So(n,u,r),r.matrix!==void 0){let h=new De;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ns;n.name&&(r.name=i.createUniqueName(n.name)),Qs(r,n),n.extensions&&So(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof ii||f instanceof hn)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Er[r.path]===Er.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Er[r.path]){case Er.weights:l=vs;break;case Er.rotation:l=ys;break;case Er.translation:case Er.scale:l=xs;break;default:switch(n.itemSize){case 1:l=vs;break;case 2:case 3:default:l=xs;break}break}let u=i.interpolation!==void 0?Q8[i.interpolation]:no,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let _=new l(c[f]+"."+Er[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=fp(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ys?up:Uh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oM(s,e,t){let n=e.attributes,i=new En;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let u=fp(Oa[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){let g=fp(Oa[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ni;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function j2(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=hp[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return at.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Qs(s,e),oM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?tM(s,e.targets,t):s})}function er(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function ig(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var di={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},za={duration:.5,overwrite:!1,delay:0},Lp,Cn,Ut,Hi=1e8,Ct=1/Hi,bp=Math.PI*2,aM=bp/4,lM=0,sg=Math.sqrt,cM=Math.cos,uM=Math.sin,mn=function(e){return typeof e=="string"},Jt=function(e){return typeof e=="function"},nr=function(e){return typeof e=="number"},Xh=function(e){return typeof e>"u"},Cs=function(e){return typeof e=="object"},fi=function(e){return e!==!1},Dp=function(){return typeof window<"u"},Nh=function(e){return Jt(e)||mn(e)},rg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Un=Array.isArray,Mp=/(?:-?\.?\d|\.)+/gi,kp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ro=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,pp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Up=/[+-]=-?[.\d]+/,og=/[^,'"\[\]\s]+/gi,hM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Yt,Es,wp,Np,Ti={},zh={},ag,lg=function(e){return(zh=Va(e,Ti))&&Nn},qh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},yc=function(e,t){return!t&&console.warn(e)},cg=function(e,t){return e&&(Ti[e]=t)&&zh&&(zh[e]=t)||Ti},xc=function(){return 0},fM={suppressEvents:!0,isStart:!0,kill:!1},Fh={suppressEvents:!0,kill:!1},dM={suppressEvents:!0},Fp={},Cr=[],Sp={},ug,ui={},mp={},K2=30,Oh=[],Op="",Bp=function(e){var t=e[0],n,i;if(Cs(t)||Jt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Oh.length;i--&&!Oh[i].targetTest(t););n=Oh[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Gp(e[i],n)))||e.splice(i,1);return e},Pr=function(e){return e._gsap||Bp(Gi(e))[0]._gsap},zp=function(e,t,n){return(n=e[t])&&Jt(n)?e[t]():Xh(n)&&e.getAttribute&&e.getAttribute(t)||n},qn=function(e,t){return(e=e.split(",")).forEach(t)||e},$t=function(e){return Math.round(e*1e5)/1e5||0},ln=function(e){return Math.round(e*1e7)/1e7||0},Co=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},pM=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Vh=function(){var e=Cr.length,t=Cr.slice(0),n,i;for(Sp={},Cr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Vp=function(e){return!!(e._initted||e._startAt||e.add)},hg=function(e,t,n,i){Cr.length&&!Cn&&Vh(),e.render(t,n,i||!!(Cn&&t<0&&Vp(e))),Cr.length&&!Cn&&Vh()},fg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(og).length<2?t:mn(e)?e.trim():e},dg=function(e){return e},Ai=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},mM=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Va=function(e,t){for(var n in t)e[n]=t[n];return e},J2=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Cs(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Hh=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},gc=function(e){var t=e.parent||Yt,n=e.keyframes?mM(Un(e.keyframes)):Ai;if(fi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},gM=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},pg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Yh=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Ir=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},To=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},_M=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Tp=function(e,t,n,i){return e._startAt&&(Cn?e._startAt.revert(Fh):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},vM=function s(e){return!e||e._ts&&s(e.parent)},$2=function(e){return e._repeat?Ha(e._tTime,e=e.duration()+e._rDelay)*e:0},Ha=function(e,t){var n=Math.floor(e=ln(e/t));return e&&n===e?n-1:n},Gh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},jh=function(e){return e._end=ln(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ct)||0))},Zh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=ln(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),jh(e),n._dirty||To(n,e)),e},mg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Gh(e.rawTime(),t),(!t._dur||wc(0,t.totalDuration(),n)-t._tTime>Ct)&&t.render(n,!0)),To(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ct}},Rs=function(e,t,n,i){return t.parent&&Ir(t),t._start=ln((nr(n)?n:n||e!==Yt?Vi(e,n,t):e._time)+t._delay),t._end=ln(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),pg(e,t,"_first","_last",e._sort?"_start":0),Ap(t)||(e._recent=t),i||mg(e,t),e._ts<0&&Zh(e,e._tTime),e},gg=function(e,t){return(Ti.ScrollTrigger||qh("scrollTrigger",t))&&Ti.ScrollTrigger.create(t,e)},_g=function(e,t,n,i,r){if(qp(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Cn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ug!==hi.frame)return Cr.push(e),e._lazy=[r,i],1},yM=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Ap=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},xM=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&yM(e)&&!(!e._initted&&Ap(e))||(e._ts<0||e._dp._ts<0)&&!Ap(e))?0:1,a=e._rDelay,c=0,l,u,h;if(a&&e._repeat&&(c=wc(0,e._tDur,t),u=Ha(c,a),e._yoyo&&u&1&&(o=1-o),u!==Ha(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||Cn||i||e._zTime===Ct||!t&&e._zTime){if(!e._initted&&_g(e,t,i,n,c))return;for(h=e._zTime,e._zTime=t||(n?Ct:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=c,l=e._pt;l;)l.r(o,l.d),l=l._next;t<0&&Tp(e,t,n,!0),e._onUpdate&&!n&&Si(e,"onUpdate"),c&&e._repeat&&!n&&e.parent&&Si(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Ir(e,1),!n&&!Cn&&(Si(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},bM=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Ga=function(e,t,n,i){var r=e._repeat,o=ln(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:ln(o*(r+1)+e._rDelay*r):o,a>0&&!i&&Zh(e,e._tTime=e._tDur*a),e.parent&&jh(e),n||To(e.parent,e),e},Q2=function(e){return e instanceof Rn?To(e):Ga(e,e._dur)},MM={_start:0,endTime:xc,totalDuration:xc},Vi=function s(e,t,n){var i=e.labels,r=e._recent||MM,o=e.duration()>=Hi?r.endTime(!1):e._dur,a,c,l;return mn(t)&&(isNaN(t)||t in i)?(c=t.charAt(0),l=t.substr(-1)==="%",a=t.indexOf("="),c==="<"||c===">"?(a>=0&&(t=t.replace(/=/,"")),(c==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(c=parseFloat(t.charAt(a-1)+t.substr(a+1)),l&&n&&(c=c/100*(Un(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+c:o+c)):t==null?o:+t},_c=function(e,t,n){var i=nr(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,c;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,c=n;c&&!("immediateRender"in a);)a=c.vars.defaults||{},c=fi(c.vars.inherit)&&c.parent;o.immediateRender=fi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new rn(t[0],o,t[r+1])},Lr=function(e,t){return e||e===0?t(e):t},wc=function(e,t,n){return n<e?e:n>t?t:n},Pn=function(e,t){return!mn(e)||!(t=hM.exec(e))?"":t[1]},wM=function(e,t,n){return Lr(n,function(i){return wc(e,t,i)})},Ep=[].slice,vg=function(e,t){return e&&Cs(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Cs(e[0]))&&!e.nodeType&&e!==Es},SM=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return mn(i)&&!t||vg(i,1)?(r=n).push.apply(r,Gi(i)):n.push(i)})||n},Gi=function(e,t,n){return Ut&&!t&&Ut.selector?Ut.selector(e):mn(e)&&!n&&(wp||!Wa())?Ep.call((t||Np).querySelectorAll(e),0):Un(e)?SM(e,n):vg(e)?Ep.call(e,0):e?[e]:[]},Rp=function(e){return e=Gi(e)[0]||yc("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Gi(t,n.querySelectorAll?n:n===e?yc("Invalid scope")||Np.createElement("div"):e)}},yg=function(e){return e.sort(function(){return .5-Math.random()})},xg=function(e){if(Jt(e))return e;var t=Cs(e)?e:{each:e},n=Ao(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,c=isNaN(i)||a,l=t.axis,u=i,h=i;return mn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&c&&(u=i[0],h=i[1]),function(f,d,_){var g=(_||t).length,p=o[g],m,M,w,y,x,T,S,A,v;if(!p){if(v=t.grid==="auto"?0:(t.grid||[1,Hi])[1],!v){for(S=-Hi;S<(S=_[v++].getBoundingClientRect().left)&&v<g;);v<g&&v--}for(p=o[g]=[],m=c?Math.min(v,g)*u-.5:i%v,M=v===Hi?0:c?g*h/v-.5:i/v|0,S=0,A=Hi,T=0;T<g;T++)w=T%v-m,y=M-(T/v|0),p[T]=x=l?Math.abs(l==="y"?y:w):sg(w*w+y*y),x>S&&(S=x),x<A&&(A=x);i==="random"&&yg(p),p.max=S-A,p.min=A,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(v>g?g-1:l?l==="y"?g/v:v:Math.max(v,g/v))||0)*(i==="edges"?-1:1),p.b=g<0?r-g:r,p.u=Pn(t.amount||t.each)||0,n=n&&g<0?Cg(n):n}return g=(p[f]-p.min)/p.max||0,ln(p.b+(n?n(g):g)*p.v)+p.u}},Cp=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=ln(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(nr(n)?0:Pn(n))}},bg=function(e,t){var n=Un(e),i,r;return!n&&Cs(e)&&(i=n=e.radius||Hi,e.values?(e=Gi(e.values),(r=!nr(e[0]))&&(i*=i)):e=Cp(e.increment)),Lr(t,n?Jt(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),c=parseFloat(r?o.y:0),l=Hi,u=0,h=e.length,f,d;h--;)r?(f=e[h].x-a,d=e[h].y-c,f=f*f+d*d):f=Math.abs(e[h]-a),f<l&&(l=f,u=h);return u=!i||l<=i?e[u]:o,r||u===o||nr(o)?u:u+Pn(o)}:Cp(e))},Mg=function(e,t,n,i){return Lr(Un(e)?!t:n===!0?!!(n=0):!i,function(){return Un(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},TM=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},AM=function(e,t){return function(n){return e(parseFloat(n))+(t||Pn(n))}},EM=function(e,t,n){return Sg(e,t,0,1,n)},wg=function(e,t,n){return Lr(n,function(i){return e[~~t(i)]})},RM=function s(e,t,n){var i=t-e;return Un(e)?wg(e,s(0,e.length),t):Lr(n,function(r){return(i+(r-e)%i)%i+e})},CM=function s(e,t,n){var i=t-e,r=i*2;return Un(e)?wg(e,s(0,e.length-1),t):Lr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},Xa=function(e){for(var t=0,n="",i,r,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",r=e.substr(i+7,o-i-7).match(a?og:Mp),n+=e.substr(t,i-t)+Mg(a?r:+r[0],a?0:+r[1],+r[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},Sg=function(e,t,n,i,r){var o=t-e,a=i-n;return Lr(r,function(c){return n+((c-e)/o*a||0)})},PM=function s(e,t,n,i){var r=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!r){var o=mn(e),a={},c,l,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Un(e)&&!Un(t)){for(u=[],h=e.length,f=h-2,l=1;l<h;l++)u.push(s(e[l-1],e[l]));h--,r=function(_){_*=h;var g=Math.min(f,~~_);return u[g](_-g)},n=t}else i||(e=Va(Un(e)?[]:{},e));if(!u){for(c in t)Wp.call(a,e,c,"get",t[c]);r=function(_){return Zp(_,a)||(o?e.p:e)}}}return Lr(n,r)},eg=function(e,t,n){var i=e.labels,r=Hi,o,a,c;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(c=o,r=a);return c},Si=function(e,t,n){var i=e.vars,r=i[t],o=Ut,a=e._ctx,c,l,u;if(r)return c=i[t+"Params"],l=i.callbackScope||e,n&&Cr.length&&Vh(),a&&(Ut=a),u=c?r.apply(l,c):r.call(l),Ut=o,u},pc=function(e){return Ir(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Cn),e.progress()<1&&Si(e,"onInterrupt"),e},Ba,Tg=[],Ag=function(e){if(e)if(e=!e.name&&e.default||e,Dp()||e.headless){var t=e.name,n=Jt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:xc,render:Zp,add:Wp,kill:qM,modifier:XM,rawVars:0},o={targetTest:0,get:0,getSetter:Kh,aliases:{},register:0};if(Wa(),e!==i){if(ui[t])return;Ai(i,Ai(Hh(e,r),o)),Va(i.prototype,Va(r,Hh(e,o))),ui[i.prop=t]=i,e.targetTest&&(Oh.push(i),Fp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}cg(t,i),e.register&&e.register(Nn,i,Yn)}else Tg.push(e)},Rt=255,mc={aqua:[0,Rt,Rt],lime:[0,Rt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Rt],navy:[0,0,128],white:[Rt,Rt,Rt],olive:[128,128,0],yellow:[Rt,Rt,0],orange:[Rt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Rt,0,0],pink:[Rt,192,203],cyan:[0,Rt,Rt],transparent:[Rt,Rt,Rt,0]},gp=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Rt+.5|0},Eg=function(e,t,n){var i=e?nr(e)?[e>>16,e>>8&Rt,e&Rt]:0:mc.black,r,o,a,c,l,u,h,f,d,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),mc[e])i=mc[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Rt,i&Rt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Rt,e&Rt]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(Mp),!t)c=+i[0]%360/360,l=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(l+1):u+l-u*l,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=gp(c+1/3,r,o),i[1]=gp(c,r,o),i[2]=gp(c-1/3,r,o);else if(~e.indexOf("="))return i=e.match(kp),n&&i.length<4&&(i[3]=1),i}else i=e.match(Mp)||mc.transparent;i=i.map(Number)}return t&&!_&&(r=i[0]/Rt,o=i[1]/Rt,a=i[2]/Rt,h=Math.max(r,o,a),f=Math.min(r,o,a),u=(h+f)/2,h===f?c=l=0:(d=h-f,l=u>.5?d/(2-h-f):d/(h+f),c=h===r?(o-a)/d+(o<a?6:0):h===o?(a-r)/d+2:(r-o)/d+4,c*=60),i[0]=~~(c+.5),i[1]=~~(l*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Rg=function(e){var t=[],n=[],i=-1;return e.split(tr).forEach(function(r){var o=r.match(Ro)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},tg=function(e,t,n){var i="",r=(e+i).match(tr),o=t?"hsla(":"rgba(",a=0,c,l,u,h;if(!r)return e;if(r=r.map(function(f){return(f=Eg(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Rg(e),c=n.c,c.join(i)!==u.c.join(i)))for(l=e.replace(tr,"1").split(Ro),h=l.length-1;a<h;a++)i+=l[a]+(~c.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!l)for(l=e.split(tr),h=l.length-1;a<h;a++)i+=l[a]+r[a];return i+l[h]},tr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in mc)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),IM=/hsl[a]?\(/,Hp=function(e){var t=e.join(" "),n;if(tr.lastIndex=0,tr.test(t))return n=IM.test(t),e[1]=tg(e[1],n),e[0]=tg(e[0],n,Rg(e[1])),!0},bc,hi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],c,l,u,h,f,d,_=function g(p){var m=s()-i,M=p===!0,w,y,x,T;if((m>e||m<0)&&(n+=m-t),i+=m,x=i-n,w=x-o,(w>0||M)&&(T=++h.frame,f=x-h.time*1e3,h.time=x=x/1e3,o+=w+(w>=r?4:r-w),y=1),M||(c=l(g)),y)for(d=0;d<a.length;d++)a[d](x,f,T,p)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){ag&&(!wp&&Dp()&&(Es=wp=window,Np=Es.document||{},Ti.gsap=Nn,(Es.gsapVersions||(Es.gsapVersions=[])).push(Nn.version),lg(zh||Es.GreenSockGlobals||!Es.gsap&&Es||{}),Tg.forEach(Ag)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,c&&h.sleep(),l=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},bc=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),bc=0,l=xc},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){r=1e3/(p||240),o=h.time*1e3+r},add:function(p,m,M){var w=m?function(y,x,T,S){p(y,x,T,S),h.remove(w)}:p;return h.remove(p),a[M?"unshift":"push"](w),Wa(),w},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h})(),Wa=function(){return!bc&&hi.wake()},ct={},LM=/^[\d.\-M][\d.\-,\s]/,DM=/["']/g,kM=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,c,l;r<o;r++)c=n[r],a=r!==o-1?c.lastIndexOf(","):c.length,l=c.substr(0,a),t[i]=isNaN(l)?l.replace(DM,"").trim():+l,i=c.substr(a+1).trim();return t},UM=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},NM=function(e){var t=(e+"").split("("),n=ct[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[kM(t[1])]:UM(e).split(",").map(fg)):ct._CE&&LM.test(e)?ct._CE("",e):n},Cg=function(e){return function(t){return 1-e(1-t)}},Pg=function s(e,t){for(var n=e._first,i;n;)n instanceof Rn?s(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?s(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},Ao=function(e,t){return e&&(Jt(e)?e:ct[e]||NM(e))||t},Po=function(e,t,n,i){n===void 0&&(n=function(c){return 1-t(1-c)}),i===void 0&&(i=function(c){return c<.5?t(c*2)/2:1-t((1-c)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return qn(e,function(a){ct[a]=Ti[a]=r,ct[o=a.toLowerCase()]=n;for(var c in r)ct[o+(c==="easeIn"?".in":c==="easeOut"?".out":".inOut")]=ct[a+"."+c]=r[c]}),r},Ig=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},_p=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/bp*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*uM((u-o)*r)+1},c=e==="out"?a:e==="in"?function(l){return 1-a(1-l)}:Ig(a);return r=bp/r,c.config=function(l,u){return s(e,l,u)},c},vp=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Ig(n);return i.config=function(r){return s(e,r)},i};qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Po(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ct.Linear.easeNone=ct.none=ct.Linear.easeIn;Po("Elastic",_p("in"),_p("out"),_p());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Po("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Po("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Po("Circ",function(s){return-(sg(1-s*s)-1)});Po("Sine",function(s){return s===1?1:-cM(s*aM)+1});Po("Back",vp("in"),vp("out"),vp());ct.SteppedEase=ct.steps=Ti.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-Ct;return function(a){return((i*wc(0,o,a)|0)+r)*n}}};za.ease=ct["quad.out"];qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Op+=s+","+s+"Params,"});var Gp=function(e,t){this.id=lM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:zp,this.set=t?t.getSetter:Kh},Mc=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ga(this,+t.duration,1,1),this.data=t.data,Ut&&(this._ctx=Ut,Ut.data.push(this)),bc||hi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Ga(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Wa(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Zh(this,n),!r._dp||r.parent||mg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Rs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ct||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),hg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+$2(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+$2(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Ha(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ct?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Gh(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ct?0:this._rts,this.totalTime(wc(-Math.abs(this._delay),this.totalDuration(),r),i!==!1),jh(this),_M(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Wa(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ct&&(this._tTime-=Ct)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Rs(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(fi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Gh(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=dM);var i=Cn;return Cn=n,Vp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Cn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Q2(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Q2(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Vi(this,n),fi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,fi(i)),this._dur||(this._zTime=-Ct),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ct:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ct,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Ct)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(r){var o=Jt(n)?n:dg,a=function(){var l=i.then;i.then=null,Jt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=l),r(o),i.then=l};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){pc(this)},s})();Ai(Mc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ct,_prom:0,_ps:!1,_rts:1});var Rn=(function(s){ig(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=fi(n.sortChildren),Yt&&Rs(n.parent||Yt,er(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&gg(er(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return _c(0,arguments,this),this},t.from=function(i,r,o){return _c(1,arguments,this),this},t.fromTo=function(i,r,o,a){return _c(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,gc(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new rn(i,r,Vi(this,o),1),this},t.call=function(i,r,o){return Rs(this,rn.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,c,l,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=u,o.parent=this,new rn(i,o,Vi(this,c)),this},t.staggerFrom=function(i,r,o,a,c,l,u){return o.runBackwards=1,gc(o).immediateRender=fi(o.immediateRender),this.staggerTo(i,r,o,a,c,l,u)},t.staggerFromTo=function(i,r,o,a,c,l,u,h){return a.startAt=o,gc(a).immediateRender=fi(a.immediateRender),this.staggerTo(i,r,a,c,l,u,h)},t.render=function(i,r,o){var a=this._time,c=this._dirty?this.totalDuration():this._tDur,l=this._dur,u=i<=0?0:ln(i),h=this._zTime<0!=i<0&&(this._initted||!l),f,d,_,g,p,m,M,w,y,x,T,S;if(this!==Yt&&u>c&&i>=0&&(u=c),u!==this._tTime||o||h){if(a!==this._time&&l&&(u+=this._time-a,i+=this._time-a),f=u,y=this._start,w=this._ts,m=!w,h&&(l||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(f=ln(u%p),u===c?(g=this._repeat,f=l):(x=ln(u/p),g=~~x,g&&g===x&&(f=l,g--),f>l&&(f=l)),x=Ha(this._tTime,p),!a&&this._tTime&&x!==g&&this._tTime-x*p-this._dur<=0&&(x=g),T&&g&1&&(f=l-f,S=1),g!==x&&!this._lock){var A=T&&x&1,v=A===(T&&g&1);if(g<x&&(A=!A),a=A?0:u%l?l:u,this._lock=1,this.render(a||(S?0:ln(g*p)),r,!l)._lock=0,this._tTime=u,!r&&this.parent&&Si(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,c=this._tDur,v&&(this._lock=2,a=A?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Pg(this,S)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=bM(this,ln(a),ln(f)),M&&(u-=f-(f=M._start))),this._tTime=u,this._time=f,this._act=!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&!r&&!x&&(Si(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(_=d._next,(d._act||f>=d._start)&&d._ts&&M!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,o),f!==this._time||!this._ts&&!m){M=0,_&&(u+=this._zTime=-Ct);break}}d=_}else{d=this._last;for(var b=i<0?i:f;d;){if(_=d._prev,(d._act||b<=d._end)&&d._ts&&M!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(b-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(b-d._start)*d._ts,r,o||Cn&&Vp(d)),f!==this._time||!this._ts&&!m){M=0,_&&(u+=this._zTime=b?-Ct:Ct);break}}d=_}}if(M&&!r&&(this.pause(),M.render(f>=a?0:-Ct)._zTime=f>=a?1:-1,this._ts))return this._start=y,jh(this),this.render(i,r,o);this._onUpdate&&!r&&Si(this,"onUpdate",!0),(u===c&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(u===c&&this._ts>0||!u&&this._ts<0)&&Ir(this,1),!r&&!(i<0&&!a)&&(u||a||!c)&&(Si(this,u===c&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<c&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(nr(r)||(r=Vi(this,r,i)),!(i instanceof Mc)){if(Un(i))return i.forEach(function(a){return o.add(a,r)}),this;if(mn(i))return this.addLabel(i,r);if(Jt(i))i=rn.delayedCall(0,i);else return this}return this!==i?Rs(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Hi);for(var c=[],l=this._first;l;)l._start>=a&&(l instanceof rn?r&&c.push(l):(o&&c.push(l),i&&c.push.apply(c,l.getChildren(!0,r,o)))),l=l._next;return c},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return mn(i)?this.removeLabel(i):Jt(i)?this.killTweensOf(i):(i.parent===this&&Yh(this,i),i===this._recent&&(this._recent=this._last),To(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ln(hi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Vi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=rn.delayedCall(0,r||xc,o);return a.data="isPause",this._hasPause=1,Rs(this,a,Vi(this,i))},t.removePause=function(i){var r=this._first;for(i=Vi(this,i);r;)r._start===i&&r.data==="isPause"&&Ir(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),c=a.length;c--;)Rr!==a[c]&&a[c].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Gi(i),c=this._first,l=nr(r),u;c;)c instanceof rn?pM(c._targets,a)&&(l?(!Rr||c._initted&&c._ts)&&c.globalTime(0)<=r&&c.globalTime(c.totalDuration())>r:!r||c.isActive())&&o.push(c):(u=c.getTweensOf(a,r)).length&&o.push.apply(o,u),c=c._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=Vi(o,i),c=r,l=c.startAt,u=c.onStart,h=c.onStartParams,f=c.immediateRender,d,_=rn.to(o,Ai({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||Ct,onStart:function(){if(o.pause(),!d){var p=r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());_._dur!==p&&Ga(_,p,0,1).render(_._time,!0,!0),d=1}u&&u.apply(_,h||[])}},r));return f?_.render(0):_},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,Ai({startAt:{time:Vi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),eg(this,Vi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),eg(this,Vi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ct)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);for(var a=this._first,c=this.labels,l;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(l in c)c[l]>=o&&(c[l]+=i);return To(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),To(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,c=Hi,l,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>c&&o._sort&&a._ts&&!o._lock?(o._lock=1,Rs(o,a,u-a._delay,1)._lock=0):c=u,u<0&&a._ts&&(r-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),c=0),a._end>r&&a._ts&&(r=a._end),a=l;Ga(o,o===Yt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Yt._ts&&(hg(Yt,Gh(i,Yt)),ug=hi.frame),hi.frame>=K2){K2+=di.autoSleep||120;var r=Yt._first;if((!r||!r._ts)&&di.autoSleep&&hi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||hi.sleep()}}},e})(Mc);Ai(Rn.prototype,{_lock:0,_hasPause:0,_forcing:0});var FM=function(e,t,n,i,r,o,a){var c=new Yn(this._pt,e,t,0,1,jp,null,r),l=0,u=0,h,f,d,_,g,p,m,M;for(c.b=n,c.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=Xa(i)),o&&(M=[n,i],o(M,e,t),n=M[0],i=M[1]),f=n.match(pp)||[];h=pp.exec(i);)_=h[0],g=i.substring(l,h.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),_!==f[u++]&&(p=parseFloat(f[u-1])||0,c._pt={_next:c._pt,p:g||u===1?g:",",s:p,c:_.charAt(1)==="="?Co(p,_)-p:parseFloat(_)-p,m:d&&d<4?Math.round:0},l=pp.lastIndex);return c.c=l<i.length?i.substring(l,i.length):"",c.fp=a,(Up.test(i)||m)&&(c.e=0),this._pt=c,c},Wp=function(e,t,n,i,r,o,a,c,l,u){Jt(i)&&(i=i(r||0,e,o));var h=e[t],f=n!=="get"?n:Jt(h)?l?e[t.indexOf("set")||!Jt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():h,d=Jt(h)?l?HM:kg:Yp,_;if(mn(i)&&(~i.indexOf("random(")&&(i=Xa(i)),i.charAt(1)==="="&&(_=Co(f,i)+(Pn(f)||0),(_||_===0)&&(i=_))),!u||f!==i||Pp)return!isNaN(f*i)&&i!==""?(_=new Yn(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?WM:Ug,0,d),l&&(_.fp=l),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&qh(t,i),FM.call(this,e,t,f,i,d,c||di.stringFilter,l))},OM=function(e,t,n,i,r){if(Jt(e)&&(e=vc(e,r,t,n,i)),!Cs(e)||e.style&&e.nodeType||Un(e)||rg(e))return mn(e)?vc(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=vc(e[a],r,t,n,i);return o},Xp=function(e,t,n,i,r,o){var a,c,l,u;if(ui[e]&&(a=new ui[e]).init(r,a.rawVars?t[e]:OM(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=c=new Yn(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==Ba))for(l=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)l[a._props[u]]=c;return a},Rr,Pp,qp=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,_=e._dur,g=e._startAt,p=e._targets,m=e.parent,M=m&&m.data==="nested"?m.vars.targets:p,w=e._overwrite==="auto"&&!Lp,y=e.timeline,x,T,S,A,v,b,R,P,D,k,H,N,O;if(y&&(!f||!r)&&(r="none"),e._ease=Ao(r,za.ease),e._yEase=h?Cg(Ao(h===!0?r:h,za.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!y&&!!i.runBackwards,!y||f&&!i.stagger){if(P=p[0]?Pr(p[0]).harness:0,N=P&&i[P.prop],x=Hh(i,Fp),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!d?g.render(-1,!0):g.revert(u&&_?Fh:fM),g._lazy=0),o){if(Ir(e._startAt=rn.set(p,Ai({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&fi(c),startAt:null,delay:0,onUpdate:l&&function(){return Si(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Cn||!a&&!d)&&e._startAt.revert(Fh),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),S=Ai({overwrite:!1,data:"isFromStart",lazy:a&&!g&&fi(c),immediateRender:a,stagger:0,parent:m},x),N&&(S[P.prop]=N),Ir(e._startAt=rn.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Cn?e._startAt.revert(Fh):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Ct,Ct);else if(!t)return}for(e._pt=e._ptCache=0,c=_&&fi(c)||c&&!_,T=0;T<p.length;T++){if(v=p[T],R=v._gsap||Bp(p)[T]._gsap,e._ptLookup[T]=k={},Sp[R.id]&&Cr.length&&Vh(),H=M===p?T:M.indexOf(v),P&&(D=new P).init(v,N||x,e,H,M)!==!1&&(e._pt=A=new Yn(e._pt,v,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(F){k[F]=A}),D.priority&&(b=1)),!P||N)for(S in x)ui[S]&&(D=Xp(S,x,e,H,v,M))?D.priority&&(b=1):k[S]=A=Wp.call(e,v,S,"get",x[S],H,M,0,i.stringFilter);e._op&&e._op[T]&&e.kill(v,e._op[T]),w&&e._pt&&(Rr=e,Yt.killTweensOf(v,k,e.globalTime(t)),O=!e.parent,Rr=0),e._pt&&c&&(Sp[R.id]=1)}b&&Kp(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!O,f&&t<=0&&y.render(Hi,!0,!0)},BM=function(e,t,n,i,r,o,a,c){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!l)for(l=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Pp=1,e.vars[t]="+=0",qp(e,a),Pp=0,c?yc(t+" not eligible for reset"):1;l.push(u)}for(d=l.length;d--;)h=l[d],u=h._pt||h,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=$t(n)+Pn(h.e)),h.b&&(h.b=u.s+Pn(h.b))},zM=function(e,t){var n=e[0]?Pr(e[0]).harness:0,i=n&&n.aliases,r,o,a,c;if(!i)return t;r=Va({},t);for(o in i)if(o in r)for(c=i[o].split(","),a=c.length;a--;)r[c[a]]=r[o];return r},VM=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Un(t))a=n[e]||(n[e]=[]),t.forEach(function(c,l){return a.push({t:l/(t.length-1)*100,v:c,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},vc=function(e,t,n,i,r){return Jt(e)?e.call(t,n,i,r):mn(e)&&~e.indexOf("random(")?Xa(e):e},Lg=Op+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Dg={};qn(Lg+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Dg[s]=1});var rn=(function(s){ig(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:gc(i))||this;var c=a.vars,l=c.duration,u=c.delay,h=c.immediateRender,f=c.stagger,d=c.overwrite,_=c.keyframes,g=c.defaults,p=c.scrollTrigger,m=c.yoyoEase,M=i.parent||Yt,w=(Un(n)||rg(n)?nr(n[0]):"length"in i)?[n]:Gi(n),y,x,T,S,A,v,b,R;if(a._targets=w.length?Bp(w):yc("GSAP target "+n+" not found. https://gsap.com",!di.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,_||f||Nh(l)||Nh(u)){if(i=a.vars,y=a.timeline=new Rn({data:"nested",defaults:g||{},targets:M&&M.data==="nested"?M.vars.targets:w}),y.kill(),y.parent=y._dp=er(a),y._start=0,f||Nh(l)||Nh(u)){if(S=w.length,b=f&&xg(f),Cs(f))for(A in f)~Lg.indexOf(A)&&(R||(R={}),R[A]=f[A]);for(x=0;x<S;x++)T=Hh(i,Dg),T.stagger=0,m&&(T.yoyoEase=m),R&&Va(T,R),v=w[x],T.duration=+vc(l,er(a),x,v,w),T.delay=(+vc(u,er(a),x,v,w)||0)-a._delay,!f&&S===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),y.to(v,T,b?b(x,v,w):0),y._ease=ct.none;y.duration()?l=u=0:a.timeline=0}else if(_){gc(Ai(y.vars.defaults,{ease:"none"})),y._ease=Ao(_.ease||i.ease||"none");var P=0,D,k,H;if(Un(_))_.forEach(function(N){return y.to(w,N,">")}),y.duration();else{T={};for(A in _)A==="ease"||A==="easeEach"||VM(A,_[A],T,_.easeEach);for(A in T)for(D=T[A].sort(function(N,O){return N.t-O.t}),P=0,x=0;x<D.length;x++)k=D[x],H={ease:k.e,duration:(k.t-(x?D[x-1].t:0))/100*l},H[A]=k.v,y.to(w,H,P),P+=H.duration;y.duration()<l&&y.to({},{duration:l-y.duration()})}}l||a.duration(l=y.duration())}else a.timeline=0;return d===!0&&!Lp&&(Rr=er(a),Yt.killTweensOf(w),Rr=0),Rs(M,er(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!l&&!_&&a._start===ln(M._time)&&fi(h)&&vM(er(a))&&M.data!=="nested")&&(a._tTime=-Ct,a.render(Math.max(0,-u)||0)),p&&gg(er(a),p),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,c=this._tDur,l=this._dur,u=i<0,h=i>c-Ct&&!u?c:i<Ct?0:i,f,d,_,g,p,m,M,w,y;if(!l)xM(this,i,r,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,w=this.timeline,this._repeat){if(g=l+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,o);if(f=ln(h%g),h===c?(_=this._repeat,f=l):(p=ln(h/g),_=~~p,_&&_===p?(f=l,_--):f>l&&(f=l)),m=this._yoyo&&_&1,m&&(y=this._yEase,f=l-f),p=Ha(this._tTime,g),f===a&&!o&&this._initted&&_===p)return this._tTime=h,this;_!==p&&(w&&this._yEase&&Pg(w,m),this.vars.repeatRefresh&&!m&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(ln(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(_g(this,u?i:f,o,r,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==p))return this;if(l!==this._dur)return this.render(i,r,o)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=M=(y||this._ease)(f/l),this._from&&(this.ratio=M=1-M),!a&&h&&!r&&!p&&(Si(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(M,d.d),d=d._next;w&&w.render(i<0?i:w._dur*w._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Tp(this,i,r,o),Si(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!r&&this.parent&&Si(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Tp(this,i,!0,!0),(i||!l)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Ir(this,1),!r&&!(u&&!a)&&(h||a||m)&&(Si(this,h===c?"onComplete":"onReverseComplete",!0),this._prom&&!(h<c&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,c){bc||hi.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||qp(this,l),u=this._ease(l/this._dur),BM(this,i,r,o,a,u,l,c)?this.resetTo(i,r,o,a,1):(Zh(this,0),this.parent||pg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?pc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Cn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Rr&&Rr.vars.overwrite!==!0)._first||pc(this),this.parent&&o!==this.timeline.totalDuration()&&Ga(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,c=i?Gi(i):a,l=this._ptLookup,u=this._pt,h,f,d,_,g,p,m;if((!r||r==="all")&&gM(a,c))return r==="all"&&(this._pt=0),pc(this);for(h=this._op=this._op||[],r!=="all"&&(mn(r)&&(g={},qn(r,function(M){return g[M]=1}),r=g),r=zM(a,r)),m=a.length;m--;)if(~c.indexOf(a[m])){f=l[m],r==="all"?(h[m]=r,_=f,d={}):(d=h[m]=h[m]||{},_=r);for(g in _)p=f&&f[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&Yh(this,p,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&u&&pc(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return _c(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return _c(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Yt.killTweensOf(i,r,o)},e})(Mc);Ai(rn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});qn("staggerTo,staggerFrom,staggerFromTo",function(s){rn[s]=function(){var e=new Rn,t=Ep.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Yp=function(e,t,n){return e[t]=n},kg=function(e,t,n){return e[t](n)},HM=function(e,t,n,i){return e[t](i.fp,n)},GM=function(e,t,n){return e.setAttribute(t,n)},Kh=function(e,t){return Jt(e[t])?kg:Xh(e[t])&&e.setAttribute?GM:Yp},Ug=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},WM=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},jp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Zp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},XM=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},qM=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Yh(this,t,"_pt"):t.dep||(n=1),t=i;return!n},YM=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Kp=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},Yn=(function(){function s(t,n,i,r,o,a,c,l,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Ug,this.d=c||this,this.set=l||Yp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=YM,this.m=n,this.mt=r,this.tween=i},s})();qn(Op+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(s){return Fp[s]=1});Ti.TweenMax=Ti.TweenLite=rn;Ti.TimelineLite=Ti.TimelineMax=Rn;Yt=new Rn({sortChildren:!1,defaults:za,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});di.stringFilter=Hp;var Eo=[],Bh={},jM=[],ng=0,ZM=0,yp=function(e){return(Bh[e]||jM).map(function(t){return t()})},Ip=function(){var e=Date.now(),t=[];e-ng>2&&(yp("matchMediaInit"),Eo.forEach(function(n){var i=n.queries,r=n.conditions,o,a,c,l;for(a in i)o=Es.matchMedia(i[a]).matches,o&&(c=1),o!==r[a]&&(r[a]=o,l=1);l&&(n.revert(),c&&t.push(n))}),yp("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ng=e,yp("matchMedia"))},Ng=(function(){function s(t,n){this.selector=n&&Rp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ZM++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Jt(n)&&(r=i,i=n,n=Jt);var o=this,a=function(){var l=Ut,u=o.selector,h;return l&&l!==o&&l.data.push(o),r&&(o.selector=Rp(r)),Ut=o,h=i.apply(o,arguments),Jt(h)&&o._r.push(h),Ut=l,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Jt?a(o,function(c){return o.add(null,c)}):n?o[n]=a:a},e.ignore=function(n){var i=Ut;Ut=null,n(this),Ut=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof rn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),c=r.data.length,l;c--;)l=r.data[c],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),c=r.data.length;c--;)l=r.data[c],l instanceof Rn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof rn)&&l.revert&&l.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Eo.length;o--;)Eo[o].id===this.id&&Eo.splice(o,1)},e.revert=function(n){this.kill(n||{})},s})(),KM=(function(){function s(t){this.contexts=[],this.scope=t,Ut&&Ut.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Cs(n)||(n={matches:n});var o=new Ng(0,r||this.scope),a=o.conditions={},c,l,u;Ut&&!o.selector&&(o.selector=Ut.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(l in n)l==="all"?u=1:(c=Es.matchMedia(n[l]),c&&(Eo.indexOf(o)<0&&Eo.push(o),(a[l]=c.matches)&&(u=1),c.addListener?c.addListener(Ip):c.addEventListener("change",Ip)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Wh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Ag(i)})},timeline:function(e){return new Rn(e)},getTweensOf:function(e,t){return Yt.getTweensOf(e,t)},getProperty:function(e,t,n,i){mn(e)&&(e=Gi(e)[0]);var r=Pr(e||{}).get,o=n?dg:fg;return n==="native"&&(n=""),e&&(t?o((ui[t]&&ui[t].get||r)(e,t,n,i)):function(a,c,l){return o((ui[a]&&ui[a].get||r)(e,a,c,l))})},quickSetter:function(e,t,n){if(e=Gi(e),e.length>1){var i=e.map(function(u){return Nn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var h=r;h--;)i[h](u)}}e=e[0]||{};var o=ui[t],a=Pr(e),c=a.harness&&(a.harness.aliases||{})[t]||t,l=o?function(u){var h=new o;Ba._pt=0,h.init(e,n?u+n:u,Ba,0,[e]),h.render(1,h),Ba._pt&&Zp(1,Ba)}:a.set(e,c);return o?l:function(u){return l(e,c,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=Nn.to(e,Ai((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(c,l,u){return r.resetTo(t,c,l,u)};return o.tween=r,o},isTweening:function(e){return Yt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ao(e.ease,za.ease)),J2(za,e||{})},config:function(e){return J2(di,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ui[a]&&!Ti[a]&&yc(t+" effect requires "+a+" plugin.")}),mp[t]=function(a,c,l){return n(Gi(a),Ai(c||{},r),l)},o&&(Rn.prototype[t]=function(a,c,l){return this.add(mp[t](a,Cs(c)?c:(l=c)&&{},this),l)})},registerEase:function(e,t){ct[e]=Ao(t)},parseEase:function(e,t){return arguments.length?Ao(e,t):ct},getById:function(e){return Yt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Rn(e),i,r;for(n.smoothChildTiming=fi(e.smoothChildTiming),Yt.remove(n),n._dp=0,n._time=n._tTime=Yt._time,i=Yt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof rn&&i.vars.onComplete===i._targets[0]))&&Rs(n,i,i._start-i._delay),i=r;return Rs(Yt,n,0),n},context:function(e,t){return e?new Ng(e,t):Ut},matchMedia:function(e){return new KM(e)},matchMediaRefresh:function(){return Eo.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ip()},addEventListener:function(e,t){var n=Bh[e]||(Bh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Bh[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:RM,wrapYoyo:CM,distribute:xg,random:Mg,snap:bg,normalize:EM,getUnit:Pn,clamp:wM,splitColor:Eg,toArray:Gi,selector:Rp,mapRange:Sg,pipe:TM,unitize:AM,interpolate:PM,shuffle:yg},install:lg,effects:mp,ticker:hi,updateRoot:Rn.updateRoot,plugins:ui,globalTimeline:Yt,core:{PropTween:Yn,globals:cg,Tween:rn,Timeline:Rn,Animation:Mc,getCache:Pr,_removeLinkedListItem:Yh,reverting:function(){return Cn},context:function(e){return e&&Ut&&(Ut.data.push(e),e._ctx=Ut),Ut},suppressOverwrites:function(e){return Lp=e}}};qn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Wh[s]=rn[s]});hi.add(Rn.updateRoot);Ba=Wh.to({},{duration:0});var JM=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},$M=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=JM(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},xp=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var c,l;if(mn(r)&&(c={},qn(r,function(u){return c[u]=1}),r=c),t){c={};for(l in r)c[l]=t(r[l]);r=c}$M(a,r)}}}},Nn=Wh.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,c;this.tween=n;for(o in t)c=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(c||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=c,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Cn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},xp("roundProps",Cp),xp("modifiers"),xp("snap",bg))||Wh;rn.version=Rn.version=Nn.version="3.13.0";ag=1;Dp()&&Wa();var QM=ct.Power0,ew=ct.Power1,tw=ct.Power2,nw=ct.Power3,iw=ct.Power4,sw=ct.Linear,rw=ct.Quad,ow=ct.Cubic,aw=ct.Quart,lw=ct.Quint,cw=ct.Strong,uw=ct.Elastic,hw=ct.Back,fw=ct.SteppedEase,dw=ct.Bounce,pw=ct.Sine,mw=ct.Expo,gw=ct.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fg,Dr,Ya,nm,ko,_w,Og,im,vw=function(){return typeof window<"u"},sr={},Do=180/Math.PI,ja=Math.PI/180,qa=Math.atan2,Bg=1e8,sm=/([A-Z])/g,yw=/(left|right|width|margin|padding|x)/i,xw=/[\s,\(]\S/,Ps={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},$p=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},bw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Mw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ww=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Yg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},jg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Sw=function(e,t,n){return e.style[t]=n},Tw=function(e,t,n){return e.style.setProperty(t,n)},Aw=function(e,t,n){return e._gsap[t]=n},Ew=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Rw=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Cw=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},jt="transform",pi=jt+"Origin",Pw=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in sr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Ps[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=ir(i,a)}):this.tfm[e]=o.x?o[e]:ir(i,e),e===pi&&(this.tfm.zOrigin=o.zOrigin);else return Ps.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(jt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(pi,t,"")),e=jt}(r||t)&&this.props.push(e,t,r[e])},Zg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Iw=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(sm,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=im(),(!r||!r.isStart)&&!n[jt]&&(Zg(n),i.zOrigin&&n[pi]&&(n[pi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Kg=function(e,t){var n={target:e,props:[],revert:Iw,save:Pw};return e._gsap||Nn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Jg,Qp=function(e,t){var n=Dr.createElementNS?Dr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Dr.createElement(e);return n&&n.style?n:Dr.createElement(e)},Wi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(sm,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Za(t)||t,1)||""},zg="O,Moz,ms,Ms,Webkit".split(","),Za=function(e,t,n){var i=t||ko,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(zg[o]+e in r););return o<0?null:(o===3?"ms":o>=0?zg[o]:"")+e},em=function(){vw()&&window.document&&(Fg=window,Dr=Fg.document,Ya=Dr.documentElement,ko=Qp("div")||{style:{}},_w=Qp("div"),jt=Za(jt),pi=jt+"Origin",ko.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Jg=!!Za("perspective"),im=Nn.core.reverting,nm=1)},Vg=function(e){var t=e.ownerSVGElement,n=Qp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Ya.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Ya.removeChild(n),r},Hg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},$g=function(e){var t,n;try{t=e.getBBox()}catch{t=Vg(e),n=1}return t&&(t.width||t.height)||n||(t=Vg(e)),t&&!t.width&&!t.x&&!t.y?{x:+Hg(e,["x","cx","x1"])||0,y:+Hg(e,["y","cy","y1"])||0,width:0,height:0}:t},Qg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&$g(e))},Uo=function(e,t){if(t){var n=e.style,i;t in sr&&t!==pi&&(t=jt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(sm,"-$1").toLowerCase())):n.removeAttribute(t)}},kr=function(e,t,n,i,r,o){var a=new Yn(e._pt,t,n,0,1,o?jg:Yg);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},Gg={deg:1,rad:1,turn:1},Lw={grid:1,flex:1},Ur=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=ko.style,c=yw.test(t),l=e.tagName.toLowerCase()==="svg",u=(l?"client":"offset")+(c?"Width":"Height"),h=100,f=i==="px",d=i==="%",_,g,p,m;if(i===o||!r||Gg[i]||Gg[o])return r;if(o!=="px"&&!f&&(r=s(e,t,n,"px")),m=e.getCTM&&Qg(e),(d||o==="%")&&(sr[t]||~t.indexOf("adius")))return _=m?e.getBBox()[c?"width":"height"]:e[u],$t(d?r/_*h:r/100*_);if(a[c?"width":"height"]=h+(f?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!l?e:e.parentNode,m&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Dr||!g.appendChild)&&(g=Dr.body),p=g._gsap,p&&d&&p.width&&c&&p.time===hi.time&&!p.uncache)return $t(r/p.width*h);if(d&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=h+i,_=e[u],M?e.style[t]=M:Uo(e,t)}else(d||o==="%")&&!Lw[Wi(g,"display")]&&(a.position=Wi(e,"position")),g===e&&(a.position="static"),g.appendChild(ko),_=ko[u],g.removeChild(ko),a.position="absolute";return c&&d&&(p=Pr(g),p.time=hi.time,p.width=g[u]),$t(f?_*r/h:_&&r?h/_*r:0)},ir=function(e,t,n,i){var r;return nm||em(),t in Ps&&t!=="transform"&&(t=Ps[t],~t.indexOf(",")&&(t=t.split(",")[0])),sr[t]&&t!=="transform"?(r=Ac(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:$h(Wi(e,pi))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Jh[t]&&Jh[t](e,t,n)||Wi(e,t)||zp(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Ur(e,t,r,n)+n:r},Dw=function(e,t,n,i){if(!n||n==="none"){var r=Za(t,e,1),o=r&&Wi(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=Wi(e,"borderTopColor"))}var a=new Yn(this._pt,e.style,t,0,1,jp),c=0,l=0,u,h,f,d,_,g,p,m,M,w,y,x;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Wi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=Wi(e,t)||i,g?e.style[t]=g:Uo(e,t)),u=[n,i],Hp(u),n=u[0],i=u[1],f=n.match(Ro)||[],x=i.match(Ro)||[],x.length){for(;h=Ro.exec(i);)p=h[0],M=i.substring(c,h.index),_?_=(_+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(_=1),p!==(g=f[l++]||"")&&(d=parseFloat(g)||0,y=g.substr((d+"").length),p.charAt(1)==="="&&(p=Co(d,p)+y),m=parseFloat(p),w=p.substr((m+"").length),c=Ro.lastIndex-w.length,w||(w=w||di.units[t]||y,c===i.length&&(i+=w,a.e+=w)),y!==w&&(d=Ur(e,t,g,w)||0),a._pt={_next:a._pt,p:M||l===1?M:",",s:d,c:m-d,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=c<i.length?i.substring(c,i.length):""}else a.r=t==="display"&&i==="none"?jg:Yg;return Up.test(i)&&(a.e=0),this._pt=a,a},Wg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},kw=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Wg[n]||n,t[1]=Wg[i]||i,t.join(" ")},Uw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,c,l;if(r==="all"||r===!0)i.cssText="",c=1;else for(r=r.split(","),l=r.length;--l>-1;)a=r[l],sr[a]&&(c=1,a=a==="transformOrigin"?pi:jt),Uo(n,a);c&&(Uo(n,jt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ac(n,1),o.uncache=1,Zg(i)))}},Jh={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new Yn(e._pt,t,n,0,0,Uw);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},Tc=[1,0,0,1,0,0],e3={},t3=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Xg=function(e){var t=Wi(e,jt);return t3(t)?Tc:t.substr(7).match(kp).map($t)},rm=function(e,t){var n=e._gsap||Pr(e),i=e.style,r=Xg(e),o,a,c,l;return n.svg&&e.getAttribute("transform")?(c=e.transform.baseVal.consolidate().matrix,r=[c.a,c.b,c.c,c.d,c.e,c.f],r.join(",")==="1,0,0,1,0,0"?Tc:r):(r===Tc&&!e.offsetParent&&e!==Ya&&!n.svg&&(c=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,a=e.nextElementSibling,Ya.appendChild(e)),r=Xg(e),c?i.display=c:Uo(e,"display"),l&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ya.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},tm=function(e,t,n,i,r,o){var a=e._gsap,c=r||rm(e,!0),l=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=c[0],_=c[1],g=c[2],p=c[3],m=c[4],M=c[5],w=t.split(" "),y=parseFloat(w[0])||0,x=parseFloat(w[1])||0,T,S,A,v;n?c!==Tc&&(S=d*p-_*g)&&(A=y*(p/S)+x*(-g/S)+(g*M-p*m)/S,v=y*(-_/S)+x*(d/S)-(d*M-_*m)/S,y=A,x=v):(T=$g(e),y=T.x+(~w[0].indexOf("%")?y/100*T.width:y),x=T.y+(~(w[1]||w[0]).indexOf("%")?x/100*T.height:x)),i||i!==!1&&a.smooth?(m=y-l,M=x-u,a.xOffset=h+(m*d+M*g)-m,a.yOffset=f+(m*_+M*p)-M):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=x,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[pi]="0px 0px",o&&(kr(o,a,"xOrigin",l,y),kr(o,a,"yOrigin",u,x),kr(o,a,"xOffset",h,a.xOffset),kr(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+x)},Ac=function(e,t){var n=e._gsap||new Gp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",c=getComputedStyle(e),l=Wi(e,pi)||"0",u,h,f,d,_,g,p,m,M,w,y,x,T,S,A,v,b,R,P,D,k,H,N,O,F,Y,Q,W,j,ae,re,V;return u=h=f=g=p=m=M=w=y=0,d=_=1,n.svg=!!(e.getCTM&&Qg(e)),c.translate&&((c.translate!=="none"||c.scale!=="none"||c.rotate!=="none")&&(i[jt]=(c.translate!=="none"?"translate3d("+(c.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(c.rotate!=="none"?"rotate("+c.rotate+") ":"")+(c.scale!=="none"?"scale("+c.scale.split(" ").join(",")+") ":"")+(c[jt]!=="none"?c[jt]:"")),i.scale=i.rotate=i.translate="none"),S=rm(e,n.svg),n.svg&&(n.uncache?(F=e.getBBox(),l=n.xOrigin-F.x+"px "+(n.yOrigin-F.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),tm(e,O||l,!!O||n.originIsAbsolute,n.smooth!==!1,S)),x=n.xOrigin||0,T=n.yOrigin||0,S!==Tc&&(R=S[0],P=S[1],D=S[2],k=S[3],u=H=S[4],h=N=S[5],S.length===6?(d=Math.sqrt(R*R+P*P),_=Math.sqrt(k*k+D*D),g=R||P?qa(P,R)*Do:0,M=D||k?qa(D,k)*Do+g:0,M&&(_*=Math.abs(Math.cos(M*ja))),n.svg&&(u-=x-(x*R+T*D),h-=T-(x*P+T*k))):(V=S[6],ae=S[7],Q=S[8],W=S[9],j=S[10],re=S[11],u=S[12],h=S[13],f=S[14],A=qa(V,j),p=A*Do,A&&(v=Math.cos(-A),b=Math.sin(-A),O=H*v+Q*b,F=N*v+W*b,Y=V*v+j*b,Q=H*-b+Q*v,W=N*-b+W*v,j=V*-b+j*v,re=ae*-b+re*v,H=O,N=F,V=Y),A=qa(-D,j),m=A*Do,A&&(v=Math.cos(-A),b=Math.sin(-A),O=R*v-Q*b,F=P*v-W*b,Y=D*v-j*b,re=k*b+re*v,R=O,P=F,D=Y),A=qa(P,R),g=A*Do,A&&(v=Math.cos(A),b=Math.sin(A),O=R*v+P*b,F=H*v+N*b,P=P*v-R*b,N=N*v-H*b,R=O,H=F),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,m=180-m),d=$t(Math.sqrt(R*R+P*P+D*D)),_=$t(Math.sqrt(N*N+V*V)),A=qa(H,N),M=Math.abs(A)>2e-4?A*Do:0,y=re?1/(re<0?-re:re):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!t3(Wi(e,jt)),O&&e.setAttribute("transform",O))),Math.abs(M)>90&&Math.abs(M)<270&&(r?(d*=-1,M+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=$t(d),n.scaleY=$t(_),n.rotation=$t(g)+a,n.rotationX=$t(p)+a,n.rotationY=$t(m)+a,n.skewX=M+a,n.skewY=w+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(l.split(" ")[2])||!t&&n.zOrigin||0)&&(i[pi]=$h(l)),n.xOffset=n.yOffset=0,n.force3D=di.force3D,n.renderTransform=n.svg?Fw:Jg?n3:Nw,n.uncache=0,n},$h=function(e){return(e=e.split(" "))[0]+" "+e[1]},Jp=function(e,t,n){var i=Pn(t);return $t(parseFloat(t)+parseFloat(Ur(e,"x",n+"px",i)))+i},Nw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,n3(e,t)},Io="0deg",Sc="0px",Lo=") ",n3=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,c=n.z,l=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,_=n.scaleX,g=n.scaleY,p=n.transformPerspective,m=n.force3D,M=n.target,w=n.zOrigin,y="",x=m==="auto"&&e&&e!==1||m===!0;if(w&&(h!==Io||u!==Io)){var T=parseFloat(u)*ja,S=Math.sin(T),A=Math.cos(T),v;T=parseFloat(h)*ja,v=Math.cos(T),o=Jp(M,o,S*v*-w),a=Jp(M,a,-Math.sin(T)*-w),c=Jp(M,c,A*v*-w+w)}p!==Sc&&(y+="perspective("+p+Lo),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(x||o!==Sc||a!==Sc||c!==Sc)&&(y+=c!==Sc||x?"translate3d("+o+", "+a+", "+c+") ":"translate("+o+", "+a+Lo),l!==Io&&(y+="rotate("+l+Lo),u!==Io&&(y+="rotateY("+u+Lo),h!==Io&&(y+="rotateX("+h+Lo),(f!==Io||d!==Io)&&(y+="skew("+f+", "+d+Lo),(_!==1||g!==1)&&(y+="scale("+_+", "+g+Lo),M.style[jt]=y||"translate(0, 0)"},Fw=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,c=n.rotation,l=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,_=n.xOrigin,g=n.yOrigin,p=n.xOffset,m=n.yOffset,M=n.forceCSS,w=parseFloat(o),y=parseFloat(a),x,T,S,A,v;c=parseFloat(c),l=parseFloat(l),u=parseFloat(u),u&&(u=parseFloat(u),l+=u,c+=u),c||l?(c*=ja,l*=ja,x=Math.cos(c)*h,T=Math.sin(c)*h,S=Math.sin(c-l)*-f,A=Math.cos(c-l)*f,l&&(u*=ja,v=Math.tan(l-u),v=Math.sqrt(1+v*v),S*=v,A*=v,u&&(v=Math.tan(u),v=Math.sqrt(1+v*v),x*=v,T*=v)),x=$t(x),T=$t(T),S=$t(S),A=$t(A)):(x=h,A=f,T=S=0),(w&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(w=Ur(d,"x",o,"px"),y=Ur(d,"y",a,"px")),(_||g||p||m)&&(w=$t(w+_-(_*x+g*S)+p),y=$t(y+g-(_*T+g*A)+m)),(i||r)&&(v=d.getBBox(),w=$t(w+i/100*v.width),y=$t(y+r/100*v.height)),v="matrix("+x+","+T+","+S+","+A+","+w+","+y+")",d.setAttribute("transform",v),M&&(d.style[jt]=v)},Ow=function(e,t,n,i,r){var o=360,a=mn(r),c=parseFloat(r)*(a&&~r.indexOf("rad")?Do:1),l=c-i,u=i+l+"deg",h,f;return a&&(h=r.split("_")[1],h==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),h==="cw"&&l<0?l=(l+o*Bg)%o-~~(l/o)*o:h==="ccw"&&l>0&&(l=(l-o*Bg)%o-~~(l/o)*o)),e._pt=f=new Yn(e._pt,t,n,i,l,bw),f.e=u,f.u="deg",e._props.push(n),f},qg=function(e,t){for(var n in t)e[n]=t[n];return e},Bw=function(e,t,n){var i=qg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,c,l,u,h,f,d,_;i.svg?(l=n.getAttribute("transform"),n.setAttribute("transform",""),o[jt]=t,a=Ac(n,1),Uo(n,jt),n.setAttribute("transform",l)):(l=getComputedStyle(n)[jt],o[jt]=t,a=Ac(n,1),o[jt]=l);for(c in sr)l=i[c],u=a[c],l!==u&&r.indexOf(c)<0&&(d=Pn(l),_=Pn(u),h=d!==_?Ur(n,c,l,_):parseFloat(l),f=parseFloat(u),e._pt=new Yn(e._pt,a,c,h,f-h,$p),e._pt.u=_||0,e._props.push(c));qg(a,i)};qn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});Jh[e>1?"border"+s:s]=function(a,c,l,u,h){var f,d;if(arguments.length<4)return f=o.map(function(_){return ir(a,_,l)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(_,g){return d[_]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(c,d,h)}});var om={name:"css",register:em,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,c=n.vars.startAt,l,u,h,f,d,_,g,p,m,M,w,y,x,T,S,A;nm||em(),this.styles=this.styles||Kg(e),A=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(ui[g]&&Xp(g,t,n,i,e,r)))){if(d=typeof u,_=Jh[g],d==="function"&&(u=u.call(n,i,e,r),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=Xa(u)),_)_(this,e,g,u,n)&&(S=1);else if(g.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",tr.lastIndex=0,tr.test(l)||(p=Pn(l),m=Pn(u)),m?p!==m&&(l=Ur(e,g,l,m)+m):p&&(u+=p),this.add(a,"setProperty",l,u,i,r,0,0,g),o.push(g),A.push(g,0,a[g]);else if(d!=="undefined"){if(c&&g in c?(l=typeof c[g]=="function"?c[g].call(n,i,e,r):c[g],mn(l)&&~l.indexOf("random(")&&(l=Xa(l)),Pn(l+"")||l==="auto"||(l+=di.units[g]||Pn(ir(e,g))||""),(l+"").charAt(1)==="="&&(l=ir(e,g))):l=ir(e,g),f=parseFloat(l),M=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),h=parseFloat(u),g in Ps&&(g==="autoAlpha"&&(f===1&&ir(e,"visibility")==="hidden"&&h&&(f=0),A.push("visibility",0,a.visibility),kr(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Ps[g],~g.indexOf(",")&&(g=g.split(",")[0]))),w=g in sr,w){if(this.styles.save(g),d==="string"&&u.substring(0,6)==="var(--"&&(u=Wi(e,u.substring(4,u.indexOf(")"))),h=parseFloat(u)),y||(x=e._gsap,x.renderTransform&&!t.parseTransform||Ac(e,t.parseTransform),T=t.smoothOrigin!==!1&&x.smooth,y=this._pt=new Yn(this._pt,a,jt,0,1,x.renderTransform,x,0,-1),y.dep=1),g==="scale")this._pt=new Yn(this._pt,x,"scaleY",x.scaleY,(M?Co(x.scaleY,M+h):h)-x.scaleY||0,$p),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){A.push(pi,0,a[pi]),u=kw(u),x.svg?tm(e,u,0,T,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==x.zOrigin&&kr(this,x,"zOrigin",x.zOrigin,m),kr(this,a,g,$h(l),$h(u)));continue}else if(g==="svgOrigin"){tm(e,u,1,T,0,this);continue}else if(g in e3){Ow(this,x,g,f,M?Co(f,M+u):u);continue}else if(g==="smoothOrigin"){kr(this,x,"smooth",x.smooth,u);continue}else if(g==="force3D"){x[g]=u;continue}else if(g==="transform"){Bw(this,u,e);continue}}else g in a||(g=Za(g)||g);if(w||(h||h===0)&&(f||f===0)&&!xw.test(u)&&g in a)p=(l+"").substr((f+"").length),h||(h=0),m=Pn(u)||(g in di.units?di.units[g]:p),p!==m&&(f=Ur(e,g,l,m)),this._pt=new Yn(this._pt,w?x:a,g,f,(M?Co(f,M+h):h)-f,!w&&(m==="px"||g==="zIndex")&&t.autoRound!==!1?ww:$p),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=l,this._pt.r=Mw);else if(g in a)Dw.call(this,e,g,l,M?M+u:u);else if(g in e)this.add(e,g,l||e[g],M?M+u:u,i,r);else if(g!=="parseTransform"){qh(g,u);continue}w||(g in a?A.push(g,0,a[g]):typeof e[g]=="function"?A.push(g,2,e[g]()):A.push(g,1,l||e[g])),o.push(g)}}S&&Kp(this)},render:function(e,t){if(t.tween._time||!im())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ir,aliases:Ps,getSetter:function(e,t,n){var i=Ps[t];return i&&i.indexOf(",")<0&&(t=i),t in sr&&t!==pi&&(e._gsap.x||ir(e,"x"))?n&&Og===n?t==="scale"?Ew:Aw:(Og=n||{})&&(t==="scale"?Rw:Cw):e.style&&!Xh(e.style[t])?Sw:~t.indexOf("-")?Tw:Kh(e,t)},core:{_removeProperty:Uo,_getMatrix:rm}};Nn.utils.checkPrefix=Za;Nn.core.getStyleSaver=Kg;(function(s,e,t,n){var i=qn(s+","+e+","+t,function(r){sr[r]=1});qn(e,function(r){di.units[r]="deg",e3[r]=1}),Ps[i[13]]=s+","+e,qn(n,function(r){var o=r.split(":");Ps[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){di.units[s]="px"});Nn.registerPlugin(om);var cs=Nn.registerPlugin(om)||Nn,cE=cs.core.Tween;var am={"10":[1281.1807,441.6121],"11":[423.2194,931.2166],"12":[498,905.6342],"13":[1028.9223,464.939],"14":[202,571.9144],"15":[404,548.1105],"16":[573,683.1],"01":[312.884,398.597],"02":[454.965,318.347],"03":[160,459.7567],"04":[1414.8543,461.1362],"05":[1230.7363,559.3787],"06":[1270.6878,680.1384],"07":[1300.9459,581.3514],"08":[1395.3518,597.3648],"09":[1387.8239,706.8597],A:[168,364.6112],B:[1115.8964,216.0772],C:[1395.9108,281.4312],D:[1074.1771,352.627],E:[274.823,698.451],F:[300,564.924],G:[395.3547,117.7985],H:[319,984.89],I:[605,389.2234]};var No=[{id:"01",key:"screen_reel",type:"portfolio",node:"HIT_screen_reel",anchor:[313,410],marker:[313,292],elbows:[],polygon:[[282,368],[319,313],[344,452],[307,508]],ru:{object:"\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0428\u043E\u0443\u0440\u0438\u043B",body:"\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0443 \u043C\u043E\u0438\u0445 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432. \u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0430 \u044F \u0443\u043A\u0430\u0436\u0443 \u043F\u0440\u043E\u0435\u043A\u0442 \u0438 \u0441\u0432\u043E\u044E \u0440\u043E\u043B\u044C.",note:"\u0412\u0438\u0434\u0435\u043E \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E."},en:{object:"Main monitor",title:"Showreel",body:"This is where you\u2019ll be able to watch my reel. Each shot will have a production credit and a note about my role.",note:"Video pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u044D\u043A\u0440\u0430\u043D \u0441\u043B\u0435\u0432\u0430",action:"\u041F\u043B\u0435\u0435\u0440 \u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u043B\u0438\u0447\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432 \u0441 \u0440\u043E\u043B\u044F\u043C\u0438 \u0438 \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u0430\u043C\u0438. \u041F\u043E \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u0438 \u2014 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0440\u0430\u0437\u0431\u043E\u0440\u0430\u043C.",related:["02"]},{id:"02",key:"screen_shots",type:"portfolio",node:"HIT_screen_shots",anchor:[455,365],marker:[455,247],elbows:[],polygon:[[364,309],[530,277],[546,421],[380,453]],ru:{object:"\u0412\u0442\u043E\u0440\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0420\u0430\u0437\u0431\u043E\u0440\u044B \u0448\u043E\u0442\u043E\u0432",body:"\u041A\u0430\u043A \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0438\u0433\u0440\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430 \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u0437\u044B \u0434\u043E \u0444\u0438\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F? \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0440\u0430\u0431\u043E\u0442\u044B \u043D\u0430\u0434 \u043E\u0434\u043D\u0438\u043C \u0448\u043E\u0442\u043E\u043C.",note:"\u041F\u0440\u0438\u043C\u0435\u0440 \u0448\u043E\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D."},en:{object:"Second monitor",title:"Shot breakdowns",body:"How does a performance change from the first pose to the finished movement? This space will show different passes of the same shot.",note:"No sample shot selected yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u044D\u043A\u0440\u0430\u043D \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D\u043D\u044B\u0445 \u0432\u0435\u0440\u0441\u0438\u0439 \u043E\u0434\u043D\u043E\u0433\u043E \u0448\u043E\u0442\u0430 \u0441 \u043E\u0431\u0449\u0438\u043C \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u043E\u043C \u0438 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0435\u043C \u0437\u0430\u0434\u0430\u0447\u0438.",related:["01","16"]},{id:"03",key:"neuron",type:"portfolio",node:"HIT_neuron",anchor:[158,425],marker:[71,407],elbows:[],polygon:[[94,394],[131,369],[183,365],[213,396],[219,462],[197,485],[198,515],[129,521],[122,475],[95,458]],ru:{object:"\u0424\u0438\u0433\u0443\u0440\u043A\u0430 \u043D\u0435\u0439\u0440\u043E\u043D\u0430",title:"\xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB",body:"\u0412 \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u0430\u0445\xBB \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0412 \u0440\u0430\u0437\u0431\u043E\u0440\u0435 \u0445\u043E\u0447\u0443 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430\u0442\u044C \u043E \u0440\u0430\u0431\u043E\u0442\u0435 \u0441 \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439.",note:"\u041F\u0440\u0438\u043C\u0435\u0440\u044B \u0438 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Neuron figurine",title:"\u041D\u0435\u0439\u0440\u043E\u043D\u044B \xB7 Lead Animator",body:"I was the lead animator on \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB. I\u2019ll separate my own shots from examples of how I worked with the team.",note:"Examples and production material are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043B\u0430\u043C\u043F\u043E\u0439",action:"\u0414\u0432\u0435 \u0447\u0430\u0441\u0442\u0438 \u043A\u0435\u0439\u0441\u0430. \u041B\u0438\u0447\u043D\u044B\u0435 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",related:["02","12"]},{id:"04",key:"snow_globe",type:"portfolio",node:"HIT_snow_globe",anchor:[1434,416],marker:[1473,332],elbows:[],polygon:[[1380,405],[1395,376],[1423,362],[1455,367],[1481,391],[1483,430],[1466,453],[1479,495],[1387,486],[1393,451]],ru:{object:"\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0448\u0430\u0440",title:"\xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Snow globe",title:"\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438",body:"I worked on the production of \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0421\u043D\u0435\u0433 \u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u0432\u043D\u0443\u0442\u0440\u0438 \u0448\u0430\u0440\u0430, \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u043C\u0438 \u043A \u043F\u043E\u043A\u0430\u0437\u0443 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"05",key:"comic",type:"portfolio",node:"HIT_comic",anchor:[1232,532],marker:[1143,546],elbows:[],polygon:[[1206,487],[1269,492],[1265,583],[1202,577]],ru:{object:"\u041A\u043E\u043C\u0438\u043A\u0441",title:"\xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Comic book",title:"\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443",body:"I worked on \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043B\u0435\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043A\u0430\u043C\u0435\u0440\u044B. \u0412\u043D\u0443\u0442\u0440\u0438 \u2014 \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432.",related:[]},{id:"06",key:"yellow_road",type:"portfolio",node:"HIT_yellow_road",anchor:[1260,669],marker:[1205,771],elbows:[],polygon:[[1196,706],[1206,653],[1244,632],[1274,602],[1301,623],[1315,663],[1315,719]],ru:{object:"\u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",title:"\xAB\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u044D\u0442\u0438\u043C \u0444\u0438\u043B\u044C\u043C\u043E\u043C. \u041C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u043D\u0430 \u043F\u043E\u043B\u043A\u0435 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u043D\u0430\u0439\u0442\u0438 \u0435\u0433\u043E \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Yellow brick road",title:"\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",body:"I worked on this film. The little road on the bottom shelf marks its place in my studio.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u041E\u0442\u0431\u043B\u0435\u0441\u043A \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u0438\u0437\u0433\u0438\u0431\u0443 \u0434\u043E\u0440\u043E\u0436\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0444\u0438\u043B\u044C\u043C\u0430 \u0441 \u0443\u043A\u0430\u0437\u0430\u043D\u0438\u0435\u043C \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430.",related:[]},{id:"07",key:"storybook",type:"portfolio",node:"HIT_storybook",anchor:[1301,545],marker:[1312,614],elbows:[],polygon:[[1270,496],[1335,504],[1334,594],[1265,584]],ru:{object:"\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430",title:"\xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Illustrated book",title:"\u041C\u0430\u043B\u0443\u0448\u0430",body:"I worked on \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0446\u0435\u043D\u0442\u0440 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u0440\u044F\u0434\u0430",action:"\u0417\u0435\u043B\u0451\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430 \u043F\u0440\u0438\u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041B\u0438\u0441\u0442\u0430\u043D\u0438\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0432 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435.",related:[]},{id:"08",key:"saturn",type:"portfolio",node:"HIT_saturn",anchor:[1387,545],marker:[1461,571],elbows:[],polygon:[[1339,548],[1361,521],[1396,518],[1430,531],[1423,562],[1403,576],[1410,605],[1363,605],[1370,574],[1339,562]],ru:{object:"\u041C\u043E\u0434\u0435\u043B\u044C \u043F\u043B\u0430\u043D\u0435\u0442\u044B",title:"\xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Planet model",title:"\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",body:"I worked on \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043F\u0440\u0430\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u041A\u043E\u043B\u044C\u0446\u043E \u0441\u043B\u0435\u0433\u043A\u0430 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u043C\u0438 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"09",key:"chest",type:"portfolio",node:"HIT_chest",anchor:[1364,681],marker:[1403,789],elbows:[],polygon:[[1319,649],[1335,631],[1372,627],[1423,639],[1436,653],[1436,729],[1403,738],[1318,719]],ru:{object:"\u0421\u0442\u0430\u0440\u0438\u043D\u043D\u044B\u0439 \u0441\u0443\u043D\u0434\u0443\u043A",title:"\xAB\u0411\u043E\u043B\u0430\u0442\xBB",body:"\u042F \u0440\u0430\u0437\u0432\u0438\u0432\u0430\u044E \u043F\u0440\u043E\u0435\u043A\u0442 \u0434\u0435\u0442\u0441\u043A\u043E\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u0441\u0435\u0440\u0438\u0430\u043B\u0430 \u043D\u0430 \u043E\u0441\u0435\u0442\u0438\u043D\u0441\u043A\u043E\u043C \u044F\u0437\u044B\u043A\u0435. \u0412 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0411\u043E\u043B\u0430\u0442 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u0443 \u0431\u0430\u0431\u0443\u0448\u043A\u0438 \u0438 \u0434\u0435\u0434\u0443\u0448\u043A\u0438 \u0441\u0443\u043D\u0434\u0443\u043A \u0441 \u043A\u043E\u0434\u043E\u0432\u044B\u043C \u0437\u0430\u043C\u043A\u043E\u043C.",note:"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Antique chest",title:"\u0411\u043E\u043B\u0430\u0442 \xB7 Bolat",body:"I\u2019m developing a children\u2019s animated series in Ossetian. Bolat finds a chest with a combination lock at his grandparents\u2019 house.",note:"Project artwork is pending."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0429\u0435\u043B\u0447\u043E\u043A \u0437\u0430\u043C\u043A\u0430 \u0438 \u043F\u043E\u0434\u044A\u0451\u043C \u043A\u0440\u044B\u0448\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C.",related:["11"]},{id:"10",key:"tram",type:"portfolio",node:"HIT_tram",anchor:[1313,425],marker:[1200,356],elbows:[],polygon:[[1251,390],[1273,377],[1312,378],[1362,349],[1368,359],[1334,381],[1378,397],[1384,464],[1352,478],[1248,457]],ru:{object:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0442\u0440\u0430\u043C\u0432\u0430\u0439",title:"\xAB\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430\xBB",body:"\u041C\u043E\u0439 \u043F\u0440\u043E\u0435\u043A\u0442 \u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0435. \u0412 \u043D\u0451\u043C \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430 \u0438 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0435 \u0437\u0434\u0430\u043D\u0438\u044F \u0432 3D.",note:"\u0412 \u044D\u0442\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u043D\u0435\u0442 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0432 \u0438\u0433\u0440\u0443."},en:{object:"Red tram",title:"\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430",body:"My project about Vladikavkaz lets visitors walk down Prospekt Mira and explore the buildings in 3D.",note:"This preview does not open the game."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u0412\u0430\u0433\u043E\u043D \u0442\u0438\u0445\u043E \u0437\u0432\u0435\u043D\u0438\u0442. \u0412 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u2014 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0443. \u0417\u0430\u043F\u0443\u0441\u043A \u0438\u0433\u0440\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435\u043C.",related:[]},{id:"11",key:"slate",type:"portfolio",node:"HIT_slate",anchor:[413,822],marker:[422,931],elbows:[],polygon:[[361,800],[440,773],[449,786],[428,797],[447,794],[463,849],[390,864]],ru:{object:"\u041A\u0438\u043D\u043E\u0445\u043B\u043E\u043F\u0443\u0448\u043A\u0430",title:"\u0421\u0442\u0443\u0434\u0438\u044F Alanima",body:"\u042F \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430 \u0441\u0442\u0443\u0434\u0438\u0438 Alanima. \u0417\u0434\u0435\u0441\u044C \u044F \u0440\u0430\u0441\u0441\u043A\u0430\u0436\u0443 \u043E \u0441\u0442\u0443\u0434\u0438\u0438 \u0438 \u043D\u0430\u0448\u0438\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u0445.",note:"\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F \u0441\u0442\u0443\u0434\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Clapperboard",title:"Alanima studio",body:"I co-founded Alanima. This space is for the studio and our projects.",note:"Studio presentation pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443",action:"\u0425\u043B\u043E\u043F\u043E\u043A \u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u0442\u0443\u0434\u0438\u0438, \u0440\u043E\u043B\u0438 \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u044B \u0438 \u0441\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u043C \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u043C.",related:["09","15"]},{id:"12",key:"microphone",type:"portfolio",node:"HIT_microphone",anchor:[488,768],marker:[578,759],elbows:[],polygon:[[457,739],[492,729],[512,742],[515,786],[498,809],[497,828],[519,838],[518,863],[462,864],[464,838],[476,828],[477,808],[455,794]],ru:{object:"\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D",title:"\u041B\u0435\u043A\u0446\u0438\u0438 \u0438 \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F",body:"\u042F \u0432\u044B\u0441\u0442\u0443\u043F\u0430\u044E \u043D\u0430 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u044F\u0445 \u0438 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043C\u0435\u0440\u043E\u043F\u0440\u0438\u044F\u0442\u0438\u044F\u0445. \u0421\u0440\u0435\u0434\u0438 \u043C\u043E\u0438\u0445 \u0442\u0435\u043C \u2014 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0435\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u0430 \u0438 \u043E\u0446\u0435\u043D\u043A\u0430 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438.",note:"\u0417\u0430\u043F\u0438\u0441\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Microphone",title:"Talks and teaching",body:"I speak at conferences and educational events about the work of a lead animator and how to assess animation quality.",note:"Recordings and slides are pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041A\u043E\u0440\u043E\u0442\u043A\u043E \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440. \u0421\u043F\u0438\u0441\u043E\u043A \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0439 \u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C\u0438 \u0437\u0430\u043F\u0438\u0441\u044F\u043C\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u0430\u043C\u0438.",related:["03"]},{id:"13",key:"journal",type:"portfolio",node:"HIT_journal",anchor:[1045,486],marker:[935,559],elbows:[],polygon:[[995,488],[1037,462],[1099,470],[1102,495],[1064,518],[1027,514],[1016,527],[1005,521],[1009,510],[992,502]],ru:{object:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A",title:"\u041E\u0431\u043E \u043C\u043D\u0435",body:"\u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440 \u0438 \u0432\u0435\u0434\u0443\u0449\u0438\u0439 \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0412 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438 \u043E\u043A\u043E\u043B\u043E \u043F\u044F\u0442\u0438 \u043B\u0435\u0442. \u0412 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u043C \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E \u0432 Blender, \u0442\u0430\u043A\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E Maya, Substance Painter \u0438 Marmoset.",note:"\u041F\u043E\u043B\u043D\u0443\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u043E\u0435\u0433\u043E \u043F\u0443\u0442\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u044E \u043F\u043E\u0437\u0436\u0435."},en:{object:"Journal",title:"About me",body:"I\u2019m Madina Gergieva, a 3D animator and lead animator with about five years of experience. I work mainly in Blender and also use Maya, Substance Painter and Marmoset.",note:"A fuller career timeline will follow."},assets:[],position:"\u0421\u043A\u0430\u043C\u044C\u044F \xB7 \u0443 \u043F\u043B\u0435\u0434\u0430",action:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0440\u0430\u0442\u043A\u0430\u044F \u0431\u0438\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u0441 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430\u043C\u0438 \u043A \u043E\u043F\u044B\u0442\u0443, \u0440\u0435\u0437\u044E\u043C\u0435 \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C.",related:["03","14","15"]},{id:"14",key:"folder",type:"portfolio",node:"HIT_folder",anchor:[197,546],marker:[137,621],elbows:[],polygon:[[125,531],[219,512],[268,549],[270,565],[185,583],[127,551]],ru:{object:"\u0421\u0438\u043D\u044F\u044F \u043F\u0430\u043F\u043A\u0430",title:"\u0420\u0435\u0437\u044E\u043C\u0435",body:"\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0443\u0442 \u0434\u0432\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043C\u043E\u0435\u0433\u043E \u0440\u0435\u0437\u044E\u043C\u0435 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0438\u0439 \u0438 \u0440\u0435\u043A\u0440\u0443\u0442\u0435\u0440\u043E\u0432.",note:"\u0424\u0430\u0439\u043B\u044B PDF \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Blue document folder",title:"R\xE9sum\xE9",body:"My r\xE9sum\xE9 will be available here in Russian and English.",note:"No PDFs are attached yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0443 \u043B\u0435\u0432\u043E\u0433\u043E \u043A\u0440\u0430\u044F",action:"\u0412\u044B\u0431\u043E\u0440 \u044F\u0437\u044B\u043A\u0430 \u0438 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 PDF. \u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0438 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0433\u043E \u0444\u0430\u0439\u043B\u0430.",related:["13","15"]},{id:"15",key:"phone",type:"portfolio",node:"HIT_phone",anchor:[402,544],marker:[366,632],elbows:[],polygon:[[361,545],[415,532],[443,538],[444,546],[386,564],[363,554]],ru:{object:"\u0421\u043C\u0430\u0440\u0442\u0444\u043E\u043D",title:"\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B",body:"\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043C\u043E\u0438 \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438.",note:"\u0410\u0434\u0440\u0435\u0441\u0430 \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Phone",title:"Contact",body:"This is where you\u2019ll find my work contact details and professional profiles.",note:"Contact details and links are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u0435\u0440\u0435\u0434 \u043F\u0443\u043B\u044C\u0442\u043E\u043C",action:"\u042D\u043A\u0440\u0430\u043D \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F. \u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u0432 \u0441\u0432\u044F\u0437\u0438 \u0441 \u044F\u0432\u043D\u043E\u0439 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0430\u0434\u0440\u0435\u0441\u0430.",related:["14"]},{id:"16",key:"controller",type:"portfolio",node:"HIT_controller",anchor:[396,502],marker:[484,596],elbows:[[446,523]],polygon:[[341,484],[426,467],[463,510],[456,522],[370,538],[341,523],[336,501]],ru:{object:"\u041C\u044B\u0448\u044C \u0438 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430",title:"\u041A\u0430\u043A \u044F \u0430\u043D\u0438\u043C\u0438\u0440\u0443\u044E",body:"\u0412 Maya \u0438 Blender \u044F \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u044F\u044E \u043F\u043E\u0437\u044B \u043C\u044B\u0448\u044C\u044E, \u043F\u0440\u0430\u0432\u043B\u044E \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043A\u0430\u0434\u0440\u044B \u0438 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438, \u043A\u0430\u043A \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0440\u0438\u0442\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0430 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u044D\u0442\u0430\u043F\u0430\u0445.",note:"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439 \u044D\u0442\u0430\u043F\u044B \u043D\u0430 \u043F\u0430\u0443\u0437\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435."},en:{object:"Mouse and keyboard",title:"How I animate",body:"In Maya and Blender I pose the character and edit keys with my mouse, then start playback from the keyboard. Compare four stages of animation.",note:"Switch stages on pause to compare the motion."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438",action:"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0447\u0435\u0442\u044B\u0440\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0431\u0435\u0437 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u043C\u0435\u0440\u044B. \u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0444\u0430\u0437\u0443 \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044D\u0442\u0430\u043F\u0430.",related:["02"]},{id:"A",key:"desk_lamp",type:"atmosphere",node:"HIT_desk_lamp",anchor:[177,313],marker:[89,273],elbows:[],polygon:[[77,345],[91,291],[121,261],[171,252],[193,280],[219,294],[243,323],[212,342],[130,366],[123,332],[147,286],[106,313],[93,365],[92,501],[124,512],[122,537],[55,540],[54,508],[74,500]],ru:{object:"\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430",title:"\u0421\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435",body:"\u0421\u0440\u0430\u0432\u043D\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0432\u043E\u0437\u043B\u0435 \u0444\u0438\u0433\u0443\u0440\u043A\u0438 \u043D\u0435\u0439\u0440\u043E\u043D\u0430 \u0438 \u0441\u0438\u043D\u0435\u0439 \u043F\u0430\u043F\u043A\u0438.",note:""},en:{object:"Desk lamp",title:"Desk light",body:"Compare the light around the neuron and the blue folder.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043B\u0435\u0432\u044B\u0439 \u043A\u0440\u0430\u0439",action:"\u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E \u043E\u0442 \u0441\u043E\u043B\u043D\u0446\u0430. \u041C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0441\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435, \u043D\u0435 \u044D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u0432\u0441\u0435\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"B",key:"window",type:"atmosphere",node:"HIT_window",anchor:[1112,281],marker:[1158,175],elbows:[],polygon:[[997,113],[1188,140],[1206,220],[1256,340],[1246,431],[1189,425],[1171,380],[1133,377],[1020,372],[1014,413],[917,405],[919,259]],ru:{object:"\u041E\u043A\u043D\u043E",title:"\u041F\u043E\u0433\u043E\u0434\u0430 \u0437\u0430 \u043E\u043A\u043D\u043E\u043C",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0433\u043E\u0434\u0443 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u0421\u0442\u043E\u043B\u043E\u0432\u0443\u044E \u0433\u043E\u0440\u0443 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u0435\u043A\u043B\u043E.",note:""},en:{object:"Window",title:"Weather",body:"Change the weather over Table Mountain.",note:""},assets:[],position:"\u041E\u043A\u043D\u043E \xB7 \u0441\u0442\u0435\u043A\u043B\u043E \u043D\u0430\u0434 \u0440\u0430\u0434\u0438\u043E",action:"\u042F\u0441\u043D\u043E, \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433 \u0437\u0430 \u0441\u0442\u0435\u043A\u043B\u043E\u043C. \u0420\u0430\u043C\u0430, \u0448\u0442\u043E\u0440\u044B \u0438 \u0440\u0430\u0434\u0438\u043E \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u0434 \u043E\u0441\u0430\u0434\u043A\u0430\u043C\u0438.",related:[]},{id:"C",key:"wall_clock",type:"atmosphere",node:"HIT_wall_clock",anchor:[1407,253],marker:[1344,183],elbows:[],polygon:[[1348,228],[1376,197],[1402,170],[1427,175],[1428,201],[1458,222],[1466,269],[1444,308],[1393,319],[1351,287]],ru:{object:"\u041D\u0430\u0441\u0442\u0435\u043D\u043D\u044B\u0435 \u0447\u0430\u0441\u044B",title:"\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439. \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043B\u0430\u043C\u043F\u044B \u0438 \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",note:""},en:{object:"Wall clock",title:"Time of day",body:"Choose the light in the room. The lamp and string lights have separate controls.",note:""},assets:[],position:"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0448\u0430\u0440\u043E\u043C",action:"\u0414\u0435\u043D\u044C, \u0437\u0430\u043A\u0430\u0442, \u043D\u043E\u0447\u044C. \u041C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043D\u0435\u0431\u043E \u0438 \u043A\u043B\u044E\u0447\u0435\u0432\u043E\u0439 \u0441\u0432\u0435\u0442, \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F.",related:[]},{id:"D",key:"radio",type:"atmosphere",node:"HIT_radio",anchor:[1070,409],marker:[974,368],elbows:[],polygon:[[1021,384],[1051,376],[1125,384],[1136,400],[1136,452],[1018,438]],ru:{object:"\u0420\u0430\u0434\u0438\u043E\u043F\u0440\u0438\u0451\u043C\u043D\u0438\u043A",title:"\u0420\u0430\u0434\u0438\u043E \xB7 Amber Lines",body:"\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0437\u0432\u0443\u0447\u0438\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0442\u0435\u043C\u0430 Amber Lines. \u041C\u043E\u0436\u043D\u043E \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443 \u0438 \u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u0443\u043B\u0438\u0446\u0443.",note:"\u0422\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u044F\u0442\u043E\u0440\u0430 \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0437\u0432\u0443\u043A\u0430."},en:{object:"Radio",title:"Radio \xB7 Amber Lines",body:"Amber Lines is the instrumental theme of my workshop. Turn off the music to hear just the room and the street outside.",note:"Adjust the three levels using the sliders beside the sound button."},assets:[],position:"\u041F\u043E\u0434\u043E\u043A\u043E\u043D\u043D\u0438\u043A \xB7 \u043B\u0435\u0432\u0435\u0435 \u0431\u0430\u0448\u043D\u0438",action:"\u041C\u0443\u0437\u044B\u043A\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u044F\u0432\u043D\u043E\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435. \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438. \u041D\u0435 \u0437\u0432\u0443\u0447\u0438\u0442 \u0432 \u0441\u043A\u0440\u044B\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.",related:[]},{id:"E",key:"guitar",type:"atmosphere",node:"HIT_guitar",anchor:[275,613],marker:[180,571],elbows:[],polygon:[[187,725],[245,633],[274,535],[330,542],[338,625],[299,725]],ru:{object:"\u0413\u0438\u0442\u0430\u0440\u0430",title:"\u041C\u043E\u044F \u0433\u0438\u0442\u0430\u0440\u0430",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0442\u0440\u0443\u043D\u0443 \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0432\u0441\u0435\u043C \u0448\u0435\u0441\u0442\u0438.",note:""},en:{object:"Guitar",title:"My guitar",body:"Pick one string or strum all six.",note:""},assets:[],position:"\u0413\u0438\u0442\u0430\u0440\u0430 \u0432 \u043A\u0440\u0435\u0441\u043B\u0435",action:"\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0441\u0442\u0440\u0443\u043D\u044B",related:[]},{id:"F",key:"cup",type:"atmosphere",node:"HIT_cup",anchor:[308,531],marker:[308,613],elbows:[],polygon:[[271,512],[292,500],[334,504],[334,540],[349,547],[345,563],[286,567],[271,546]],ru:{object:"\u0427\u0430\u0448\u043A\u0430",title:"\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439",body:"\u041F\u043E\u043A\u0430 \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E, \u0447\u0430\u0439 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442.",note:""},en:{object:"Teacup",title:"Tea break",body:"My tea cools as I animate.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0441\u043B\u0435\u0432\u0430 \u043E\u0442 \u043F\u0443\u043B\u044C\u0442\u0430",action:"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u044D\u0442\u0430\u043F \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438. \u041F\u0430\u0443\u0437\u0430 \u043C\u0435\u0436\u0434\u0443 \u043F\u0440\u0430\u0432\u043A\u0430\u043C\u0438, \u0432\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0447\u0430\u0448\u043A\u0443 \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E \u043D\u0430 \u044D\u043A\u0440\u0430\u043D.",related:[]},{id:"G",key:"fairy_lights",type:"atmosphere",node:"HIT_fairy_lights",anchor:[385,121],marker:[324,62],elbows:[],polygon:[[55,217],[115,184],[137,148],[201,152],[274,122],[358,109],[444,95],[524,62],[587,71],[659,35],[669,63],[610,103],[560,116],[517,107],[448,137],[381,144],[313,160],[264,168],[193,196],[146,187],[126,226],[68,248]],ru:{object:"\u0413\u0438\u0440\u043B\u044F\u043D\u0434\u0430",title:"\u041E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C",body:"\u0412\u043A\u043B\u044E\u0447\u0438 \u0438\u043B\u0438 \u043F\u0440\u0438\u0433\u043B\u0443\u0448\u0438 \u043E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0434\u043E\u0441\u043A\u043E\u0439 \u0441 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438.",note:""},en:{object:"String lights",title:"Fairy lights",body:"Light up or dim the bulbs above the sketches.",note:""},assets:[],position:"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438",action:"\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B. \u0411\u0435\u0437 \u043C\u0435\u0440\u0446\u0430\u043D\u0438\u044F \u0438 \u0441\u0442\u0440\u043E\u0431\u043E\u0441\u043A\u043E\u043F\u0430.",related:[]},{id:"H",key:"sketchbook",type:"atmosphere",node:"HIT_sketchbook",anchor:[328,850],marker:[277,936],elbows:[],polygon:[[266,835],[297,814],[339,808],[360,812],[391,868],[447,857],[468,877],[409,881],[383,879],[309,890]],ru:{object:"\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A",title:"\u0420\u0438\u0441\u0443\u043D\u043A\u0438",body:"\u041B\u0438\u0441\u0442\u0430\u0439 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u041D\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u0435 \u0432\u0438\u0434\u0435\u043D \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A, \u0430 \u043D\u0430\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0444\u0430\u0437\u044B \u043F\u0440\u044B\u0436\u043A\u0430.",note:"\u042D\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430. \u041F\u043E\u0434\u0431\u043E\u0440\u043A\u0430 \u043C\u043E\u0438\u0445 \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Sketchbook",title:"Sketches",body:"Browse details of the room concept. The sketchbook sits on the low table. A sequence of poses is pinned above the screens.",note:"These are concept details. My own drawings have not been added yet."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043B\u0435\u0432\u0430",action:"\u041B\u0438\u0441\u0442\u0430\u0442\u044C \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0449\u0438\u043A\u0435 \u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u043E\u043C \u043A \u0442\u043E\u043C\u0443 \u0436\u0435 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0443 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"I",key:"madina",type:"atmosphere",node:"HIT_madina",anchor:[599,380],marker:[720,313],elbows:[],polygon:[[521,344],[530,309],[566,291],[594,264],[641,258],[681,310],[680,363],[637,399],[684,445],[661,524],[652,570],[607,591],[538,588],[482,667],[512,683],[505,712],[415,728],[408,707],[436,678],[486,553],[532,536],[481,504],[490,480],[523,484],[499,461],[533,430],[542,447],[573,452],[577,411],[539,395]],ru:{object:"\u041C\u0430\u0434\u0438\u043D\u0430",title:"\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F",body:"\u0412 3D \u044F \u043E\u0442\u043E\u0440\u0432\u0443\u0441\u044C \u043E\u0442 \u0440\u0430\u0431\u043E\u0442\u044B, \u043E\u0431\u0435\u0440\u043D\u0443\u0441\u044C \u043A \u0442\u0435\u0431\u0435 \u0438 \u0443\u043B\u044B\u0431\u043D\u0443\u0441\u044C. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0432\u0435 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u043F\u043E\u0437\u044B.",note:"\u041A\u0430\u0434\u0440\u044B \u0438\u0437 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u043E\u0432 v0.2. \u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043F\u043B\u0430\u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043F\u0440\u0435\u0436\u043D\u0435\u0439."},en:{object:"Madina",title:"Say hello",body:"In 3D I\u2019ll pause, turn to you and smile. Here you can compare the two approved poses.",note:"Still frames from v0.2. The main room stays unchanged."},assets:[],position:"\u041A\u0440\u0435\u0441\u043B\u043E \u0443 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u043E\u0432",action:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0437\u0433\u043B\u044F\u0434, \u0437\u0430\u0442\u0435\u043C \u043F\u043B\u0435\u0447\u0438 \u0438 \u043A\u043E\u0440\u043F\u0443\u0441. \u0423\u043B\u044B\u0431\u043A\u0430 \u0438 \u043C\u044F\u0433\u043A\u0438\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0442. \u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0441 \u0447\u0430\u0435\u043F\u0438\u0442\u0438\u0435\u043C.",related:[]}];var fm,Tm=!0,dm=0,en=ai[2].v.slice(),On=2,lf=en,Kn=0,nl=0,Vt=-1;function Qh(s){On=s,ei=s===3||s===4||s===6,Ri=s===5,Kn=0,Vt=-1,en=ai[s].v.slice(),al()}var Ve=new xo,ce=null,Yi=!1,Fr=!1,pm=!1,Jn="",lm=0,Zt=null,il=()=>ce?ce.play:Zt?Zt.play:be==="16"||Qe===5?xt:Yi,jn=()=>!Fr&&(ce?ce.play:il()||be!=="16"&&Ve.active),Ft,a3=!1,i3=!1,or=O2(),Qt,z=s=>document.getElementById(s),Pi=z("viewport"),ut=z("scene"),nn=z("card"),mi=z("directory"),Ho=s=>No.find(e=>e.id===s),kt=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>',Ot=0,wn="ru",be="",Qn="",Qe=0,el="",Ht=!1,je=!1,Am=!1,Ds=!0,ks=!0,ei=!1,Ri=!1,hs=!0,mt=0,xt=!1,In=3,Z=(s,e)=>wn==="ru"?s:e,Xo=matchMedia("(prefers-reduced-motion:reduce)").matches,Hw=["Blocking","Spline","Polish","Final"],cn=po.clamp,mm=[],l3={},fs={},Or=[],Ec={},c3=[],Em={},Rm={},Xe=new Ke,Gw=new Ke,Ww=new U,Oo=new ql,_n=new ro,At=new Ms(-1,1,1,-1,.1,80),$e,gi,Lt,tn,ht,sl,Go,rr=new Ms(-1,1,1,-1,.1,80),Xw=matchMedia("(pointer:coarse)"),Ka=()=>Math.min(innerWidth,innerHeight)<555||Xw.matches&&Math.min(innerWidth,innerHeight)<880;function qw(){let s=Math.min(Xe.x/fe.w,Xe.y/fe.h)*540;return rr.left=-(rr.right=Xe.x/s),rr.bottom=-(rr.top=Xe.y/s),rr.position.copy(At.position),rr.quaternion.copy(At.quaternion),rr.updateProjectionMatrix(),rr.updateMatrixWorld(),rr}var Ei=!1,Fo=!1,u3=!1,Tt="auto",cm=!1,ef=["auto","eco","detail"];try{let s=localStorage.getItem("madina.render");ef.includes(s)&&(Tt=s)}catch{}function Yw(s){if(ef.includes(s)){Tt=s;try{localStorage.setItem("madina.render",Tt)}catch{}Ft?.reset(),Mn()}}Oo.layers.enable(2);var $a=po.degToRad,s3=new wr,h3=new De,jw=new En;function Zw(s=At){s.updateMatrixWorld(),s3.setFromProjectionMatrix(h3.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),gi.updateMatrixWorld();for(let e of Or){let t=e.material?.uniforms?.part?.value,n=e.userData.living?(t===20?114:t===32?42:t===38||t===43?32:t===94?2:1)/270:1e-4;e.visible=e.children.length>0||!Tm&&e.userData.living||s3.intersectsBox(jw.copy(e.geometry.boundingBox).expandByScalar(n).applyMatrix4(e.matrixWorld))}}function Ja(){for(let s of Or)s.visible=!0}var f3=[[768,512,1650,1480,0,30],[420,410,820,564,-4,21],[1320,542,575,586,-21,14],[1045,330,786,600,-4,16],[314,779,661,414,7,23]],fe={x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1},Cm=()=>new U(768,62/.96,0).divideScalar(270);function Kw(s,e,t=0){return Cm().add(new U(s-768,(512-e)*.96+t*.28,(e-512)*.28+t*.96).divideScalar(270))}function d3(s){if(je){let[t,n]=am[s.id]||s.anchor;return[Xe.x/2+(t-fe.x)*vn,Xe.y/2+(n-fe.y)*vn]}let e=fs[s.id].getWorldPosition(Ww).project(At);return[(1+e.x)*Xe.x/2,(1-e.y)*Xe.y/2]}var vn=1;function us(s=!0){if(!(!Ht||!Xe.x||!Xe.y)){if(vn=Math.min(Xe.x/fe.w,Xe.y/fe.h)*fe.zoom,je)z("flat").style.cssText="width:"+1650*vn+"px;height:"+1480*vn+"px;left:"+(Xe.x/2-(fe.x+57)*vn)+"px;top:"+(Xe.y/2-(fe.y+228)*vn)+"px";else{let e=Xe.x/vn/540,t=Xe.y/vn/540;Object.assign(At,{left:-e,right:e,top:t,bottom:-t}),At.rotation.set(-$a(fe.a),$a(fe.yaw),0,"YXZ"),At.position.copy(Kw(fe.x,fe.y,fe.z)).add(new U(0,0,14).applyQuaternion(At.quaternion)),At.updateProjectionMatrix(),At.updateMatrixWorld(),s&&Mn()}ce||ll()}}var zo=!1,gm=0,_m=0,vm=0,ol,ar=0,Br=null,Zn=Math.min(1.7,devicePixelRatio),um,ym,xm=0,p3=location.hash==="#qa"&&new URLSearchParams(location.search).get("clip")==="0"?!1:null;function tf(){um?.removeEventListener("change",tf),um=matchMedia("(resolution: "+devicePixelRatio+"dppx)"),um.addEventListener("change",tf),Zn=Math.min(1.7,devicePixelRatio),Vo=!1,Ht&&(Ft?.reset(),ji())}tf();window.addEventListener("resize",()=>{Zn!==Math.min(1.7,devicePixelRatio)&&tf()});var Vo=!1,Xi=!1,Rc,gn=!1;function tl(){clearTimeout(Rc),Xi=!1,or.settle(ar),Mn()}function nf(){!$e||je||!ht||(Xi||(Vo=ol.info().high),Xi=!0,clearTimeout(Rc),Rc=setTimeout(()=>{Lc()||tl()},150))}function Mn(){!je&&Ht&&!qo.open&&ol.request()}function sf(s={}){if(qo.open)return{reused:!1};if(s.id&&Fn&&Jw(s.begin),ce?s.id&&!Fr&&F3(s.begin):s.id&&!Fr&&_3(s.begin),!ce&&s.id&&jn()){let A=zt?Math.max(0,(s.begin-zt)*.001):0;if(zt=s.begin,Zt){let v=Math.min(Zt.end,Ve.frame+A*24);Ve.step((v-Ve.frame)/24,!0),mt=Ve.frame/1440,v>=Zt.end&&(Zt.play=!1,zt=0,D3())}else if(be==="16")mt+=A/60,mt>=1&&(mt=1,xt=!1,zt=0,ur());else{let v=A;for(;Ve.active&&v>.1;)Ve.step(.1,il()),v-=.1;Ve.step(v,il()),mt=Ve.frame/1440;let b=Ve.response;Jn&&be===Jn&&(!b||b.id===be&&b.age>b.wait+1.49)&&(Jn="",Zi(kc(be)))}$n(!1)}else jn()||(zt=0);if(!gn){let A=ce?Tt==="detail":Qe===5&&Ot||be==="I"||be==="16"||fe.zoom>1.3,v=!A&&jn()&&!be&&fe.zoom<=1.3,b=Math.max(1,Xe.x*Xe.y);s.slow&&(cm=!0),(s.high||s.recovered)&&(cm=!1),Ei=Tt==="eco"||Tt==="auto"&&cm;let R=Ka(),P=Tt==="eco"?R?245e3:277e3:Ei&&R?278e3:Ei?415e3:R?457e3:246e4,D=Ei&&Tt!=="detail"&&!ce,k=jn()&&!be&&fe.zoom<=1.3&&(Qe===0||Qe===5&&Ot===4),H=jn()&&(Qe===5&&[1,2,3].includes(Ot)||be==="I"||be==="16"),N=Tt==="eco"?21e4:R?238e3:26e4,O=v&&Tt!=="detail"?Math.min(Zn,Math.sqrt(P/b)):Zn;if(D&&k&&(O=Math.min(Zn,Math.sqrt(N/b))),D&&H&&(O=Math.min(Zn,Math.sqrt((R?351e3:34e4)/b))),R&&k&&!ce&&Tt==="auto"&&Qe===0&&fe.zoom<=1.05&&(O=Math.min(O,Ei?1.05:1.27)),R&&!ce&&Tt!=="detail"&&jn()&&(k&&(O=Math.min(O,Math.sqrt((D?146e3:219e3)/b))),H)){let W=be==="I"||Qe===5&&!be&&Ot===1,j=be==="16"||Qe===5&&!be&&Ot===2,re=s.severe&&D&&!Fn&&(W||j)?W?144e3:134e3:D?208e3:382e3;O=Math.min(O,Math.sqrt(re/b))}Fn&&!Bo&&(Bo=Vo?1/0:R?Ei||s.costly?76e3:155e3:Ei||s.costly?112e3:1/0);let Y=Fn&&Tt!=="detail"&&Number.isFinite(Bo)?Math.min(Zn,Math.sqrt(Bo/b)):!Xi||A||Vo||Tt==="detail"?O:Math.min(O,Math.max(.85,Math.min(1,864/Xe.x))),Q=$e.getSize(Gw);(Y!==$e.getPixelRatio()||Q.x!==Xe.x||Q.y!==Xe.y)&&$e.setDrawingBufferSize(Xe.x,Xe.y,Y)}$e.setRenderTarget(null);let e=performance.now();if(vm=e-(s.begin??e),!gn){let A=f3.findIndex(D=>Math.abs(D[4]-fe.yaw)<1e-5&&Math.abs(D[5]-fe.a)<1e-5),v=jn()||cs.isTweening(tn.rotation)||be==="I"||be==="16"||be==="E",b=Tt!=="detail"&&Xi&&!Vo&&be!=="I"&&be!=="16"&&fe.zoom<=1.3&&!cs.isTweening(tn.rotation),R=fe.yaw>=-43&&fe.yaw<=16&&fe.a>=10&&fe.a<=32,P=Br!==null&&A>=0&&!v;ht.choose(P||A>=0&&!v?A:b&&R?6:-1)}_m=performance.now()-e;let t=ut.width*ut.height,n=ce?.play&&[3,4].includes(ce.index)&&t<=7e5,i=ce?.play&&Tt!=="detail"&&!gn&&t<=26e5&&(n||ce.weight===0||ce.weight===1)&&fe.zoom>=1&&fe.zoom<=1.1,r=i&&n,o=i?qw():At;gn&&ht.info().active!==6?Ja():Zw(o),Fo=!gn&&!be&&(Qe===0||Qe===5&&Ot===4||!!Fn)&&jn()&&vn*$e.getPixelRatio()<=.65&&(Ei||Ka()&&Tt==="auto"),!gn&&!ce&&Tt!=="detail"&&Ei&&jn()&&(be==="I"||be==="16"||Qe===5&&[1,2,3].includes(Ot))&&(Fo=!0);let a=Fn&&!ce&&!gn&&Tt!=="detail"&&!Vo&&(Ei||s.costly)&&vn*$e.getPixelRatio()<=.48;a&&(Fo=!0);let c=Fo&&!ce&&Tt!=="detail"&&!be&&vn*$e.getPixelRatio()<=.46&&(Ei||Ka())&&(Qe===0&&fe.zoom<=1.05||!!Fn||Qe===5&&Ot===4),l=!!Fn&&!ce&&!gn&&Tt!=="detail"&&Bo<=155e3,u=!gn&&!ce&&Tt!=="detail"&&Ei&&Ka()&&jn(),h=be==="I"||Qe===5&&!be&&Ot===1?4:be==="16"||Qe===5&&!be&&Ot===2?5:0,f=s.severe&&Ka()&&!ce&&Tt!=="detail"&&!gn,d=f&&(l||u&&!Kn&&(Ve.active||Qe===0||Qe===5||h)),_=l?vn*$e.getPixelRatio()>.72?2:3:u&&c?3:u&&h?h:f&&u&&Qe===5&&Ot===3||c||a?2:Fo;Qt.overview(_,f),Fo=!!_,tn.userData.greet(),ht.trace(Lt,!gn&&!be&&(fe.w/fe.zoom>900||f&&jn()&&vn*$e.getPixelRatio()<=1.36),!gn&&Tt!=="detail"&&(l||a||c||!mm.some(A=>A.visible)),gn||mm.some(A=>A.visible));let g=ce?ce.motion&&!i:Lc()||Ii.size>0,p=cs.isTweening(tn.rotation),m=p&&s.costly&&!Ft.info().cache&&!Ri&&!xt&&!gn&&i3;p&&(i3=!1);let M=ce?.play||jn()||Ve.active||Qe===5&&!be&&!!Ot||be==="16"&&mt>0&&mt<1,w=ce&&!ce.play||Kn||gn||a3||g||m?"":p?"face":M?"stroke":Ri?"fx":"",y=!i&&(p3??(!gn&&s.costly&&(!w||w!==Ft.info().mode)&&(fe.w<1260||fe.zoom>1.15||be==="I"||be==="16")));xm=y?ym.apply(h3,ut.width,ut.height):0,dm=Tm&&!gn?fm.apply(At,ut.width,ut.height):0;let x=performance.now();gm=x-(s.begin??x);try{Ft.render(w,[r?"dusk":On,el,r?!1:ei,Ri,hs,Ds,ks,ht.info().active,be,w==="fx"?mt:0],[sl,Go],o,i?fe.zoom:1,r?ce.weight:null,d)}finally{fm.restore(),y&&ym.restore()}let T=Ft.info().hit,S;if(s.id&&(or.active()||!sf.done)&&(S=or.submit({...s,commands:x,prep:gm,prepareLOD:_m,prepareSize:vm,flight:ar,culled:xm,dpr:Zn,deviceDpr:devicePixelRatio,lodFull:![5,6].includes(ht.info().active),dprFull:$e.getPixelRatio()===Zn,full:!Xi&&![5,6].includes(ht.info().active)&&$e.getPixelRatio()===Zn,light:Ds,night:ei,fairy:ks,hover:el,face:tn.rotation.y,hand:Lt.position.toArray(),pluck:Ve.pluck,motion:!!(g||jn()||Ri||p),view:Qe,opened:be,phase:mt,stage:In,rain:Ri,steam:hs,skipped:dm,dual:Ft.info().dual,buffer:[ut.width,ut.height],slot:ht.info().active,tri:Ft.info().triangles,reused:T,layer:Ft.info().mode,pose:[fe.x,fe.y,fe.w,fe.yaw,fe.a,fe.zoom,fe.z,fe.h]}),sf.done=!0),s.id&&z("flat").classList.contains("opening")){let A=S,v=()=>{zt=0,z("flat").hidden=!0,z("flat").classList.remove("opening"),z("loading").hidden=!0};S=b=>{A?.(b),v()},ol.info().failed&&requestAnimationFrame(v)}return{done:S,reused:T}}function ji(){Xe.set(Pi.clientWidth,Pi.clientHeight),ce&&Object.assign(fe,N3(Nd(ce.time,Xo))),us()}new ResizeObserver(()=>{(Xe.x!==Pi.clientWidth||Xe.y!==Pi.clientHeight)&&ji()}).observe(Pi);function m3(s){let e=Pi.getBoundingClientRect(),t=Math.min(s.width/fe.w,s.height/fe.h)*fe.zoom;if(!je&&!Xo&&t>0&&e.width&&e.height){let n=new U((e.left+e.width/2-s.left-s.width/2)/t,(s.top+s.height/2-e.top-e.height/2)/t,0).applyQuaternion(At.quaternion);fe.x+=n.x,fe.y+=-.96*n.y+.28*n.z,fe.z+=.28*n.y+.96*n.z,fe.zoom=t/Math.min(e.width/fe.w,e.height/fe.h)}Xe.set(Pi.clientWidth,Pi.clientHeight)}var Fn=null,Bo=0;function Lc(){return!!Fn||cs.isTweening(fe)}function cf(){Bo=0,Fn=null,cs.killTweensOf(fe)}function Jw(s){if(!Fn||!Xe.x||!Xe.y)return;Fn.step(s,Xe.x,Xe.y,fe)>=1?(Fn=null,Bo=0,Br=null,clearTimeout(Rc),Xi=!1,or.settle(ar)):ol.request(),us(!1)}function rf(s){return s*s*(3-2*s)}function Zi(s,e=!1){cf(),zo=!1,ar++,Us("");let t=Object.keys(s).length===1;Br=t?s.zoom??null:null;let n={...fe,...s};if(Xo){Object.assign(fe,s),Br=null,us(),tl();return}let i=f=>Math.min(Xe.x/f.w,Xe.y/f.h),r=i(fe)*fe.zoom,o=i(n)*n.zoom,a=Math.hypot(n.x-fe.x,n.y-fe.y,n.z-fe.z),c=a/(fe.w+n.w),l=Math.abs(n.yaw-fe.yaw)+Math.abs(n.a-fe.a),u=e?.24:cn(.39+.23*Math.abs(Math.log(o/r))+.46*c+.003*l,.41,1.08),h=cn((c-.19)*.9,0,.68);if(!je&&!t&&Xe.x&&Xe.y){if(a+l+Math.abs(Math.log(o/r))<1e-5){Object.assign(fe,s),us(),tl();return}nf(),Fn=Wm(fe,s,u,h,performance.now()),Mn();return}zo=!0,nf(),cs.to(fe,{...s,duration:u,ease:e?"power2.out":rf,onUpdate:function(){let f=e?1-(1-this.progress())**3:rf(this.progress());fe.zoom=r*Math.pow(o/r,f)*Math.exp(-h*16*f*f*(1-f)*(1-f))/i(fe),zo=this.time()<.012,us()},onComplete:()=>{Object.assign(fe,s),fe.zoom=n.zoom,zo=!1,Br=null,us(),tl()}})}var g3={5:[275,265,1044,27,17,465,337],6:[1046,397,335,13,-34,790,495],7:[278,327,779,11,-18,298,186],8:[375,323,607,15,12,373,233],9:[728,532,308,15,-25,462,289],10:[267,212,1096,27,16,562,388]};function Ci(s){if(s===5&&Ot===4)return Ci(0);if(s===5&&Ot){let[c,l,u,h,f,d,_]=g3[Ot]||(Ot===1?[600,392,628,6,-56,158,160]:Ot===3?[576,356,606,14,-24,350,291]:[532,265,527,25,-35,153,119]),g=l-62/.96;return{x:c,y:512-g*.96+u*.28,z:g*.28+u*.96,w:d,h:_,a:h,yaw:f,zoom:1}}if(s===5)return{x:537,y:512-(297-62/.96)*.96+614*.28,z:(297-62/.96)*.28+614*.96,w:495,h:413,yaw:0,a:30,zoom:1};if(!s&&je)return{x:768,y:512,z:0,w:1650,h:1480,yaw:0,a:30,zoom:1};if(!s)return{x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1};let[e,t,n,i,r,o]=f3[s],a=[0,604,724,506,1142][s];if(!je){let c=gi.getObjectByName(["Overview","Desk","Shelf","WindowView","LoungeView"][s]),l=c.getWorldPosition(new U).add(new U(0,0,-14).applyQuaternion(c.getWorldQuaternion(new vt))).sub(Cm()).multiplyScalar(270);e=768+l.x,t=512-l.y*.96+l.z*.28,a=l.y*.28+l.z*.96}return{x:e,y:t,z:a,w:n,h:i,yaw:r,a:o,zoom:1}}function Cc(s){Ht&&(cr(),ul(!1),Qe=s,xt=!1,zt=0,!je&&Qt&&(mt=Ve.frame/1440,In=3,$n(!1)),Hr(),ji(),Zi(Ci(s)),yn())}function Pc(s,e=!1){Ht&&(cr(),Jn="",cf(),Zi({zoom:cn((Br??fe.zoom)*s,.72,4.7)},e))}function $w(s){for(;s;){if(s.userData.zone)return s.userData.zone;s=s.parent}return""}var Qw=["#ffce98,#8dd0d9","#a2e8ef,#1e95c6","#ffc467,#d95667","#ff9c79,#625897","#667bd0,#212859","#92b6c8,#395362","#edf8ff,#899cce"],r3=s=>'<span class="sample" style="background:linear-gradient(28deg,'+Qw[s]+')"></span>',Is=0,uf=2;function Pm(){let s=z("look").getBoundingClientRect(),e=z("skies");e.style.right=Math.max(9,Math.min(innerWidth-e.offsetWidth-10,innerWidth-s.right))+"px",e.style.top=Math.max(8,Math.min(innerHeight-e.offsetHeight-9,s.bottom+7))+"px"}function lr(s=!1){z("skies").hidden=!0,z("look").setAttribute("aria-expanded","false"),s&&z("look").focus()}function hf(){let s=z("sky");s.hidden=je,s.innerHTML=kt(ei?"sun":"moon"),s.title=ei?Z("\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u043A\u0430\u0442","Sunset"):Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0441\u0432\u0435\u0442","Evening light"),s.setAttribute("aria-label",s.title),z("look").innerHTML=r3(On)+ai[On][wn]+"<i></i>";let e=Z("\u0421\u0432\u0435\u0442 \u0438 \u043F\u043E\u0433\u043E\u0434\u0430","Light and weather");z("look").title=e,z("look").setAttribute("aria-label",e+" \xB7 "+ai[On][wn]),z("skies").setAttribute("aria-label",e),z("skies").innerHTML='<div class="cardtop"><b>'+e+'</b><button id="hideSkies" aria-label="'+Z("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+kt("cross")+'</button></div><div class="slist">'+ai.map((t,n)=>'<button data-preset="'+n+'" aria-pressed="'+(n===On)+'">'+r3(n)+t[wn]+"</button>").join("")+'</div><button id="cycle" aria-pressed="'+(Vt>=0)+'">'+(Vt>=0?"\u2161 "+Z("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437","Stop tour"):kt("play")+Z("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0441\u0435","Play all")+"<small>70 "+Z("\u0441","s")+"</small>")+"</button>",z("skies").hidden||Pm()}function Im(){bt.switchAir(en),ht.climate.value.fromArray(en),ht.update(en[4],Ds,ks,en[7]),sl&&(sl.visible=en[3]+en[7]>1e-4);let s=en[0],e=en[1],t=en[2],n=en[3],i=en[7],r=Math.max(0,1-en[4]-.06*s-t-.86*n-.72*i),o=Math.max(0,1-s-e-t-n-r-i),a=(h,f,d,_,g,p,m)=>Math.round(o*h+r*f+s*d+e*_+t*g+i*p+n*m),c=(h,f,d)=>"rgb("+h+" "+f+" "+d+")",l=c(a(153,83,194,95,34,101,132),a(83,65,136,137,45,129,140),a(106,108,133,147,86,143,181)),u=c(a(86,32,104,37,8,24,44),a(37,28,66,63,12,39,48),a(62,58,87,81,35,57,84));document.body.style.background="radial-gradient(ellipse at 50% 46%,"+l+","+u+")"}function al(){hf(),document.body.classList.toggle("twilight",ei),Im(),$e.toneMappingExposure=ei?.65:.76}function zr(s,e=1.85,t=!1){!Ht||je||!ai[s]||(t||(Vt=-1),s<5&&(uf=s),On=s,ei=s===3||s===4||s===6,Ri=s===5,Kn=Xo&&!t?0:e,nl=0,lf=en.slice(),Is=0,Kn||(en=ai[s].v.slice()),al(),(be==="B"||be==="C")&&ur(),Mn(),yn())}function _3(s){if(!Kn&&Vt<0)return;let e=Is?Math.max(0,(s-Is)/1e3):0;for(Is=s;e>1e-8&&(Kn||Vt>=0);){let t=e;Vt>=0&&(t=Math.min(t,(Math.floor((Vt+3)/10)+1)*10-3-Vt,70-Vt)),e-=t,eS(t,s)}}function eS(s,e){if(Kn){nl+=s;let t=Math.min(1,nl/Kn),n=t*t*t*(10+t*(-15+6*t));en=lf.map((i,r)=>i+(ai[On].v[r]-i)*n),t>=1&&(Kn=0,en=ai[On].v.slice()),Im()}if(Vt>=0){let t=Math.floor((Vt+3)/10);Vt+=s;let n=Math.floor((Vt+3)/10);Vt>=70?(Vt=-1,hf()):n>t&&(zr(n%7,3,!0),Is=e)}}z("sky").onclick=()=>zr(ei?2:3);z("look").onclick=()=>{if(!z("skies").hidden){lr();return}z("skies").hidden=!1,z("look").setAttribute("aria-expanded","true"),Pm(),z("skies").querySelector("[data-preset][aria-pressed=true]")?.focus()};z("skies").onclick=s=>{let e=s.target.closest("button");e&&(lr(!0),e.dataset.preset&&zr(+e.dataset.preset),e.id==="cycle"&&(Vt>=0?(Vt=-1,hf()):(Vt=0,zr(0,1.35,!0))))};window.addEventListener("resize",()=>{z("skies").hidden||Pm()});document.addEventListener("pointerdown",s=>{!z("skies").hidden&&!s.target.closest("#look,#skies")&&lr()});var v3=new De,y3=new _s;function Lm(s,e,t=!1){if(!Ht)return"";if(je){let o=32,a="";for(let c of No){let[l,u]=d3(c),h=Math.hypot(l-s,u-e);h<o&&(o=h,a=c.id)}return a}Oo.setFromCamera({x:s/Xe.x*2-1,y:1-e/Xe.y*2},At);let n=[Nr];for(let o of Or){if(o.parent.userData.name==="Pen display")continue;let a=v3.copy(o.matrixWorld).invert();y3.copy(Oo.ray).applyMatrix4(a).intersectsBox(o.geometry.boundingBox)&&n.push(o)}let i=Oo.intersectObjects(n,!1)[0],r=Oo.intersectObject(fs.I.children[0],!1)[0];if(i?.object===Nr)return"16";if(r&&(!i||r.distance<i.distance+.02))return"I";if(i&&i.object.userData.hit)return i.object.userData.hit;if(t)return"";for(let o of Oo.intersectObjects(c3,!1))if((!i||o.distance<i.distance+.02)&&o.object.userData.id!=="G")return o.object.userData.id;return""}var Bt=-1,rl=!0,x3=["I","16","E","B"],b3="madina.visit.24";try{rl=localStorage.getItem(b3)!=="seen"}catch{}var Dm=s=>({I:Z("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0441 \u041C\u0430\u0434\u0438\u043D\u043E\u0439","Say hello to Madina"),E:Z("\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0433\u0438\u0442\u0430\u0440\u0443","Play the guitar"),B:Z("\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443","Change the weather"),A:Z("\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430","Desk lamp"),D:Z("\u0420\u0430\u0434\u0438\u043E \xB7 Amber Lines","Radio \xB7 Amber Lines"),F:Z("\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439","Take a tea break"),16:Z("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438","See the animation stages")})[s]||Ho(s)[wn].title;function M3(s,e){s.onfocus=s.onmouseenter=()=>Us(e,s.offsetLeft,s.offsetTop-13),s.onblur=s.onmouseleave=()=>Us("")}function w3(){let s=rl&&Ht&&!je;document.body.classList.toggle("invited",s),z("invite").hidden=z("hintPins").hidden=!s,s&&(z("helloTitle").innerHTML=Z("\u041F\u0440\u0438\u0432\u0435\u0442, <span>\u044F \u041C\u0430\u0434\u0438\u043D\u0430</span>","Hi, <span>I\u2019m Madina</span>"),z("helloBody").textContent=Z("\u042F 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0425\u043E\u0447\u0435\u0448\u044C \u0443\u0432\u0438\u0434\u0435\u0442\u044C, \u043A\u0430\u043A \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E?","I bring characters to life in 3D. Want to see what\u2019s on my desk?"),z("begin").innerHTML=Z("\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","Take a tour")+kt("ahead"),z("skip").textContent=Z("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip"),z("hintPins").replaceChildren(...["I","E","B"].map(e=>{let t=document.createElement("button");return t.dataset.pin=e,t.innerHTML=kt("sun"),t.setAttribute("aria-label",Dm(e)),M3(t,e),t.onclick=()=>Ki(e),t})),ll())}function tS(){if(z("hintPins").hidden)return;let s=Math.min(1,vn*2.35);for(let e of z("hintPins").children){let t=e.dataset.pin,n=Rm[t];if(!n)continue;let[i,r]=t==="I"?[31,-58]:t==="E"?[-40,-25]:[14,-16];e.style.left=cn(n[0]+i*s,23,Xe.x-23)+"px",e.style.top=cn(n[1]+r*s,23,Xe.y-23)+"px"}}function cr(){if(!(!rl||!Ht||je)){rl=!1,Us(""),w3();try{localStorage.setItem(b3,"seen")}catch{}ji()}}z("skip").onclick=()=>{cr(),z("meet").focus({preventScroll:!0})};z("begin").onclick=()=>S3();function S3(){!Ht||je||(be&&ul(!1),lr(),Qn="",Qe=0,xt=!1,In=3,Ki("I",0),Um=Ci(0),Qa=z("menu"))}function nS(){let s=Z(["\u0417\u0430 \u043C\u043E\u0438\u043C \u0441\u0442\u043E\u043B\u043E\u043C","\u041A\u043B\u044E\u0447\u0435\u0432\u0430\u044F \u043F\u043E\u0437\u0430","\u041C\u043E\u044F \u0433\u0438\u0442\u0430\u0440\u0430","\u0417\u0430 \u043E\u043A\u043D\u043E\u043C"],["At my desk","A key pose","My guitar","Outside the window"]),e=Z(["\u042F \u041C\u0430\u0434\u0438\u043D\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041C\u043D\u0435 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043B\u043E\u0432\u0438\u0442\u044C \u043C\u043E\u043C\u0435\u043D\u0442, \u043A\u043E\u0433\u0434\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0435\u0449\u0451 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0441\u043A\u0430\u0437\u0430\u043B, \u0430 \u043F\u043E \u0432\u0437\u0433\u043B\u044F\u0434\u0443 \u0443\u0436\u0435 \u0432\u0441\u0451 \u043F\u043E\u043D\u044F\u0442\u043D\u043E.","\u042F \u0430\u043D\u0438\u043C\u0438\u0440\u0443\u044E \u0432 Maya \u0438 Blender. \u041C\u044B\u0448\u044C\u044E \u043C\u0435\u043D\u044F\u044E \u043F\u043E\u0437\u0443 \u043B\u0438\u0441\u044B \u0438 \u0434\u0432\u0438\u0433\u0430\u044E \u043A\u043B\u044E\u0447\u0438 \u043D\u0430 \u0448\u043A\u0430\u043B\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u0438. \u041B\u0435\u0432\u043E\u0439 \u0440\u0443\u043A\u043E\u0439 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B.","\u0412 \u043A\u0440\u0435\u0441\u043B\u0435 \u0441\u0442\u043E\u0438\u0442 \u043C\u043E\u044F \u0433\u0438\u0442\u0430\u0440\u0430. \u0412\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0441\u0442\u0440\u0443\u043D\u0430\u043C.","\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433, \u0430 \u0435\u0441\u043B\u0438 \u0445\u043E\u0447\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E, \u0432\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u0432\u0432\u0435\u0440\u0445\u0443."],["I\u2019m Madina, a 3D animator. I love the moment when a character hasn\u2019t said a word yet, but one look tells you everything.","I animate in Maya and Blender. I use the mouse to pose the fox and move keys on the timeline. My left hand starts playback from the keyboard.","My guitar is in the armchair. Turn on the studio sound and strum the strings.","Stay a little longer. Try rain or snow and turn on the sound at the top to hear the room."]),t=Z(["\u041A \u043C\u044B\u0448\u0438","\u041A \u0433\u0438\u0442\u0430\u0440\u0435","\u041A \u043E\u043A\u043D\u0443","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443"],["See the mouse","To the guitar","To the window","Back to the room"]),n=Z("\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","End tour"),i=x3.map((o,a)=>'<i class="'+(a<=Bt?"lit":"")+'"></i>').join(""),r=Bt===0?Nt("action",Z("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0435\u0449\u0451 \u0440\u0430\u0437","Say hello again")):Bt===1?Nt("play",xt?Z("\u041F\u0430\u0443\u0437\u0430","Pause"):Z("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+Nt("replay",Z("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay")):Bt===2?bt.status().on?Nt("action",Z("\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0433\u0438\u0442\u0430\u0440\u0443","Play the guitar")):Nt("listen",Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound")):[uf,5,6].map((o,a)=>Nt("sky"+o,a?ai[o][wn]:Z("\u042F\u0441\u043D\u043E","Clear"),On===o)).join("");nn.dataset.id=be,nn.dataset.walk=String(Bt),nn.setAttribute("aria-labelledby","stopTitle"),nn.innerHTML='<div class="cardtop"><span class="eyebrow">'+Z("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430","Studio tour")+" &nbsp; 0"+(Bt+1)+' / 04</span><button class="close" data-do="close" aria-label="'+n+'">'+kt("cross")+'</button></div><div class="pathLine" aria-hidden="true">'+i+'</div><h2 id="stopTitle">'+s[Bt]+"</h2><p>"+e[Bt]+'</p><div class="links">'+r+'</div><div class="walkNav">'+(Bt?Nt("prevStop",kt("ahead")+Z("\u041D\u0430\u0437\u0430\u0434","Back")):Nt("close",Z("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip")))+'<button class="gold" data-do="'+(Bt===3?"close":"nextStop")+'">'+t[Bt]+kt("ahead")+"</button></div>",nn.scrollTop=0}function ll(){if(!Ht)return;let s="",e=[];for(let t of No){let n=Em[t.id];if(!n)continue;let[i,r]=d3(t);Rm[t.id]=[i,r];let o=Qn===t.type&&i>0&&i<Xe.x&&r>0&&r<Xe.y&&!be;if(n.hidden===o&&(n.hidden=!o),!o)continue;let a=Xe.x<800?42:38,c=1/0,l;for(let f=0;f<100;f++){let d=f*2.39996,_=8*Math.sqrt(f),g=cn(i+Math.cos(d)*_,22,Xe.x-22),p=cn(r+Math.sin(d)*_,22,Xe.y-22),m=Math.hypot(i-g,r-p)+e.reduce((M,[w,y])=>M+Math.max(0,a-Math.hypot(w-g,y-p))*35,0);if(m<c&&(l=[g,p],c=m),c===0)break}let[u,h]=l;e.push(l),n.style.left=u+"px",n.style.top=h+"px",Math.hypot(u-i,h-r)>15&&(s+='<path d="M'+i+" "+r+" L"+u+" "+h+'" stroke="#ffe0a2" stroke-width="2"/><circle cx="'+i+'" cy="'+r+'" r="3" fill="#ffe0a2"/>')}(s||z("threads").firstChild)&&(z("threads").innerHTML=s),tS()}function Us(s,e,t){if(s!==el){if(!je&&Ht){for(let i of[el,s])if(i)for(let r of Ec[i])r.material.uniforms.hovered.value=+(i===s);Mn()}el=s}ut.style.cursor=s?"pointer":"grab";let n=z("tip");n.hidden=!s||!Number.isFinite(e),n.hidden||(n.textContent=Dm(s),n.style.left=cn(e+15,2,Xe.x-n.offsetWidth-5)+"px",n.style.top=cn(t-n.offsetHeight-10,2,Xe.y-n.offsetHeight-3)+"px")}var Nr;function iS(s,e){Nr=ht.workstation(s.scene.getObjectByName("Station")),Nr.position.set(0,0,0),_n.add(Nr),gi.updateMatrixWorld(!0);for(let i of No){let r=fs[i.id]=gi.getObjectByName(i.node),o=l3[i.id]=gi.getObjectByName("VIS_"+i.key);if(!r||r.userData.id!==i.id||o.userData.zone!==i.id)throw Error(i.node);let a=new yt(new xr(1,1,1),new Mi({side:qt}));a.visible=!1,a.userData.id=i.id,r.add(a),c3.push(a),Ec[i.id]=[]}gi.traverse(i=>{if(!i.isMesh||!i.visible||i.isInstancedMesh)return;Or.push(i);let r=i.parent.userData.name==="Pen display"?null:$w(i);if(i.userData.hit=r,r&&Ec[r].push(i),i.parent.userData.name==="Pen display"&&(i.parent.visible=!1),+i.name.split("_")[1]==36){let a=i.geometry,c=a.attributes.position,l=new U,u=a.index.array,h=Array.from({length:c.count},(f,d)=>l.fromBufferAttribute(c,d).applyMatrix4(i.matrixWorld).x*270>410);for(let f=0;f<u.length;f+=3)h[u[f]]&&(u[f+2]=u[f+1]=u[f])}ht.set(i,r),i.geometry.computeBoundingBox(),[63,68].includes(i.material?.uniforms?.part?.value)&&mm.push(i);let o=i.geometry.index;i.raycast=function(a,c){let l=this.geometry.index;this.geometry.index=o;try{yt.prototype.raycast.call(this,a,c)}finally{this.geometry.index=l}}}),[Lt,tn]=["DrawingHand","HeadTurn"].map(i=>gi.getObjectByName(i));for(let i of[Lt,tn])i.userData.p0=i.position.clone(),i.userData.r0=i.rotation.clone();for(let i of Or)i.updateMatrix(),i.matrixAutoUpdate=!1;sl=i2(ht,_n),Go=m2(ht,_n),Qt=H2(s,_n,ht,e,$e.capabilities.maxVertexUniforms),fm=Q0(Qt.parts),G2(Qt,Lt,tn),Ec[16].push(Nr),Ec.I.push(...Qt.parts),wo(Lt,tn,0,3);let t=fs[16];t.position.copy(t.parent.worldToLocal(new U(516,262,552).divideScalar(270))),fs.I.position.set(598/270,354/270,622/270),_n.add(gi),ym=_2(Or.filter(i=>!i.userData.living)),Ft=F2($e,_n,At,[...Or,Nr,...Qt.parts]),_n.updateMatrixWorld(!0),al()}var sS={"10":[1281,433],"11":[423,798],"12":[498,765],"13":[1029,510],"14":[202,543],"15":[404,532],"16":[389,492],"G":[395,140],"D":[1074,415],"C":[1396,257],"B":[1116,266],"F":[300,532],"A":[168,330],"03":[160,449],"01":[313,410],"02":[455,365],"09":[1388,705],"05":[1231,560],"08":[1395,579],"04":[1415,432],"07":[1301,572],"06":[1271,694],"H":[319,842],"E":[275,613],"I":[605,385]};async function rS(){let s=z("data"),e=s.textContent.split("|"),t=s.dataset.weights.split(",").map(Number),n=!1,i=t.reduce((l,u)=>l+u),r=t.map(()=>0),o=(l,u)=>{r[l]=Math.min(u,t[l]),!n&&(n=!0,requestAnimationFrame(()=>{n=!1;let h=r.reduce((f,d)=>f+d)/i;!Ht&&h<1&&z("loading").style.setProperty("--loaded",.035+.83*h)}))},a=async(l,u)=>{let h;if(l.startsWith("assets/")){let d=await(window.amberFetch?.get(l)??fetch(l));if(!d||!d.ok||!d.body)throw Error("Missing asset");let _=0;h=d.body.pipeThrough(new TransformStream({transform(g,p){_+=g.length,o(u,_),p.enqueue(g)}}))}else{let d=Uint8Array.fromBase64?Uint8Array.fromBase64(l):oS(l);h=new Blob([d]).stream()}let f=await new Response(h.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return o(u,t[u]),u===0||u===4?W2(f):f},c=e.map(a);return delete window.amberFetch,Promise.all(c)}function T3(s){for(let e of document.querySelectorAll("footer,#brand,#reel,#menu,#shortcuts,#sky"))e.inert=s;document.body.classList.add("booted")}function o3(s=!1){delete window.amberFetch,z("flat").dataset.src&&z("flat").src.includes("phone-cover.webp")&&(z("flat").src=z("flat").dataset.src),u3=s,je=!0,z("scene").style.opacity=0,document.querySelector("header").after(z("warning")),z("flat").classList.remove("opening"),z("flat").hidden=!1,Qn="portfolio",E3()}function oS(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t[n]=e.charCodeAt(n);return t}async function A3(){for(let s of No){let e=Em[s.id]=document.createElement("button");e.hidden=!0,e.textContent=s.id,e.className=s.type==="atmosphere"?"air":"",e.onclick=()=>Ki(s.id),M3(e,s.id),z("markers").append(e)}km(),T3(!0);try{let s=ut.getContext("webgl2",{alpha:!0,antialias:!0});if(!s||!window.DecompressionStream||!window.TransformStream){o3();return}$e=new Sh({canvas:ut,context:s,antialias:!0,alpha:!0}),ol=v2(s,sf,location.hash==="#qa"&&new URLSearchParams(location.search).get("adaptive")==="1",()=>ar,()=>zo,Ka),ut.addEventListener("webglcontextlost",u=>{u.preventDefault(),or.lifecycle("lost"),xt=!1,cl(),be==="16"&&ur()}),ut.addEventListener("webglcontextrestored",()=>{or.lifecycle("restored"),ht?.resetPrograms(),Ft?.reset(),Vo=!1,$e.toneMapping=jl,ht&&al(),ji(),Mn()}),cs.ticker.lagSmoothing(0),$e.setPixelRatio(Zn),$e.toneMapping=jl;let[e,t,n,i,r,o,a]=await rS();U2(o),z("loading").style.setProperty("--loaded",".89"),ht=N2(t,n,i);let[c,l]=await Promise.all([new dc().parseAsync(e,""),new dc().parseAsync(r,"")]);gi=c.scene,iS(l,a),z("loading").style.setProperty("--loaded",".96"),E3()}catch(s){console.warn("3D unavailable",s.message),Ht||o3(!0)}}function E3(){je&&Object.assign(fe,Ci(0)),or.loaded(),Ht=!0,je&&(z("loading").hidden=!0),z("data").remove(),ji(),km(),T3(!1),document.body.dataset.ready=je?"2d":"3d",Yi=!je&&!Xo,cl(),Yi&&yn()}function Hr(){cl(),document.body.classList.toggle("overview",!be&&!Qe);for(let s of z("views").children)s.setAttribute("aria-pressed",String(+s.dataset.view===Qe&&!be));for(let s of["portfolio","atmosphere"])z(s).setAttribute("aria-pressed",String(Qn===s));bt.focus(be==="B"||!be&&Qe===3)}function R3(){let s=Math.min(1440,1+Math.round(mt*1440)),e=String(s).padStart(4,"0")+" / 1440";if(z("timecode").textContent===e&&z("scrub").value===String(s))return;z("scrub").value=String(s),z("timecode").textContent=e;let t=(s-1)/24;z("scrub").setAttribute("aria-valuetext",t.toFixed(2)+" "+Z("\u0441","s")),z("cue").value=String([1,194,416,605,731,913,1161,1289].filter(n=>n<=s).pop()||1)}function Dc(s){!Qt||Qe!==5||be||Qn||(xt=!1,zt=0,In=3,Ve.seek((s-1+1440)%1440),mt=Ve.frame/1440,$n(),cl())}z("cue").onchange=s=>Dc(+s.target.value);z("scrub").oninput=s=>Dc(+s.target.value);z("prevF").onclick=()=>Dc(+z("scrub").value-1);z("nextF").onclick=()=>Dc(+z("scrub").value+1);function C3(s){Ot===s&&!Lc()&&fe.zoom===1||(Ot=s,Zi(Ci(5)),Hr())}z("details").onchange=s=>{!s.target.value||be||Qe!==5||C3(+s.target.value)};z("angles").onclick=s=>{let e=s.target.closest("button");!e||be||Qe!==5||C3(+e.dataset.lens)};function cl(){let s=z("take");s.hidden=je||!Ht||!!be||!!Qn;let e=s.hidden||Qe!==5;if(z("look").hidden=je||!Ht||!!be||Qe===5||!!Qn,z("look").hidden&&lr(),z("greetings").hidden=s.hidden||Qe===5,z("idle").innerHTML=kt(Yi?"hold":"play"),z("idle").title=Yi?Z("\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Pause studio"):Z("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume studio"),z("idle").setAttribute("aria-label",z("idle").title),z("watch").innerHTML=kt("movie")+Z("\u041A\u0438\u043D\u043E \xB7 1 \u043C\u0438\u043D","Film \xB7 1 min"),z("watch").title=af(),z("meet").textContent=Z("\u041C\u0430\u0434\u0438\u043D\u0430","Madina"),z("guitar").textContent=Z("\u0413\u0438\u0442\u0430\u0440\u0430","Guitar"),z("angles").hidden=z("line").hidden=e,!e){for(let t of z("angles").querySelectorAll("button"))t.setAttribute("aria-pressed",String(+t.dataset.lens===Ot));z("details").value=Ot>=5?String(Ot):"",R3()}s.innerHTML=kt(xt?"hold":"play")+Z(xt?"\u041F\u0430\u0443\u0437\u0430":Qe===5?"\u041F\u0443\u0441\u043A":"\u0420\u0430\u043A\u0443\u0440\u0441\u044B",xt?"Pause":Qe===5?"Play":"Cameras"),s.setAttribute("aria-pressed",String(xt))}z("take").onclick=()=>{Qt&&(cr(),Qe!==5&&(Qe=5,Ot=4,In=3,mt=Ve.frame/1440,Zi(Ci(5))),xt=!xt,zt=0,$n(),Hr(),yn())};z("idle").onclick=()=>{Yi=!Yi,zt=0,cl(),yn(),Mn()};z("meet").onclick=()=>Ki("I");z("guitar").onclick=()=>Ki("E");function km(){let s=Z("\u042D\u043F\u0438\u0437\u043E\u0434","Beat");z("cue").setAttribute("aria-label",s);let e=Z(["\u041F\u043E\u0437\u0430","\u041A\u043B\u044E\u0447\u0438","\u041E\u0446\u0435\u043D\u043A\u0430","\u041F\u0440\u044F\u0434\u044C","\u0414\u0435\u0442\u0430\u043B\u0438","\u0424\u0430\u0437\u0430","\u041F\u0440\u0430\u0432\u043A\u0430","\u041F\u0440\u043E\u0431\u0435\u0433"],["Posing","Keyframes","Review","Hair","Detail","Pose","Edit","Run"]);z("cue").innerHTML=[1,194,416,605,731,913,1161,1289].map((i,r)=>'<option value="'+i+'">'+e[r]+"</option>").join("");let t=Z(["\u0414\u0435\u0442\u0430\u043B\u0438","\u0413\u0438\u0442\u0430\u0440\u0430","\u041E\u043A\u043D\u043E","\u0427\u0430\u0448\u043A\u0430","\u041B\u0438\u0441\u0430","\u041B\u0438\u0441\u0442\u044C\u044F","\u041A\u0440\u0435\u0441\u043B\u043E"],["Details","Guitar","Window","Tea","Fox","Leaves","Armchair"]);z("details").setAttribute("aria-label",t[0]),z("details").replaceChildren(...t.map((i,r)=>{let o=new Option(i,r?String(r+4):"");return r||(o.disabled=!0),o}));let n=Z(["\u0421\u0442\u043E\u043B","\u0412\u0437\u0433\u043B\u044F\u0434","\u0420\u0443\u043A\u0430","\u041F\u043E\u0440\u0442\u0440\u0435\u0442","\u041A\u043E\u043C\u043D\u0430\u0442\u0430"],["Desk","Gaze","Hand","Portrait","Room"]);for(let i of z("angles").querySelectorAll("button"))i.textContent=n[+i.dataset.lens];for(let[i,r]of[["angles",Z("\u041A\u0440\u0443\u043F\u043D\u044B\u0435 \u043F\u043B\u0430\u043D\u044B","Camera views")],["prevF",Z("\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Previous frame")],["nextF",Z("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Next frame")],["scrub",Z("\u041A\u0430\u0434\u0440","Frame")]])z(i).setAttribute("aria-label",r),z(i).title=r;hf(),document.documentElement.lang=wn,z("intro").innerHTML='<div class="eyebrow">Madina\u2019s Room</div><h1>'+Z("\u041C\u043E\u044F \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F","My workshop")+"</h1><span>"+Z("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u0440\u0443\u043F\u043D\u044B\u0439 \u043F\u043B\u0430\u043D.","Tap an object or choose a close-up.")+"</span>",z("shortcuts").innerHTML=["13","14","15"].map(i=>'<button data-short="'+i+'">'+Ho(i)[wn].title+"</button>").join(""),z("shortcuts").onclick=i=>{let r=i.target.closest("button");r&&Ki(r.dataset.short)},(!Ht||!z("loading").hidden)&&(z("loading").textContent=Z("\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u044E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E\u2026","Opening the studio\u2026")),z("name").textContent=Z("\u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430","Madina Gergieva"),z("reel").innerHTML=kt("play")+Z("\u0428\u043E\u0443\u0440\u0438\u043B","Showreel"),z("lang").textContent=Z("EN","RU"),z("menu").innerHTML=kt("hamb")+"<span>"+Z("\u041C\u0435\u043D\u044E","Menu")+"</span>",z("portfolio").innerHTML=kt("pin")+Z("\u041F\u043E\u0440\u0442\u0444\u043E\u043B\u0438\u043E","Portfolio")+"<em>16</em>",z("atmosphere").innerHTML=kt("sun")+Z("\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430","Atmosphere")+"<em>9</em>",z("views").innerHTML=Z(["\u041A\u043E\u043C\u043D\u0430\u0442\u0430","\u0421\u0442\u043E\u043B","\u041F\u043E\u043B\u043A\u0430","\u041E\u043A\u043D\u043E","\u041E\u0442\u0434\u044B\u0445"],["Room","Desk","Shelf","Window","Lounge"]).map((i,r)=>'<button data-view="'+r+'">'+i+"</button>").join("");for(let[i,r]of Object.entries({fit:Z("\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434","Reset view"),plus:Z("\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C","Zoom in"),minus:Z("\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C","Zoom out"),menu:Z("\u041C\u0435\u043D\u044E","Menu"),sound:Z("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"),scene:Z("3D-\u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u041C\u0430\u0434\u0438\u043D\u044B","Madina\u2019s 3D workshop")}))z(i).setAttribute("aria-label",r),i!=="scene"&&(z(i).title=r);for(let i of No)Em[i.id].setAttribute("aria-label",i[wn].object+" \xB7 "+Dm(i.id));je&&(z("warning").hidden=!1,z("warning").textContent=u3?Z("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0427\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443 3D, \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.","3D unavailable. Use markers, menu and sound, or reload to retry."):Z("\u041E\u0442\u043A\u0440\u044B\u0442\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0412\u044B\u0431\u0438\u0440\u0430\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043F\u043E \u043C\u0435\u0442\u043A\u0430\u043C \u0438\u043B\u0438 \u0447\u0435\u0440\u0435\u0437 \u043C\u0435\u043D\u044E.","2D \xB7 WebGL 2 and gzip support required. Use labels or menu.")),uS(),be&&ur(),Hr(),w3(),Ht&&ji()}function aS(){let s=[["01","02","03","04","05","06","07","08","16"],["13","14","15","11","12","09","10"],[..."ABCDEFGHI"]];if(mi.innerHTML='<div class="cardtop"><span class="eyebrow">Madina\u2019s Room &nbsp; / &nbsp; Amber \xB7 0.38</span><button class="close" aria-label="'+Z("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+kt("cross")+"</button></div><h1>"+Z("\u041C\u0435\u043D\u044E","Menu")+'</h1><div class="columns">'+s.map((t,n)=>"<section><h3>"+Z(["\u0420\u0430\u0431\u043E\u0442\u044B \u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","\u041E\u0431\u043E \u043C\u043D\u0435 \u0438 \u0441\u0432\u044F\u0437\u044C","\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B"],["Work & projects","About & contact","Room atmosphere"])[n]+"</h3>"+t.map(i=>'<button data-id="'+i+'"><i>'+i+"</i>"+Ho(i)[wn].title+"</button>").join("")+"</section>").join("")+"</div>",!je){let t=document.createElement("div");t.id="qualityBar",t.innerHTML="<b>"+Z("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'</b><div role="group" aria-label="'+Z("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'">'+ef.map((i,r)=>'<button data-quality="'+i+'" aria-pressed="'+(i===Tt)+'">'+Z(["\u0410\u0432\u0442\u043E","\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u043E","\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u043E"],["Auto","Eco","Detail"])[r]+"</button>").join("")+'</div><p aria-live="polite"></p>';let n=()=>{t.querySelector("p").textContent=Z(["\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u043F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0434 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.","\u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0438\u0436\u0435. \u041D\u0430 \u043F\u0430\u0443\u0437\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u043B\u043D\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F.","\u041F\u043E\u043B\u043D\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0438 \u0447\u0451\u0442\u043A\u043E\u0441\u0442\u044C. \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u0442\u0430\u0442\u044C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435."],["The room adapts to your device.","Lower load in motion. Pause for full detail.","Full geometry and sharpness. Motion may be less smooth."])[ef.indexOf(Tt)]};t.onclick=i=>{let r=i.target.closest("[data-quality]");if(r){i.stopPropagation(),r.dataset.quality!==Tt&&Yw(r.dataset.quality);for(let o of t.querySelectorAll("button"))o.setAttribute("aria-pressed",String(o===r));n()}},n(),mi.querySelector(".columns").before(t)}if(!je){let t=document.createElement("button");t.id="walkAgain",t.className="gold",t.innerHTML=Z("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Tour the studio")+kt("ahead"),t.onclick=i=>{i.stopPropagation(),mi.close(),S3()};let n=document.createElement("button");n.id="playFilm",n.innerHTML=kt("movie")+af(),n.onclick=i=>{i.stopPropagation(),mi.close(),O3(z("menu"))},mi.querySelector(".columns").before(t,n)}let e=document.createElement("div");e.id="filmChoices";for(let t of["walkAgain","playFilm"])z(t)&&e.append(z(t));if(e.append(qo.button(mi)),mi.querySelector(".columns").before(e),!je&&!or.active()){let t=document.createElement("button");t.id="meterStart",t.textContent=Z("\u0418\u0437\u043C\u0435\u0440\u0438\u0442\u044C \u043F\u043B\u0430\u0432\u043D\u043E\u0441\u0442\u044C \xB7 JSON","Record frame times \xB7 JSON"),t.onclick=()=>{mi.close(),or.begin(wn==="ru"),Mn()},mi.append(t)}mi.showModal(),mi.scrollTop=0}mi.onclick=s=>{let e=s.target.closest("button");e&&(mi.close(),e.dataset.id&&Ki(e.dataset.id))};function kc(s){let e=Ho(s),t=je?null:fs[s].getWorldPosition(new U).sub(Cm()).multiplyScalar(270),[n,i]=sS[s]||e.anchor,r=t?t.y*.28+t.z*.96:0;if(je){let[a,c]=am[s];return{...Ci(0),x:a,y:c,w:610,h:490}}if(s==="I"||s==="E"||Bt>=0&&["16","B"].includes(s)){let[a,c,l,u,h,f,d]=s==="I"?[550,353,610,14,-21,480,300]:s==="16"?[523,266,541,25,-35,228,156]:s==="B"?[1057,398,326,14,-29,736,460]:g3[5],_=c-62/.96;return{x:a,y:512-_*.96+l*.28,z:_*.28+l*.96,w:f,h:d,a:u,yaw:h,zoom:1}}if(!je&&s==="16")return{...Ci(1),w:442,h:337,x:523,y:466,z:624,yaw:-18,a:24.5};if(s==="16"||s==="I"||s==="F")return{...Ci(1),w:625,h:451,x:488,y:443,yaw:-2,a:19};if(s==="G")return{...Ci(1),x:380,y:206,h:428,w:773,a:16,yaw:0};if(s==="B")return Ci(3);if(s==="01"||s==="02")return{x:n,y:i,z:r,w:345,h:263,a:14,yaw:s==="01"?52:1.5,zoom:1};let o=["04","05","06","07","08","09","10"].includes(s)?2:["E","H","11","12"].includes(s)?4:["C","D","13"].includes(s)?3:1;return{x:n,y:i,z:r,w:o===2?365:o===4?455:o===3?470:s==="01"?480:360,h:o===2?306:337,yaw:[0,-4,-27,-7,4][o],a:["13","14","15","H"].includes(s)?32:o===2?11:20,zoom:1}}var Um,Qa;function bm(s){if(je)return;let e=fs[s].getWorldPosition(new U).multiplyScalar(270).toArray(),t=jn();s==="E"&&bt.guitar(),Ve.tap(s,e,-21,14),t||(zt=0),yn()}function Ki(s,e=-1){if(!Ht||!Ho(s))return;Zt=null;let t=Pi.getBoundingClientRect(),n=rl&&!je;if(be&&be!==s&&Ve.leave(),Jn="",Bt=e,cr(),!be){let{_gsap:r,...o}=fe;Um=o,Qa=n?z("meet"):document.activeElement,pm=Qe===5&&xt}if(be==="16"&&(xt=!1,mt=lm),Us(""),be=s,je||(s==="16"?(lm=Ve.frame/1440,mt=Bt>=0?0:lm,xt=Bt>=0&&Yi&&!Xo,zt=0,Bt>=0&&(In=3,Ve.seek(Ve.frame))):(In=3,xt=pm,(["A","D","F","I","E"].includes(s)||Number(s)>0)&&bm(s),Number(s)>0&&(Jn=s)),$n(!1)),nn.hidden=!1,ur(),Hr(),m3(t),nn.focus({preventScroll:!0}),Jn){let r=fs[s].getWorldPosition(new U).multiplyScalar(270),o=(r.x+590)/2,a=(r.y+355)/2-62/.96,c=(r.z+619)/2,l=Math.max(566,Math.abs(r.x-590)+351),u=Math.max(406,Math.abs(r.y-355)+Math.abs(r.z-619)*.35+263);Zi({x:o,y:512-a*.96+c*.28,z:a*.28+c*.96,w:l,h:u,a:19,yaw:r.x>905?12:0,zoom:1})}else Zi(kc(s));ll(),yn()}function ul(s=!0){if(!be)return;let e=Pi.getBoundingClientRect();Zt=null,Bt=-1,Ve.leave(),Jn="",be="",xt=pm,zt=0,In=3,nn.hidden=!0,Us(""),je||(mt=Ve.frame/1440,$n()),Hr(),m3(e),s&&Zi(Um),ll(),s&&(Qa?.isConnected&&Qa.offsetWidth&&Qa.tagName==="BUTTON"?Qa:z("menu")).focus({preventScroll:!0}),yn()}var lS=()=>Z(["\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u0437\u044B \u0441 \u0432\u044B\u0434\u0435\u0440\u0436\u043A\u0430\u043C\u0438.","\u041F\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0442\u0435\u043C\u0438 \u0436\u0435 \u043F\u043E\u0437\u0430\u043C\u0438.","\u0422\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u0438\u0441\u0442\u0438 \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u043E\u043F\u0435\u0440\u0435\u0436\u0435\u043D\u0438\u0435 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","\u0423\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0430\u043B\u0435\u0446 \u043D\u0430\u0436\u0438\u043C\u0430\u0435\u0442 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438. \u041F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u044E \u043A\u043B\u044E\u0447 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043B\u0438\u0441\u044B."],["Held key poses.","A continuous path between the same poses.","A softer stop with a slight gaze lead.","My index finger presses the mouse button. I move a key and check the fox in motion."])[In];function Nt(s,e,t=!1){return'<button data-do="'+s+'" class="'+(t?"on":"")+'">'+e+"</button>"}function ur(){if(Bt>=0)return nS();delete nn.dataset.walk,nn.removeAttribute("aria-labelledby");let s=be,e=Ho(s),t=e[wn],n="",i=t.body,r=t.note;if(!je&&(s==="01"||s==="02")){let o=s==="01";i=o?Z("\u0412 Blender \u044F \u0441\u0442\u0430\u0432\u043B\u044E \u043B\u0438\u0441\u0443 \u0432 \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u0437\u044B. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043C\u0435\u043D\u044F\u044E \u0432\u044B\u0441\u043E\u0442\u0443 \u043F\u0440\u044B\u0436\u043A\u0430, \u0437\u0430\u0442\u0435\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E, \u043A\u0430\u043A \u043E\u043D\u0430 \u043E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0438 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u044F\u0435\u0442\u0441\u044F.","In Blender I pose the fox, adjust the height of her leap and check how she pushes off and lands."):Z("\u041D\u0430 \u0437\u0435\u043B\u0451\u043D\u043E\u0439 \u043A\u0440\u0438\u0432\u043E\u0439 \u044F \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E \u043A\u043B\u044E\u0447 \u0432 \u043A\u0430\u0434\u0440\u0435 13. \u0417\u0430\u0442\u0435\u043C \u043F\u0440\u043E\u043A\u0440\u0443\u0447\u0438\u0432\u0430\u044E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043D\u0430\u0437\u0430\u0434 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E, \u043A\u0430\u043A \u043B\u0438\u0441\u0430 \u043E\u0442\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u0437\u0435\u043C\u043B\u0438.","I raise the green curve at frame 13, then scrub back to check the fox\u2019s takeoff."),r=Z("\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u0441\u0446\u0435\u043D\u0430 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Studio animation study"),n='<div class="links">'+(o?Nt("cue-lift",Z("\u041F\u043E\u0437\u0430","Pose"))+Nt("cue-play",Z("\u041F\u0440\u044B\u0436\u043E\u043A","Leap")):Nt("cue-curve",Z("\u0412\u044B\u0441\u043E\u0442\u0430","Height"))+Nt("cue-scrub",Z("\u041F\u0435\u0440\u0435\u043C\u043E\u0442\u043A\u0430","Scrub")))+Nt("cue-toggle",L3())+"</div>"}else s==="16"?(r=Z("\u0421\u0440\u0430\u0432\u043D\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0432 \u043E\u0434\u043D\u043E\u0439 \u0438 \u0442\u043E\u0439 \u0436\u0435 \u043F\u043E\u0437\u0435, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044F \u044D\u0442\u0430\u043F\u044B \u043D\u0430 \u043F\u0430\u0443\u0437\u0435.","Pause and switch stages to compare poses at the same instant."),n='<div class="links">'+Hw.map((o,a)=>Nt(a,o,In===a)).join("")+'</div><progress id="progress" value="'+mt+'" max="1"></progress><p id="desc">'+lS()+'</p><div class="links">'+Nt("play",xt?Z("\u041F\u0430\u0443\u0437\u0430","Pause"):Z("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+Nt("replay",Z("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"))+"</div>"):s==="H"?(i=Z("\u0412 \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A\u0435 \u0438 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435 \u0437\u0430 \u0441\u0442\u043E\u043B\u043E\u043C \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u044B \u043F\u043E\u0437\u044B \u043B\u0438\u0441\u044B. \u0421\u0440\u0430\u0432\u043D\u0438 \u0438\u0445 \u0441 \u0441\u0438\u043B\u0443\u044D\u0442\u043E\u043C \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435.","Find the fox poses in the sketchbook and on the board behind the desk. Compare them with the silhouette on screen."),r=Z("\u0413\u0440\u0430\u0444\u0438\u043A\u0430 \u0434\u043B\u044F \u043C\u0430\u043A\u0435\u0442\u0430. \u041C\u043E\u0438 \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B.","Prototype artwork. My own sketches are pending."),n='<div class="links">'+Nt("page",Z("\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A","Sketchbook"))+Nt("board",Z("\u0414\u043E\u0441\u043A\u0430","Board"))+"</div>"):e.type==="atmosphere"&&(s==="I"&&(i=Z("\u041F\u0440\u0438\u0432\u0435\u0442! \u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041B\u044E\u0431\u043B\u044E \u043F\u0440\u0438\u0434\u0443\u043C\u044B\u0432\u0430\u0442\u044C, \u043A\u0430\u043A \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0432\u044B\u0434\u0430\u0451\u0442 \u0441\u0432\u043E\u0438 \u043C\u044B\u0441\u043B\u0438 \u043E\u0434\u043D\u0438\u043C \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","Hi, I\u2019m Madina Gergieva, a 3D animator. I love finding ways for characters to give away their thoughts with a glance."),r=Z("\u0412 \u043C\u0435\u043D\u044E \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.","Open the menu for a tour of the studio.")),s==="F"&&(i=Z("\u041F\u043E\u043A\u0430 \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E, \u0447\u0430\u0439 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442.","My tea slowly cools as I animate."),r=""),n='<div class="links">'+Nt("action",{A:Ds?Z("\u041F\u043E\u0433\u0430\u0441\u0438\u0442\u044C \u043B\u0430\u043C\u043F\u0443","Lamp off"):Z("\u0417\u0430\u0436\u0435\u0447\u044C \u043B\u0430\u043C\u043F\u0443","Lamp on"),B:Ri?Z("\u042F\u0441\u043D\u043E","Clear"):Z("\u0414\u043E\u0436\u0434\u044C","Rain"),C:ei?Z("\u0417\u0430\u043A\u0430\u0442","Sunset"):Z("\u0412\u0435\u0447\u0435\u0440","Evening"),D:Am?Z("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"):Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Play music"),E:Z("\u0421\u044B\u0433\u0440\u0430\u0442\u044C \u0430\u043A\u043A\u043E\u0440\u0434","Strum"),F:hs?Z("\u0423\u0431\u0440\u0430\u0442\u044C \u043F\u0430\u0440","Hide steam"):Z("\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u0440","Show steam"),G:ks?Z("\u041F\u0440\u0438\u0433\u043B\u0443\u0448\u0438\u0442\u044C","Dim lights"):Z("\u0417\u0430\u0436\u0435\u0447\u044C","Turn on"),I:Z("\u0415\u0449\u0451 \u0440\u0430\u0437","Say hello again")}[s])+"</div>");s==="E"&&!je&&(i=Z("\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0441\u0442\u0440\u0443\u043D\u0443 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u043D\u043E\u0442\u0443. \u041C\u043E\u0436\u043D\u043E \u0441\u044B\u0433\u0440\u0430\u0442\u044C \u0438 \u0432\u0441\u0435 \u0448\u0435\u0441\u0442\u044C \u0441\u0442\u0440\u0443\u043D \u0441\u0440\u0430\u0437\u0443.","Tap a string or pick a note. You can also strum all six strings at once."),n='<div class="fingerboard">'+["E\u2082","A\u2082","D\u2083","G\u2083","B\u2083","E\u2084"].map((o,a)=>Nt("pick"+a,o)).join("")+'</div><div class="links">'+Nt("action",Z("\u0421\u044B\u0433\u0440\u0430\u0442\u044C \u0430\u043A\u043A\u043E\u0440\u0434","Strum"))+"</div>",r=bt.status().on?Z("\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u0441\u0442\u0440\u043E\u0439 \u043E\u0442 \u0448\u0435\u0441\u0442\u043E\u0439 \u0441\u0442\u0440\u0443\u043D\u044B \u043A \u043F\u0435\u0440\u0432\u043E\u0439.","Standard tuning, from the sixth string to the first."):Z("\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D.","Sound is off."),bt.status().on||(n+='<div class="links">'+Nt("listen",Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound"))+"</div>")),(s==="B"||s==="C")&&(i=s==="C"?Z("\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A. \u0421\u0432\u0435\u0442 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u043F\u043B\u0430\u0432\u043D\u043E.","Select a time of day to change the studio lighting."):Z("\u0412 \u0434\u043E\u0436\u0434\u044C \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u043A\u0430\u043F\u043B\u0438. \u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0441\u043D\u0435\u0433\u043E\u043F\u0430\u0434\u0430 \u0431\u0435\u043B\u0435\u044E\u0442 \u043A\u0440\u044B\u0448\u0438.","Raindrops gather on the glass. Snow settles on the rooftops."),r="",n='<div class="links">'+(s==="C"?[0,1,2,3,4]:[uf,5,6]).map((a,c)=>Nt("sky"+a,s==="B"&&!c?Z("\u042F\u0441\u043D\u043E","Clear"):ai[a][wn],On===a)).join("")+"</div>"),je&&n&&s!=="D"&&(n="",r=Z("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043D\u0443\u0436\u0435\u043D WebGL 2.","This interaction requires WebGL 2.")),nn.dataset.id=s,nn.innerHTML='<div class="cardtop"><span class="eyebrow">'+s+" &nbsp; / &nbsp; "+t.object+'</span><button class="close" data-do="close" aria-label="'+Z("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+kt("cross")+"</button></div><h2>"+t.title+"</h2><p>"+i+"</p>"+n+(r?'<p class="note">'+r+"</p>":"")+'<div class="links">'+e.related.map(o=>Nt("link"+o,Ho(o)[wn].title)).join("")+'</div><button id="back" class="gold" data-do="close">'+Z("\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443","Back to room")+"</button>",nn.scrollTop=0}var bt=n2(P3,()=>ce?.time),Wo=(s,e)=>{s.title=e,s.setAttribute("aria-label",e)};function cS(){return bt.toggleRadio()}function uS(){z("mixTitle").textContent=Z("\u0417\u0432\u0443\u043A \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Studio sound"),Wo(z("mixButton"),Z("\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","Mix levels")),Wo(z("mixClose"),Z("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")),z("mixReset").textContent=Z("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","Reset"),z("faders").innerHTML=Z(["\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435","\u041C\u0443\u0437\u044B\u043A\u0430"],["Outdoors","Room","Music"]).map((s,e)=>'<label for="vol'+e+'">'+s+'<output id="g'+e+'"></output></label><input id="vol'+e+'" type="range" min="0" max="100" step="1" data-level="'+e+'">').join(""),P3()}function P3(){ce&&U3();let s=bt.status();Am=s.on&&s.radio&&s.levels[2]>0;let e=s.busy?Z("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026","Loading\u2026"):s.on?Z("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound"),t=z("sound");t.innerHTML=kt(s.on?"volume":"quiet")+"<span>"+Z("\u0417\u0432\u0443\u043A","Sound")+"</span>",Wo(t,e),t.setAttribute("aria-pressed",String(s.on)),z("mixPower").textContent=e,z("mixMessage").hidden=!s.failed,z("mixMessage").textContent=s.failed?Z("\u0417\u0432\u0443\u043A \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F. \u041D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.","Audio could not load. Tap again."):"",s.levels.forEach((n,i)=>{let r=Math.round(n*100);z("vol"+i).value=r,z("g"+i).textContent=i===2&&!s.radio?Z("\u0412\u044B\u043A\u043B.","Off"):r+"%",z("vol"+i).setAttribute("aria-valuetext",r+"%")}),(be==="D"||be==="E")&&ur()}function Uc(s){z("mixer").hidden=!s,z("mixButton").setAttribute("aria-expanded",String(s)),s&&(lr(),z("mixClose").focus())}z("sound").onclick=z("mixPower").onclick=()=>bt.enable(!bt.status().on);z("mixButton").onclick=()=>Uc(z("mixer").hidden);z("mixClose").onclick=()=>{Uc(!1),z("mixButton").focus()};z("mixReset").onclick=bt.reset;z("faders").oninput=s=>bt.volume(+s.target.dataset.level,+s.target.value/100);document.addEventListener("pointerdown",s=>{!z("mixer").hidden&&!s.target.closest("#mixer,#listen")&&Uc(!1)});document.addEventListener("visibilitychange",()=>{if(zt=0,Is=0,Fn?.resume(performance.now()),!qo.open){if(ce){ce.mark=0,document.hidden||(ji(),Gr(),yn());return}document.hidden?(Ii.clear(),Vr=!1,xt=!1,cl(),be==="16"&&ur()):(ji(),Mn(),yn())}});function I3(){let s=be;if(["D","A","F"].includes(s)&&bm(s),s==="D")return cS();if(!je){if(s==="A"&&(Ds=!Ds),s==="G"&&(ks=!ks),s==="C")return zr(ei?2:3);if(s==="F"&&(hs=!hs,Go.material.uniforms.teacup.value=Number(hs)),s==="B")return zr(Ri?uf:5);if(s==="E"){of(-1);return}if(s==="I"){bm(s);return}al(),Mn(),ur()}}function $n(s=!0){if(je)return;let e=be==="16";Lt.userData.reaction=e?null:Ve.response,Lt.userData.ambient=e?mt*60:Ve.air/24,Lt.userData.picked=Ve.picked,Lt.userData.pluckAge=e?-1:Ve.pluck,wo(Lt,tn,mt,In),bt.pose(Lt.userData.seconds*24,Lt.userData.stroke,!!(il()&&!Ve.response)),z("progress")&&(z("progress").value=mt),Qe===5&&!be&&R3(),s&&Mn()}var hm=!1,zt=0;function yn(){if(il()||bt.pose(-1,0,!1),hm||je||document.hidden)return;hm=!0;function s(e){if(document.hidden||Fr||qo.open||!(Kn||Vt>=0||jn())){hm=!1;return}Mn(),requestAnimationFrame(s)}requestAnimationFrame(s)}var hS={lift:[73,120],play:[411,535],curve:[193,253],scrub:[297,351]};function L3(){return Zt?Zt.play?Z("\u041F\u0430\u0443\u0437\u0430","Pause"):Ve.frame>=Zt.end?Z("\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","Replay"):Z("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume"):Z("\u0421\u0442\u043E\u043F-\u043A\u0430\u0434\u0440","Freeze")}function D3(){let s=nn.querySelector('[data-do="cue-toggle"]');s&&(s.textContent=L3());for(let e of nn.querySelectorAll('button[data-do^="cue-"]'))e.dataset.do!=="cue-toggle"&&e.classList.toggle("on",e.dataset.do==="cue-"+Zt?.key)}function fS(s){if(!["01","02"].includes(be)||je)return;Jn&&(Jn="",Zi(kc(be)));let e=Ve.air;if(s==="toggle"&&Zt&&Ve.frame>=Zt.end&&(s=Zt.key),s==="toggle")Zt?Zt.play=!Zt.play:Zt={key:"all",start:0,end:1439,play:!1},Ve.seek(Ve.frame);else{let[t,n]=hS[s]||[0,1439];Zt={key:s,start:t,end:n,play:!0},Ve.seek(t)}Ve.air=e,mt=Ve.frame/1440,zt=0,D3(),$n(),yn()}function of(s){if(!(je||be!=="E")){Ve.picked=s,Ve.pluck=0,zt=0,bt.guitar(s);for(let e of nn.querySelectorAll(".fingerboard button"))e.classList.toggle("on",e.dataset.do==="pick"+s);$n(),yn()}}nn.onclick=s=>{let e=s.target.closest("button");if(!e)return;let t=e.dataset.do;if(t==="close")return ul();if(t==="listen"){bt.enable(!0).then(()=>{be==="E"&&(of(-1),nn.querySelector("[data-do=action]")?.focus({preventScroll:!0}))});return}if(t.startsWith("pick"))return of(Number(t.slice(4)));if(Bt>=0&&["prevStop","nextStop"].includes(t)){let i=Bt+(t==="nextStop"?1:-1);return Ki(x3[i],i)}if(t.startsWith("link"))return Ki(t.slice(4));if(t==="action"||t.startsWith("sky")){t==="action"?I3():zr(+t.slice(3)),nn.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0});return}if(t.startsWith("cue-"))return fS(t.slice(4));if(t==="page")return Zi(kc("H"));if(t==="board")return Zi({...Ci(1),x:385,y:215,yaw:3,a:16,w:554,h:325});t==="play"||t==="replay"?((t==="replay"||mt>=1)&&(mt=0),xt=t==="replay"||!xt,zt=0,$n(),yn()):/^[0-3]$/.test(t)&&(In=+t,$n());let n=nn.scrollTop;ur(),nn.scrollTop=n,nn.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0})};z("brand").onclick=z("fit").onclick=()=>Cc(0);z("reel").onclick=()=>Ki("01");z("menu").onclick=aS;z("lang").onclick=()=>{wn=Z("en","ru"),km()};for(let s of["portfolio","atmosphere"])z(s).onclick=()=>{cr(),ul(),Qn=Qn===s?"":s,ll(),Hr()};z("views").onclick=s=>{let e=s.target.closest("button");e&&Cc(+e.dataset.view)};z("plus").onclick=()=>Pc(1.35);z("minus").onclick=()=>Pc(.74);ut.onwheel=s=>{s.preventDefault(),Pc(s.deltaY>0?.83:1.19,!0)};var Ii=new Map,Vr=!1,Mm=0;function Nm(s){let e=Pi.getBoundingClientRect();return[s.clientX-e.left,s.clientY-e.top]}function k3(){let[[s,e],[t,n]]=[...Ii.values()];return Math.hypot(s-t,e-n)}ut.onpointerdown=s=>{Ht&&(Ii.set(s.pointerId,Nm(s)),ut.setPointerCapture(s.pointerId),Vr=Ii.size>1,Vr&&(Mm=k3()),cf(),zo=!1,Br=null,ar++,Xi&&nf())};ut.onpointermove=s=>{let[e,t]=Nm(s),n=Ii.get(s.pointerId);if(!n){s.pointerType==="mouse"&&!Lc()&&Us(Lm(e,t),e,t);return}let i=e-n[0],r=t-n[1];if(!(!Vr&&Math.hypot(i,r)<5)){if(Vr=!0,Jn="",nf(),Us(""),Ii.set(s.pointerId,[e,t]),Ii.size>1){let o=k3();fe.zoom=cn(fe.zoom*o/Math.max(1,Mm),.72,4.7),Mm=o}else s.shiftKey&&!je?(fe.yaw=cn(fe.yaw+i*.1,-32,23),fe.a=cn(fe.a+r*.1,9,38)):(fe.x=cn(fe.x-i/vn,0,1536),fe.y=cn(fe.y-r/vn,0,1024));us()}};ut.onpointerleave=()=>Us("");ut.onpointercancel=ut.onlostpointercapture=s=>{Ii.delete(s.pointerId)&&(Vr=!0,Ii.size||(cr(),Xi&&tl()))};ut.onpointerup=s=>{if(Ii.has(s.pointerId)&&(Ii.delete(s.pointerId),Vr&&!Ii.size&&(cr(),Xi&&tl()),!Vr)){let e=Lm(...Nm(s));if(be==="E"&&e==="E"&&!je){let t=v3.copy(l3.E.matrixWorld).invert(),n=y3.copy(Oo.ray).applyMatrix4(t).intersectPlane(new Ui(new U(0,0,1),-18/270),new U);if(n){let i=n.x*270,r=n.y*270,o=3.05-1.03*cn((r-44.5)/189.5,0,1);return of(r>40&&r<237&&Math.abs(i)<o*3.1?cn(Math.round(i/o+2.5),0,5):-1)}}e&&Ki(e)}};window.onkeydown=s=>{if(!(!Ht||mi.open||qo.open)){if(ce){pS(s);return}if(!z("mixer").hidden){s.key==="Escape"&&z("mixClose").click();return}if(!z("skies").hidden){s.key==="Escape"&&lr(!0);return}if(!(s.target===z("details")||s.target===z("cue")||s.target===z("scrub")&&s.key.startsWith("Arrow"))){if(Qe===5&&!be&&!Qn&&["ArrowLeft","ArrowRight"].includes(s.key)){s.preventDefault(),Dc(+z("scrub").value+(s.key==="ArrowRight"?1:-1));return}if(s.key==="Escape"&&(be?ul():(Qn="",Cc(0),ll())),s.key==="0"&&Cc(0),(s.key==="+"||s.key==="=")&&Pc(1.3),s.key==="-"&&Pc(.77),s.key.startsWith("Arrow")&&!be){cr(),s.preventDefault();let e=(s.key==="ArrowRight")-(s.key==="ArrowLeft"),t=(s.key==="ArrowDown")-(s.key==="ArrowUp");Zi({x:cn(fe.x+e*55/vn,0,1536),y:cn(fe.y+t*55/vn,0,1024)})}}}};var qi=z("cinema"),Ls=z("movieSeek"),af=()=>Z("\u041C\u0438\u043D\u0443\u0442\u0430 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","A minute in the studio"),wm,Sm;function U3(){if(!ce)return;let s=bt.status(),e=z("movieVolume"),t=s.busy?Z("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0437\u0432\u0443\u043A\u0430","Loading sound"):s.on?Z("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Turn on sound");Wo(e,t),e.setAttribute("aria-pressed",String(s.on)),e.innerHTML=kt(s.on?"volume":"quiet"),z("movieAlert").hidden=!s.failed,z("movieAlert").textContent=Z("\u0417\u0432\u0443\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0435\u0433\u043E \u0441\u043D\u043E\u0432\u0430.","Sound unavailable. Tap to retry.")}function Gr(){ce&&(clearTimeout(Sm),qi.classList.remove("quiet"),ce.play&&!ce.drag&&(Sm=setTimeout(()=>{!ce?.play||ce.drag||qi.querySelector("button:focus-visible,input:focus-visible")||qi.classList.add("quiet")},2800)))}var dS=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");function ff(){let s=z("moviePlay"),e=ce.time>=li,t=e?Z("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"):ce.play?Z("\u041F\u0430\u0443\u0437\u0430","Pause"):Z("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume");Wo(s,t),s.innerHTML=kt(e?"again":ce.play?"hold":"play"),z("movieEnd").hidden=!e,z("movieAgain").innerHTML=kt("again")+Z("\u0415\u0449\u0451 \u0440\u0430\u0437","Replay"),z("movieBack").textContent=Z("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio"),Gr()}function N3(s){let e={...s.camera},t=rf(cn((1.16-Xe.x/Math.max(1,Xe.y))/.53,0,1));if(t){let[n,i,r,o]=t2[s.key],a=r-62/.96,c={x:i,y:512-a*.96+o*.28,z:a*.28+o*.96,w:n};for(let l in c)e[l]+=t*(c[l]-e[l])}return e}function Ic(s,e=!0,t=!1){let n=ce.time;s=cn(s,0,li),ce.time=s;let i=Nd(s,Xo),r=i.weight,o=ce.index!==i.index;o&&(ar++,ce.index=i.index,z("movieChapter").textContent=i[wn],bt.focus(i.key==="hills")),r!==ce.weight&&(ce.weight=r,en=ai[2].v.map((c,l)=>c+(ai[3].v[l]-c)*r),On=r<.5?2:3,ei=On===3,$e.toneMappingExposure=.76-.11*r,Im()),s>=li&&ce.play&&(ce.play=!1,ce.mark=0,bt.movie(s,!0),ff()),Ve=wm(s),mt=Ve.frame/1440,Object.assign(fe,N3(i)),ce.motion=ce.play&&(i.pan||r>0&&r<1),$n(!1),us(e),ce.drag||(Ls.value=String(s));let a=dS(s);(a!==ce.display||o)&&(ce.display=a,z("movieClock").textContent=a+" / 1:00",Ls.setAttribute("aria-valuetext",i[wn]+" \xB7 "+a)),Ls.style.setProperty("--pos",s/li*100+"%")}function F3(s){if(!ce.play)return;let e=ce.mark?Math.max(0,s-ce.mark)/1e3:0;ce.mark=s,e&&Ic(ce.time+e,!1)}function O3(s){if(ce||!Ht||je)return;lr(),Uc(!1),Us("");let{_gsap:e,...t}=fe;cf(),zo=!1,Br=null,clearTimeout(Rc),Xi=!1,wm||(wm=u2()),ce={saved:{camera0:t,excerpt:Zt,live:Ve,phase:mt,playing:xt,stage:In,opened:be,view:Qe,mode:Qn,walk:Bt,autoRun:Yi,pendingFocus:Jn,preset:On,night:ei,rain:Ri,fromSky:lf,palette:en,change:Kn,blendTime:nl,tour:Vt,light:Ds,fairy:ks,steam:hs},origin:s,time:0,mark:0,play:!0,index:-1,weight:-1,drag:!1},Zt=null,Qe=0,Qn=be=Jn="",Bt=-1,In=3,Yi=xt=!1,Ri=!1,Ds=ks=hs=!0,Go.material.uniforms.teacup.value=1,Kn=nl=Is=zt=0,Vt=-1,document.body.classList.add("showFilm"),document.querySelector("main").inert=!0,qi.hidden=!1,qi.setAttribute("aria-label",af()),z("movieTitle").textContent=af(),z("movieClose").innerHTML=kt("cross")+"<span>"+Z("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return")+"</span>",Wo(z("movieClose"),Z("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio")),Wo(Ls,Z("\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0432 \u0444\u0438\u043B\u044C\u043C\u0435","Movie position")),qi.focus({preventScroll:!0}),Xe.set(Pi.clientWidth,Pi.clientHeight),bt.movie(0,!1),U3(),Ic(0,!0,!0),ff(),yn()}function B3(){if(!ce)return;let{saved:s,origin:e}=ce;clearTimeout(Sm),qi.hidden=!0,ce=null,ar++,document.body.classList.remove("showFilm"),document.querySelector("main").inert=!1,{excerpt:Zt,live:Ve,phase:mt,playing:xt,stage:In,opened:be,view:Qe,mode:Qn,walk:Bt,autoRun:Yi,pendingFocus:Jn,preset:On,night:ei,rain:Ri,fromSky:lf,palette:en,change:Kn,blendTime:nl,tour:Vt,light:Ds,fairy:ks,steam:hs}=s,Object.assign(fe,s.camera0),Go.material.uniforms.teacup.value=+hs,zt=Is=0,bt.movie(null,!1),al(),Hr(),$n(!1),ji(),yn(),(e?.offsetWidth?e:z("menu")).focus({preventScroll:!0})}function Nc(s){ce&&(s&&ce.time>=li&&Ic(0,!1,!0),ce.play=s&&ce.time<li,ce.mark=0,bt.movie(ce.time,!ce.play),ff(),Ic(ce.time,!0,!0),yn())}function Fm(s){if(!ce)return;let e=ce.time>=li;ce.mark=0,Ic(s,!0,!0),ce.drag||bt.movie(ce.time,!ce.play),e!==ce.time>=li&&ff(),Gr(),yn()}z("watch").onclick=()=>O3(z("watch"));z("moviePlay").onclick=()=>Nc(!ce.play);z("movieAgain").onclick=()=>Nc(!0);z("movieClose").onclick=z("movieBack").onclick=B3;z("movieVolume").onclick=()=>{bt.enable(!bt.status().on),Gr()};Ls.onpointerdown=s=>{!ce||ce.drag||(ce.resume=ce.play,ce.drag=!0,Ls.setPointerCapture(s.pointerId),Nc(!1))};Ls.oninput=()=>Fm(+Ls.value);Ls.onlostpointercapture=Ls.onpointercancel=()=>{!ce||!ce.drag||(ce.drag=!1,Nc(ce.resume&&ce.time<li))};qi.onpointermove=s=>{s.pointerType==="mouse"&&Gr()};qi.onfocusin=Gr;qi.onclick=s=>{!ce||s.target.closest("button,input")||(qi.classList.contains("quiet")||!ce.play?Gr():qi.classList.add("quiet"))};function pS(s){if(Gr(),s.key==="Escape"){s.preventDefault(),B3();return}if(s.key===" "&&s.target.tagName!=="BUTTON"){s.preventDefault(),Nc(!ce.play);return}if(["ArrowRight","ArrowLeft","Home","End"].includes(s.key)){s.preventDefault(),Fm(s.key==="Home"?0:s.key==="End"?li:ce.time+(s.key==="ArrowRight"?5:-5));return}s.key.toLowerCase()==="m"&&!s.metaKey&&!s.ctrlKey&&z("movieVolume").click()}location.hash==="#qa"&&(window.roomQA={order:s=>Qt.sort(s),culling:s=>{Tm=s},cinema:()=>ce?{time:ce.time,play:ce.play,index:ce.index,weight:ce.weight,mark:ce.mark}:null,seekMovie:Fm,stepMovie:F3,sound:()=>bt.sample(),weather:s=>{Qh(s),Mn()},weatherTick:_3,chooseSky:zr,freeze:()=>(Fr=!0,zt=0,Ve.state),unfreeze:()=>{Fr=!1,zt=0,yn()},advance:(s,e=!0)=>(Fr=!0,Ve.step(s,e),mt=Ve.frame/1440,$n(),Ve.state),simulate:(s,e,t,n=!0)=>(Fr=!0,Ve.seek(e),s&&Ve.tap(s,fs[s].getWorldPosition(new U).multiplyScalar(270).toArray(),n?-21:0,n?14:30),Ve.step(t,!0),mt=Ve.frame/1440,$n(!1),{...Ve.state,...Qt.check(),tip:Qt.spot()}),actor:()=>({...Qt.check(),tip:Qt.spot()}),plate:(s=0,e=30,t=0,n=900,i=600,r=524,o=531,a=280,c=600,l=!1,u=!1,h=!1,f=!1,d=!1)=>{h||Ft.reset(),Qt.overview(d),Ja(),ht.choose(-1),Qh(typeof l=="number"?l:l?3:2),$e.getPixelRatio()!==1&&$e.setPixelRatio(1),(ut.width!==n||ut.height!==i)&&$e.setSize(n,i,!1);let _=r/540;return Object.assign(At,{left:-_,right:_,top:_*i/n,bottom:-_*i/n}),At.rotation.set(-$a(e),$a(t),0,"YXZ"),At.position.set(o/270,a/270,c/270).add(new U(0,0,14).applyQuaternion(At.quaternion)),At.updateProjectionMatrix(),At.updateMatrixWorld(),g2($e,_n,At,Qt,[...Or,Nr],n,i,!1)},seated:(s=!1,e=0)=>{let t=new an(62,1.6,.295,14);t.position.set(602.89,389.62,637.19).divideScalar(270),t.lookAt(new U(386,337,489).divideScalar(270)),t.updateProjectionMatrix(),t.updateMatrixWorld(),Ft.reset(),Qt.overview(!1),Ja(),ht.choose(-1),Qh(s?3:2),$e.setPixelRatio(1),$e.setSize(1344,840,!1),wo(Lt,tn,e/1440,3),ht.trace(Lt);let n=_n.background;_n.background=new Be(s?2103343:4400952),$e.render(_n,t);let i=ut.toDataURL("image/webp",.97);return _n.background=n,i},overviewShot:s=>window.roomQA.take(...s,!1,!1,!1,!0),take:(s=0,e=30,t=0,n=900,i=600,r=524,o=531,a=280,c=600,l=!1,u=!1,h=!1,f=!1,d=!1)=>{h||Ft.reset(),Qt.overview(d),Ja(),ht.choose(-1),Qh(typeof l=="number"?l:l?3:2),$e.getPixelRatio()!==1&&$e.setPixelRatio(1),(ut.width!==n||ut.height!==i)&&$e.setSize(n,i,!1);let _=r/540;Object.assign(At,{left:-_,right:_,top:_*i/n,bottom:-_*i/n}),At.rotation.set(-$a(e),$a(t),0,"YXZ"),At.position.set(o/270,a/270,c/270).add(new U(0,0,14).applyQuaternion(At.quaternion)),At.updateProjectionMatrix(),At.updateMatrixWorld(),wo(Lt,tn,s,3),ht.trace(Lt),_n.background=f?null:new Be(l?2103343:4400952),Ft.render(h?"pen":"",[l],[sl,Go]);let g=ut.toDataURL(f?"image/webp":u?"image/jpeg":"image/png",.965);return _n.background=null,[g,Qt.spot(),$e.info.render.triangles,Ft.info().hit]},turn:s=>{tn.rotation.copy(tn.userData.r0),tn.rotation.y+=.676*s,tn.rotation.z-=.13*s},filter:s=>{p3=s,Ft.reset()},checkLayer:s=>(ht.trace(Lt),Ft.render(s,[s,ht.info().active],[sl,Go]),ut.toDataURL()),cacheMode:s=>{a3=!s,Ft.reset(),Mn()},frame:Ci,refresh:us,focus:kc,seek:s=>{Object.assign(fe,s),us()},route:(s,e,t)=>{let n=rf(t);for(let i in s)typeof s[i]=="number"&&(fe[i]=s[i]+(e[i]-s[i])*n);us()},film:(s,e,t,n=960,i=-1,r=0)=>{Ft.reset(),Ja(),ht.choose(-1),$e.getPixelRatio()!==1&&$e.setPixelRatio(1),ut.width!==n&&$e.setSize(n,n*2/3,!1);let o=gi.getObjectByName(s),a=gi.getObjectByName(e),c=o.clone(),l=u=>u.getWorldPosition(new U).add(new U(0,0,-14).applyQuaternion(u.getWorldQuaternion(new vt)));c.position.copy(l(o)).lerp(l(a),t),c.quaternion.copy(o.getWorldQuaternion(new vt)).slerp(a.getWorldQuaternion(new vt),t),c.position.add(new U(0,0,14).applyQuaternion(c.quaternion));for(let u of["left","right","top","bottom"])c[u]=po.lerp(o[u],a[u],t);return c.updateProjectionMatrix(),wo(Lt,tn,r,Math.max(0,i)),i===-2&&(wo(Lt,tn,0,3),tn.rotation.y+=.676*r,tn.rotation.z-=.13*r),ht.trace(Lt),_n.background=new Be(984349),$e.render(_n,c),ut.toDataURL("image/jpeg",.965)},debug:(s=0,e=!1,t=!1,n=Zn,i=null)=>{if(gn=!0,e&&t)throw Error("ranges");ht.debug(s,e),ht.choose(i??(t?6:-1)),$e.getPixelRatio()!==n&&$e.setPixelRatio(n),Mn()},auto:()=>{gn=!1,ht.debug(0),$e.setPixelRatio(Zn),Mn()},repaint:Mn,select:Cc,open:Ki,close:ul,action:I3,renderCamera:(s,e=1536)=>{let t=gi.getObjectByName(s);if(gi.updateMatrixWorld(!0),!t?.isOrthographicCamera)throw Error(s);Ft.reset(),Ja(),ht.trace(Lt),ht.choose(-1),$e.setPixelRatio(1),$e.setSize(e,e*2/3,!1),_n.background=new Be(984349),$e.render(_n,t);let n=ut.toDataURL();return _n.background=null,$e.setPixelRatio(Zn),ji(),n},record:()=>(sf(),ut.toDataURL()),pick:Lm,anchors:Rm,state:fe,sample:(s,e)=>{In=s,mt=e,xt=!1,$n(),gi.updateMatrixWorld(!0);let t=Qt.tip.getWorldPosition(new U);return[...Lt.parent.worldToLocal(t).multiplyScalar(270).toArray(),...tn.rotation.toArray().slice(0,3)]},inspect:()=>({localShapes:Qt?.local,skipped:dm,uniformRig:Qt?.uniformRig,walk:Bt,welcome:rl,quality:Tt,smallActor:Fo,lightMode:Ei,palette:en,preset:On,change:Kn,tour:Vt,live:Ve.state,autoRun:Yi,running:il(),pendingFocus:Jn,prep:gm,prepareLOD:_m,prepareSize:vm,culled:xm,dpr:Zn,queue:ol?.info(),flight:ar,reducedQuality:Xi,cuff:Lt?.userData.cuff,stroke:Lt?.userData.stroke,cache:Ft?.info(),tween:Lc(),lighting:ht?.info(),buffer:[ut.width,ut.height],ready:Ht,flat:je,lang:wn,opened:be,mode:Qn,view:Qe,lens:Ot,phase:mt,playing:xt,stage:In,light:Ds,fairy:ks,night:ei,steam:hs,rain:Ri,music:Am,hover:el,calls:Ft?.info().calls,tri:Ft?.info().triangles,hand:Lt?.position.toArray(),face:tn?.rotation.toArray(),hits:Object.keys(fs),names:Object.values(fs).map(s=>s.name)})});var qo=e2({t:Z,icon:kt,audible:()=>bt.status().on,enter(s){if(!s){zt=Is=0,Uc(!1),lr(),bt.external(!0);for(let e of cs.getTweensOf(fe))e.pause()}},leave(s){if(s){try{history.replaceState(null,"",location.pathname+location.search)}catch{}A3();return}zt=Is=0,bt.external(!1),Fn?.resume(performance.now());for(let e of cs.getTweensOf(fe))e.resume();ji(),yn(),z("menu").focus({preventScroll:!0})}});location.hash==="#portrait"?qo.route():A3();})();
