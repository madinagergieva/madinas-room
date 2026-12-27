(()=>{function vf(s,e,t,n=!1){let i=n?new Uint32Array(e):new Uint16Array(e);for(let r=0,o=0;r<e;r++){let a=s[r]|s[e+r]<<8|(t===3?s[2*e+r]<<16:0);o+=a>>>1^-(a&1),i[r]=o}return i}function Km(s,e){let t=new DataView(s),n=[],i=0;for(let r=0;r<5;r++){let o=t.getUint32(i,!0);if(i+=4,o%3||o>e.length)throw Error("Invalid tier");n.push(vf(new Uint8Array(s,i,2*o),o,2)),i+=2*o}if(i!==s.byteLength)throw Error("Bad rig index");return n}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var U1=0,td=1,N1=2;var nd=1,F1=2,Ts=3,Gn=0,Xn=1,Nt=2,Js=0,io=1,Zl=2,id=3,sd=4,O1=5,yr=100,B1=101,z1=102,V1=103,H1=104,G1=200,W1=201,X1=202,q1=203,fu=204,du=205,Y1=206,j1=207,Z1=208,K1=209,J1=210,$1=211,Q1=212,e0=213,t0=214,Lu=0,Ta=1,Du=2,so=3,ku=4,Uu=5,Nu=6,Fu=7,rd=0,n0=1,i0=2,$s=0,s0=1,r0=2,o0=3,a0=4,l0=5,c0=6,Kl=7,qf="attached",u0="detached",od=300,go=301,_o=302,Ou=303,Bu=304,Jl=306,xr=1e3,gs=1001,fa=1002,Tn=1003,zu=1004;var vo=1005;var Mn=1006,Aa=1007;var rs=1008;var os=1009,ad=1010,ld=1011,Ea=1012,Vu=1013,Fi=1014,Oi=1015,Ra=1016,Hu=1017,Gu=1018,Ca=1020,cd=35902,ud=1021,hd=1022,qn=1023,da=1026,Pa=1027,Wu=1028,Xu=1029,$l=1030,qu=1031;var Yu=1033,Ql=33776,ec=33777,tc=33778,nc=33779,ju=35840,Zu=35841,Ku=35842,Ju=35843,$u=36196,Qu=37492,eh=37496,th=37808,nh=37809,ih=37810,sh=37811,rh=37812,oh=37813,ah=37814,lh=37815,ch=37816,uh=37817,hh=37818,fh=37819,dh=37820,ph=37821,ic=36492,mh=36494,gh=36495,fd=36283,_h=36284,vh=36285,yh=36286,h0=2200,f0=2201,d0=2202,ro=2300,oo=2301,hu=2302,to=2400,no=2401,Tl=2402,xh=2500,p0=2501,dd=0,sc=1,Ia=2,m0=3200,g0=3201;var pd=0,_0=1,Qs="",sn="srgb",An="srgb-linear",Al="linear",Mt="srgb";var eo=7680;var Yf=519,v0=512,y0=513,x0=514,md=515,b0=516,M0=517,w0=518,S0=519,pu=35044,Tr=35048;var rc="300 es",ns=2e3,El=2001;var vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jm=1234567,wl=Math.PI/180,ao=180/Math.PI;function ss(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function rt(s,e,t){return Math.max(e,Math.min(t,s))}function gd(s,e){return(s%e+e)%e}function s_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function r_(s,e,t){return s!==e?(t-s)/(e-s):0}function Sl(s,e,t){return(1-t)*s+t*e}function o_(s,e,t,n){return Sl(s,e,1-Math.exp(-t*n))}function a_(s,e=1){return e-Math.abs(gd(s,e*2)-e)}function l_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function c_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function u_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function h_(s,e){return s+Math.random()*(e-s)}function f_(s){return s*(.5-Math.random())}function d_(s){s!==void 0&&(Jm=s);let e=Jm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function p_(s){return s*wl}function m_(s){return s*ao}function g_(s){return(s&s-1)===0&&s!==0}function __(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function v_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function y_(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*_,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*_,a*l);break;case"ZYZ":s.set(c*_,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ts(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var li={DEG2RAD:wl,RAD2DEG:ao,generateUUID:ss,clamp:rt,euclideanModulo:gd,mapLinear:s_,inverseLerp:r_,lerp:Sl,damp:o_,pingpong:a_,smoothstep:l_,smootherstep:c_,randInt:u_,randFloat:h_,randFloatSpread:f_,seededRandom:d_,degToRad:p_,radToDeg:m_,isPowerOfTwo:g_,ceilPowerOfTwo:__,floorPowerOfTwo:v_,setQuaternionFromProperEuler:y_,normalize:bt,denormalize:ts},tt=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==_){let p=1-a,m=c*f+l*d+u*_+h*g,x=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let b=Math.sqrt(w),S=Math.atan2(b,m*x);p=Math.sin(p*S)/b,a=Math.sin(a*S)/b}let y=a*x;if(c=c*p+f*y,l=l*p+d*y,u=u*p+_*y,h=h*p+g*y,p===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return e[t]=a*_+u*h+c*d-l*f,e[t+1]=c*_+u*f+l*h-a*d,e[t+2]=l*_+u*d+a*f-c*h,e[t+3]=u*_-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"YZX":this._x=f*u*h+l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h-f*d*_;break;case"XZY":this._x=f*u*h-l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($m.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($m.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yf.copy(this).projectOnVector(e),this.sub(yf)}reflect(e){return this.sub(yf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yf=new U,$m=new gt,$e=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],g=i[0],p=i[3],m=i[6],x=i[1],w=i[4],y=i[7],b=i[2],S=i[5],T=i[8];return r[0]=o*g+a*x+c*b,r[3]=o*p+a*w+c*S,r[6]=o*m+a*y+c*T,r[1]=l*g+u*x+h*b,r[4]=l*p+u*w+h*S,r[7]=l*m+u*y+h*T,r[2]=f*g+d*x+_*b,r[5]=f*p+d*w+_*S,r[8]=f*m+d*y+_*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,_=t*h+n*f+i*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=h*g,e[1]=(i*l-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(u*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xf.makeScale(e,t)),this}rotate(e){return this.premultiply(xf.makeRotation(-e)),this}translate(e,t){return this.premultiply(xf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xf=new $e;function _d(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function T0(){let s=pa("canvas");return s.style.display="block",s}var Qm={};function lo(s){s in Qm||(Qm[s]=!0,console.warn(s))}function A0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var e1=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t1=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x_(){let s={enabled:!0,workingColorSpace:An,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(i.r=ha(i.r),i.g=ha(i.g),i.b=ha(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qs?Al:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[An]:{primaries:e,whitePoint:n,transfer:Al,toXYZ:e1,fromXYZ:t1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:e1,fromXYZ:t1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),s}var lt=x_();function Xs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ha(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Jo,mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Jo===void 0&&(Jo=pa("canvas")),Jo.width=e.width,Jo.height=e.height;let i=Jo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Jo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Xs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xs(t[n]/255)*255):t[n]=Xs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b_=0,ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(bf(i[o].image)):r.push(bf(i[o]))}else r=bf(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function bf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?mu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var M_=0,Mf=new U,hn=class s extends vs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=gs,i=gs,r=Mn,o=rs,a=qn,c=os,l=s.DEFAULT_ANISOTROPY,u=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=ss(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mf).x}get height(){return this.source.getSize(Mf).y}get depth(){return this.source.getSize(Mf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=od;hn.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],_=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(d+1)/2,b=(m+1)/2,S=(u+f)/4,T=(h+g)/4,E=(_+p)/4;return w>y&&w>b?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=S/n,r=T/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=E/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=T/r,i=E/r),this.set(n,i,r,t),this}let x=Math.sqrt((p-_)*(p-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(h-g)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gu=class extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new hn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ma(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends gu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rl=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _u=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$i):$i.fromBufferAttribute(r,o),$i.applyMatrix4(e.matrixWorld),this.expandByPoint($i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vc.copy(n.boundingBox)),Vc.applyMatrix4(e.matrixWorld),this.union(Vc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$i),$i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),Hc.subVectors(this.max,ml),$o.subVectors(e.a,ml),Qo.subVectors(e.b,ml),ea.subVectors(e.c,ml),fr.subVectors(Qo,$o),dr.subVectors(ea,Qo),Kr.subVectors($o,ea);let t=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Kr.z,Kr.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Kr.z,0,-Kr.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Kr.y,Kr.x,0];return!wf(t,$o,Qo,ea,Hc)||(t=[1,0,0,0,1,0,0,0,1],!wf(t,$o,Qo,ea,Hc))?!1:(Gc.crossVectors(fr,dr),t=[Gc.x,Gc.y,Gc.z],wf(t,$o,Qo,ea,Hc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bs=[new U,new U,new U,new U,new U,new U,new U,new U],$i=new U,Vc=new Rn,$o=new U,Qo=new U,ea=new U,fr=new U,dr=new U,Kr=new U,ml=new U,Hc=new U,Gc=new U,Jr=new U;function wf(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Jr.fromArray(s,r);let a=i.x*Math.abs(Jr.x)+i.y*Math.abs(Jr.y)+i.z*Math.abs(Jr.z),c=e.dot(Jr),l=t.dot(Jr),u=n.dot(Jr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var w_=new Rn,gl=new U,Sf=new U,ii=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):w_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);let t=gl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(gl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(Sf)),this.expandByPoint(gl.copy(e.center).sub(Sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zs=new U,Tf=new U,Wc=new U,pr=new U,Af=new U,Xc=new U,Ef=new U,ys=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zs.copy(this.origin).addScaledVector(this.direction,t),zs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tf.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),pr.copy(this.origin).sub(Tf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wc),a=pr.dot(this.direction),c=-pr.dot(Wc),l=pr.lengthSq(),u=Math.abs(1-o*o),h,f,d,_;if(u>0)if(h=o*c-a,f=o*a-c,_=r*u,h>=0)if(f>=-_)if(f<=_){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Tf).addScaledVector(Wc,f),d}intersectSphere(e,t){zs.subVectors(e.center,this.origin);let n=zs.dot(this.direction),i=zs.dot(zs)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,zs)!==null}intersectTriangle(e,t,n,i,r){Af.subVectors(t,e),Xc.subVectors(n,e),Ef.crossVectors(Af,Xc);let o=this.direction.dot(Ef),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pr.subVectors(this.origin,e);let c=a*this.direction.dot(Xc.crossVectors(pr,Xc));if(c<0)return null;let l=a*this.direction.dot(Af.cross(pr));if(l<0||c+l>o)return null;let u=-a*pr.dot(Ef);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,_,g,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,_,g,p)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,_,g,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=_,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ta.setFromMatrixColumn(e,0).length(),r=1/ta.setFromMatrixColumn(e,1).length(),o=1/ta.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,_=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+_*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=_+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,_=l*u,g=l*h;t[0]=f+g*a,t[4]=_*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,_=l*u,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,_=a*u,g=a*h;t[0]=c*u,t[4]=_*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+_,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*c,d=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S_,e,T_)}lookAt(e,t,n){let i=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),mr.crossVectors(n,bi),mr.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),mr.crossVectors(n,bi)),mr.normalize(),qc.crossVectors(bi,mr),i[0]=mr.x,i[4]=qc.x,i[8]=bi.x,i[1]=mr.y,i[5]=qc.y,i[9]=bi.y,i[2]=mr.z,i[6]=qc.z,i[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],g=n[6],p=n[10],m=n[14],x=n[3],w=n[7],y=n[11],b=n[15],S=i[0],T=i[4],E=i[8],v=i[12],M=i[1],R=i[5],P=i[9],L=i[13],k=i[2],H=i[6],N=i[10],V=i[14],O=i[3],Y=i[7],K=i[11],G=i[15];return r[0]=o*S+a*M+c*k+l*O,r[4]=o*T+a*R+c*H+l*Y,r[8]=o*E+a*P+c*N+l*K,r[12]=o*v+a*L+c*V+l*G,r[1]=u*S+h*M+f*k+d*O,r[5]=u*T+h*R+f*H+d*Y,r[9]=u*E+h*P+f*N+d*K,r[13]=u*v+h*L+f*V+d*G,r[2]=_*S+g*M+p*k+m*O,r[6]=_*T+g*R+p*H+m*Y,r[10]=_*E+g*P+p*N+m*K,r[14]=_*v+g*L+p*V+m*G,r[3]=x*S+w*M+y*k+b*O,r[7]=x*T+w*R+y*H+b*Y,r[11]=x*E+w*P+y*N+b*K,r[15]=x*v+w*L+y*V+b*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],g=e[7],p=e[11],m=e[15];return _*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+g*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+p*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+m*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],g=e[13],p=e[14],m=e[15],x=h*p*l-g*f*l+g*c*d-a*p*d-h*c*m+a*f*m,w=_*f*l-u*p*l-_*c*d+o*p*d+u*c*m-o*f*m,y=u*g*l-_*h*l+_*a*d-o*g*d-u*a*m+o*h*m,b=_*h*c-u*g*c-_*a*f+o*g*f+u*a*p-o*h*p,S=t*x+n*w+i*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=x*T,e[1]=(g*f*r-h*p*r-g*i*d+n*p*d+h*i*m-n*f*m)*T,e[2]=(a*p*r-g*c*r+g*i*l-n*p*l-a*i*m+n*c*m)*T,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=w*T,e[5]=(u*p*r-_*f*r+_*i*d-t*p*d-u*i*m+t*f*m)*T,e[6]=(_*c*r-o*p*r-_*i*l+t*p*l+o*i*m-t*c*m)*T,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=y*T,e[9]=(_*h*r-u*g*r-_*n*d+t*g*d+u*n*m-t*h*m)*T,e[10]=(o*g*r-_*a*r+_*n*l-t*g*l-o*n*m+t*a*m)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*T,e[12]=b*T,e[13]=(u*g*i-_*h*i+_*n*f-t*g*f-u*n*p+t*h*p)*T,e[14]=(_*a*i-o*g*i-_*n*c+t*g*c+o*n*p-t*a*p)*T,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,_=r*h,g=o*u,p=o*h,m=a*h,x=c*l,w=c*u,y=c*h,b=n.x,S=n.y,T=n.z;return i[0]=(1-(g+m))*b,i[1]=(d+y)*b,i[2]=(_-w)*b,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(f+m))*S,i[6]=(p+x)*S,i[7]=0,i[8]=(_+w)*T,i[9]=(p-x)*T,i[10]=(1-(f+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ta.set(i[0],i[1],i[2]).length(),o=ta.set(i[4],i[5],i[6]).length(),a=ta.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Qi.copy(this);let l=1/r,u=1/o,h=1/a;return Qi.elements[0]*=l,Qi.elements[1]*=l,Qi.elements[2]*=l,Qi.elements[4]*=u,Qi.elements[5]*=u,Qi.elements[6]*=u,Qi.elements[8]*=h,Qi.elements[9]*=h,Qi.elements[10]*=h,t.setFromRotationMatrix(Qi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ns,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),_,g;if(c)_=r/(o-r),g=o*r/(o-r);else if(a===ns)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===El)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ns,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),_,g;if(c)_=1/(o-r),g=o/(o-r);else if(a===ns)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===El)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ta=new U,Qi=new Le,S_=new U(0,0,0),T_=new U(1,1,1),mr=new U,qc=new U,bi=new U,n1=new Le,i1=new gt,Wn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return n1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(n1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return i1.setFromEuler(this),this.setFromQuaternion(i1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},A_=0,s1=new U,na=new gt,Vs=new Le,Yc=new U,_l=new U,E_=new U,R_=new gt,r1=new U(1,0,0),o1=new U(0,1,0),a1=new U(0,0,1),l1={type:"added"},C_={type:"removed"},ia={type:"childadded",child:null},Rf={type:"childremoved",child:null},Yt=class s extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Wn,n=new gt,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new $e}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.multiply(na),this}rotateOnWorldAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.premultiply(na),this}rotateX(e){return this.rotateOnAxis(r1,e)}rotateY(e){return this.rotateOnAxis(o1,e)}rotateZ(e){return this.rotateOnAxis(a1,e)}translateOnAxis(e,t){return s1.copy(e).applyQuaternion(this.quaternion),this.position.add(s1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(r1,e)}translateY(e){return this.translateOnAxis(o1,e)}translateZ(e){return this.translateOnAxis(a1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yc.copy(e):Yc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vs.lookAt(_l,Yc,this.up):Vs.lookAt(Yc,_l,this.up),this.quaternion.setFromRotationMatrix(Vs),i&&(Vs.extractRotation(i.matrixWorld),na.setFromRotationMatrix(Vs),this.quaternion.premultiply(na.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(l1),ia.child=e,this.dispatchEvent(ia),ia.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C_),Rf.child=e,this.dispatchEvent(Rf),Rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(l1),ia.child=e,this.dispatchEvent(ia),ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,E_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,R_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Yt.DEFAULT_UP=new U(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var es=new U,Hs=new U,Cf=new U,Gs=new U,sa=new U,ra=new U,c1=new U,Pf=new U,If=new U,Lf=new U,Df=new ct,kf=new ct,Uf=new ct,vr=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),es.subVectors(e,t),i.cross(es);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){es.subVectors(i,t),Hs.subVectors(n,t),Cf.subVectors(e,t);let o=es.dot(es),a=es.dot(Hs),c=es.dot(Cf),l=Hs.dot(Hs),u=Hs.dot(Cf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gs)===null?!1:Gs.x>=0&&Gs.y>=0&&Gs.x+Gs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gs.x),c.addScaledVector(o,Gs.y),c.addScaledVector(a,Gs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Df.setScalar(0),kf.setScalar(0),Uf.setScalar(0),Df.fromBufferAttribute(e,t),kf.fromBufferAttribute(e,n),Uf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Df,r.x),o.addScaledVector(kf,r.y),o.addScaledVector(Uf,r.z),o}static isFrontFacing(e,t,n,i){return es.subVectors(n,t),Hs.subVectors(e,t),es.cross(Hs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),Hs.subVectors(this.a,this.b),es.cross(Hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;sa.subVectors(i,n),ra.subVectors(r,n),Pf.subVectors(e,n);let c=sa.dot(Pf),l=ra.dot(Pf);if(c<=0&&l<=0)return t.copy(n);If.subVectors(e,i);let u=sa.dot(If),h=ra.dot(If);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(sa,o);Lf.subVectors(e,r);let d=sa.dot(Lf),_=ra.dot(Lf);if(_>=0&&d<=_)return t.copy(r);let g=d*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(ra,a);let p=u*_-d*h;if(p<=0&&h-u>=0&&d-_>=0)return c1.subVectors(r,i),a=(h-u)/(h-u+(d-_)),t.copy(i).addScaledVector(c1,a);let m=1/(p+g+f);return o=g*m,a=f*m,t.copy(n).addScaledVector(sa,o).addScaledVector(ra,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},jc={h:0,s:0,l:0};function Nf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=gd(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nf(o,r,e+1/3),this.g=Nf(o,r,e),this.b=Nf(o,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=E0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return lt.workingToColorSpace(Un.copy(this),e),Math.round(rt(Un.r*255,0,255))*65536+Math.round(rt(Un.g*255,0,255))*256+Math.round(rt(Un.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Un.copy(this),t);let n=Un.r,i=Un.g,r=Un.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=sn){lt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,i=Un.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(jc);let n=Sl(gr.h,jc.h,t),i=Sl(gr.s,jc.s,t),r=Sl(gr.l,jc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new He;He.NAMES=E0;var P_=0,si=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=io,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fu&&(n.blendSrc=this.blendSrc),this.blendDst!==du&&(n.blendDst=this.blendDst),this.blendEquation!==yr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==so&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wi=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new U,Zc=new tt,I_=0,ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pu,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ts(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pu&&(e.usage=this.usage),e}};var Cl=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pl=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Hn=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},L_=0,Ui=new Le,Ff=new Yt,oa=new U,Mi=new Rn,vl=new Rn,bn=new U,Cn=class s extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_d(e)?Pl:Cl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,n){return Ui.makeTranslation(e,t,n),this.applyMatrix4(Ui),this}scale(e,t,n){return Ui.makeScale(e,t,n),this.applyMatrix4(Ui),this}lookAt(e){return Ff.lookAt(e),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Hn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vl.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(Mi.min,vl.min),Mi.expandByPoint(bn),bn.addVectors(Mi.max,vl.max),Mi.expandByPoint(bn)):(Mi.expandByPoint(vl.min),Mi.expandByPoint(vl.max))}Mi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)bn.fromBufferAttribute(a,l),c&&(oa.fromBufferAttribute(e,l),bn.add(oa)),i=Math.max(i,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new U,c[E]=new U;let l=new U,u=new U,h=new U,f=new tt,d=new tt,_=new tt,g=new U,p=new U;function m(E,v,M){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,v),_.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),_.sub(f);let R=1/(d.x*_.y-_.x*d.y);isFinite(R)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(R),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(R),a[E].add(g),a[v].add(g),a[M].add(g),c[E].add(p),c[v].add(p),c[M].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let E=0,v=x.length;E<v;++E){let M=x[E],R=M.start,P=M.count;for(let L=R,k=R+P;L<k;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new U,y=new U,b=new U,S=new U;function T(E){b.fromBufferAttribute(i,E),S.copy(b);let v=a[E];w.copy(v),w.sub(b.multiplyScalar(b.dot(v))).normalize(),y.crossVectors(S,v);let R=y.dot(c[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,R)}for(let E=0,v=x.length;E<v;++E){let M=x[E],R=M.start,P=M.count;for(let L=R,k=R+P;L<k;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,_=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let m=0;m<u;m++)f[_++]=l[d++]}return new ht(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},u1=new Le,$r=new ys,Kc=new ii,h1=new U,Jc=new U,$c=new U,Qc=new U,Of=new U,eu=new U,f1=new U,tu=new U,_t=class extends Yt{constructor(e=new Cn,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){eu.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Of.fromBufferAttribute(h,e),o?eu.addScaledVector(Of,u):eu.addScaledVector(Of.sub(t),u))}t.add(eu)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kc.copy(n.boundingSphere),Kc.applyMatrix4(r),$r.copy(e.ray).recast(e.near),!(Kc.containsPoint($r.origin)===!1&&($r.intersectSphere(Kc,h1)===null||$r.origin.distanceToSquared(h1)>(e.far-e.near)**2))&&(u1.copy(r).invert(),$r.copy(e.ray).applyMatrix4(u1),!(n.boundingBox!==null&&$r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let p=f[_],m=o[p.materialIndex],x=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,b=w;y<b;y+=3){let S=a.getX(y),T=a.getX(y+1),E=a.getX(y+2);i=nu(this,m,e,n,l,u,h,S,T,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=_,m=g;p<m;p+=3){let x=a.getX(p),w=a.getX(p+1),y=a.getX(p+2);i=nu(this,o,e,n,l,u,h,x,w,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let p=f[_],m=o[p.materialIndex],x=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,b=w;y<b;y+=3){let S=y,T=y+1,E=y+2;i=nu(this,m,e,n,l,u,h,S,T,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=_,m=g;p<m;p+=3){let x=p,w=p+1,y=p+2;i=nu(this,o,e,n,l,u,h,x,w,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function D_(s,e,t,n,i,r,o,a){let c;if(e.side===Xn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Gn,a),c===null)return null;tu.copy(a),tu.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(tu);return l<t.near||l>t.far?null:{distance:l,point:tu.clone(),object:s}}function nu(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Jc),s.getVertexPosition(c,$c),s.getVertexPosition(l,Qc);let u=D_(s,e,t,n,Jc,$c,Qc,f1);if(u){let h=new U;vr.getBarycoord(f1,Jc,$c,Qc,h),i&&(u.uv=vr.getInterpolatedAttribute(i,a,c,l,h,new tt)),r&&(u.uv1=vr.getInterpolatedAttribute(r,a,c,l,h,new tt)),o&&(u.normal=vr.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};vr.getNormal(Jc,$c,Qc,f.normal),u.face=f,u.barycoord=h}return u}var br=class s extends Cn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Hn(l,3)),this.setAttribute("normal",new Hn(u,3)),this.setAttribute("uv",new Hn(h,2));function _(g,p,m,x,w,y,b,S,T,E,v){let M=y/T,R=b/E,P=y/2,L=b/2,k=S/2,H=T+1,N=E+1,V=0,O=0,Y=new U;for(let K=0;K<N;K++){let G=K*R-L;for(let j=0;j<H;j++){let oe=j*M-P;Y[g]=oe*x,Y[p]=G*w,Y[m]=k,l.push(Y.x,Y.y,Y.z),Y[g]=0,Y[p]=0,Y[m]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(j/T),h.push(1-K/E),V+=1}}for(let K=0;K<E;K++)for(let G=0;G<T;G++){let j=f+G+H*K,oe=f+G+H*(K+1),ee=f+(G+1)+H*(K+1),F=f+(G+1)+H*K;c.push(j,oe,F),c.push(oe,ee,F),O+=6}a.addGroup(d,O,v),d+=O,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yo(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nn(s){let e={};for(let t=0;t<s.length;t++){let n=yo(s[t]);for(let i in n)e[i]=n[i]}return e}function k_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function vd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var R0={clone:yo,merge:Nn},U_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U_,this.fragmentShader=N_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=k_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Il=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ns,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_r=new U,d1=new tt,p1=new tt,ln=class extends Il{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,d1,p1),t.subVectors(p1,d1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},aa=-90,la=1,vu=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(aa,la,e,t);i.layers=this.layers,this.add(i);let r=new ln(aa,la,e,t);r.layers=this.layers,this.add(r);let o=new ln(aa,la,e,t);o.layers=this.layers,this.add(o);let a=new ln(aa,la,e,t);a.layers=this.layers,this.add(a);let c=new ln(aa,la,e,t);c.layers=this.layers,this.add(c);let l=new ln(aa,la,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ns)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===El)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ll=class extends hn{constructor(e=[],t=go,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yu=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ll(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new br(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Js});r.uniforms.tEquirect.value=t;let o=new _t(i,r),a=t.minFilter;return t.minFilter===rs&&(t.minFilter=Mn),new vu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},is=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},F_={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new is;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var co=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pu,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new U,ya=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ts(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ts(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ts(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ts(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ts(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var m1=new U,g1=new ct,_1=new ct,O_=new U,v1=new Le,iu=new U,Bf=new ii,y1=new Le,zf=new ys,Dl=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qf,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,iu),this.boundingBox.expandByPoint(iu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,iu),this.boundingSphere.expandByPoint(iu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bf.copy(this.boundingSphere),Bf.applyMatrix4(i),e.ray.intersectsSphere(Bf)!==!1&&(y1.copy(i).invert(),zf.copy(e.ray).applyMatrix4(y1),!(this.boundingBox!==null&&zf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===u0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;g1.fromBufferAttribute(i.attributes.skinIndex,e),_1.fromBufferAttribute(i.attributes.skinWeight,e),m1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=_1.getComponent(r);if(o!==0){let a=g1.getComponent(r);v1.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(O_.copy(m1).applyMatrix4(v1),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},xa=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mr=class extends hn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Tn,u=Tn,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},x1=new Le,B_=new Le,kl=class s{constructor(e=[],t=[]){this.uuid=ss(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:B_;x1.multiplyMatrices(a,t[r]),x1.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Mr(t,e,e,qn,Oi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new xa),this.bones.push(o),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},wr=class extends ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ca=new Le,b1=new Le,su=[],M1=new Rn,z_=new Le,yl=new _t,xl=new ii,uo=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,z_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ca),M1.copy(e.boundingBox).applyMatrix4(ca),this.boundingBox.union(M1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ca),xl.copy(e.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(xl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(n),e.ray.intersectsSphere(xl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ca),b1.multiplyMatrices(n,ca),yl.matrixWorld=b1,yl.raycast(e,su);for(let o=0,a=su.length;o<a;o++){let c=su[o];c.instanceId=r,c.object=this,t.push(c)}su.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(i*this.count),i,this.count,Wu,Oi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vf=new U,V_=new U,H_=new $e,Ni=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vf.subVectors(n,t).cross(V_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||H_.getNormalMatrix(e),i=this.coplanarPoint(Vf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qr=new ii,G_=new tt(.5,.5),ru=new U,Sr=class{constructor(e=new Ni,t=new Ni,n=new Ni,i=new Ni,r=new Ni,o=new Ni){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ns,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],g=r[9],p=r[10],m=r[11],x=r[12],w=r[13],y=r[14],b=r[15];if(i[0].setComponents(l-o,d-u,m-_,b-x).normalize(),i[1].setComponents(l+o,d+u,m+_,b+x).normalize(),i[2].setComponents(l+a,d+h,m+g,b+w).normalize(),i[3].setComponents(l-a,d-h,m-g,b-w).normalize(),n)i[4].setComponents(c,f,p,y).normalize(),i[5].setComponents(l-c,d-f,m-p,b-y).normalize();else if(i[4].setComponents(l-c,d-f,m-p,b-y).normalize(),t===ns)i[5].setComponents(l+c,d+f,m+p,b+y).normalize();else if(t===El)i[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);let t=G_.distanceTo(e.center);return Qr.radius=.7071067811865476+t,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ru.x=i.normal.x>0?e.max.x:e.min.x,ru.y=i.normal.y>0?e.max.y:e.min.y,ru.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ru)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ba=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xu=new U,bu=new U,w1=new Le,bl=new ys,ou=new ii,Hf=new U,S1=new U,ho=class extends Yt{constructor(e=new Cn,t=new ba){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)xu.fromBufferAttribute(t,i-1),bu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=xu.distanceTo(bu);e.setAttribute("lineDistance",new Hn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(i),ou.radius+=r,e.ray.intersectsSphere(ou)===!1)return;w1.copy(i).invert(),bl.copy(e.ray).applyMatrix4(w1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=d,p=_-1;g<p;g+=l){let m=u.getX(g),x=u.getX(g+1),w=au(this,e,bl,c,m,x,g);w&&t.push(w)}if(this.isLineLoop){let g=u.getX(_-1),p=u.getX(d),m=au(this,e,bl,c,g,p,_-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let g=d,p=_-1;g<p;g+=l){let m=au(this,e,bl,c,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=au(this,e,bl,c,_-1,d,_-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function au(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(xu.fromBufferAttribute(a,i),bu.fromBufferAttribute(a,r),t.distanceSqToSegment(xu,bu,Hf,S1)>n)return;Hf.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Hf);if(!(l<e.near||l>e.far))return{distance:l,point:S1.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var T1=new U,A1=new U,Ul=class extends ho{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)T1.fromBufferAttribute(t,i),A1.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+T1.distanceTo(A1);e.setAttribute("lineDistance",new Hn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nl=class extends ho{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ma=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},E1=new Le,jf=new ys,lu=new ii,cu=new U,Fl=class extends Yt{constructor(e=new Cn,t=new Ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lu.copy(n.boundingSphere),lu.applyMatrix4(i),lu.radius+=r,e.ray.intersectsSphere(lu)===!1)return;E1.copy(i).invert(),jf.copy(e.ray).applyMatrix4(E1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=f,g=d;_<g;_++){let p=l.getX(_);cu.fromBufferAttribute(h,p),R1(cu,p,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,g=d;_<g;_++)cu.fromBufferAttribute(h,_),R1(cu,_,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function R1(s,e,t,n,i,r,o){let a=jf.distanceSqToPoint(s);if(a<t){let c=new U;jf.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ol=class extends hn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},qs=class extends hn{constructor(e,t,n=Fi,i,r,o,a=Tn,c=Tn,l,u=da,h=1){if(u!==da&&u!==Pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var ri=class s extends Cn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],_=[],g=[],p=[];for(let m=0;m<u;m++){let x=m*f-o;for(let w=0;w<l;w++){let y=w*h-r;_.push(y,-x,0),g.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let w=x+l*m,y=x+l*(m+1),b=x+1+l*(m+1),S=x+1+l*m;d.push(w,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new Hn(_,3)),this.setAttribute("normal",new Hn(g,3)),this.setAttribute("uv",new Hn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bl=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fo=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pd,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oi=class extends fo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Mu=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wu=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uu(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function W_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function X_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function C1(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function C0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ys=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Su=class extends Ys{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:to,endingEnd:to}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case no:r=e,a=2*t-n;break;case Tl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case no:o=e,c=2*n-t;break;case Tl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(i-t),g=_*_,p=g*_,m=-f*p+2*f*g-f*_,x=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*_+1,w=(-1-d)*p+(1.5+d)*g+.5*_,y=d*p-d*g;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+x*o[l+b]+w*o[c+b]+y*o[h+b];return r}},zl=class extends Ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Tu=class extends Ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uu(t,this.TimeBufferType),this.values=uu(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uu(e.times,Array),values:uu(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Su(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ro:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case hu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&W_(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){let g=t[h+_];if(g!==t[f+_]||g!==t[d+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=oo;var js=class extends ai{constructor(e,t,n){super(e,t,n)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=ro;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}};Vl.prototype.ValueTypeName="color";var xs=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}};xs.prototype.ValueTypeName="number";var Au=class extends Ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)gt.slerpFlat(r,0,o,l-a,o,l,c);return r}},bs=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Au(this.times,this.values,this.getValueSize(),e)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends ai{constructor(e,t,n){super(e,t,n)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=ro;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}};Ms.prototype.ValueTypeName="vector";var po=class{constructor(e="",t=-1,n=[],i=xh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ss(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Y_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ai.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=X_(c);c=C1(c,1,u),l=C1(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new xs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,_,g){if(d.length!==0){let p=[],m=[];C0(d,p,m,_),p.length!==0&&g.push(new h(f,p,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let g=0;g<f[_].morphTargets.length;g++)d[f[_].morphTargets[g]]=-1;for(let g in d){let p=[],m=[];for(let x=0;x!==f[_].morphTargets.length;++x){let w=f[_];p.push(w.time),m.push(w.morphTarget===g?1:0)}i.push(new xs(".morphTargetInfluence["+g+"]",p,m))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Ms,d+".position",f,"pos",i),n(bs,d+".quaternion",f,"rot",i),n(Ms,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function q_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xs;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return Vl;case"quaternion":return bs;case"bool":case"boolean":return js;case"string":return Zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Y_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=q_(s.type);if(s.times===void 0){let t=[],n=[];C0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var _s={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Eu=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],_=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},P0=new Eu,ws=class{constructor(e){this.manager=e!==void 0?e:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws={},Zf=class extends Error{constructor(e,t){super(e),this.response=t}},wa=class extends ws{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_s.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ws[e]!==void 0){Ws[e].push({onLoad:t,onProgress:n,onError:i});return}Ws[e]=[],Ws[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ws[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0,g=0,p=new ReadableStream({start(m){x();function x(){h.read().then(({done:w,value:y})=>{if(w)m.close();else{g+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:d});for(let S=0,T=u.length;S<T;S++){let E=u[S];E.onProgress&&E.onProgress(b)}m.enqueue(y),x()}},w=>{m.error(w)})}}});return new Response(p)}else throw new Zf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(_=>d.decode(_))}}}).then(l=>{_s.add(`file:${e}`,l);let u=Ws[e];delete Ws[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Ws[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ws[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ua=new WeakMap,Ru=class extends ws{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_s.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ua.get(o);h===void 0&&(h=[],ua.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=pa("img");function c(){u(),t&&t(this);let h=ua.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}ua.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),_s.remove(`image:${e}`);let f=ua.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(h)}ua.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_s.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var mo=class extends ws{constructor(e){super(e)}load(e,t,n,i){let r=new hn,o=new Ru(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Sa=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Gf=new Le,P1=new U,I1=new U,Hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=os,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;P1.setFromMatrixPosition(e.matrixWorld),t.position.copy(P1),I1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(I1),t.updateMatrixWorld(),Gf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kf=class extends Hl{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ao*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Gl=class extends Sa{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},L1=new Le,Ml=new U,Wf=new U,Jf=class extends Hl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ml.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ml),Wf.copy(n.position),Wf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wf),n.updateMatrixWorld(),i.makeTranslation(-Ml.x,-Ml.y,-Ml.z),L1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(L1,n.coordinateSystem,n.reversedDepth)}},Wl=class extends Sa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ss=class extends Il{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$f=class extends Hl{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xl=class extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new $f}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ks=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xf=new WeakMap,ql=class extends ws{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_s.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Xf.has(o)===!0)i&&i(Xf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _s.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Xf.set(c,l),_s.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_s.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cu=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Pu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){gt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;gt.multiplyQuaternionsFlat(e,o,e,t,e,n),gt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},yd="\\[\\]\\.:\\/",j_=new RegExp("["+yd+"]","g"),xd="[^"+yd+"]",Z_="[^"+yd.replace("\\.","")+"]",K_=/((?:WC+[\/:])*)/.source.replace("WC",xd),J_=/(WCOD+)?/.source.replace("WCOD",Z_),$_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),Q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),ev=new RegExp("^"+K_+J_+$_+Q_+"$"),tv=["material","materials","bones","map"],Qf=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j_,"")}static parseTrackName(e){let t=ev.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Qf;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:to,endingEnd:to};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=f0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case p0:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case xh:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===d0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===h0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=no,i.endingEnd=no):(e?i.endingStart=this.zeroSlopeAtStart?no:to:i.endingStart=Tl,t?i.endingEnd=this.zeroSlopeAtEnd?no:to:i.endingEnd=Tl)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},nv=new Float32Array(1),Yl=class extends vs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,_=u[d];if(_!==void 0)++_.referenceCount,o[h]=_;else{if(_=o[h],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,c,d));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;_=new Pu(Et.create(n,d,g),f.ValueTypeName,f.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,c,d),o[h]=_}a[h].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new zl(new Float32Array(2),new Float32Array(2),1,nv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?po.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=xh),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Iu(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?po.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var D1=new Le,jl=class{constructor(e,t,n=0,i=1/0){this.ray=new ys(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return D1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D1),this}intersectObject(e,t=!0,n=[]){return ed(e,this,n,t),n.sort(k1),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ed(e[i],this,n,t);return n.sort(k1),n}};function k1(s,e){return s.distance-e.distance}function ed(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)ed(r[o],e,t,!0)}}function bd(s,e,t,n){let i=iv(n);switch(t){case ud:return s*e;case Wu:return s*e/i.components*i.byteLength;case Xu:return s*e/i.components*i.byteLength;case $l:return s*e*2/i.components*i.byteLength;case qu:return s*e*2/i.components*i.byteLength;case hd:return s*e*3/i.components*i.byteLength;case qn:return s*e*4/i.components*i.byteLength;case Yu:return s*e*4/i.components*i.byteLength;case Ql:case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zu:case Ju:return Math.max(s,16)*Math.max(e,8)/4;case ju:case Ku:return Math.max(s,8)*Math.max(e,8)/2;case $u:case Qu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case eh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case rh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case lh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ch:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case uh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ic:case mh:case gh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case fd:case _h:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vh:case yh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iv(s){switch(s){case os:case ad:return{byteLength:1,components:1};case Ea:case ld:case Ra:return{byteLength:2,components:1};case Hu:case Gu:return{byteLength:2,components:4};case Fi:case Vu:case Oi:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function e2(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function rv(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],g=h[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let g=h[d];s.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,av=`#ifdef USE_ALPHAHASH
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
#endif`,lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fv=`#ifdef USE_AOMAP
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
#endif`,dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pv=`#ifdef USE_BATCHING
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
#endif`,mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yv=`#ifdef USE_IRIDESCENCE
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
#endif`,xv=`#ifdef USE_BUMPMAP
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
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,Pv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Iv=`vec3 transformedNormal = objectNormal;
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
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yv=`#ifdef USE_GRADIENTMAP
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
}`,jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jv=`uniform bool receiveShadow;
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
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iy=`PhysicalMaterial material;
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
#endif`,sy=`struct PhysicalMaterial {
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
}`,ry=`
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ly=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,my=`#if defined( USE_POINTS_UV )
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
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ry=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wy=`float getShadowMask() {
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
}`,Xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Mx=`#define LAMBERT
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
}`,wx=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:ov,alphahash_pars_fragment:av,alphamap_fragment:lv,alphamap_pars_fragment:cv,alphatest_fragment:uv,alphatest_pars_fragment:hv,aomap_fragment:fv,aomap_pars_fragment:dv,batching_pars_vertex:pv,batching_vertex:mv,begin_vertex:gv,beginnormal_vertex:_v,bsdfs:vv,iridescence_fragment:yv,bumpmap_pars_fragment:xv,clipping_planes_fragment:bv,clipping_planes_pars_fragment:Mv,clipping_planes_pars_vertex:wv,clipping_planes_vertex:Sv,color_fragment:Tv,color_pars_fragment:Av,color_pars_vertex:Ev,color_vertex:Rv,common:Cv,cube_uv_reflection_fragment:Pv,defaultnormal_vertex:Iv,displacementmap_pars_vertex:Lv,displacementmap_vertex:Dv,emissivemap_fragment:kv,emissivemap_pars_fragment:Uv,colorspace_fragment:Nv,colorspace_pars_fragment:Fv,envmap_fragment:Ov,envmap_common_pars_fragment:Bv,envmap_pars_fragment:zv,envmap_pars_vertex:Vv,envmap_physical_pars_fragment:$v,envmap_vertex:Hv,fog_vertex:Gv,fog_pars_vertex:Wv,fog_fragment:Xv,fog_pars_fragment:qv,gradientmap_pars_fragment:Yv,lightmap_pars_fragment:jv,lights_lambert_fragment:Zv,lights_lambert_pars_fragment:Kv,lights_pars_begin:Jv,lights_toon_fragment:Qv,lights_toon_pars_fragment:ey,lights_phong_fragment:ty,lights_phong_pars_fragment:ny,lights_physical_fragment:iy,lights_physical_pars_fragment:sy,lights_fragment_begin:ry,lights_fragment_maps:oy,lights_fragment_end:ay,logdepthbuf_fragment:ly,logdepthbuf_pars_fragment:cy,logdepthbuf_pars_vertex:uy,logdepthbuf_vertex:hy,map_fragment:fy,map_pars_fragment:dy,map_particle_fragment:py,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:_y,morphinstance_vertex:vy,morphcolor_vertex:yy,morphnormal_vertex:xy,morphtarget_pars_vertex:by,morphtarget_vertex:My,normal_fragment_begin:wy,normal_fragment_maps:Sy,normal_pars_fragment:Ty,normal_pars_vertex:Ay,normal_vertex:Ey,normalmap_pars_fragment:Ry,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Ly,opaque_fragment:Dy,packing:ky,premultiplied_alpha_fragment:Uy,project_vertex:Ny,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:Vy,shadowmap_pars_vertex:Hy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Wy,skinbase_vertex:Xy,skinning_pars_vertex:qy,skinning_vertex:Yy,skinnormal_vertex:jy,specularmap_fragment:Zy,specularmap_pars_fragment:Ky,tonemapping_fragment:Jy,tonemapping_pars_fragment:$y,transmission_fragment:Qy,transmission_pars_fragment:ex,uv_pars_fragment:tx,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ox,backgroundCube_vert:ax,backgroundCube_frag:lx,cube_vert:cx,cube_frag:ux,depth_vert:hx,depth_frag:fx,distanceRGBA_vert:dx,distanceRGBA_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:_x,linedashed_frag:vx,meshbasic_vert:yx,meshbasic_frag:xx,meshlambert_vert:bx,meshlambert_frag:Mx,meshmatcap_vert:wx,meshmatcap_frag:Sx,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:Ex,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Lx,points_vert:Dx,points_frag:kx,shadow_vert:Ux,shadow_frag:Nx,sprite_vert:Fx,sprite_frag:Ox},Ee={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},As={basic:{uniforms:Nn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Nn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Nn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Nn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Nn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Nn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Nn([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Nn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Nn([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Nn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Nn([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Nn([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Nn([Ee.lights,Ee.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};As.physical={uniforms:Nn([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var bh={r:0,b:0,g:0},xo=new Wn,Bx=new Le;function zx(s,e,t,n,i,r,o){let a=new He(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function _(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function g(w){let y=!1,b=_(w);b===null?m(a,c):b&&b.isColor&&(m(b,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(w,y){let b=_(y);b&&(b.isCubeTexture||b.mapping===Jl)?(u===void 0&&(u=new _t(new br(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:yo(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),xo.copy(y.backgroundRotation),xo.x*=-1,xo.y*=-1,xo.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xo.y*=-1,xo.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(xo)),u.material.toneMapped=lt.getTransfer(b.colorSpace)!==Mt,(h!==b||f!==b.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=s.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new _t(new ri(2,2),new Pt({name:"BackgroundMaterial",uniforms:yo(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(b.colorSpace)!==Mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,y){w.getRGB(bh,vd(s)),n.buffers.color.setClear(bh.r,bh.g,bh.b,y,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:g,addToRenderList:p,dispose:x}}function Vx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,R,P,L,k){let H=!1,N=h(L,P,R);r!==N&&(r=N,l(r.object)),H=d(M,L,P,k),H&&_(M,L,P,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(M,R,P,L),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,R,P){let L=P.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let H=k[R.id];H===void 0&&(H={},k[R.id]=H);let N=H[L];return N===void 0&&(N=f(c()),H[L]=N),N}function f(M){let R=[],P=[],L=[];for(let k=0;k<t;k++)R[k]=0,P[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:L,object:M,attributes:{},index:null}}function d(M,R,P,L){let k=r.attributes,H=R.attributes,N=0,V=P.getAttributes();for(let O in V)if(V[O].location>=0){let K=k[O],G=H[O];if(G===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),K===void 0||K.attribute!==G||G&&K.data!==G.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function _(M,R,P,L){let k={},H=R.attributes,N=0,V=P.getAttributes();for(let O in V)if(V[O].location>=0){let K=H[O];K===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(K=M.instanceColor));let G={};G.attribute=K,K&&K.data&&(G.data=K.data),k[O]=G,N++}r.attributes=k,r.attributesNum=N,r.index=L}function g(){let M=r.newAttributes;for(let R=0,P=M.length;R<P;R++)M[R]=0}function p(M){m(M,0)}function m(M,R){let P=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;P[M]=1,L[M]===0&&(s.enableVertexAttribArray(M),L[M]=1),k[M]!==R&&(s.vertexAttribDivisor(M,R),k[M]=R)}function x(){let M=r.newAttributes,R=r.enabledAttributes;for(let P=0,L=R.length;P<L;P++)R[P]!==M[P]&&(s.disableVertexAttribArray(P),R[P]=0)}function w(M,R,P,L,k,H,N){N===!0?s.vertexAttribIPointer(M,R,P,k,H):s.vertexAttribPointer(M,R,P,L,k,H)}function y(M,R,P,L){g();let k=L.attributes,H=P.getAttributes(),N=R.defaultAttributeValues;for(let V in H){let O=H[V];if(O.location>=0){let Y=k[V];if(Y===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let K=Y.normalized,G=Y.itemSize,j=e.get(Y);if(j===void 0)continue;let oe=j.buffer,ee=j.type,F=j.bytesPerElement,Q=ee===s.INT||ee===s.UNSIGNED_INT||Y.gpuType===Vu;if(Y.isInterleavedBufferAttribute){let Z=Y.data,ae=Z.stride,ge=Y.offset;if(Z.isInstancedInterleavedBuffer){for(let be=0;be<O.locationSize;be++)m(O.location+be,Z.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let be=0;be<O.locationSize;be++)p(O.location+be);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let be=0;be<O.locationSize;be++)w(O.location+be,G/O.locationSize,ee,K,ae*F,(ge+G/O.locationSize*be)*F,Q)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)m(O.location+Z,Y.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<O.locationSize;Z++)p(O.location+Z);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let Z=0;Z<O.locationSize;Z++)w(O.location+Z,G/O.locationSize,ee,K,G*F,G/O.locationSize*Z*F,Q)}}else if(N!==void 0){let K=N[V];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(O.location,K);break;case 3:s.vertexAttrib3fv(O.location,K);break;case 4:s.vertexAttrib4fv(O.location,K);break;default:s.vertexAttrib1fv(O.location,K)}}}}x()}function b(){E();for(let M in n){let R=n[M];for(let P in R){let L=R[P];for(let k in L)u(L[k].object),delete L[k];delete R[P]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let P in R){let L=R[P];for(let k in L)u(L[k].object),delete L[k];delete R[P]}delete n[M.id]}function T(M){for(let R in n){let P=n[R];if(P[M.id]===void 0)continue;let L=P[M.id];for(let k in L)u(L[k].object),delete L[k];delete P[M.id]}}function E(){v(),o=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function Hx(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*f[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==qn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Ra&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==os&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Oi&&!E)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function Wx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ni,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||_===null||_.length===0||r&&!p)r?u(null):l();else{let x=r?0:n,w=x*4,y=m.clippingState||null;c.value=y,y=u(_,f,w,d);for(let b=0;b!==w;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,_!==!0||p===null){let m=d+g*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,y=d;w!==g;++w,y+=4)o.copy(h[w]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Xx(s){let e=new WeakMap;function t(o,a){return a===Ou?o.mapping=go:a===Bu&&(o.mapping=_o),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ou||a===Bu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new yu(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Da=4,I0=[.125,.215,.35,.446,.526,.582],wo=20,Md=new Ss,L0=new He,wd=null,Sd=0,Td=0,Ad=!1,Mo=(1+Math.sqrt(5))/2,La=1/Mo,D0=[new U(-Mo,La,0),new U(Mo,La,0),new U(-La,0,Mo),new U(La,0,Mo),new U(0,Mo,-La),new U(0,Mo,La),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],qx=new U,Sh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=qx}=r;wd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wd,Sd,Td),this._renderer.xr.enabled=Ad,e.scissorTest=!1,Mh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===go||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Ra,format:qn,colorSpace:An,depthBuffer:!1},i=k0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=k0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yx(r)),this._blurMaterial=jx(r,e,t)}return i}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Md)}_sceneToCubeUV(e,t,n,i,r){let c=new ln(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(L0),h.toneMapping=$s,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let g=new wi({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),p=new _t(new br,g),m=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,m=!0):(g.color.copy(L0),m=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):y===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));let b=this._cubeSize;Mh(i,y*b,w>2?b:0,b,b),h.setRenderTarget(i),m&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===go||e.mapping===_o;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Mh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Md)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=D0[(i-r-1)%D0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new _t(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*wo-1),g=r/_,p=isFinite(r)?1+Math.floor(u*g):wo;p>wo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${wo}`);let m=[],x=0;for(let T=0;T<wo;++T){let E=T/g,v=Math.exp(-E*E/2);m.push(v),T===0?x+=v:T<p&&(x+=2*v)}for(let T=0;T<m.length;T++)m[T]=m[T]/x;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-n;let y=this._sizeLods[i],b=3*y*(i>w-Da?i-w+Da:0),S=4*(this._cubeSize-y);Mh(t,b,S,3*y,2*y),c.setRenderTarget(t),c.render(h,Md)}};function Yx(s){let e=[],t=[],n=[],i=s,r=s-Da+1+I0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Da?c=I0[o-s+Da-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,g=3,p=2,m=1,x=new Float32Array(g*_*d),w=new Float32Array(p*_*d),y=new Float32Array(m*_*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,E=S>2?0:-1,v=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];x.set(v,g*_*S),w.set(f,p*_*S);let M=[S,S,S,S,S,S];y.set(M,m*_*S)}let b=new Cn;b.setAttribute("position",new ht(x,g)),b.setAttribute("uv",new ht(w,p)),b.setAttribute("faceIndex",new ht(y,m)),e.push(b),i>Da&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function k0(s,e,t){let n=new En(s,e,t);return n.texture.mapping=Jl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function jx(s,e,t){let n=new Float32Array(wo),i=new U(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:wo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nd(),fragmentShader:`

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
		`,blending:Js,depthTest:!1,depthWrite:!1})}function U0(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nd(),fragmentShader:`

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
		`,blending:Js,depthTest:!1,depthWrite:!1})}function N0(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Js,depthTest:!1,depthWrite:!1})}function Nd(){return`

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
	`}function Zx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ou||c===Bu,u=c===go||c===_o;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Sh(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Sh(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Kx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&lo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Jx(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,_=h.attributes.position,g=0;if(d!==null){let x=d.array;g=d.version;for(let w=0,y=x.length;w<y;w+=3){let b=x[w+0],S=x[w+1],T=x[w+2];f.push(b,S,S,T,T,b)}}else if(_!==void 0){let x=_.array;g=_.version;for(let w=0,y=x.length/3-1;w<y;w+=3){let b=w+0,S=w+1,T=w+2;f.push(b,S,S,T,T,b)}}else return;let p=new(_d(f)?Pl:Cl)(f,1);p.version=g;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function $x(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,_){_!==0&&(s.drawElementsInstanced(n,d,r,f*o,_),t.update(d,n,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let p=0;for(let m=0;m<_;m++)p+=d[m];t.update(p,n,1)}function h(f,d,_,g){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,_);let m=0;for(let x=0;x<_;x++)m+=d[x]*g[x];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Qx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function eb(s,e,t){let n=new WeakMap,i=new ct;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;d===!0&&(w=1),_===!0&&(w=2),g===!0&&(w=3);let y=a.attributes.position.count*w,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*h),T=new Rl(S,y,b,h);T.type=Oi,T.needsUpdate=!0;let E=w*4;for(let M=0;M<h;M++){let R=p[M],P=m[M],L=x[M],k=y*b*4*M;for(let H=0;H<R.count;H++){let N=H*E;d===!0&&(i.fromBufferAttribute(R,H),S[k+N+0]=i.x,S[k+N+1]=i.y,S[k+N+2]=i.z,S[k+N+3]=0),_===!0&&(i.fromBufferAttribute(P,H),S[k+N+4]=i.x,S[k+N+5]=i.y,S[k+N+6]=i.z,S[k+N+7]=0),g===!0&&(i.fromBufferAttribute(L,H),S[k+N+8]=i.x,S[k+N+9]=i.y,S[k+N+10]=i.z,S[k+N+11]=L.itemSize===4?i.w:1)}}f={count:h,texture:T,size:new tt(y,b)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function tb(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var t2=new hn,F0=new qs(1,1),n2=new Rl,i2=new _u,s2=new Ll,O0=[],B0=[],z0=new Float32Array(16),V0=new Float32Array(9),H0=new Float32Array(4);function Ua(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=O0[i];if(r===void 0&&(r=new Float32Array(i),O0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function fn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Eh(s,e){let t=B0[e];t===void 0&&(t=new Int32Array(e),B0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function nb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ib(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2fv(this.addr,e),dn(t,e)}}function sb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;s.uniform3fv(this.addr,e),dn(t,e)}}function rb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4fv(this.addr,e),dn(t,e)}}function ob(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;H0.set(n),s.uniformMatrix2fv(this.addr,!1,H0),dn(t,n)}}function ab(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;V0.set(n),s.uniformMatrix3fv(this.addr,!1,V0),dn(t,n)}}function lb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;z0.set(n),s.uniformMatrix4fv(this.addr,!1,z0),dn(t,n)}}function cb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ub(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2iv(this.addr,e),dn(t,e)}}function hb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3iv(this.addr,e),dn(t,e)}}function fb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4iv(this.addr,e),dn(t,e)}}function db(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function pb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2uiv(this.addr,e),dn(t,e)}}function mb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3uiv(this.addr,e),dn(t,e)}}function gb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4uiv(this.addr,e),dn(t,e)}}function _b(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(F0.compareFunction=md,r=F0):r=t2,t.setTexture2D(e||r,i)}function vb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||i2,i)}function yb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||s2,i)}function xb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||n2,i)}function bb(s){switch(s){case 5126:return nb;case 35664:return ib;case 35665:return sb;case 35666:return rb;case 35674:return ob;case 35675:return ab;case 35676:return lb;case 5124:case 35670:return cb;case 35667:case 35671:return ub;case 35668:case 35672:return hb;case 35669:case 35673:return fb;case 5125:return db;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return xb}}function Mb(s,e){s.uniform1fv(this.addr,e)}function wb(s,e){let t=Ua(e,this.size,2);s.uniform2fv(this.addr,t)}function Sb(s,e){let t=Ua(e,this.size,3);s.uniform3fv(this.addr,t)}function Tb(s,e){let t=Ua(e,this.size,4);s.uniform4fv(this.addr,t)}function Ab(s,e){let t=Ua(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Eb(s,e){let t=Ua(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Rb(s,e){let t=Ua(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Cb(s,e){s.uniform1iv(this.addr,e)}function Pb(s,e){s.uniform2iv(this.addr,e)}function Ib(s,e){s.uniform3iv(this.addr,e)}function Lb(s,e){s.uniform4iv(this.addr,e)}function Db(s,e){s.uniform1uiv(this.addr,e)}function kb(s,e){s.uniform2uiv(this.addr,e)}function Ub(s,e){s.uniform3uiv(this.addr,e)}function Nb(s,e){s.uniform4uiv(this.addr,e)}function Fb(s,e,t){let n=this.cache,i=e.length,r=Eh(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||t2,r[o])}function Ob(s,e,t){let n=this.cache,i=e.length,r=Eh(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||i2,r[o])}function Bb(s,e,t){let n=this.cache,i=e.length,r=Eh(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||s2,r[o])}function zb(s,e,t){let n=this.cache,i=e.length,r=Eh(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||n2,r[o])}function Vb(s){switch(s){case 5126:return Mb;case 35664:return wb;case 35665:return Sb;case 35666:return Tb;case 35674:return Ab;case 35675:return Eb;case 35676:return Rb;case 5124:case 35670:return Cb;case 35667:case 35671:return Pb;case 35668:case 35672:return Ib;case 35669:case 35673:return Lb;case 5125:return Db;case 36294:return kb;case 36295:return Ub;case 36296:return Nb;case 35678:case 36198:case 36298:case 36306:case 35682:return Fb;case 35679:case 36299:case 36307:return Ob;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return zb}}var Rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bb(t.type)}},Cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vb(t.type)}},Pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function G0(s,e){s.seq.push(e),s.map[e.id]=e}function Hb(s,e,t){let n=s.name,i=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){G0(t,l===void 0?new Rd(a,s,e):new Cd(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Pd(a),G0(t,h)),t=h}}}var ka=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Hb(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function W0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Gb=37297,Wb=0;function Xb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var X0=new $e;function qb(s){lt._getMatrix(X0,lt.workingColorSpace,s);let e=`mat3( ${X0.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case Al:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function q0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xb(s.getShaderSource(e),a)}else return r}function Yb(s,e){let t=qb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jb(s,e){let t;switch(e){case s0:t="Linear";break;case r0:t="Reinhard";break;case o0:t="Cineon";break;case a0:t="ACESFilmic";break;case c0:t="AgX";break;case Kl:t="Neutral";break;case l0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wh=new U;function Zb(){lt.getLuminanceCoefficients(wh);let s=wh.x.toFixed(4),e=wh.y.toFixed(4),t=wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oc).join(`
`)}function Jb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $b(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function oc(s){return s!==""}function Y0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function j0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(s){return s.replace(Qb,t8)}var e8=new Map;function t8(s,e){let t=st[e];if(t===void 0){let n=e8.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Id(t)}var n8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z0(s){return s.replace(n8,i8)}function i8(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function K0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function s8(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===F1?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ts&&(e="SHADOWMAP_TYPE_VSM"),e}function r8(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case go:case _o:e="ENVMAP_TYPE_CUBE";break;case Jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o8(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function a8(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rd:e="ENVMAP_BLENDING_MULTIPLY";break;case n0:e="ENVMAP_BLENDING_MIX";break;case i0:e="ENVMAP_BLENDING_ADD";break}return e}function l8(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function c8(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=s8(t),l=r8(t),u=o8(t),h=a8(t),f=l8(t),d=Kb(t),_=Jb(r),g=i.createProgram(),p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(oc).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(oc).join(`
`),m.length>0&&(m+=`
`)):(p=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oc).join(`
`),m=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$s?"#define TONE_MAPPING":"",t.toneMapping!==$s?st.tonemapping_pars_fragment:"",t.toneMapping!==$s?jb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Yb("linearToOutputTexel",t.outputColorSpace),Zb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oc).join(`
`)),o=Id(o),o=Y0(o,t),o=j0(o,t),a=Id(a),a=Y0(a,t),a=j0(a,t),o=Z0(o),a=Z0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=x+p+o,y=x+m+a,b=W0(i,i.VERTEX_SHADER,w),S=W0(i,i.FRAGMENT_SHADER,y);i.attachShader(g,b),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(R){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(b)||"",k=i.getShaderInfoLog(S)||"",H=P.trim(),N=L.trim(),V=k.trim(),O=!0,Y=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,b,S);else{let K=q0(i,b,"vertex"),G=q0(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+K+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||V==="")&&(Y=!1);Y&&(R.diagnostics={runnable:O,programLog:H,vertexShader:{log:N,prefix:p},fragmentShader:{log:V,prefix:m}})}i.deleteShader(b),i.deleteShader(S),E=new ka(i,g),v=$b(i,g)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,Gb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var u8=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dd(e),t.set(e,n)),n}},Dd=class{constructor(e){this.id=u8++,this.code=e,this.usedTimes=0}};function h8(s,e,t,n,i,r,o){let a=new ga,c=new Ld,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,R,P,L){let k=P.fog,H=L.geometry,N=v.isMeshStandardMaterial?P.environment:null,V=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),O=V&&V.mapping===Jl?V.image.height:null,Y=_[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let K=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,G=K!==void 0?K.length:0,j=0;H.morphAttributes.position!==void 0&&(j=1),H.morphAttributes.normal!==void 0&&(j=2),H.morphAttributes.color!==void 0&&(j=3);let oe,ee,F,Q;if(Y){let vt=As[Y];oe=vt.vertexShader,ee=vt.fragmentShader}else oe=v.vertexShader,ee=v.fragmentShader,c.update(v),F=c.getVertexShaderID(v),Q=c.getFragmentShaderID(v);let Z=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),ge=L.isInstancedMesh===!0,be=L.isBatchedMesh===!0,Ve=!!v.map,Se=!!v.matcap,D=!!V,ue=!!v.aoMap,pe=!!v.lightMap,ie=!!v.bumpMap,J=!!v.normalMap,me=!!v.displacementMap,le=!!v.emissiveMap,_e=!!v.metalnessMap,Ne=!!v.roughnessMap,Ze=v.anisotropy>0,I=v.clearcoat>0,A=v.dispersion>0,W=v.iridescence>0,se=v.sheen>0,ce=v.transmission>0,re=Ze&&!!v.anisotropyMap,De=I&&!!v.clearcoatMap,Me=I&&!!v.clearcoatNormalMap,Fe=I&&!!v.clearcoatRoughnessMap,Ie=W&&!!v.iridescenceMap,ve=W&&!!v.iridescenceThicknessMap,Re=se&&!!v.sheenColorMap,Ge=se&&!!v.sheenRoughnessMap,ze=!!v.specularMap,Ce=!!v.specularColorMap,it=!!v.specularIntensityMap,z=ce&&!!v.transmissionMap,we=ce&&!!v.thicknessMap,Ae=!!v.gradientMap,Ue=!!v.alphaMap,ye=v.alphaTest>0,he=!!v.alphaHash,Be=!!v.extensions,et=$s;v.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(et=s.toneMapping);let Dt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:oe,fragmentShader:ee,defines:v.defines,customVertexShaderID:F,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:be,batchingColor:be&&L._colorsTexture!==null,instancing:ge,instancingColor:ge&&L.instanceColor!==null,instancingMorph:ge&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:An,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:Se,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:O,aoMap:ue,lightMap:pe,bumpMap:ie,normalMap:J,displacementMap:f&&me,emissiveMap:le,normalMapObjectSpace:J&&v.normalMapType===_0,normalMapTangentSpace:J&&v.normalMapType===pd,metalnessMap:_e,roughnessMap:Ne,anisotropy:Ze,anisotropyMap:re,clearcoat:I,clearcoatMap:De,clearcoatNormalMap:Me,clearcoatRoughnessMap:Fe,dispersion:A,iridescence:W,iridescenceMap:Ie,iridescenceThicknessMap:ve,sheen:se,sheenColorMap:Re,sheenRoughnessMap:Ge,specularMap:ze,specularColorMap:Ce,specularIntensityMap:it,transmission:ce,transmissionMap:z,thicknessMap:we,gradientMap:Ae,opaque:v.transparent===!1&&v.blending===io&&v.alphaToCoverage===!1,alphaMap:Ue,alphaTest:ye,alphaHash:he,combine:v.combine,mapUv:Ve&&g(v.map.channel),aoMapUv:ue&&g(v.aoMap.channel),lightMapUv:pe&&g(v.lightMap.channel),bumpMapUv:ie&&g(v.bumpMap.channel),normalMapUv:J&&g(v.normalMap.channel),displacementMapUv:me&&g(v.displacementMap.channel),emissiveMapUv:le&&g(v.emissiveMap.channel),metalnessMapUv:_e&&g(v.metalnessMap.channel),roughnessMapUv:Ne&&g(v.roughnessMap.channel),anisotropyMapUv:re&&g(v.anisotropyMap.channel),clearcoatMapUv:De&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&g(v.sheenRoughnessMap.channel),specularMapUv:ze&&g(v.specularMap.channel),specularColorMapUv:Ce&&g(v.specularColorMap.channel),specularIntensityMapUv:it&&g(v.specularIntensityMap.channel),transmissionMapUv:z&&g(v.transmissionMap.channel),thicknessMapUv:we&&g(v.thicknessMap.channel),alphaMapUv:Ue&&g(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(J||Ze),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(Ve||Ue),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:j,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:le&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nt,flipSided:v.side===Xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Be&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&v.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function m(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(x(M,v),w(M,v),M.push(s.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function x(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function w(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let M=_[v.type],R;if(M){let P=As[M];R=R0.clone(P.uniforms)}else R=v.uniforms;return R}function b(v,M){let R;for(let P=0,L=u.length;P<L;P++){let k=u[P];if(k.cacheKey===M){R=k,++R.usedTimes;break}}return R===void 0&&(R=new c8(s,M,v,r),u.push(R)),R}function S(v){if(--v.usedTimes===0){let M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),v.destroy()}}function T(v){c.remove(v)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:E}}function f8(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function d8(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function J0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function $0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,_,g,p){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},s[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=_,m.renderOrder=h.renderOrder,m.z=g,m.group=p),e++,m}function a(h,f,d,_,g,p){let m=o(h,f,d,_,g,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function c(h,f,d,_,g,p){let m=o(h,f,d,_,g,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||d8),n.length>1&&n.sort(f||J0),i.length>1&&i.sort(f||J0)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function p8(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new $0,s.set(n,[o])):i>=r.length?(o=new $0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function m8(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new He};break;case"SpotLight":t={position:new U,direction:new U,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function g8(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var _8=0;function v8(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function y8(s){let e=new m8,t=g8(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,r=new Le,o=new Le;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,_=0,g=0,p=0,m=0,x=0,w=0,y=0,b=0,S=0,T=0;l.sort(v8);for(let v=0,M=l.length;v<M;v++){let R=l[v],P=R.color,L=R.intensity,k=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=P.r*L,h+=P.g*L,f+=P.b*L;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],L);T++}else if(R.isDirectionalLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,O=t.get(R);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,x++}n.directional[d]=N,d++}else if(R.isSpotLight){let N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(P).multiplyScalar(L),N.distance=k,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[g]=N;let V=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,V.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[g]=V.matrix,R.castShadow){let O=t.get(R);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=H,y++}g++}else if(R.isRectAreaLight){let N=e.get(R);N.color.copy(P).multiplyScalar(L),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=N,p++}else if(R.isPointLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let V=R.shadow,O=t.get(R);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,n.pointShadow[_]=O,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=R.shadow.matrix,w++}n.point[_]=N,_++}else if(R.isHemisphereLight){let N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(L),N.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[m]=N,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==_||E.spotLength!==g||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==x||E.numPointShadows!==w||E.numSpotShadows!==y||E.numSpotMaps!==b||E.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,E.directionalLength=d,E.pointLength=_,E.spotLength=g,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=x,E.numPointShadows=w,E.numSpotShadows=y,E.numSpotMaps=b,E.numLightProbes=T,n.version=_8++)}function c(l,u){let h=0,f=0,d=0,_=0,g=0,p=u.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let w=l[m];if(w.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),h++}else if(w.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),d++}else if(w.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Q0(s){let e=new y8(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function x8(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Q0(s),e.set(i,[a])):r>=o.length?(a=new Q0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var b8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M8=`uniform sampler2D shadow_pass;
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
}`;function w8(s,e,t){let n=new Sr,i=new tt,r=new tt,o=new ct,a=new Mu({depthPacking:g0}),c=new wu,l={},u=t.maxTextureSize,h={[Gn]:Xn,[Xn]:Gn,[Nt]:Nt},f=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:b8,fragmentShader:M8}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new Cn;_.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new _t(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let m=this.type;this.render=function(S,T,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let v=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Js),P.buffers.depth.getReversed()?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==Ts&&this.type===Ts,k=m===Ts&&this.type!==Ts;for(let H=0,N=S.length;H<N;H++){let V=S[H],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let Y=O.getFrameExtents();if(i.multiply(Y),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Y.x),i.x=r.x*Y.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Y.y),i.y=r.y*Y.y,O.mapSize.y=r.y)),O.map===null||L===!0||k===!0){let G=this.type!==Ts?{minFilter:Tn,magFilter:Tn}:{};O.map!==null&&O.map.dispose(),O.map=new En(i.x,i.y,G),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let K=O.getViewportCount();for(let G=0;G<K;G++){let j=O.getViewport(G);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),P.viewport(o),O.updateMatrices(V,G),n=O.getFrustum(),y(T,E,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===Ts&&x(O,E),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(v,M,R)};function x(S,T){let E=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new En(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,E,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,E,d,g,null)}function w(S,T,E,v){let M=null,R=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=E.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=M.uuid,L=T.uuid,k=l[P];k===void 0&&(k={},l[P]=k);let H=k[L];H===void 0&&(H=M.clone(),k[L]=H,T.addEventListener("dispose",b)),M=H}if(M.visible=T.visible,M.wireframe=T.wireframe,v===Ts?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=s.properties.get(M);P.light=E}return M}function y(S,T,E,v,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ts)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let L=e.update(S),k=S.material;if(Array.isArray(k)){let H=L.groups;for(let N=0,V=H.length;N<V;N++){let O=H[N],Y=k[O.materialIndex];if(Y&&Y.visible){let K=w(S,Y,v,M);S.onBeforeShadow(s,S,T,E,L,K,O),s.renderBufferDirect(E,null,L,K,S,O),S.onAfterShadow(s,S,T,E,L,K,O)}}}else if(k.visible){let H=w(S,k,v,M);S.onBeforeShadow(s,S,T,E,L,H,null),s.renderBufferDirect(E,null,L,H,S,null),S.onAfterShadow(s,S,T,E,L,H,null)}}let P=S.children;for(let L=0,k=P.length;L<k;L++)y(P[L],T,E,v,M)}function b(S){S.target.removeEventListener("dispose",b);for(let E in l){let v=l[E],M=S.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var S8={[Lu]:Ta,[Du]:Nu,[ku]:Fu,[so]:Uu,[Ta]:Lu,[Nu]:Du,[Fu]:ku,[Uu]:so};function T8(s,e){function t(){let z=!1,we=new ct,Ae=null,Ue=new ct(0,0,0,0);return{setMask:function(ye){Ae!==ye&&!z&&(s.colorMask(ye,ye,ye,ye),Ae=ye)},setLocked:function(ye){z=ye},setClear:function(ye,he,Be,et,Dt){Dt===!0&&(ye*=et,he*=et,Be*=et),we.set(ye,he,Be,et),Ue.equals(we)===!1&&(s.clearColor(ye,he,Be,et),Ue.copy(we))},reset:function(){z=!1,Ae=null,Ue.set(-1,0,0,0)}}}function n(){let z=!1,we=!1,Ae=null,Ue=null,ye=null;return{setReversed:function(he){if(we!==he){let Be=e.get("EXT_clip_control");he?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),we=he;let et=ye;ye=null,this.setClear(et)}},getReversed:function(){return we},setTest:function(he){he?Z(s.DEPTH_TEST):ae(s.DEPTH_TEST)},setMask:function(he){Ae!==he&&!z&&(s.depthMask(he),Ae=he)},setFunc:function(he){if(we&&(he=S8[he]),Ue!==he){switch(he){case Lu:s.depthFunc(s.NEVER);break;case Ta:s.depthFunc(s.ALWAYS);break;case Du:s.depthFunc(s.LESS);break;case so:s.depthFunc(s.LEQUAL);break;case ku:s.depthFunc(s.EQUAL);break;case Uu:s.depthFunc(s.GEQUAL);break;case Nu:s.depthFunc(s.GREATER);break;case Fu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ue=he}},setLocked:function(he){z=he},setClear:function(he){ye!==he&&(we&&(he=1-he),s.clearDepth(he),ye=he)},reset:function(){z=!1,Ae=null,Ue=null,ye=null,we=!1}}}function i(){let z=!1,we=null,Ae=null,Ue=null,ye=null,he=null,Be=null,et=null,Dt=null;return{setTest:function(vt){z||(vt?Z(s.STENCIL_TEST):ae(s.STENCIL_TEST))},setMask:function(vt){we!==vt&&!z&&(s.stencilMask(vt),we=vt)},setFunc:function(vt,Os,ms){(Ae!==vt||Ue!==Os||ye!==ms)&&(s.stencilFunc(vt,Os,ms),Ae=vt,Ue=Os,ye=ms)},setOp:function(vt,Os,ms){(he!==vt||Be!==Os||et!==ms)&&(s.stencilOp(vt,Os,ms),he=vt,Be=Os,et=ms)},setLocked:function(vt){z=vt},setClear:function(vt){Dt!==vt&&(s.clearStencil(vt),Dt=vt)},reset:function(){z=!1,we=null,Ae=null,Ue=null,ye=null,he=null,Be=null,et=null,Dt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],_=null,g=!1,p=null,m=null,x=null,w=null,y=null,b=null,S=null,T=new He(0,0,0),E=0,v=!1,M=null,R=null,P=null,L=null,k=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=V>=2);let Y=null,K={},G=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),oe=new ct().fromArray(G),ee=new ct().fromArray(j);function F(z,we,Ae,Ue){let ye=new Uint8Array(4),he=s.createTexture();s.bindTexture(z,he),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<Ae;Be++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(we,0,s.RGBA,1,1,Ue,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(we+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return he}let Q={};Q[s.TEXTURE_2D]=F(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=F(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=F(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=F(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(so),ie(!1),J(td),Z(s.CULL_FACE),ue(Js);function Z(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function ae(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function ge(z,we){return h[z]!==we?(s.bindFramebuffer(z,we),h[z]=we,z===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=we),z===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=we),!0):!1}function be(z,we){let Ae=d,Ue=!1;if(z){Ae=f.get(we),Ae===void 0&&(Ae=[],f.set(we,Ae));let ye=z.textures;if(Ae.length!==ye.length||Ae[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Be=ye.length;he<Be;he++)Ae[he]=s.COLOR_ATTACHMENT0+he;Ae.length=ye.length,Ue=!0}}else Ae[0]!==s.BACK&&(Ae[0]=s.BACK,Ue=!0);Ue&&s.drawBuffers(Ae)}function Ve(z){return _!==z?(s.useProgram(z),_=z,!0):!1}let Se={[yr]:s.FUNC_ADD,[B1]:s.FUNC_SUBTRACT,[z1]:s.FUNC_REVERSE_SUBTRACT};Se[V1]=s.MIN,Se[H1]=s.MAX;let D={[G1]:s.ZERO,[W1]:s.ONE,[X1]:s.SRC_COLOR,[fu]:s.SRC_ALPHA,[J1]:s.SRC_ALPHA_SATURATE,[Z1]:s.DST_COLOR,[Y1]:s.DST_ALPHA,[q1]:s.ONE_MINUS_SRC_COLOR,[du]:s.ONE_MINUS_SRC_ALPHA,[K1]:s.ONE_MINUS_DST_COLOR,[j1]:s.ONE_MINUS_DST_ALPHA,[$1]:s.CONSTANT_COLOR,[Q1]:s.ONE_MINUS_CONSTANT_COLOR,[e0]:s.CONSTANT_ALPHA,[t0]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(z,we,Ae,Ue,ye,he,Be,et,Dt,vt){if(z===Js){g===!0&&(ae(s.BLEND),g=!1);return}if(g===!1&&(Z(s.BLEND),g=!0),z!==O1){if(z!==p||vt!==v){if((m!==yr||y!==yr)&&(s.blendEquation(s.FUNC_ADD),m=yr,y=yr),vt)switch(z){case io:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zl:s.blendFunc(s.ONE,s.ONE);break;case id:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case io:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case id:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,w=null,b=null,S=null,T.set(0,0,0),E=0,p=z,v=vt}return}ye=ye||we,he=he||Ae,Be=Be||Ue,(we!==m||ye!==y)&&(s.blendEquationSeparate(Se[we],Se[ye]),m=we,y=ye),(Ae!==x||Ue!==w||he!==b||Be!==S)&&(s.blendFuncSeparate(D[Ae],D[Ue],D[he],D[Be]),x=Ae,w=Ue,b=he,S=Be),(et.equals(T)===!1||Dt!==E)&&(s.blendColor(et.r,et.g,et.b,Dt),T.copy(et),E=Dt),p=z,v=!1}function pe(z,we){z.side===Nt?ae(s.CULL_FACE):Z(s.CULL_FACE);let Ae=z.side===Xn;we&&(Ae=!Ae),ie(Ae),z.blending===io&&z.transparent===!1?ue(Js):ue(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ue=z.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function ie(z){M!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),M=z)}function J(z){z!==U1?(Z(s.CULL_FACE),z!==R&&(z===td?s.cullFace(s.BACK):z===N1?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ae(s.CULL_FACE),R=z}function me(z){z!==P&&(N&&s.lineWidth(z),P=z)}function le(z,we,Ae){z?(Z(s.POLYGON_OFFSET_FILL),(L!==we||k!==Ae)&&(s.polygonOffset(we,Ae),L=we,k=Ae)):ae(s.POLYGON_OFFSET_FILL)}function _e(z){z?Z(s.SCISSOR_TEST):ae(s.SCISSOR_TEST)}function Ne(z){z===void 0&&(z=s.TEXTURE0+H-1),Y!==z&&(s.activeTexture(z),Y=z)}function Ze(z,we,Ae){Ae===void 0&&(Y===null?Ae=s.TEXTURE0+H-1:Ae=Y);let Ue=K[Ae];Ue===void 0&&(Ue={type:void 0,texture:void 0},K[Ae]=Ue),(Ue.type!==z||Ue.texture!==we)&&(Y!==Ae&&(s.activeTexture(Ae),Y=Ae),s.bindTexture(z,we||Q[z]),Ue.type=z,Ue.texture=we)}function I(){let z=K[Y];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(z){oe.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),oe.copy(z))}function Ge(z){ee.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),ee.copy(z))}function ze(z,we){let Ae=l.get(we);Ae===void 0&&(Ae=new WeakMap,l.set(we,Ae));let Ue=Ae.get(z);Ue===void 0&&(Ue=s.getUniformBlockIndex(we,z.name),Ae.set(z,Ue))}function Ce(z,we){let Ue=l.get(we).get(z);c.get(we)!==Ue&&(s.uniformBlockBinding(we,Ue,z.__bindingPointIndex),c.set(we,Ue))}function it(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Y=null,K={},h={},f=new WeakMap,d=[],_=null,g=!1,p=null,m=null,x=null,w=null,y=null,b=null,S=null,T=new He(0,0,0),E=0,v=!1,M=null,R=null,P=null,L=null,k=null,oe.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ae,bindFramebuffer:ge,drawBuffers:be,useProgram:Ve,setBlending:ue,setMaterial:pe,setFlipSided:ie,setCullFace:J,setLineWidth:me,setPolygonOffset:le,setScissorTest:_e,activeTexture:Ne,bindTexture:Ze,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:W,texImage2D:Ie,texImage3D:ve,updateUBOMapping:ze,uniformBlockBinding:Ce,texStorage2D:Me,texStorage3D:Fe,texSubImage2D:se,texSubImage3D:ce,compressedTexSubImage2D:re,compressedTexSubImage3D:De,scissor:Re,viewport:Ge,reset:it}}function A8(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,A){return d?new OffscreenCanvas(I,A):pa("canvas")}function g(I,A,W){let se=1,ce=Ze(I);if((ce.width>W||ce.height>W)&&(se=W/Math.max(ce.width,ce.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let re=Math.floor(se*ce.width),De=Math.floor(se*ce.height);h===void 0&&(h=_(re,De));let Me=A?_(re,De):h;return Me.width=re,Me.height=De,Me.getContext("2d").drawImage(I,0,0,re,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+re+"x"+De+")."),Me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(I,A,W,se,ce=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let re=A;if(A===s.RED&&(W===s.FLOAT&&(re=s.R32F),W===s.HALF_FLOAT&&(re=s.R16F),W===s.UNSIGNED_BYTE&&(re=s.R8)),A===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(re=s.R8UI),W===s.UNSIGNED_SHORT&&(re=s.R16UI),W===s.UNSIGNED_INT&&(re=s.R32UI),W===s.BYTE&&(re=s.R8I),W===s.SHORT&&(re=s.R16I),W===s.INT&&(re=s.R32I)),A===s.RG&&(W===s.FLOAT&&(re=s.RG32F),W===s.HALF_FLOAT&&(re=s.RG16F),W===s.UNSIGNED_BYTE&&(re=s.RG8)),A===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(re=s.RG8UI),W===s.UNSIGNED_SHORT&&(re=s.RG16UI),W===s.UNSIGNED_INT&&(re=s.RG32UI),W===s.BYTE&&(re=s.RG8I),W===s.SHORT&&(re=s.RG16I),W===s.INT&&(re=s.RG32I)),A===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(re=s.RGB8UI),W===s.UNSIGNED_SHORT&&(re=s.RGB16UI),W===s.UNSIGNED_INT&&(re=s.RGB32UI),W===s.BYTE&&(re=s.RGB8I),W===s.SHORT&&(re=s.RGB16I),W===s.INT&&(re=s.RGB32I)),A===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(re=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(re=s.RGBA16UI),W===s.UNSIGNED_INT&&(re=s.RGBA32UI),W===s.BYTE&&(re=s.RGBA8I),W===s.SHORT&&(re=s.RGBA16I),W===s.INT&&(re=s.RGBA32I)),A===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(re=s.RGB9_E5),A===s.RGBA){let De=ce?Al:lt.getTransfer(se);W===s.FLOAT&&(re=s.RGBA32F),W===s.HALF_FLOAT&&(re=s.RGBA16F),W===s.UNSIGNED_BYTE&&(re=De===Mt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(I,A){let W;return I?A===null||A===Fi||A===Ca?W=s.DEPTH24_STENCIL8:A===Oi?W=s.DEPTH32F_STENCIL8:A===Ea&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Fi||A===Ca?W=s.DEPTH_COMPONENT24:A===Oi?W=s.DEPTH_COMPONENT32F:A===Ea&&(W=s.DEPTH_COMPONENT16),W}function b(I,A){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Tn&&I.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){let A=I.target;A.removeEventListener("dispose",S),E(A),A.isVideoTexture&&u.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),M(A)}function E(I){let A=n.get(I);if(A.__webglInit===void 0)return;let W=I.source,se=f.get(W);if(se){let ce=se[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&v(I),Object.keys(se).length===0&&f.delete(W)}n.remove(I)}function v(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let W=I.source,se=f.get(W);delete se[A.__cacheKey],o.memory.textures--}function M(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(A.__webglFramebuffer[se]))for(let ce=0;ce<A.__webglFramebuffer[se].length;ce++)s.deleteFramebuffer(A.__webglFramebuffer[se][ce]);else s.deleteFramebuffer(A.__webglFramebuffer[se]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[se])}else{if(Array.isArray(A.__webglFramebuffer))for(let se=0;se<A.__webglFramebuffer.length;se++)s.deleteFramebuffer(A.__webglFramebuffer[se]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let se=0;se<A.__webglColorRenderbuffer.length;se++)A.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[se]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let W=I.textures;for(let se=0,ce=W.length;se<ce;se++){let re=n.get(W[se]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(W[se])}n.remove(I)}let R=0;function P(){R=0}function L(){let I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function k(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function H(I,A){let W=n.get(I);if(I.isVideoTexture&&_e(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let se=I.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(W,I,A);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+A)}function N(I,A){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Q(W,I,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+A)}function V(I,A){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Q(W,I,A);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+A)}function O(I,A){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Z(W,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+A)}let Y={[xr]:s.REPEAT,[gs]:s.CLAMP_TO_EDGE,[fa]:s.MIRRORED_REPEAT},K={[Tn]:s.NEAREST,[zu]:s.NEAREST_MIPMAP_NEAREST,[vo]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[Aa]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},G={[v0]:s.NEVER,[S0]:s.ALWAYS,[y0]:s.LESS,[md]:s.LEQUAL,[x0]:s.EQUAL,[w0]:s.GEQUAL,[b0]:s.GREATER,[M0]:s.NOTEQUAL};function j(I,A){if(A.type===Oi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===Aa||A.magFilter===vo||A.magFilter===rs||A.minFilter===Mn||A.minFilter===Aa||A.minFilter===vo||A.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Y[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Y[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Y[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,K[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,K[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,G[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tn||A.minFilter!==vo&&A.minFilter!==rs||A.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function oe(I,A){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));let se=A.source,ce=f.get(se);ce===void 0&&(ce={},f.set(se,ce));let re=k(A);if(re!==I.__cacheKey){ce[re]===void 0&&(ce[re]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ce[re].usedTimes++;let De=ce[I.__cacheKey];De!==void 0&&(ce[I.__cacheKey].usedTimes--,De.usedTimes===0&&v(A)),I.__cacheKey=re,I.__webglTexture=ce[re].texture}return W}function ee(I,A,W){return Math.floor(Math.floor(I/W)/A)}function F(I,A,W,se){let re=I.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,W,se,A.data);else{re.sort((ve,Re)=>ve.start-Re.start);let De=0;for(let ve=1;ve<re.length;ve++){let Re=re[De],Ge=re[ve],ze=Re.start+Re.count,Ce=ee(Ge.start,A.width,4),it=ee(Re.start,A.width,4);Ge.start<=ze+1&&Ce===it&&ee(Ge.start+Ge.count-1,A.width,4)===Ce?Re.count=Math.max(Re.count,Ge.start+Ge.count-Re.start):(++De,re[De]=Ge)}re.length=De+1;let Me=s.getParameter(s.UNPACK_ROW_LENGTH),Fe=s.getParameter(s.UNPACK_SKIP_PIXELS),Ie=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let ve=0,Re=re.length;ve<Re;ve++){let Ge=re[ve],ze=Math.floor(Ge.start/4),Ce=Math.ceil(Ge.count/4),it=ze%A.width,z=Math.floor(ze/A.width),we=Ce,Ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,it),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),t.texSubImage2D(s.TEXTURE_2D,0,it,z,we,Ae,W,se,A.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ie)}}function Q(I,A,W){let se=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(se=s.TEXTURE_3D);let ce=oe(I,A),re=A.source;t.bindTexture(se,I.__webglTexture,s.TEXTURE0+W);let De=n.get(re);if(re.version!==De.__version||ce===!0){t.activeTexture(s.TEXTURE0+W);let Me=lt.getPrimaries(lt.workingColorSpace),Fe=A.colorSpace===Qs?null:lt.getPrimaries(A.colorSpace),Ie=A.colorSpace===Qs||Me===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ve=g(A.image,!1,i.maxTextureSize);ve=Ne(A,ve);let Re=r.convert(A.format,A.colorSpace),Ge=r.convert(A.type),ze=w(A.internalFormat,Re,Ge,A.colorSpace,A.isVideoTexture);j(se,A);let Ce,it=A.mipmaps,z=A.isVideoTexture!==!0,we=De.__version===void 0||ce===!0,Ae=re.dataReady,Ue=b(A,ve);if(A.isDepthTexture)ze=y(A.format===Pa,A.type),we&&(z?t.texStorage2D(s.TEXTURE_2D,1,ze,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,ze,ve.width,ve.height,0,Re,Ge,null));else if(A.isDataTexture)if(it.length>0){z&&we&&t.texStorage2D(s.TEXTURE_2D,Ue,ze,it[0].width,it[0].height);for(let ye=0,he=it.length;ye<he;ye++)Ce=it[ye],z?Ae&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Ce.width,Ce.height,Re,Ge,Ce.data):t.texImage2D(s.TEXTURE_2D,ye,ze,Ce.width,Ce.height,0,Re,Ge,Ce.data);A.generateMipmaps=!1}else z?(we&&t.texStorage2D(s.TEXTURE_2D,Ue,ze,ve.width,ve.height),Ae&&F(A,ve,Re,Ge)):t.texImage2D(s.TEXTURE_2D,0,ze,ve.width,ve.height,0,Re,Ge,ve.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,ze,it[0].width,it[0].height,ve.depth);for(let ye=0,he=it.length;ye<he;ye++)if(Ce=it[ye],A.format!==qn)if(Re!==null)if(z){if(Ae)if(A.layerUpdates.size>0){let Be=bd(Ce.width,Ce.height,A.format,A.type);for(let et of A.layerUpdates){let Dt=Ce.data.subarray(et*Be/Ce.data.BYTES_PER_ELEMENT,(et+1)*Be/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,et,Ce.width,Ce.height,1,Re,Dt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,Ce.width,Ce.height,ve.depth,Re,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,ze,Ce.width,Ce.height,ve.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,Ce.width,Ce.height,ve.depth,Re,Ge,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,ze,Ce.width,Ce.height,ve.depth,0,Re,Ge,Ce.data)}else{z&&we&&t.texStorage2D(s.TEXTURE_2D,Ue,ze,it[0].width,it[0].height);for(let ye=0,he=it.length;ye<he;ye++)Ce=it[ye],A.format!==qn?Re!==null?z?Ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,ze,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ae&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Ce.width,Ce.height,Re,Ge,Ce.data):t.texImage2D(s.TEXTURE_2D,ye,ze,Ce.width,Ce.height,0,Re,Ge,Ce.data)}else if(A.isDataArrayTexture)if(z){if(we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,ze,ve.width,ve.height,ve.depth),Ae)if(A.layerUpdates.size>0){let ye=bd(ve.width,ve.height,A.format,A.type);for(let he of A.layerUpdates){let Be=ve.data.subarray(he*ye/ve.data.BYTES_PER_ELEMENT,(he+1)*ye/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ve.width,ve.height,1,Re,Ge,Be)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Re,Ge,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,ve.width,ve.height,ve.depth,0,Re,Ge,ve.data);else if(A.isData3DTexture)z?(we&&t.texStorage3D(s.TEXTURE_3D,Ue,ze,ve.width,ve.height,ve.depth),Ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Re,Ge,ve.data)):t.texImage3D(s.TEXTURE_3D,0,ze,ve.width,ve.height,ve.depth,0,Re,Ge,ve.data);else if(A.isFramebufferTexture){if(we)if(z)t.texStorage2D(s.TEXTURE_2D,Ue,ze,ve.width,ve.height);else{let ye=ve.width,he=ve.height;for(let Be=0;Be<Ue;Be++)t.texImage2D(s.TEXTURE_2D,Be,ze,ye,he,0,Re,Ge,null),ye>>=1,he>>=1}}else if(it.length>0){if(z&&we){let ye=Ze(it[0]);t.texStorage2D(s.TEXTURE_2D,Ue,ze,ye.width,ye.height)}for(let ye=0,he=it.length;ye<he;ye++)Ce=it[ye],z?Ae&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Re,Ge,Ce):t.texImage2D(s.TEXTURE_2D,ye,ze,Re,Ge,Ce);A.generateMipmaps=!1}else if(z){if(we){let ye=Ze(ve);t.texStorage2D(s.TEXTURE_2D,Ue,ze,ye.width,ye.height)}Ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,Ge,ve)}else t.texImage2D(s.TEXTURE_2D,0,ze,Re,Ge,ve);p(A)&&m(se),De.__version=re.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Z(I,A,W){if(A.image.length!==6)return;let se=oe(I,A),ce=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);let re=n.get(ce);if(ce.version!==re.__version||se===!0){t.activeTexture(s.TEXTURE0+W);let De=lt.getPrimaries(lt.workingColorSpace),Me=A.colorSpace===Qs?null:lt.getPrimaries(A.colorSpace),Fe=A.colorSpace===Qs||De===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ie=A.isCompressedTexture||A.image[0].isCompressedTexture,ve=A.image[0]&&A.image[0].isDataTexture,Re=[];for(let he=0;he<6;he++)!Ie&&!ve?Re[he]=g(A.image[he],!0,i.maxCubemapSize):Re[he]=ve?A.image[he].image:A.image[he],Re[he]=Ne(A,Re[he]);let Ge=Re[0],ze=r.convert(A.format,A.colorSpace),Ce=r.convert(A.type),it=w(A.internalFormat,ze,Ce,A.colorSpace),z=A.isVideoTexture!==!0,we=re.__version===void 0||se===!0,Ae=ce.dataReady,Ue=b(A,Ge);j(s.TEXTURE_CUBE_MAP,A);let ye;if(Ie){z&&we&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,it,Ge.width,Ge.height);for(let he=0;he<6;he++){ye=Re[he].mipmaps;for(let Be=0;Be<ye.length;Be++){let et=ye[Be];A.format!==qn?ze!==null?z?Ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,0,0,et.width,et.height,ze,et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,it,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,0,0,et.width,et.height,ze,Ce,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,it,et.width,et.height,0,ze,Ce,et.data)}}}else{if(ye=A.mipmaps,z&&we){ye.length>0&&Ue++;let he=Ze(Re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,it,he.width,he.height)}for(let he=0;he<6;he++)if(ve){z?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Re[he].width,Re[he].height,ze,Ce,Re[he].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,it,Re[he].width,Re[he].height,0,ze,Ce,Re[he].data);for(let Be=0;Be<ye.length;Be++){let Dt=ye[Be].image[he].image;z?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,0,0,Dt.width,Dt.height,ze,Ce,Dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,it,Dt.width,Dt.height,0,ze,Ce,Dt.data)}}else{z?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ze,Ce,Re[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,it,ze,Ce,Re[he]);for(let Be=0;Be<ye.length;Be++){let et=ye[Be];z?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,0,0,ze,Ce,et.image[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,it,ze,Ce,et.image[he])}}}p(A)&&m(s.TEXTURE_CUBE_MAP),re.__version=ce.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ae(I,A,W,se,ce,re){let De=r.convert(W.format,W.colorSpace),Me=r.convert(W.type),Fe=w(W.internalFormat,De,Me,W.colorSpace),Ie=n.get(A),ve=n.get(W);if(ve.__renderTarget=A,!Ie.__hasExternalTextures){let Re=Math.max(1,A.width>>re),Ge=Math.max(1,A.height>>re);ce===s.TEXTURE_3D||ce===s.TEXTURE_2D_ARRAY?t.texImage3D(ce,re,Fe,Re,Ge,A.depth,0,De,Me,null):t.texImage2D(ce,re,Fe,Re,Ge,0,De,Me,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),le(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,ce,ve.__webglTexture,0,me(A)):(ce===s.TEXTURE_2D||ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,ce,ve.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(I,A,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let se=A.depthTexture,ce=se&&se.isDepthTexture?se.type:null,re=y(A.stencilBuffer,ce),De=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=me(A);le(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,re,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,re,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,re,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,I)}else{let se=A.textures;for(let ce=0;ce<se.length;ce++){let re=se[ce],De=r.convert(re.format,re.colorSpace),Me=r.convert(re.type),Fe=w(re.internalFormat,De,Me,re.colorSpace),Ie=me(A);W&&le(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,Fe,A.width,A.height):le(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie,Fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(A.depthTexture);se.__renderTarget=A,(!se.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let ce=se.__webglTexture,re=me(A);if(A.depthTexture.format===da)le(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else if(A.depthTexture.format===Pa)le(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ve(I){let A=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),se){let ce=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,se.removeEventListener("dispose",ce)};se.addEventListener("dispose",ce),A.__depthDisposeCallback=ce}A.__boundDepthTexture=se}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let se=I.texture.mipmaps;se&&se.length>0?be(A.__webglFramebuffer[0],I):be(A.__webglFramebuffer,I)}else if(W){A.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[se]),A.__webglDepthbuffer[se]===void 0)A.__webglDepthbuffer[se]=s.createRenderbuffer(),ge(A.__webglDepthbuffer[se],I,!1);else{let ce=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=A.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,re)}}else{let se=I.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ge(A.__webglDepthbuffer,I,!1);else{let ce=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(I,A,W){let se=n.get(I);A!==void 0&&ae(se.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Ve(I)}function D(I){let A=I.texture,W=n.get(I),se=n.get(A);I.addEventListener("dispose",T);let ce=I.textures,re=I.isWebGLCubeRenderTarget===!0,De=ce.length>1;if(De||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=A.version,o.memory.textures++),re){W.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[Me]=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)W.__webglFramebuffer[Me][Fe]=s.createFramebuffer()}else W.__webglFramebuffer[Me]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let Me=0;Me<A.mipmaps.length;Me++)W.__webglFramebuffer[Me]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(De)for(let Me=0,Fe=ce.length;Me<Fe;Me++){let Ie=n.get(ce[Me]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&le(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Me=0;Me<ce.length;Me++){let Fe=ce[Me];W.__webglColorRenderbuffer[Me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Me]);let Ie=r.convert(Fe.format,Fe.colorSpace),ve=r.convert(Fe.type),Re=w(Fe.internalFormat,Ie,ve,Fe.colorSpace,I.isXRRenderTarget===!0),Ge=me(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Re,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,W.__webglColorRenderbuffer[Me])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ge(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),j(s.TEXTURE_CUBE_MAP,A);for(let Me=0;Me<6;Me++)if(A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)ae(W.__webglFramebuffer[Me][Fe],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe);else ae(W.__webglFramebuffer[Me],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);p(A)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Me=0,Fe=ce.length;Me<Fe;Me++){let Ie=ce[Me],ve=n.get(Ie),Re=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Re=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Re,ve.__webglTexture),j(Re,Ie),ae(W.__webglFramebuffer,I,Ie,s.COLOR_ATTACHMENT0+Me,Re,0),p(Ie)&&m(Re)}t.unbindTexture()}else{let Me=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Me=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,se.__webglTexture),j(Me,A),A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)ae(W.__webglFramebuffer[Fe],I,A,s.COLOR_ATTACHMENT0,Me,Fe);else ae(W.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,Me,0);p(A)&&m(Me),t.unbindTexture()}I.depthBuffer&&Ve(I)}function ue(I){let A=I.textures;for(let W=0,se=A.length;W<se;W++){let ce=A[W];if(p(ce)){let re=x(I),De=n.get(ce).__webglTexture;t.bindTexture(re,De),m(re),t.unbindTexture()}}}let pe=[],ie=[];function J(I){if(I.samples>0){if(le(I)===!1){let A=I.textures,W=I.width,se=I.height,ce=s.COLOR_BUFFER_BIT,re=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(I),Me=A.length>1;if(Me)for(let Ie=0;Ie<A.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Fe=I.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<A.length;Ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=s.STENCIL_BUFFER_BIT)),Me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let ve=n.get(A[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ve,0)}s.blitFramebuffer(0,0,W,se,0,0,W,se,ce,s.NEAREST),c===!0&&(pe.length=0,ie.length=0,pe.push(s.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.resolveDepthBuffer===!1&&(pe.push(re),ie.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ie)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Me)for(let Ie=0;Ie<A.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let ve=n.get(A[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function me(I){return Math.min(i.maxSamples,I.samples)}function le(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _e(I){let A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function Ne(I,A){let W=I.colorSpace,se=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==An&&W!==Qs&&(lt.getTransfer(W)===Mt?(se!==qn||ce!==os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function Ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=Se,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=le}function E8(s,e){function t(n,i=Qs){let r,o=lt.getTransfer(i);if(n===os)return s.UNSIGNED_BYTE;if(n===Hu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Gu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===cd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ad)return s.BYTE;if(n===ld)return s.SHORT;if(n===Ea)return s.UNSIGNED_SHORT;if(n===Vu)return s.INT;if(n===Fi)return s.UNSIGNED_INT;if(n===Oi)return s.FLOAT;if(n===Ra)return s.HALF_FLOAT;if(n===ud)return s.ALPHA;if(n===hd)return s.RGB;if(n===qn)return s.RGBA;if(n===da)return s.DEPTH_COMPONENT;if(n===Pa)return s.DEPTH_STENCIL;if(n===Wu)return s.RED;if(n===Xu)return s.RED_INTEGER;if(n===$l)return s.RG;if(n===qu)return s.RG_INTEGER;if(n===Yu)return s.RGBA_INTEGER;if(n===Ql||n===ec||n===tc||n===nc)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ql)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ju||n===Zu||n===Ku||n===Ju)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ju)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ku)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$u||n===Qu||n===eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$u||n===Qu)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===uh||n===hh||n===fh||n===dh||n===ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===th)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ih)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ah)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ch)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ph)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===mh||n===gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fd||n===_h||n===vh||n===yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ca?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Th=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},R8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C8=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Th(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:R8,fragmentShader:C8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends vs{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,_=null,g=new kd,p={},m=t.getContextAttributes(),x=null,w=null,y=[],b=[],S=new tt,T=null,E=new ln;E.viewport=new ct;let v=new ln;v.viewport=new ct;let M=[E,v],R=new Cu,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Q=y[F];return Q===void 0&&(Q=new _a,y[F]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(F){let Q=y[F];return Q===void 0&&(Q=new _a,y[F]=Q),Q.getGripSpace()},this.getHand=function(F){let Q=y[F];return Q===void 0&&(Q=new _a,y[F]=Q),Q.getHandSpace()};function k(F){let Q=b.indexOf(F.inputSource);if(Q===-1)return;let Z=y[Q];Z!==void 0&&(Z.update(F.inputSource,F.frame,l||o),Z.dispatchEvent({type:F.type,data:F.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",N);for(let F=0;F<y.length;F++){let Q=b[F];Q!==null&&(b[F]=null,y[F].disconnect(Q))}P=null,L=null,g.reset();for(let F in p)delete p[F];e.setRenderTarget(x),d=null,f=null,h=null,i=null,w=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(i,t)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ae=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?Pa:da,ae=m.stencil?Ca:Fi);let be={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};f=h.createProjectionLayer(be),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new En(f.textureWidth,f.textureHeight,{format:qn,type:os,depthTexture:new qs(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Z),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new En(d.framebufferWidth,d.framebufferHeight,{format:qn,type:os,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(F){for(let Q=0;Q<F.removed.length;Q++){let Z=F.removed[Q],ae=b.indexOf(Z);ae>=0&&(b[ae]=null,y[ae].disconnect(Z))}for(let Q=0;Q<F.added.length;Q++){let Z=F.added[Q],ae=b.indexOf(Z);if(ae===-1){for(let be=0;be<y.length;be++)if(be>=b.length){b.push(Z),ae=be;break}else if(b[be]===null){b[be]=Z,ae=be;break}if(ae===-1)break}let ge=y[ae];ge&&ge.connect(Z)}}let V=new U,O=new U;function Y(F,Q,Z){V.setFromMatrixPosition(Q.matrixWorld),O.setFromMatrixPosition(Z.matrixWorld);let ae=V.distanceTo(O),ge=Q.projectionMatrix.elements,be=Z.projectionMatrix.elements,Ve=ge[14]/(ge[10]-1),Se=ge[14]/(ge[10]+1),D=(ge[9]+1)/ge[5],ue=(ge[9]-1)/ge[5],pe=(ge[8]-1)/ge[0],ie=(be[8]+1)/be[0],J=Ve*pe,me=Ve*ie,le=ae/(-pe+ie),_e=le*-pe;if(Q.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(_e),F.translateZ(le),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ge[10]===-1)F.projectionMatrix.copy(Q.projectionMatrix),F.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ne=Ve+le,Ze=Se+le,I=J-_e,A=me+(ae-_e),W=D*Se/Ze*Ne,se=ue*Se/Ze*Ne;F.projectionMatrix.makePerspective(I,A,W,se,Ne,Ze),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function K(F,Q){Q===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Q.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let Q=F.near,Z=F.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),R.near=v.near=E.near=Q,R.far=v.far=E.far=Z,(P!==R.near||L!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,L=R.far),R.layers.mask=F.layers.mask|6,E.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;let ae=F.parent,ge=R.cameras;K(R,ae);for(let be=0;be<ge.length;be++)K(ge[be],ae);ge.length===2?Y(R,E,v):R.projectionMatrix.copy(E.projectionMatrix),G(F,R,ae)};function G(F,Q,Z){Z===null?F.matrix.copy(Q.matrixWorld):(F.matrix.copy(Z.matrixWorld),F.matrix.invert(),F.matrix.multiply(Q.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(Q.projectionMatrix),F.projectionMatrixInverse.copy(Q.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ao*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(F){return p[F]};let j=null;function oe(F,Q){if(u=Q.getViewerPose(l||o),_=Q,u!==null){let Z=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ae=!1;Z.length!==R.cameras.length&&(R.cameras.length=0,ae=!0);for(let Se=0;Se<Z.length;Se++){let D=Z[Se],ue=null;if(d!==null)ue=d.getViewport(D);else{let ie=h.getViewSubImage(f,D);ue=ie.viewport,Se===0&&(e.setRenderTargetTextures(w,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(w))}let pe=M[Se];pe===void 0&&(pe=new ln,pe.layers.enable(Se),pe.viewport=new ct,M[Se]=pe),pe.matrix.fromArray(D.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(D.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ue.x,ue.y,ue.width,ue.height),Se===0&&(R.matrix.copy(pe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ae===!0&&R.cameras.push(pe)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let Se=h.getDepthInformation(Z[0]);Se&&Se.isValid&&Se.texture&&g.init(Se,i.renderState)}if(ge&&ge.includes("camera-access")&&(e.state.unbindTexture(),h))for(let Se=0;Se<Z.length;Se++){let D=Z[Se].camera;if(D){let ue=p[D];ue||(ue=new Th,p[D]=ue);let pe=h.getCameraImage(D);ue.sourceTexture=pe}}}for(let Z=0;Z<y.length;Z++){let ae=b[Z],ge=y[Z];ae!==null&&ge!==void 0&&ge.update(ae,Q,l||o)}j&&j(F,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),_=null}let ee=new e2;ee.setAnimationLoop(oe),this.setAnimationLoop=function(F){j=F},this.dispose=function(){}}},bo=new Wn,P8=new Le;function I8(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,vd(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,w,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),w=x.envMap,y=x.envMapRotation;w&&(p.envMap.value=w,bo.copy(y),bo.x*=-1,bo.y*=-1,bo.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(bo.y*=-1,bo.z*=-1),p.envMapRotation.value.setFromMatrix4(P8.makeRotationFromEuler(bo)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function L8(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,w){let y=w.program;n.uniformBlockBinding(x,y)}function l(x,w){let y=i[x.id];y===void 0&&(_(x),y=u(x),i[x.id]=y,x.addEventListener("dispose",p));let b=w.program;n.updateUBOMapping(x,b);let S=e.render.frame;r[x.id]!==S&&(f(x),r[x.id]=S)}function u(x){let w=h();x.__bindingPointIndex=w;let y=s.createBuffer(),b=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,y),y}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let w=i[x.id],y=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let S=0,T=y.length;S<T;S++){let E=Array.isArray(y[S])?y[S]:[y[S]];for(let v=0,M=E.length;v<M;v++){let R=E[v];if(d(R,S,v,b)===!0){let P=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],k=0;for(let H=0;H<L.length;H++){let N=L[H],V=g(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,P+k,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,k),k+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,w,y,b){let S=x.value,T=w+"_"+y;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let E=b[T];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return b[T]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function _(x){let w=x.uniforms,y=0,b=16;for(let T=0,E=w.length;T<E;T++){let v=Array.isArray(w[T])?w[T]:[w[T]];for(let M=0,R=v.length;M<R;M++){let P=v[M],L=Array.isArray(P.value)?P.value:[P.value];for(let k=0,H=L.length;k<H;k++){let N=L[k],V=g(N),O=y%b,Y=O%V.boundary,K=O+Y;y+=Y,K!==0&&b-K<V.storage&&(y+=b-K),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=V.storage}}}let S=y%b;return S>0&&(y+=b-S),x.__size=y,x.__cache={},this}function g(x){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function p(x){let w=x.target;w.removeEventListener("dispose",p);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var Ah=class{constructor(e={}){let{canvas:t=T0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),g=new Int32Array(4),p=null,m=null,x=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=sn;let S=0,T=0,E=null,v=-1,M=null,R=new ct,P=new ct,L=null,k=new He(0),H=0,N=t.width,V=t.height,O=1,Y=null,K=null,G=new ct(0,0,N,V),j=new ct(0,0,N,V),oe=!1,ee=new Sr,F=!1,Q=!1,Z=new Le,ae=new U,ge=new ct,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Se(){return E===null?O:1}let D=n;function ue(C,X){return t.getContext(C,X)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ye,!1),D===null){let X="webgl2";if(D=ue(X,C),D===null)throw ue(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let pe,ie,J,me,le,_e,Ne,Ze,I,A,W,se,ce,re,De,Me,Fe,Ie,ve,Re,Ge,ze,Ce,it;function z(){pe=new Kx(D),pe.init(),ze=new E8(D,pe),ie=new Gx(D,pe,e,ze),J=new T8(D,pe),ie.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),me=new Qx(D),le=new f8,_e=new A8(D,pe,J,le,ie,ze,me),Ne=new Xx(y),Ze=new Zx(y),I=new rv(D),Ce=new Vx(D,I),A=new Jx(D,I,me,Ce),W=new tb(D,A,I,me),ve=new eb(D,ie,_e),Me=new Wx(le),se=new h8(y,Ne,Ze,pe,ie,Ce,Me),ce=new I8(y,le),re=new p8,De=new x8(pe),Ie=new zx(y,Ne,Ze,J,W,d,c),Fe=new w8(y,W,ie),it=new L8(D,me,ie,J),Re=new Hx(D,pe,me),Ge=new $x(D,pe,me),me.programs=se.programs,y.capabilities=ie,y.extensions=pe,y.properties=le,y.renderLists=re,y.shadowMap=Fe,y.state=J,y.info=me}z();let we=new Ud(y,D);this.xr=we,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(N,V,!1))},this.getSize=function(C){return C.set(N,V)},this.setSize=function(C,X,te=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,V=X,t.width=Math.floor(C*O),t.height=Math.floor(X*O),te===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(N*O,V*O).floor()},this.setDrawingBufferSize=function(C,X,te){N=C,V=X,O=te,t.width=Math.floor(C*te),t.height=Math.floor(X*te),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(G)},this.setViewport=function(C,X,te,ne){C.isVector4?G.set(C.x,C.y,C.z,C.w):G.set(C,X,te,ne),J.viewport(R.copy(G).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(j)},this.setScissor=function(C,X,te,ne){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,X,te,ne),J.scissor(P.copy(j).multiplyScalar(O).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(C){J.setScissorTest(oe=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,te=!0){let ne=0;if(C){let q=!1;if(E!==null){let xe=E.texture.format;q=xe===Yu||xe===qu||xe===Xu}if(q){let xe=E.texture.type,Pe=xe===os||xe===Fi||xe===Ea||xe===Ca||xe===Hu||xe===Gu,Oe=Ie.getClearColor(),ke=Ie.getClearAlpha(),Ye=Oe.r,Ke=Oe.g,We=Oe.b;Pe?(_[0]=Ye,_[1]=Ke,_[2]=We,_[3]=ke,D.clearBufferuiv(D.COLOR,0,_)):(g[0]=Ye,g[1]=Ke,g[2]=We,g[3]=ke,D.clearBufferiv(D.COLOR,0,g))}else ne|=D.COLOR_BUFFER_BIT}X&&(ne|=D.DEPTH_BUFFER_BIT),te&&(ne|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ie.dispose(),re.dispose(),De.dispose(),le.dispose(),Ne.dispose(),Ze.dispose(),W.dispose(),Ce.dispose(),it.dispose(),se.dispose(),we.dispose(),we.removeEventListener("sessionstart",ms),we.removeEventListener("sessionend",Wm),jr.stop()};function Ae(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=me.autoReset,X=Fe.enabled,te=Fe.autoUpdate,ne=Fe.needsUpdate,q=Fe.type;z(),me.autoReset=C,Fe.enabled=X,Fe.autoUpdate=te,Fe.needsUpdate=ne,Fe.type=q}function ye(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function he(C){let X=C.target;X.removeEventListener("dispose",he),Be(X)}function Be(C){et(C),le.remove(C)}function et(C){let X=le.get(C).programs;X!==void 0&&(X.forEach(function(te){se.releaseProgram(te)}),C.isShaderMaterial&&se.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,te,ne,q,xe){X===null&&(X=be);let Pe=q.isMesh&&q.matrixWorld.determinant()<0,Oe=$3(C,X,te,ne,q);J.setMaterial(ne,Pe);let ke=te.index,Ye=1;if(ne.wireframe===!0){if(ke=A.getWireframeAttribute(te),ke===void 0)return;Ye=2}let Ke=te.drawRange,We=te.attributes.position,at=Ke.start*Ye,At=(Ke.start+Ke.count)*Ye;xe!==null&&(at=Math.max(at,xe.start*Ye),At=Math.min(At,(xe.start+xe.count)*Ye)),ke!==null?(at=Math.max(at,0),At=Math.min(At,ke.count)):We!=null&&(at=Math.max(at,0),At=Math.min(At,We.count));let Jt=At-at;if(Jt<0||Jt===1/0)return;Ce.setup(q,ne,Oe,te,ke);let Ut,Ct=Re;if(ke!==null&&(Ut=I.get(ke),Ct=Ge,Ct.setIndex(Ut)),q.isMesh)ne.wireframe===!0?(J.setLineWidth(ne.wireframeLinewidth*Se()),Ct.setMode(D.LINES)):Ct.setMode(D.TRIANGLES);else if(q.isLine){let qe=ne.linewidth;qe===void 0&&(qe=1),J.setLineWidth(qe*Se()),q.isLineSegments?Ct.setMode(D.LINES):q.isLineLoop?Ct.setMode(D.LINE_LOOP):Ct.setMode(D.LINE_STRIP)}else q.isPoints?Ct.setMode(D.POINTS):q.isSprite&&Ct.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let qe=q._multiDrawStarts,Xt=q._multiDrawCounts,mt=q._multiDrawCount,yi=ke?I.get(ke).bytesPerElement:1,Ko=le.get(ne).currentProgram.getUniforms();for(let xi=0;xi<mt;xi++)Ko.setValue(D,"_gl_DrawID",xi),Ct.render(qe[xi]/yi,Xt[xi])}else if(q.isInstancedMesh)Ct.renderInstances(at,Jt,q.count);else if(te.isInstancedBufferGeometry){let qe=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Xt=Math.min(te.instanceCount,qe);Ct.renderInstances(at,Jt,Xt)}else Ct.render(at,Jt)};function Dt(C,X,te){C.transparent===!0&&C.side===Nt&&C.forceSinglePass===!1?(C.side=Xn,C.needsUpdate=!0,zc(C,X,te),C.side=Gn,C.needsUpdate=!0,zc(C,X,te),C.side=Nt):zc(C,X,te)}this.compile=function(C,X,te=null){te===null&&(te=C),m=De.get(te),m.init(X),w.push(m),te.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),C!==te&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let ne=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xe=q.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){let Oe=xe[Pe];Dt(Oe,te,q),ne.add(Oe)}else Dt(xe,te,q),ne.add(xe)}),m=w.pop(),ne},this.compileAsync=function(C,X,te=null){let ne=this.compile(C,X,te);return new Promise(q=>{function xe(){if(ne.forEach(function(Pe){le.get(Pe).currentProgram.isReady()&&ne.delete(Pe)}),ne.size===0){q(C);return}setTimeout(xe,10)}pe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let vt=null;function Os(C){vt&&vt(C)}function ms(){jr.stop()}function Wm(){jr.start()}let jr=new e2;jr.setAnimationLoop(Os),typeof self<"u"&&jr.setContext(self),this.setAnimationLoop=function(C){vt=C,we.setAnimationLoop(C),C===null?jr.stop():jr.start()},we.addEventListener("sessionstart",ms),we.addEventListener("sessionend",Wm),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(X),X=we.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,X,E),m=De.get(C,w.length),m.init(X),w.push(m),Z.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ee.setFromProjectionMatrix(Z,ns,X.reversedDepth),Q=this.localClippingEnabled,F=Me.init(this.clippingPlanes,Q),p=re.get(C,x.length),p.init(),x.push(p),we.enabled===!0&&we.isPresenting===!0){let xe=y.xr.getDepthSensingMesh();xe!==null&&gf(xe,X,-1/0,y.sortObjects)}gf(C,X,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(Y,K),Ve=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Ve&&Ie.addToRenderList(p,C),this.info.render.frame++,F===!0&&Me.beginShadows();let te=m.state.shadowsArray;Fe.render(te,C,X),F===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=p.opaque,q=p.transmissive;if(m.setupLights(),X.isArrayCamera){let xe=X.cameras;if(q.length>0)for(let Pe=0,Oe=xe.length;Pe<Oe;Pe++){let ke=xe[Pe];qm(ne,q,C,ke)}Ve&&Ie.render(C);for(let Pe=0,Oe=xe.length;Pe<Oe;Pe++){let ke=xe[Pe];Xm(p,C,ke,ke.viewport)}}else q.length>0&&qm(ne,q,C,X),Ve&&Ie.render(C),Xm(p,C,X);E!==null&&T===0&&(_e.updateMultisampleRenderTarget(E),_e.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(y,C,X),Ce.resetDefaultState(),v=-1,M=null,w.pop(),w.length>0?(m=w[w.length-1],F===!0&&Me.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function gf(C,X,te,ne){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ee.intersectsSprite(C)){ne&&ge.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Z);let Pe=W.update(C),Oe=C.material;Oe.visible&&p.push(C,Pe,Oe,te,ge.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ee.intersectsObject(C))){let Pe=W.update(C),Oe=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ge.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ge.copy(Pe.boundingSphere.center)),ge.applyMatrix4(C.matrixWorld).applyMatrix4(Z)),Array.isArray(Oe)){let ke=Pe.groups;for(let Ye=0,Ke=ke.length;Ye<Ke;Ye++){let We=ke[Ye],at=Oe[We.materialIndex];at&&at.visible&&p.push(C,Pe,at,te,ge.z,We)}}else Oe.visible&&p.push(C,Pe,Oe,te,ge.z,null)}}let xe=C.children;for(let Pe=0,Oe=xe.length;Pe<Oe;Pe++)gf(xe[Pe],X,te,ne)}function Xm(C,X,te,ne){let q=C.opaque,xe=C.transmissive,Pe=C.transparent;m.setupLightsView(te),F===!0&&Me.setGlobalState(y.clippingPlanes,te),ne&&J.viewport(R.copy(ne)),q.length>0&&Bc(q,X,te),xe.length>0&&Bc(xe,X,te),Pe.length>0&&Bc(Pe,X,te),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function qm(C,X,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ne.id]===void 0&&(m.state.transmissionRenderTarget[ne.id]=new En(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Ra:os,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let xe=m.state.transmissionRenderTarget[ne.id],Pe=ne.viewport||R;xe.setSize(Pe.z*y.transmissionResolutionScale,Pe.w*y.transmissionResolutionScale);let Oe=y.getRenderTarget(),ke=y.getActiveCubeFace(),Ye=y.getActiveMipmapLevel();y.setRenderTarget(xe),y.getClearColor(k),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Ve&&Ie.render(te);let Ke=y.toneMapping;y.toneMapping=$s;let We=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),m.setupLightsView(ne),F===!0&&Me.setGlobalState(y.clippingPlanes,ne),Bc(C,te,ne),_e.updateMultisampleRenderTarget(xe),_e.updateRenderTargetMipmap(xe),pe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let At=0,Jt=X.length;At<Jt;At++){let Ut=X[At],Ct=Ut.object,qe=Ut.geometry,Xt=Ut.material,mt=Ut.group;if(Xt.side===Nt&&Ct.layers.test(ne.layers)){let yi=Xt.side;Xt.side=Xn,Xt.needsUpdate=!0,Ym(Ct,te,ne,qe,Xt,mt),Xt.side=yi,Xt.needsUpdate=!0,at=!0}}at===!0&&(_e.updateMultisampleRenderTarget(xe),_e.updateRenderTargetMipmap(xe))}y.setRenderTarget(Oe,ke,Ye),y.setClearColor(k,H),We!==void 0&&(ne.viewport=We),y.toneMapping=Ke}function Bc(C,X,te){let ne=X.isScene===!0?X.overrideMaterial:null;for(let q=0,xe=C.length;q<xe;q++){let Pe=C[q],Oe=Pe.object,ke=Pe.geometry,Ye=Pe.group,Ke=Pe.material;Ke.allowOverride===!0&&ne!==null&&(Ke=ne),Oe.layers.test(te.layers)&&Ym(Oe,X,te,ke,Ke,Ye)}}function Ym(C,X,te,ne,q,xe){C.onBeforeRender(y,X,te,ne,q,xe),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(y,X,te,ne,C,xe),q.transparent===!0&&q.side===Nt&&q.forceSinglePass===!1?(q.side=Xn,q.needsUpdate=!0,y.renderBufferDirect(te,X,ne,q,C,xe),q.side=Gn,q.needsUpdate=!0,y.renderBufferDirect(te,X,ne,q,C,xe),q.side=Nt):y.renderBufferDirect(te,X,ne,q,C,xe),C.onAfterRender(y,X,te,ne,q,xe)}function zc(C,X,te){X.isScene!==!0&&(X=be);let ne=le.get(C),q=m.state.lights,xe=m.state.shadowsArray,Pe=q.state.version,Oe=se.getParameters(C,q.state,xe,X,te),ke=se.getProgramCacheKey(Oe),Ye=ne.programs;ne.environment=C.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(C.isMeshStandardMaterial?Ze:Ne).get(C.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",he),Ye=new Map,ne.programs=Ye);let Ke=Ye.get(ke);if(Ke!==void 0){if(ne.currentProgram===Ke&&ne.lightsStateVersion===Pe)return Zm(C,Oe),Ke}else Oe.uniforms=se.getUniforms(C),C.onBeforeCompile(Oe,y),Ke=se.acquireProgram(Oe,ke),Ye.set(ke,Ke),ne.uniforms=Oe.uniforms;let We=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=Me.uniform),Zm(C,Oe),ne.needsLights=e_(C),ne.lightsStateVersion=Pe,ne.needsLights&&(We.ambientLightColor.value=q.state.ambient,We.lightProbe.value=q.state.probe,We.directionalLights.value=q.state.directional,We.directionalLightShadows.value=q.state.directionalShadow,We.spotLights.value=q.state.spot,We.spotLightShadows.value=q.state.spotShadow,We.rectAreaLights.value=q.state.rectArea,We.ltc_1.value=q.state.rectAreaLTC1,We.ltc_2.value=q.state.rectAreaLTC2,We.pointLights.value=q.state.point,We.pointLightShadows.value=q.state.pointShadow,We.hemisphereLights.value=q.state.hemi,We.directionalShadowMap.value=q.state.directionalShadowMap,We.directionalShadowMatrix.value=q.state.directionalShadowMatrix,We.spotShadowMap.value=q.state.spotShadowMap,We.spotLightMatrix.value=q.state.spotLightMatrix,We.spotLightMap.value=q.state.spotLightMap,We.pointShadowMap.value=q.state.pointShadowMap,We.pointShadowMatrix.value=q.state.pointShadowMatrix),ne.currentProgram=Ke,ne.uniformsList=null,Ke}function jm(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=ka.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Zm(C,X){let te=le.get(C);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function $3(C,X,te,ne,q){X.isScene!==!0&&(X=be),_e.resetTextureUnits();let xe=X.fog,Pe=ne.isMeshStandardMaterial?X.environment:null,Oe=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:An,ke=(ne.isMeshStandardMaterial?Ze:Ne).get(ne.envMap||Pe),Ye=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ke=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),We=!!te.morphAttributes.position,at=!!te.morphAttributes.normal,At=!!te.morphAttributes.color,Jt=$s;ne.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Jt=y.toneMapping);let Ut=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ct=Ut!==void 0?Ut.length:0,qe=le.get(ne),Xt=m.state.lights;if(F===!0&&(Q===!0||C!==M)){let zn=C===M&&ne.id===v;Me.setState(ne,C,zn)}let mt=!1;ne.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Xt.state.version||qe.outputColorSpace!==Oe||q.isBatchedMesh&&qe.batching===!1||!q.isBatchedMesh&&qe.batching===!0||q.isBatchedMesh&&qe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&qe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&qe.instancing===!1||!q.isInstancedMesh&&qe.instancing===!0||q.isSkinnedMesh&&qe.skinning===!1||!q.isSkinnedMesh&&qe.skinning===!0||q.isInstancedMesh&&qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&qe.instancingMorph===!1&&q.morphTexture!==null||qe.envMap!==ke||ne.fog===!0&&qe.fog!==xe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Me.numPlanes||qe.numIntersection!==Me.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==Ke||qe.morphTargets!==We||qe.morphNormals!==at||qe.morphColors!==At||qe.toneMapping!==Jt||qe.morphTargetsCount!==Ct)&&(mt=!0):(mt=!0,qe.__version=ne.version);let yi=qe.currentProgram;mt===!0&&(yi=zc(ne,X,q));let Ko=!1,xi=!1,pl=!1,qt=yi.getUniforms(),Di=qe.uniforms;if(J.useProgram(yi.program)&&(Ko=!0,xi=!0,pl=!0),ne.id!==v&&(v=ne.id,xi=!0),Ko||M!==C){J.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),qt.setValue(D,"projectionMatrix",C.projectionMatrix),qt.setValue(D,"viewMatrix",C.matrixWorldInverse);let ni=qt.map.cameraPosition;ni!==void 0&&ni.setValue(D,ae.setFromMatrixPosition(C.matrixWorld)),ie.logarithmicDepthBuffer&&qt.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&qt.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,xi=!0,pl=!0)}if(q.isSkinnedMesh){qt.setOptional(D,q,"bindMatrix"),qt.setOptional(D,q,"bindMatrixInverse");let zn=q.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),qt.setValue(D,"boneTexture",zn.boneTexture,_e))}q.isBatchedMesh&&(qt.setOptional(D,q,"batchingTexture"),qt.setValue(D,"batchingTexture",q._matricesTexture,_e),qt.setOptional(D,q,"batchingIdTexture"),qt.setValue(D,"batchingIdTexture",q._indirectTexture,_e),qt.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&qt.setValue(D,"batchingColorTexture",q._colorsTexture,_e));let ki=te.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&ve.update(q,te,yi),(xi||qe.receiveShadow!==q.receiveShadow)&&(qe.receiveShadow=q.receiveShadow,qt.setValue(D,"receiveShadow",q.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Di.envMap.value=ke,Di.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&X.environment!==null&&(Di.envMapIntensity.value=X.environmentIntensity),xi&&(qt.setValue(D,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&Q3(Di,pl),xe&&ne.fog===!0&&ce.refreshFogUniforms(Di,xe),ce.refreshMaterialUniforms(Di,ne,O,V,m.state.transmissionRenderTarget[C.id]),ka.upload(D,jm(qe),Di,_e)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ka.upload(D,jm(qe),Di,_e),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&qt.setValue(D,"center",q.center),qt.setValue(D,"modelViewMatrix",q.modelViewMatrix),qt.setValue(D,"normalMatrix",q.normalMatrix),qt.setValue(D,"modelMatrix",q.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let zn=ne.uniformsGroups;for(let ni=0,_f=zn.length;ni<_f;ni++){let Zr=zn[ni];it.update(Zr,yi),it.bind(Zr,yi)}}return yi}function Q3(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function e_(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,X,te){let ne=le.get(C);ne.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),le.get(C.texture).__webglTexture=X,le.get(C.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:te,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let te=le.get(C);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0};let t_=D.createFramebuffer();this.setRenderTarget=function(C,X=0,te=0){E=C,S=X,T=te;let ne=!0,q=null,xe=!1,Pe=!1;if(C){let ke=le.get(C);if(ke.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(D.FRAMEBUFFER,null),ne=!1;else if(ke.__webglFramebuffer===void 0)_e.setupRenderTarget(C);else if(ke.__hasExternalTextures)_e.rebindTextures(C,le.get(C.texture).__webglTexture,le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(ke.__boundDepthTexture!==We){if(We!==null&&le.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Pe=!0);let Ke=le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[X])?q=Ke[X][te]:q=Ke[X],xe=!0):C.samples>0&&_e.useMultisampledRTT(C)===!1?q=le.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?q=Ke[te]:q=Ke,R.copy(C.viewport),P.copy(C.scissor),L=C.scissorTest}else R.copy(G).multiplyScalar(O).floor(),P.copy(j).multiplyScalar(O).floor(),L=oe;if(te!==0&&(q=t_),J.bindFramebuffer(D.FRAMEBUFFER,q)&&ne&&J.drawBuffers(C,q),J.viewport(R),J.scissor(P),J.setScissorTest(L),xe){let ke=le.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,ke.__webglTexture,te)}else if(Pe){let ke=X;for(let Ye=0;Ye<C.textures.length;Ye++){let Ke=le.get(C.textures[Ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ye,Ke.__webglTexture,te,ke)}}else if(C!==null&&te!==0){let ke=le.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ke.__webglTexture,te)}v=-1},this.readRenderTargetPixels=function(C,X,te,ne,q,xe,Pe,Oe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(ke=ke[Pe]),ke){J.bindFramebuffer(D.FRAMEBUFFER,ke);try{let Ye=C.textures[Oe],Ke=Ye.format,We=Ye.type;if(!ie.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-ne&&te>=0&&te<=C.height-q&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(X,te,ne,q,ze.convert(Ke),ze.convert(We),xe))}finally{let Ye=E!==null?le.get(E).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,X,te,ne,q,xe,Pe,Oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(ke=ke[Pe]),ke)if(X>=0&&X<=C.width-ne&&te>=0&&te<=C.height-q){J.bindFramebuffer(D.FRAMEBUFFER,ke);let Ye=C.textures[Oe],Ke=Ye.format,We=Ye.type;if(!ie.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(X,te,ne,q,ze.convert(Ke),ze.convert(We),0);let At=E!==null?le.get(E).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,At);let Jt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await A0(D,Jt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.deleteBuffer(at),D.deleteSync(Jt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,te=0){let ne=Math.pow(2,-te),q=Math.floor(C.image.width*ne),xe=Math.floor(C.image.height*ne),Pe=X!==null?X.x:0,Oe=X!==null?X.y:0;_e.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,Pe,Oe,q,xe),J.unbindTexture()};let n_=D.createFramebuffer(),i_=D.createFramebuffer();this.copyTextureToTexture=function(C,X,te=null,ne=null,q=0,xe=null){xe===null&&(q!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=q,q=0):xe=0);let Pe,Oe,ke,Ye,Ke,We,at,At,Jt,Ut=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(te!==null)Pe=te.max.x-te.min.x,Oe=te.max.y-te.min.y,ke=te.isBox3?te.max.z-te.min.z:1,Ye=te.min.x,Ke=te.min.y,We=te.isBox3?te.min.z:0;else{let ki=Math.pow(2,-q);Pe=Math.floor(Ut.width*ki),Oe=Math.floor(Ut.height*ki),C.isDataArrayTexture?ke=Ut.depth:C.isData3DTexture?ke=Math.floor(Ut.depth*ki):ke=1,Ye=0,Ke=0,We=0}ne!==null?(at=ne.x,At=ne.y,Jt=ne.z):(at=0,At=0,Jt=0);let Ct=ze.convert(X.format),qe=ze.convert(X.type),Xt;X.isData3DTexture?(_e.setTexture3D(X,0),Xt=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(_e.setTexture2DArray(X,0),Xt=D.TEXTURE_2D_ARRAY):(_e.setTexture2D(X,0),Xt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let mt=D.getParameter(D.UNPACK_ROW_LENGTH),yi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ko=D.getParameter(D.UNPACK_SKIP_PIXELS),xi=D.getParameter(D.UNPACK_SKIP_ROWS),pl=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ut.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ut.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,We);let qt=C.isDataArrayTexture||C.isData3DTexture,Di=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let ki=le.get(C),zn=le.get(X),ni=le.get(ki.__renderTarget),_f=le.get(zn.__renderTarget);J.bindFramebuffer(D.READ_FRAMEBUFFER,ni.__webglFramebuffer),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,_f.__webglFramebuffer);for(let Zr=0;Zr<ke;Zr++)qt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(C).__webglTexture,q,We+Zr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(X).__webglTexture,xe,Jt+Zr)),D.blitFramebuffer(Ye,Ke,Pe,Oe,at,At,Pe,Oe,D.DEPTH_BUFFER_BIT,D.NEAREST);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||le.has(C)){let ki=le.get(C),zn=le.get(X);J.bindFramebuffer(D.READ_FRAMEBUFFER,n_),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,i_);for(let ni=0;ni<ke;ni++)qt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ki.__webglTexture,q,We+ni):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ki.__webglTexture,q),Di?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zn.__webglTexture,xe,Jt+ni):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,zn.__webglTexture,xe),q!==0?D.blitFramebuffer(Ye,Ke,Pe,Oe,at,At,Pe,Oe,D.COLOR_BUFFER_BIT,D.NEAREST):Di?D.copyTexSubImage3D(Xt,xe,at,At,Jt+ni,Ye,Ke,Pe,Oe):D.copyTexSubImage2D(Xt,xe,at,At,Ye,Ke,Pe,Oe);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Di?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Xt,xe,at,At,Jt,Pe,Oe,ke,Ct,qe,Ut.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(Xt,xe,at,At,Jt,Pe,Oe,ke,Ct,Ut.data):D.texSubImage3D(Xt,xe,at,At,Jt,Pe,Oe,ke,Ct,qe,Ut):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xe,at,At,Pe,Oe,Ct,qe,Ut.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xe,at,At,Ut.width,Ut.height,Ct,Ut.data):D.texSubImage2D(D.TEXTURE_2D,xe,at,At,Pe,Oe,Ct,qe,Ut);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ko),D.pixelStorei(D.UNPACK_SKIP_ROWS,xi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pl),xe===0&&X.generateMipmaps&&D.generateMipmap(Xt),J.unbindTexture()},this.copyTextureToTexture3D=function(C,X,te=null,ne=null,q=0){return lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,te,ne,q)},this.initRenderTarget=function(C){le.get(C).__webglFramebuffer===void 0&&_e.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?_e.setTextureCube(C,0):C.isData3DTexture?_e.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?_e.setTexture2DArray(C,0):_e.setTexture2D(C,0),J.unbindTexture()},this.resetState=function(){S=0,T=0,E=null,J.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var r2=`precision highp float;
precision highp int;
in vec3 position,normal,rest,mask,tint;
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix,head,neck;
uniform mat3 basis;
out vec3 N,P,Q,mask3,hue;
out vec2 tex;
void main(){
 vec4 w=head*vec4(position,1.);
 vec3 neckP=position;
 float stretch=1.-smoothstep(-.994,-.792,position.z);
 float neckW=stretch*(1.-smoothstep(.32,.405,length((position.xy-vec2(.060,-.064))*vec2(1.,.87))));
 neckP.xy = (neckP.xy-vec2(.059,-.057))*(1.-.065*stretch)+vec2(.059,-.057);
 neckP.z-=.216*stretch;
 w=mix(w,neck*vec4(neckP,1.),neckW);
 N=basis*normal;
 Q=position;P=rest;mask3=mask;hue=tint;tex=uv;gl_Position=projectionMatrix*viewMatrix*w;
}
`,o2=`precision highp float;
precision highp int;
in vec3 N,P,Q,mask3,hue;
in vec2 tex;
uniform int kind;uniform int wide;
uniform vec3 eyeDir;uniform vec3 monitorLight;
uniform sampler2D skin;
uniform vec3 iris;
layout(location=0) out vec4 amber;
uniform vec4 switches,climate;uniform float hovered;
float S(float a,float b,float v){float e=clamp((v-a)/(b-a),0.,1.);return e*e*(3.-2.*e);}
float sat(float v){return clamp(v,0.,1.);}
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 u=fract(p);u*=u*(3.-2.*u);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);}
float disc(vec2 p,vec2 c,vec2 rad){return S(1.,.51,length((p-c)/rad));}
vec3 pigment(out float sheen){
 vec3 pig=mix(texture(skin,tex,wide==1?.73:0.).rgb,hue,mask3.x);
 float sk=S(.21,.57,pig.r)*S(.065,.19,pig.g);
 vec3 c=mix(pig,pig*vec3(.963,1.086,1.193)+vec3(.018,.013,.018),sk);
 c=mix(c,vec3(.694,.275,.173),.64*S(1.7,.3,length((P-vec3(.228,-.645,-.293))*vec3(21,14,28))));
 c*=mix(vec3(1),vec3(1.059,.847,.947),mask3.y);
 float lip=mask3.z*S(.39,.73,1.-pig.g/(pig.r+.001))*S(.18,.37,pig.r)*S(.227,.077,pig.g);
 c=mix(c,pig*vec3(.87,1.254,1.466)+vec3(.021,.012,.018),lip);
 vec2 p=P.xz+.12*P.y;float g=noise(p*184.)*.68+noise(p*314.)*.32-.5;
 c*=1.+g*.072*sk;
 vec2 f=p*37.;vec2 aa=floor(f);
 float fleck=S(.146,.016,length(fract(f)-.19-vec2(hash(aa),hash(aa+67.))*.62))*mask3.y*S(.23,.82,noise(p*11.))*.83;
 c*=mix(vec3(1),vec3(.54,.32,.28),fleck);
 vec2 l=vec2(P.x,-P.z)*614.155251+vec2(0,303.5);
 float dif=abs(l.y-648.6+.00214*(l.x-74.)*(l.x-74.));
 c*=mix(vec3(1),vec3(.61,.44,.49),lip*S(3.5,.1,dif))*mix(vec3(1),vec3(.78,.68,.69),lip*S(6.6,.15,dif));
 c+=vec3(.054,.031,.024)*lip*S(1.,0.,length((l-vec2(70,663))*vec2(.018,.082)));
 c+=vec3(.076,.046,.031)*lip*S(1.,.08,length((l-vec2(56,661))*vec2(.083,.58)));
 sheen=(.017+.018*sk+.027*lip)*(1.+.34*g)+.065*S(1.,.16,length((l-vec2(75.,545.))*vec2(.03,.037)));
 return c;
}
vec3 pupil(vec2 uv){
 float r=length(uv),a=atan(uv.y,uv.x);
 vec3 ring=mix(vec3(.037,.010,.005),vec3(.239,.080,.025),S(.5,-.83,uv.y));
 ring*=.19+.81*(noise(vec2(a*9.2,r*2.3))*.67+noise(vec2(a*32.9,r*4.7))*.50+.40);
 ring=mix(ring,vec3(.031,.0075,.0051),S(.795,.986,r));ring=mix(ring,vec3(.012,.0035,.0031),S(.66,1.05,uv.y));
 ring=mix(ring,vec3(.008,.0034,.0038),S(.572,.507,r));
 vec3 base=mix(hue,ring,S(1.035,.967,r));
 base*=mix(vec3(1),vec3(.45,.38,.48),S(.47,.055,hue.g)*S(-.26,.66,uv.y));
 return base+vec3(.049,.044,.058)*S(.23,.625,uv.y)*S(.924,.76,r);
}
vec3 catchlights(vec3 base,vec2 uv,bool day){
 vec2 p=uv-(day?vec2(-.103,-.045):vec2(.632,.055));
 float h=disc(p,vec2(-.329,.308),vec2(.111,.104))+.64*disc(p,vec2(.167,.087),vec2(.052,.044));
 return base+(day?vec3(2.37,1.67,.88):vec3(.86,1.32,2.1))*h
 +vec3(.126,.115,.095)*disc(p,vec2(-.329,.308),vec2(.21,.182))
 +vec3(.73,.42,.18)*.375*disc(p,vec2(.088,-.717),vec2(.107,.04));
}
vec3 tone(vec3 color){
 color=max(vec3(.0),color*.9460576);
 float x=min(color.x,min(color.y,color.z));
 color-=x<.08?x-6.25*x*x:.04;
 float peak=max(color.r,max(color.g,color.b));
 if(peak>.76){
  float n=1.-.0576/(peak-.52);color*=n/peak;
  color=mix(color,vec3(n),1.-1./(.15*(peak-n)+1.));
 }
 return mix(12.92*color,1.055*pow(max(color,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),color));
}
vec3 light(vec3 p,float gloss,float eye,vec3 n,bool day){
 vec3 v=eyeDir;
 vec3 l=normalize(day?vec3(-.83,-.44,.38):vec3(.60,-.75,.24));
 vec3 key=day?vec3(1.48,.93,.458):vec3(.358,.494,.90);
 vec3 fill=day?vec3(.436,.343,.464):vec3(.158,.193,.392);
 vec3 mat=day?vec3(2.73,1.48,.45):vec3(1.54,.72,.362);
 vec3 aux=day?vec3(.59,.43,.70):vec3(.41,.57,1.38);
 float e=pow(sat(dot(n,normalize(day?vec3(-.88,.37,.45):vec3(-.78,.41,.35)))+.17),2.65);
 float b=sat(dot(n,normalize(day?vec3(.86,.21,.2):vec3(.85,.21,.47))));
 float fr=pow(1.-sat(dot(n,v)),1.8);
 vec3 lit=key*pow(sat((dot(n,l)+.46)/1.46),1.44)+fill*(.94+.13*n.z)+1.38*mat*e+aux*1.06*pow(b,2.1);
 vec3 spec=key*gloss*pow(sat(dot(n,normalize(l+v))),27.);
 vec3 fres=(mat*e*(.17+1.26*fr)+aux*b*1.04*fr)*(.55+8.*gloss)*.30;
 vec3 c=mix(lit*p+spec+fres,p*(day?vec3(1.17,.805,.656):vec3(.529,.668,1.01)),eye);
 c+=monitorLight*p*(.25+.75*sat(dot(n,vec3(.18,-.98,.0))))*(day?.38:.95);
 if (wide==1){
 float ratio=.64+.32*sat(dot(n,l));
 vec3 hv=day?vec3(1.33,.78,.56):vec3(.87,.70,1.05);
 c=mix(c,p*hv*ratio,.70);
 }
 return tone(c);
}
void main(){
 vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
 if(wide==1&&kind==0){
   vec3 smoothN=normalize(vec3(P.x-.05,-(P.y+.042),P.z+.22));
   n=normalize(mix(n,smoothN,.26));
 }
 float sheen=.001,eye=.64;vec3 p=hue;
 vec2 uv=(Q.xz-iris.xz)/.0592684;
 if(kind==0){p=pigment(sheen);eye=0.;}
 if(kind==1){p=pupil(uv);sheen=.007;eye=.85;}

 float sun=clamp(switches.x,0.,1.);
 vec3 beauty;
 if(sun>=.999)beauty=light(kind==1?catchlights(p,uv,true):p,sheen,eye,n,true);
 else if(sun<=.001)beauty=light(kind==1?catchlights(p,uv,false):p,sheen,eye,n,false);
 else beauty=mix(light(kind==1?catchlights(p,uv,false):p,sheen,eye,n,false),light(kind==1?catchlights(p,uv,true):p,sheen,eye,n,true),sun);
 beauty*=vec3(1.)+climate.w*vec3(.09,.13,.12)+switches.w*vec3(-.01,.025,.012)+climate.y*vec3(-.03,.07,.115)+climate.x*vec3(.02,.015,.035)-climate.z*vec3(.14,.10,.03);
 beauty*=.81+.12*switches.y+.07*switches.z;
 amber=vec4(beauty+hovered*vec3(.028,.019,.004),1.);
}
`;async function Fd(s){let e=new DataView(s).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,e))),n=(o,[a,c])=>new o(s,4+e+a,c),i=new Blob([n(Uint8Array,t.texture)],{type:"image/webp"}),r=URL.createObjectURL(i);try{let o=await new mo().loadAsync(r);return o.colorSpace=sn,o.anisotropy=3,{meta:t,array:n,skin:o}}finally{URL.revokeObjectURL(r)}}function D8(s,e){if(!s)return null;let t=s.age-s.wait,n=s.duration??(s.hello?3.52:2.66);if(t<=0||t>=n)return null;let i=(o,a)=>li.smootherstep(t,o,a),r=(o,a,c,l)=>i(o,a)-i(c,l);return{eyes:r(.012,.16,n-.81,n-.53),smile:r(s.glance?.32:.56,s.glance?.91:1.34,n-(s.glance?.78:1.04),n-.2),blink:(s.repeat||s.glance?0:r(.045,.128,.156,.294))+r(n-.816,n-.727,n-.691,n-.55)}}function a2(s,e,t,n){let{meta:i,skin:r,array:o}=s,a=t.getObjectByName("Head"),c=t.getObjectByName("Neck"),l=new Le,u=new Le,h=new $e,f=new U,d=new U,_=new Le().fromArray(i.neck),g=new $e().setFromMatrix4(new Le().makeRotationX(-2*Math.PI/180).multiply(new Le().makeRotationX(Math.PI/2)).multiply(new Le().makeRotationY(79*Math.PI/180))),p=new $e,m=[new U,new U],x=new Float32Array(i.keys.length),w=new Float32Array(i.keys.length).fill(1/0),y=o(Float32Array,i.tracks),b=o(Float32Array,i.correction),S=i.fingers.map(ee=>{let F=t.getObjectByName(ee);return{bone:F,at:F.position.clone()}}),T=!1,E=null,v=0,M=-1,R=new Le,P=new U,L=new gt,k=new U;function H(){if(T)for(let{bone:ee,at:F}of S)ee.position.copy(F);T=!1}function N(ee){if(ee<624||ee>=704)return;T=!0;let F=Math.floor(ee),Q=ee-F;for(let Z=0;Z<S.length;Z++){let{bone:ae,at:ge}=S[Z];ge.copy(ae.position);let be=45*(F-624)+3*Z,Ve=D=>b[be+D]+Q*(b[be+D+45]-b[be+D]),Se=D=>Ve(D)-(Z%3?Ve(D-3):0);P.set(Se(0),Se(1),Se(2)).applyQuaternion(ae.parent.getWorldQuaternion(L).invert()),ae.position.add(P),ae.updateWorldMatrix(!1,!1)}}function V({array:ee,meta:F,skin:Q},Z,ae){let ge=new Cn,be=ae===0?0:ae<3?1:2,Ve=I=>{let A=ee(Int16Array,I),W=new Float32Array(A.length);for(let se=0;se<A.length;se++)W[se]=A[se]/32767;return W},Se=Ve(Z.n),D=Ve(Z.p);for(let I=0;I<D.length;I++)D[I]*=1.02;let ue=D.slice(),pe=Se.slice(),ie=(I,A,W=3,se=!1)=>{let ce=new ht(A,W,se);return ge.setAttribute(I,ce),ce},J=ie("position",ue).setUsage(Tr),me=ie("normal",pe).setUsage(Tr);ie("rest",D),ie("tint",ee(Uint8Array,Z.h),3,!0),ie("mask",Z.mask?ee(Uint8Array,Z.mask):new Uint8Array(D.length),3,!0),ie("uv",Z.uv?ee(Uint16Array,Z.uv):new Uint16Array(D.length/3*2),2,!0);let le=Z.ix.map(([I,A,W])=>new ht(vf(ee(Uint8Array,[I,A]),A/W,W,D.length>65535*3),1));for(let I of le){if(I.count%3||!I.count)throw Error("Invalid portrait topology");for(let A=0,W=I.array;A<W.length;A++)if(W[A]>=J.count)throw Error("Bad portrait index")}ge.setIndex(le[0]);let _e=Z.sh.map(([I,A,W,se,ce])=>({key:I,scale:A,ix:ee(Uint16Array,W),change:ee(Int16Array,se),delta:ee(Int8Array,ce)})),Ne=3*Z.active;function Ze(I){if(!(!I&&!_e.some(A=>Math.abs(w[A.key]-x[A.key])>1e-7))){ue.set(D.subarray(0,Ne)),pe.set(Se.subarray(0,Ne));for(let{key:A,scale:W,ix:se,change:ce,delta:re}of _e){let De=x[A];if(Math.abs(De)<1e-5)continue;let Me=W*De,Fe=De/63.5;for(let Ie=0,ve=0;Ie<se.length;Ie++){let Re=se[Ie]*3;for(let Ge=0;Ge<3;Ge++,ve++)ue[Re+Ge]+=Me*ce[ve],pe[Re+Ge]+=Fe*re[ve]}}for(let A of[J,me])A.clearUpdateRanges(),A.addUpdateRange(0,Ne),A.needsUpdate=!0}}return{g:ge,skin:Q,deform:Ze,tiers:le}}let O=i.parts.map((ee,F)=>{let Q=V(s,ee,F),Z=Q.g,ae=F===0?0:F<3?1:2,ge=new Bl({glslVersion:rc,vertexShader:r2,fragmentShader:o2,side:F?Nt:Gn,uniforms:{skin:{value:r},head:{value:l},neck:{value:u},basis:{value:h},eyeDir:{value:f},monitorLight:{value:d},kind:{value:ae},wide:{value:0},iris:{value:m[F===2||F===4?1:0]},switches:n.switches,climate:n.climate,hovered:{value:0}}}),be=new _t(Z,ge);return be.name="Madina 02 / "+ee.name,be.userData={hit:"I",performer:!0},be.frustumCulled=!1,be.raycast=()=>{},e.add(be),be.onBeforeRender=(Ve,Se,D)=>{if(F===0){P.setFromMatrixColumn(D.matrixWorld,2),f.copy(P).applyMatrix3(g).normalize();let ue=n.lcdA.value,pe=n.lcdB.value;d.set((ue.x+pe.x-.48)*.38+.01,(ue.y+pe.y-.46)*.38+.028,(ue.z+pe.z-.57)*.38+.053)}},{mesh:be,mat:ge,base:Q,active:Q,full:null}}),Y=!1,K=-1;function G(ee){let F=ee.meta.parts.map((Q,Z)=>V(ee,Q,Z));for(let Q=0;Q<F.length;Q++)O[Q].full=F[Q];Y=!0}function j(ee,F=!1,Q=!1){let Z=Q?0:ee?Y?F?3:4:2:1;if(Z!==K){E=ee,K=Z;for(let[ae,ge]of O.entries()){let be=Z>=3?ge.full:ge.base,Ve=ge.mesh.visible;ge.mesh.visible=!Q&&(ae<3||ee),ge.mat.uniforms.wide.value=+!ee,ge.mesh.geometry=be.g,ge.mat.uniforms.skin.value=be.skin,be.g.setIndex(be.tiers[+(Z===3)]),ge.mesh.visible&&(!Ve||ge.active!==be)&&M!==-1&&be.deform(!0),ge.active=be}}}function oe(ee,F,Q){v=Math.min(1440,Math.max(0,ee*1440)),N(v);let Z=Math.min(1439,Math.floor(v)),ae=v-Z,ge=Z*i.width,be=Se=>y[ge+Se]+(y[ge+Se+i.width]-y[ge+Se])*ae;for(let Se=0;Se<16;Se++)R.elements[Se]=be(Se);l.multiplyMatrices(a.matrixWorld,R),u.multiplyMatrices(c.matrixWorld,_),p.setFromMatrix4(l).multiplyScalar(470.3833/109.2),h.multiplyMatrices(g,p);for(let Se=0;Se<x.length;Se++)x[Se]=be(22+Se);let Ve=D8(F,v);for(let Se=0;Se<2;Se++){let D=16+3*Se,ue=m[Se].set(be(D),be(D+1),be(D+2));if(!Ve)continue;let pe=2+6*Se;x[pe]=Math.max(x[pe],Ve.blink),x[pe+1]*=1-x[pe];let ie=Ve.smile*(F.hello?.86:F.glance?.16:.34);x[pe+2]=Math.min(.96,x[pe+2]+ie*.61)*(1-x[pe]),x[pe+3]=Math.max(x[pe+3],ie),x[pe+4]=Math.max(x[pe+4],ie*.76),x[pe+5]+=Ve.eyes*(F.hello?.37:.15);let J=Se?.3137643:-.0900424,me=Se?-.1675472:-.1652677;if(F.hello){let le=F.yaw*Math.PI/180,_e=F.pitch*Math.PI/180;k.set(Math.sin(le)*Math.cos(_e),Math.sin(_e),Math.cos(le)*Math.cos(_e))}else k.fromArray(F.pos).multiplyScalar(1/270).sub(P.set(J,ue.y,me).applyMatrix4(l)).normalize();k.applyMatrix3(p.clone().transpose()),ue.x+=(J+li.clamp(.115*k.x,-.036,.036)-ue.x)*Ve.eyes,ue.z+=(me+li.clamp(.112*k.z,-.021,.021)-.0036*x[pe]-ue.z)*Ve.eyes}Ve&&(x[0]*=1-Ve.smile*.92);for(let Se of O)Se.mesh.visible&&Se.active.deform(M===-1);w.set(x),M=1}return{undo:H,pose:oe,detail:j,install:G,meshes:O.map(ee=>ee.mesh),check:()=>({frame:v,large:E,level:K,installed:Y,eyes:m.map(ee=>ee.toArray()),keys:[...x],head:l.toArray(),tris:K?O[0].mesh.geometry.index.count/3:0})}}function ac(s){if(s<=0||s>=1)return s<=0?0:1;let e=.28,t=s>.5?1-s:s,n=t/e,i=(t<e?e*n*n*n*(1-.5*n):t-.5*e)/(1-e);return s>.5?1-i:i}function l2(s,e,t,n,i){let r={...s},o={...s,...e},a=0,c=i;function l(u,h,f,d){if(u===0||u===1){Object.assign(d,u?o:r);return}let _=ac(u),g=y=>Math.min(h/y.w,f/y.h),p=g(r)*r.zoom,m=g(o)*o.zoom,x=Math.log(m/p),w=Math.abs(x)<1e-6?_:Math.expm1(-x*_)/Math.expm1(-x);for(let y of["x","y","z","yaw","a","w","h"]){let b=y==="x"||y==="y"||y==="z"?w:_;d[y]=r[y]+(o[y]-r[y])*b}d.zoom=p*Math.exp(x*_-n*16*_*_*(1-_)*(1-_))/g(d)}return{sample:l,resume:u=>{c=u},step(u,h,f,d){let _=Math.max(0,u-c);c=u;let g=ac(a),p=Math.min(.167,.108+Math.max(0,_-56)*3e-4),m=Math.min(1,a+_/(1e3*t));if(ac(m)-g>p){let x=a,w=m;for(let y=0;y<16;y++){let b=.5*(x+w);ac(b)-g>p?w=b:x=b}m=x}return a=m,1-ac(a)<1e-5&&(a=1),l(a,h,f,d),a}}}function k8(s){let e=s.geometry,{position:t,skinIndex:n,skinWeight:i}=e.attributes,r=e.morphAttributes.position||[];if(!n||!i||!e.index||r.length&&!e.morphTargetsRelative)return null;let o=new Map,a=[],c=new Uint32Array(t.count),l=new Float64Array(3),u=new Float64Array(3);for(let h=0;h<t.count;h++){let f=t.getX(h),d=t.getY(h),_=t.getZ(h),g=Math.floor(f*32)+Math.floor(d*32)*256+Math.floor(_*32)*65536,p=o.get(g);p||(p={id:a.length,bounds:[],bones:new Map},a.push(p),o.set(g,p)),c[h]=p.id,l[0]=u[0]=f,l[1]=u[1]=d,l[2]=u[2]=_;for(let x of r)for(let w=0;w<3;w++){let y=x.getComponent(h,w);l[w]-=Math.abs(y)*1.25,u[w]+=Math.abs(y)*1.25}let m=0;for(let x=0;x<4;x++){let w=i.getComponent(h,x);if(w<0)return null;if(!w)continue;m+=w;let y=n.getComponent(h,x),b=p.bones.get(y);b||(b=[y,1/0,1/0,1/0,-1/0,-1/0,-1/0],p.bones.set(y,b),p.bounds.push(b));for(let S=0;S<3;S++)b[S+1]=Math.min(b[S+1],l[S]),b[S+4]=Math.max(b[S+4],u[S])}if(Math.abs(m-1)>1e-5)return null}for(let h of a){h.bones=null;for(let f of h.bounds)for(let d=1;d<=3;d++){let _=.5*(f[d]+f[d+3]);f[d+3]-=_,f[d]=_}}return{cells:a,address:c,flags:new Uint8Array(a.length),indices:new WeakMap,generation:0,matrices:s.skeleton.bones.map(()=>new Le)}}function U8(s,e,t,n){let i=s[0]*e[1]+s[4]*e[2]+s[8]*e[3]+s[12],r=s[1]*e[1]+s[5]*e[2]+s[9]*e[3]+s[13],o=Math.abs(s[0])*e[4]+Math.abs(s[4])*e[5]+Math.abs(s[8])*e[6],a=Math.abs(s[1])*e[4]+Math.abs(s[5])*e[5]+Math.abs(s[9])*e[6];return(i-o>t?1:i+o<-t?2:0)|(r-a>n?4:r+a<-n?8:0)}function c2(s){let e=new WeakMap,t=[],n=new Le,i=new Le;function r(a,c,l){if(a.right-a.left>=5.8&&a.top-a.bottom>=5.3)return 0;i.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let u=1.0001+4/c,h=1.0001+4/l,f=0;for(let d of s){if(!d.visible||d.morphTargetInfluences?.some(P=>P<-1.25||P>1.25))continue;let _=d.geometry,g=_.index;e.has(d)||e.set(d,k8(d));let p=e.get(d);if(!p)continue;let{cells:m,flags:x,matrices:w,address:y,indices:b}=p,S=d.skeleton;n.multiplyMatrices(i,d.matrixWorld).multiply(d.bindMatrixInverse);for(let P=0;P<w.length;P++)w[P].multiplyMatrices(n,S.bones[P].matrixWorld).multiply(S.boneInverses[P]).multiply(d.bindMatrix);let T=!1,E=15,v=0;for(let P=0;P<m.length;P++){let L=15;for(let k of m[P].bounds)if(L&=U8(w[k[0]].elements,k,u,h),!L)break;x[P]!==L&&(x[P]=L,T=!0),E&=L,v|=L}if(T&&p.generation++,!v)continue;let M=0,R=g;if(!E){b.has(g)||b.set(g,{buffer:new ht(new g.array.constructor(g.count),1).setUsage(Tr),generation:-1});let P=b.get(g);if(R=P.buffer,P.generation!==p.generation){let L=g.array,k=R.array,H=L.length,N=0;for(let V=0;V<L.length;V+=3){let O=L[V],Y=L[V+1],K=L[V+2];x[y[O]]&x[y[Y]]&x[y[K]]||((k[M]!==O||k[M+1]!==Y||k[M+2]!==K)&&(M<H&&(H=M),k[M]=O,k[M+1]=Y,k[M+2]=K,N=M+3),M+=3)}if(P.count=M,P.generation=p.generation,N>H){for(let V of R.updateRanges)H=Math.min(H,V.start),N=Math.max(N,V.start+V.count);R.clearUpdateRanges(),R.addUpdateRange(H,N-H),R.needsUpdate=!0}}else M=P.count}M!==g.count&&(f+=(g.count-M)/3,t.push([_,g,_.drawRange.start,_.drawRange.count]),_.setIndex(R),_.setDrawRange(0,M))}return f}function o(){for(let[a,c,l,u]of t)a.setIndex(c),a.setDrawRange(l,u);t.length=0}return{apply:r,restore:o}}function u2({t:s,icon:e,enter:t,leave:n,audible:i}){let r=M=>document.getElementById(M),o=r("verticalPoster"),a=r("verticalSrc"),c=r("vertical"),l=r("verticalPlayer"),u=r("backToRoom"),h=r("verticalFail"),f=r("verticalPlay"),d=r("verticalRetry"),_=null,g=!1,p=0,m=()=>s("\u0412\u0438\u0434\u0435\u043E \u0434\u043B\u044F \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","Portrait film"),x=(Number(a.dataset.bytes)/1e6).toFixed(1),w=()=>s("\u041C\u0438\u043D\u0443\u0442\u0430 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","A minute in the studio");function y(){if(a.dataset.src)return a.dataset.src;if(_)return _;let M=a.textContent,R=[];for(let P=0;P<M.length;P+=65536){let L=M.slice(P,P+65536);R.push(Uint8Array.fromBase64?Uint8Array.fromBase64(L):Uint8Array.from(atob(L),k=>k.charCodeAt(0)))}return _=URL.createObjectURL(new Blob(R,{type:"video/mp4"})),a.textContent="",_}function b(){c.open&&(h.hidden=!1,f.hidden=!0,l.hidden=!0)}function S(){let M=++p;f.hidden=!0,o.hidden=!0,h.hidden=!0,l.hidden=!1;try{l.src=y(),l.play().catch(R=>{if(!(!c.open||p!==M)){if(R.name==="NotAllowedError"){l.controls=!0;return}R.name!=="AbortError"&&b()}})}catch{b()}}function T(M){if(c.open)return;g=M;let R=g||i();t(g),u.innerHTML=e("cross")+s("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Open studio"),r("verticalTitle").textContent=w(),r("verticalMessage").textContent=s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u043C.","The film could not be loaded."),d.textContent=s("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437","Try again"),l.setAttribute("aria-label",w()),l.muted=!R,f.innerHTML=e("play")+s("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C","Play with sound"),o.hidden=!g,g&&(o.src=a.dataset.poster),h.hidden=!0,f.hidden=!g,l.hidden=g,c.showModal(),g?f.focus():S()}l.onerror=b,d.onclick=f.onclick=S,u.onclick=()=>c.close();let E=()=>{p++,o.hidden=!0,l.pause(),l.removeAttribute("src"),l.load(),n(g)};c.addEventListener("close",E);let v=()=>{document.hidden&&c.open&&l.pause()};return document.addEventListener("visibilitychange",v),{dispose(){document.removeEventListener("visibilitychange",v),c.removeEventListener("close",E),l.onerror=d.onclick=f.onclick=u.onclick=null},get open(){return c.open},route:()=>T(!0),button(M){let R=document.createElement("button");return R.id="playVertical",R.innerHTML=e("phone")+"<span>"+m()+"</span><small>"+s("1 \u043C\u0438\u043D \xB7 "+x.replace(".",",")+" \u041C\u0411","1 min \xB7 "+x+" MB")+"</small>",R.onclick=P=>{P.stopPropagation(),M.close(),T(!1)},R}}}var h2={wide:[1670,768,255.54333,654.72],mark:[155,529,265,524],smile:[305,592,371,610],leap:[236,316,338,568],hills:[395,1075,358,363],desk:[638,451,316,536],nightfall:[1670,768,255.54333,654.72]};var Bi={labels:["birds","garden","town","rain","snow","cricket","glide","clock","score"],levels:[.82,.81,.27],scenes:[[.27945,.05625,.06825,0,0,0,.3016,.0408,.444222],[.04554,.2295,.2093,0,0,0,.3744,.051,.436563],[.067,.099,.188,0,0,.07,.32,.138,.587],[0,.05,.135,0,0,.164,.32,.138,.523],[0,0,.07189,0,.06889,.1185,.1664,.1734,.29716919999999997],[0,0,.065,.196,.042,0,.32,.138,.601],[0,0,.058,0,.194,0,.32,.138,.405]],keyFrames:[151,180,302,420,536,757,861,892,1037,1117,1288,1386],mouse:[[40,47],[89,110],[145,150],[207,235],[272,277],[307,341],[352,357],[384,389],[563,587],[747,785],[820,825],[931,971],[1006,1011],[1054,1082],[1191,1229],[1266,1271]]};function f2(s,e=()=>{}){let t,n=[],i=[0,1,0,0,0],r,o,a,c,l=[],u=[],h={},f,d=!1,_=!1,g=!1,p=!0,m=!1,x=Bi.levels.slice(),w=-1,y=0,b=Bi.scenes[2],S=0,T=-10,E=0,v=0,M=!1,R=!1,P=!1,L=[],k=null,H=0,N=[...Bi.labels,"key","guitar"],V=new Set,O=ie=>document.getElementById(ie),Y=(ie,J,me=.033)=>{Math.abs((ie.targetValue??-1)-J)<15e-5||(ie.targetValue=J,ie.gain.setTargetAtTime(J,r.currentTime,me))};function K(ie,J=0){let me=r.createGain();return me.gain.value=J,me.connect(ie),me}function G(){if(o){Y(o,g&&_&&!M&&!P?3.36:0,.024),n.forEach((ie,J)=>Y(ie,i[J],.115)),l.forEach((ie,J)=>Y(ie,x[J]*(J!==2||p?1:0),.046));for(let ie=0;ie<u.length;ie++){let J=b[ie];ie===6&&(J*=y),ie===8&&(J*=1-S*.28),ie<6&&(J*=1+S*.36),Y(u[ie],J,ie===6?.026:.086)}}}async function j(){let ie=O("samples").textContent.trim(),J=ie?JSON.parse(ie):null;async function me(Ne){let Ze;if(J){let A=J[Ne];Ze=Uint8Array.fromBase64?Uint8Array.fromBase64(A):Uint8Array.from(atob(A),W=>W.charCodeAt(0))}else{let A=await fetch("./assets/amber47/"+Ne+".mp3");if(!A.ok)throw Error("Missing audio "+Ne);Ze=new Uint8Array(await A.arrayBuffer())}let I=await r.decodeAudioData(Ze.buffer);if(!I.length||I.numberOfChannels<1)throw Error("Invalid recording "+Ne);return[Ne,I]}let le=[await me("score")],_e=N.filter(Ne=>Ne!=="score");for(let Ne=0;Ne<_e.length;Ne+=2){let Ze=await Promise.all(_e.slice(Ne,Ne+2).map(me));le.push(...Ze)}h=Object.fromEntries(le),u=Bi.labels.map((Ne,Ze)=>K(Ze<6?t:l[Ze<8?1:2])),oe(e()??0),O("samples").textContent="",_=!0}function oe(ie){for(let me of L)me.stop(),me.disconnect();let J=r.currentTime+.018;H=J-ie,L=Bi.labels.map((me,le)=>{let _e=r.createBufferSource();return _e.buffer=h[me],_e.loop=!0,_e.connect(u[le]),_e.start(J,ie%_e.buffer.duration),_e})}function ee(ie,J){if(P=J,ie!==null&&(w=T=-10),!!_){for(let me of V)me.stop();ie!==null?(k===null&&(k=Math.max(0,r.currentTime-H)),J||oe(ie)):k!==null&&(oe(k),k=null),G()}}function F(){let ie=window.AudioContext||window.webkitAudioContext,J=matchMedia("(max-width: 600px), (pointer:coarse)").matches||navigator.deviceMemory<=4;try{r=new ie(J?{sampleRate:24e3}:{})}catch{r=new ie}a=r.createDynamicsCompressor(),a.threshold.value=-5,a.knee.value=4,a.ratio.value=8,a.attack.value=.003,a.release.value=.15,c=r.createAnalyser(),c.fftSize=2048,a.connect(c),c.connect(r.destination),o=K(a),l=[K(o),K(o),K(o)],t=r.createGain(),n=[[60,7e3,null,0,0,-6],[73,4800,"peaking",3630,-2.5,-1.7],[81,4080,"peaking",3670,-3.7,-1],[70,5e3,"highshelf",2e3,-2,-.6],[112,3700,"lowshelf",350,-2,-2]].map(([le,_e,Ne,Ze,I,A],W)=>{let se=t;function ce(De,Me,Fe=0){let Ie=r.createBiquadFilter();Ie.type=De,Ie.frequency.value=Me,Ie.Q.value=De==="peaking"?W===1?1.4:1.2:-3.0103,Ie.gain.value=Fe,se.connect(Ie),se=Ie}ce("highpass",le),ce("lowpass",_e),Ne&&ce(Ne,Ze,I);let re=K(l[0],i[W]);return se.connect(K(re,Math.pow(10,A/20))),re})}let Q;function Z(){clearTimeout(Q),r&&(Q=setTimeout(()=>{(!g||M)&&r.suspend().catch(()=>{})},190))}async function ae(ie){if(g=ie,d=!1,clearTimeout(Q),!g){G(),Z(),s();return}try{r||F(),_&&e()!==void 0&&!P&&oe(e());let J=r.resume();f||(f=j().catch(me=>{throw f=null,me})),s(),await Promise.all([J,f]),G()}catch(J){d=!0,g=!1,Z(),console.warn("Sound unavailable",J.message)}s()}function ge(ie,J,me=0,le=1){if(!_||!g||M||P||!x[1])return;let _e=r.createBufferSource(),Ne=K(l[1],J);_e.buffer=h[ie],_e.playbackRate.value=le,_e.connect(Ne),V.add(_e),_e.onended=()=>{V.delete(_e),_e.disconnect(),Ne.disconnect()},_e.start(r.currentTime+me),ie==="key"?E++:v++}function be(ie,J,me){if(y=me?J*J:0,me&&w>=0&&ie>w&&ie-w<48){let le=_e=>_e>w&&_e<=ie;Bi.keyFrames.some(le)&&ge("key",.41);for(let[_e,Ne]of Bi.mouse)le(_e)&&ge("key",.285,0,1.66),le(Ne)&&ge("key",.202,le(_e)?.075:0,1.93)}w=ie,G()}function Ve(ie){let[J,me,le,_e,Ne,,,Ze]=ie,I=Math.min(1,Math.max(0,Ne-.94*J-me-.28*Ze-.14*_e)),A=Math.max(0,1-I-J-me-le-_e-Ze),W=[J,me,I,A,le,Ze,_e];i=[J+me+le,I,A,Ze,_e],b=Bi.labels.map((se,ce)=>W.reduce((re,De,Me)=>re+De*Bi.scenes[Me][ce],0)),G()}function Se(){let ie=0;if(c){let J=new Float32Array(c.fftSize);c.getFloatTimeDomainData(J);for(let me of J)ie=Math.max(ie,Math.abs(me))}return{...D(),weather:i.slice(),trackTime:r?r.currentTime-H:0,tracks:u.length,buffers:Object.keys(h).length,peak:ie,scene:b,glide:y,keys:E,plucks:v,hidden:M,clock:r?.currentTime||0,sampleRate:r?.sampleRate||0,context:r?.state||"off"}}function D(){return{on:g,ready:_,radio:p,levels:x.slice(),failed:d,busy:g&&!_}}async function ue(){!g||!x[2]?(p=!0,x[2]||(x[2]=Bi.levels[2]),await ae(!0)):(p=!p,G(),s())}function pe(){M=R||document.hidden,r&&(G(),M?Z():g&&(clearTimeout(Q),r.resume().catch(()=>{g=!1,s()})))}return document.addEventListener("visibilitychange",pe),{external:ie=>{R=ie,pe()},sample:Se,pose:be,status:D,switchAir:Ve,toggleRadio:ue,enable:ae,movie:ee,volume:(ie,J)=>{x[ie]=Math.min(1,Math.max(0,J)),ie===2&&(p=J>0),G(),s()},focus:ie=>{S=+ie,G()},guitar:(ie=-1)=>{if(!_||!g||M||!x[1]||r.currentTime-T<.055)return;T=r.currentTime,[82.4069,110,146.8324,195.9977,246.9417,329.6276].forEach((me,le)=>{(ie<0||ie===le)&&ge("guitar",ie<0?.124:.24,ie<0?.054*le:0,me/97.55)})},reset:()=>{x=Bi.levels.slice(),p=!0,G(),s()}}}var ci=[{name:"Morning",ru:"\u0423\u0442\u0440\u043E",en:"Morning",v:[1,0,0,0,.94,1,1,0,.51,.42,.45,.24,.17,.24]},{name:"Day",ru:"\u0414\u0435\u043D\u044C",en:"Day",v:[0,1,0,0,1,1,1,0,.37,.54,.57,.119,.23,.3]},{name:"Sunset",ru:"\u0417\u0430\u043A\u0430\u0442",en:"Sunset",v:[0,0,0,0,1,1,1,0,.243,.138,.182,.108,.058,.103]},{name:"Evening",ru:"\u0412\u0435\u0447\u0435\u0440",en:"Evening",v:[0,0,0,0,0,1,1,0,.131,.091,.205,.037,.038,.09]},{name:"Night",ru:"\u041D\u043E\u0447\u044C",en:"Night",v:[0,0,1,0,0,1,1,0,.061,.092,.199,.012,.019,.061]},{name:"Rain",ru:"\u0414\u043E\u0436\u0434\u044C",en:"Rain",v:[0,0,0,0,.28,1,1,1,.188,.273,.317,.049,.089,.13]},{name:"Snow",ru:"\u0421\u043D\u0435\u0433",en:"Snow",v:[0,0,0,1,.14,1,1,0,.31,.355,.5,.102,.126,.244]}];var B8=`
varying vec2 pane;
void main(){
 pane=position.xy;
 vec3 p=vec3(1074.884,391.,315.37)+vec3(pane.x*.70710678,pane.y,pane.x*.70710678);
 gl_Position=projectionMatrix*viewMatrix*vec4(p/270.,1.);
}`,z8=`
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
}`;function d2(s,e){let t=new Pt({vertexShader:B8,fragmentShader:z8+`
void main(){gl_FragColor=atmosphere();}`,uniforms:{seconds:s.clock,switches:s.switches,climate:s.climate},depthWrite:!1,transparent:!0,side:Nt,forceSinglePass:!0}),n=new _t(new ri(550,316),t);return n.name="Rain and snow behind the window",n.userData.airFX=!0,n.frustumCulled=!1,n.renderOrder=3,e.add(n),n}var p2=[[31,33,34,38],[138,140,141,145],[183,186,187,190],[284,286,287,291],[371,373,374,378],[416,418,419,424],[511,514,515,521],[615,616,617,619],[684,686,687,690],[717,718,719,722],[800,802,803,807],[893,896,897,901],[976,978,979,983],[1028,1030,1031,1035],[1106,1108,1109,1113],[1201,1204,1205,1210],[1283,1285,1286,1290],[1383,1386,1387,1392]];var Ar=(s,e,t)=>Math.max(e,Math.min(s,t));function m2(s,e,t){let n=Ar((s-e)/(t-e),0,1);return n*n*n*(n*(n*6-15)+10)}var ls=(s,e,t,n,i)=>m2(s,e,t)-m2(s,n,i),cc=Math.PI/180,lc=(s=0,e=0,t=0)=>new gt().setFromEuler(new Wn(-e*cc,s*cc,t*cc,"YXZ")),H8=[[53,63],[92,101],[122,135],[148,193],[233,244],[272,281],[299,308],[326,345],[359,367],[378,388],[413,566],[597,730],[766,776],[810,821],[839,847],[861,912],[953,966],[999,1009],[1031,1041],[1062,1073],[1088,1096],[1108,1160],[1192,1204],[1235,1248],[1274,1444]];function g2(s){for(let[e,t]of H8){let n=t-(t-e>30?3:2);if(s>n)continue;if(e===597&&s>599)return s<615?Math.min(s+3,615):Math.max(724,Math.min(s+2,726));let i={148:162,413:432,597:600,861:869,1108:1129,1274:1296}[e]??Math.round(.5*(e+t));return s<=i?i:Math.min(s+3,n)}return 1498}var G8=p2.map(([s,e,t,n])=>[s,n]);function W8(s){let e=g2(s);for(let[t,n]of G8)e>t-1&&e<n+1&&(e=g2(n+1));return e}var So=class{constructor(){this.visits=0,this.seek(0)}seek(e){this.frame=this.air=e,this.response=this.next=null,this.picked=-1,this.pluck=-1,this.mark=null}get active(){return!!(this.response||this.next||this.pluck>=0)}get state(){return{frame:this.frame,air:this.air,pluck:this.pluck,picked:this.picked,look:this.response,mark:this.mark}}tap(e,t,n=0,i=30){let r=t.slice();this.mark={id:e,pos:r,age:0},e==="E"&&(this.picked=-1,this.pluck=0);let o=["E","F","A","D"].includes(e);if(!o&&e!=="I"&&!/^0[1-9]$|^1[0-5]$/.test(e))return;let a={id:e,pos:r,yaw:n,pitch:i,age:0,start:this.frame,goal:W8(this.frame),hello:e==="I"};if(a.wait=Math.max(.1,Math.min(2.55,(a.goal-a.start)/24+.045)),a.glance=o,a.repeat=a.hello&&this.visits%2===1,a.duration=a.glance?2.16:a.hello?a.repeat?2.95:3.52:2.66,a.end=a.wait+a.duration,this.response){let c=this.response;if(c.id===e&&c.age<c.wait+.72)return;if(c.age<=c.wait)this.response=null,this.next=null;else{this.next=a;return}}a.hello&&this.visits++,this.response=a}leave(){this.next=null,this.response&&this.response.age<=this.response.wait&&(this.response=null)}step(e,t){this.mark&&(this.mark.age+=e)>.74&&(this.mark=null),this.pluck>=0&&(this.pluck+=e)>1.65&&(this.pluck=-1),(t||this.active)&&(this.air=(this.air+e*24)%1440);let n=this.response;if(!n){t&&(this.frame=(this.frame+e*24)%1440);return}n.age+=e;let i=Math.min(n.wait,.09),r=Math.min(n.age,n.wait),o=Math.max(0,r-n.wait+i),a=Math.min(1,(r-.5*o*o/i)/(n.wait-.5*i)),c=n.goal-n.start,l=Math.max(0,c-24*(n.wait-.5*i));if(this.frame=(n.start+c*a+(l>1e-6?l*(a*a*(3-2*a)-a):0))%1440,n.age>=n.end)if(this.response=null,this.next){let u=this.next;this.next=null,this.tap(u.id,u.pos,u.yaw,u.pitch)}else t&&(this.frame=(this.frame+24*(n.age-n.end))%1440)}},uc=["Spine","Chest","Neck","Head","Jaw","BrowL","BrowR","EyeL","EyeR",...["L","R"].flatMap(s=>["Clavicle","UpperArm","Forearm","Hand"].map(e=>e+s))],X8=new gt(0,Math.SQRT1_2,Math.SQRT1_2,0);function Rh(s){return[Math.atan2(s.x,s.z)/cc,Math.atan2(s.y,Math.hypot(s.x,s.z))/cc]}function Od(s,e,t,n=e){s.p.sub(e).applyQuaternion(t).add(n),s.q.premultiply(t)}function _2(s,e,t){s.q.premultiply(new gt().setFromUnitVectors(e.normalize(),t.normalize()))}function q8(s,e,t,n){let i=s["Clavicle"+e],r=s["UpperArm"+e],o=s["Forearm"+e],a=s["Hand"+e],c=r.p.clone(),l=o.p.clone(),u=l.clone().sub(c),h=a.p.clone().sub(l),f=u.length(),d=h.length();Od(i,n,t),Od(r,n,t),r.q.copy(s["orig"+e]);let _=a.p.clone().sub(r.p),g=_.length();_.normalize();let p=(f*f-d*d+g*g)/(2*g),m=Math.sqrt(Math.max(0,f*f-p*p)),x=l.clone().sub(r.p);x.addScaledVector(_,-x.dot(_)).normalize(),o.p.copy(r.p).addScaledVector(_,p).addScaledVector(x,m),_2(r,u,o.p.clone().sub(r.p)),_2(o,h,a.p.clone().sub(o.p))}function v2(s,e,t,n){if(!n)return;let i=n.age-n.wait,r=n.hello,o=n.duration??(r?3.52:2.66);if(i<=0||i>=o)return;let a=n.glance,c=n.repeat,l=ls(i,.012,.16,o-.81,o-.53),u=ls(i,a?.13:.105,a?.77:.95,o-.66,o-.035),h=ls(i,.215,a?.9:1.13,o-.63,o),f=ls(i,a?.32:.56,a?.91:1.34,o-(a?.78:1.04),o-.2),d=r?ls(i,c?1.02:1.38,c?1.29:1.73,c?1.36:1.81,c?1.78:2.25):0,_=Math.sin(i*2.15+.6),g=s.Head,p=s.Neck,m=s.Chest,x=g.q.clone(),w=new U(...n.pos),[y,b]=r?[n.yaw,n.pitch]:Rh(w.clone().sub(g.p).add(new U(0,-29,0))),[S,T]=Rh(new U(0,0,1).applyQuaternion(x)),E=n.id==="01"||n.id==="02",v=Ar(y,E?-157:-118,82),M=Ar(b,-42,32),R=a?.55:1,P=S+Ar((Ar(v-(r?3.2:Math.sign(v-S)*7),E?-130:-108,65)-S)*R,-60,115),L=T+(M-T-(r?5.3:Math.sign(M-T)*4))*R-(r?c?3.5:5.1:2.3)*d,k=Ar((P-S)*.32+Math.max(0,P)*.26,-14,a?24:48);s.Spine.q.premultiply(lc(k*.42*h));let N=lc(k*h,h*((r?2.6:1.15)+.43*_),h*(c?-.85:1.16)),V=m.p.clone(),O=p.p.clone(),Y=g.p.clone();m.q.premultiply(N);for(let ae of["L","R"])s["orig"+ae]=s["UpperArm"+ae].q.clone(),q8(s,ae,N,V);p.p.sub(V).applyQuaternion(N).add(V);let K=r?c?-3.2:4.15:-1.55,G=ls(i,.44,1.18,o-.52,o-.03),j=lc((P-S)*.63*u,(L-T)*.46*u,G*K*.35);p.q.premultiply(j),g.p.sub(O).applyQuaternion(j).add(p.p),g.q.slerp(lc(P+.69*_,L+.55*Math.sin(i*2.7),K*G-(c?-1:1)*1.9*d),u);let oe=g.q.clone().multiply(x.clone().invert());for(let ae of["Jaw","BrowL","BrowR","EyeL","EyeR"])Od(s[ae],Y,oe,g.p);let[ee,F]=Rh(new U(0,0,1).applyQuaternion(g.q));for(let ae of[1,-1]){let ge=s[ae>0?"EyeL":"EyeR"],[be,Ve]=r?[y,M]:Rh(w.clone().sub(ge.p)),Se=ls(i,1.02,1.1,1.42,1.53),D=Ar(be-ee,E?-21:-15,15)+ae*(E?0:r?4.3:5.15)+(c?-.87:.82)*Se,ue=Ar(Ve-F,-8,8)+.22*Math.sin(6.7*i);ge.q.slerp(g.q.clone().multiply(lc(D,ue)).multiply(X8),l),s[ae>0?"BrowL":"BrowR"].p.add(new U(0,(1.27+.32*ae)*ls(i,.17,.69,1.01,1.83),0).applyQuaternion(g.q))}let Q=(c||a?0:ls(i,.045,.128,.156,.294))+ls(i,o-.816,o-.727,o-.691,o-.55),Z=ls(i,.02,.42,o-.54,o-.056);for(let ae=0;ae<2;ae++){let ge=(.078+.093*f+(ae?.012:0))*Z,be=ge+(1-ge)*Q,Ve=Math.max(Z,Q);t[ae*2]+=(Math.min(2*be,2-2*be)-t[ae*2])*Ve,t[ae*2+1]+=(Math.max(0,2*be-1)-t[ae*2+1])*Ve,e[ae]+=((r?c?ae?.72:.87:ae?.87:.99:a?.19:.36)-e[ae])*f}e[4]+=(.27*Math.sin(6*i)+.18*Math.sin(i*3))*u,e[5]=.5+.5*Math.sin(i*3.7)*h+(e[5]-.5)*(1-h)}var ui=60,Bd=[[0,"wide",30,0,1650,1480,768,255.54333,654.72,1,1.065,"\u0417\u0430\u043A\u0430\u0442","Sunset"],[8,"mark",25,-34,238,151,523,266,541,1,1.092,"\u041F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0437\u044B","Adjusting a pose"],[16,"smile",14,-21,490,306,550,353,610,1,1.095,"\u0412\u0437\u0433\u043B\u044F\u0434","A glance"],[30,"leap",14,54,306,191,316,338,568,1,1.05,"\u041F\u0440\u044B\u0436\u043E\u043A \u043B\u0438\u0441\u044B","Fox leap"],[37,"hills",14,-29,736,460,1057,398,326,1,1.088,"\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","The window"],[46.5,"desk",27,23,735,460,443,323,552,1,1.036,"\u0417\u0430 \u0440\u0430\u0431\u043E\u0442\u043E\u0439","At work"],[54.5,"nightfall",30,0,1650,1480,768,255.54333,654.72,1.052,1,"\u0412\u0435\u0447\u0435\u0440","Evening"]],y2=s=>{let e=Math.min(1,Math.max(0,s));return e*e*e*(10+e*(6*e-15))};function zd(s,e=!1){let t=Bd.findLastIndex(y=>y[0]<=s),[n,i,r,o,a,c,l,u,h,f,d,_,g]=Bd[t],p=Bd[t+1]?.[0]??ui,m=y2((s-n)/(p-n)),x=e?1:f+(d-f)*m,w=u-62/.96;return{index:t,key:i,ru:_,en:g,zoom:x,weight:y2((s-33.5)/11.5),pan:!e&&m>0&&m<1,camera:{x:l,y:512-w*.96+h*.28,z:w*.28+h*.96,w:a,h:c,a:r,yaw:o,zoom:x}}}function x2(){let s=new So,e=[];for(let t=0;t<=ui*24;t++)t&&s.step(1/24,!0),t===411&&s.tap("I",[598,354,622],-21,14),e.push({frame:s.frame,air:s.air,pluck:s.pluck,picked:s.picked,response:s.response?{...s.response}:null});return t=>{let n=Math.max(0,Math.min(ui,t))*24,i=Math.floor(n),r=e[i],o=new So;return Object.assign(o,r),r.response&&(o.response={...r.response}),n!==i&&o.step((n-i)/24,!0),o}}var b2=[20,32,38,43,63,68,94],M2=`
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
}`,hc=`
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
`,w2=`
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
}`,S2=`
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
}`;function T2(s,e){let t=[];for(let o=0;o<166;o++)for(let[a,c]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.push(a,c,o);let n=new Cn;n.setAttribute("position",new Hn(t,3));let i=new Pt({vertexShader:w2,fragmentShader:S2+`
void main(){gl_FragColor=mist(switches.x);}`,uniforms:{seconds:s.clock,switches:s.switches,teacup:{value:1}},transparent:!0,depthWrite:!1,side:Nt,forceSinglePass:!0}),r=new _t(n,i);return r.name="Dust in the light and tea steam",r.userData.airFX=!0,r.frustumCulled=!1,r.renderOrder=10,e.add(r),r}function A2(s,e,t,n,i,r,o,a){let c=i.filter(g=>g.material?.uniforms?.tablet?.value===1),l=new En(r,o,{samples:4,depthTexture:new qs(r,o,Fi)}),u=new En(r,o),h=new _t(new ri(2,2),new Pt({uniforms:{z:{value:l.depthTexture}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform highp sampler2D z; void main(){float v=texelFetch(z,ivec2(gl_FragCoord.xy),0).r;uint n=uint(v*16777215.);gl_FragColor=vec4(float(n&255u),float((n>>8)&255u),float((n>>16)&255u),255.)/255.;}"}));h.frustumCulled=!1;let f=new Uint8Array(r*o*4),d=g=>{s.readRenderTargetPixels(g,0,0,r,o,f);let p="";for(let m=0;m<f.length;m+=32768)p+=String.fromCharCode(...f.subarray(m,m+32768));return btoa(p)},_=[];e.traverse(g=>{g.visible&&(g.userData.airFX||[20,32,38,43,63,68,93,94].includes(g.material?.uniforms?.part?.value))&&_.push(g)});for(let g of _)g.visible=!1;c[0].material.uniforms.baking.value=1,n.hero.visible=!1;for(let g of c)g.material.uniforms.tablet.value=-1;e.background=new He(a?2103343:4400952);try{return s.setRenderTarget(l),s.render(e,t),s.setRenderTarget(u),s.render(h,t),s.setRenderTarget(null),{w:r,h:o,color:d(l),depth:a?"":d(u),view:t.matrixWorldInverse.toArray(),projection:t.projectionMatrix.toArray(),display:c[0].matrixWorld.clone().invert().toArray(),switches:c[0].material.uniforms.switches.value.toArray()}}finally{s.setRenderTarget(null),c[0].material.uniforms.baking.value=0,e.background=null,n.hero.visible=!0;for(let g of _)g.visible=!0;for(let g of c)g.material.uniforms.tablet.value=1;l.dispose(),u.dispose(),h.geometry.dispose(),h.material.dispose()}}function E2(s){let e=new Le,t=new WeakMap,n=[];function i(o,a,c){let l=0;for(let u of s){let h=u.geometry,f=h.index;if(!u.visible||f.count<1500)continue;let d=t.get(h),_=h.attributes.position;if(!d){let T=Math.max(f.count,u.userData.ranges.reduce((v,M)=>v+M[1],0));d={dst:new ht(new Uint16Array(T),1).setUsage(Tr),x:new Float32Array(_.count),y:new Float32Array(_.count)},t.set(h,d)}let{dst:g,x:p,y:m}=d,x=f.array,w=g.array,y=_.array,b=e.multiplyMatrices(o,u.matrixWorld).elements;for(let T=0,E=0;T<_.count;T++,E+=3){let v=y[E],M=y[E+1],R=y[E+2];p[T]=(b[0]*v+b[4]*M+b[8]*R+b[12])*a,m[T]=(b[1]*v+b[5]*M+b[9]*R+b[13])*c}let S=0;for(let T=0;T<x.length;T+=3){let E=x[T],v=x[T+1],M=x[T+2],R=p[E],P=m[E],L=p[v],k=m[v],H=p[M],N=m[M];Math.min(R,L,H)>a+2||Math.max(R,L,H)<-a-2||Math.min(P,k,N)>c+2||Math.max(P,k,N)<-c-2||(w[S++]=E,w[S++]=v,w[S++]=M)}S!==f.count&&(l+=(f.count-S)/3,g.clearUpdateRanges(),S&&g.addUpdateRange(0,S),g.needsUpdate=!0,n.push([h,f]),h.setIndex(g),h.setDrawRange(0,S))}return l}function r(){for(let[o,a]of n)o.setIndex(a),o.setDrawRange(0,1/0);n.length=0}return{apply:i,restore:r}}function R2(s,e,t=!1,n=()=>0,i=()=>!1,r=()=>!1){let o=[],a=0,c=!1,l=0,u=0,h=!1,f=!1,d=0,_=!1,g=0,p=0,m=0,x=0,w=!1,y=0,b=0,S=0,T=0,E=0,v=!1,M=0,R=!1,P=0,L=!1,k=()=>performance.now();function H(){!a&&!document.hidden&&!f&&(c||o.length)&&(a=requestAnimationFrame(Y))}function N(){c&&l++,c=!0,H()}function V(){_=!1,g=p=m=x=0,y=T=E=b=0,v=w=R=L=!1,M=P=0}function O(){for(let G of o)s.deleteSync(G.sync);o.length=0,V()}function Y(){if(a=0,document.hidden||f)return;for(;o.length;){let j=o[0],oe=s.clientWaitSync(j.sync,0,0);if(oe===s.TIMEOUT_EXPIRED)break;if(oe===s.WAIT_FAILED){h=!0,O(),c=!0;break}s.deleteSync(j.sync),o.shift();let ee=k(),F=ee-j.end;if(j.done?.(ee),j.visible&&j.reused){let Q=ee-j.begin,Z=r();m=Z&&Q>48?m+1:0,x=Z&&Q>88?x+1:0,g=Q>155?g+1:0,p=ee-j.begin<56?p+1:0,(g>=2||x>=4)&&(_=!0),p>=32&&(_=!1),M=ee-j.begin>85?M+1:0,(M>=2||m>=4)&&(R=!0,P=0),P=R&&ee-j.begin<25?P+1:0,P>=45&&(P=0,R=!1,L=!0)}if(j.visible&&!j.reused){let Q=ee-j.begin;Q>80&&(w=!0),Q<42&&(w=!1),y=Q<21?y+1:0,b=ee,T=Q<27?T+1:0,E=Q>44?E+1:0,T>=8&&(v=!0,R=!1),E>=2&&(v=!1)}}let G=t&&o.length===1&&y>=8&&k()-b<50&&o[0].visible&&!o[0].reused&&o[0].epoch===n()&&k()-o[0].begin<19;if(c&&!i()&&(!o.length||G)){G&&(y=0,S++),c=!1;let j=k(),oe=n(),ee=e({id:++d,begin:j,combined:l,blocked:u,depth:o.length+1,high:v,costly:w,slow:R,severe:_,admitted:S,recovered:L});if(L=!1,l=u=0,!h){let F=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);F?(s.flush(),o.push({...ee,begin:j,epoch:oe,sync:F,end:k(),visible:!0})):h=!0}}else c&&u++;H()}function K(){V(),a&&cancelAnimationFrame(a),a=0;for(let G of o)G.visible=!1}return document.addEventListener("visibilitychange",()=>document.hidden?K():N()),s.canvas.addEventListener("webglcontextlost",()=>{f=!0,K(),o.length=0}),s.canvas.addEventListener("webglcontextrestored",()=>{f=h=!1,V(),N()}),{request:N,info:()=>({busy:!!(c||o.length),severe:_,limit:t?2:1,adaptive:t,admitted:S,costly:w,depth:o.length,seq:d,high:v,failed:h,blocked:u,combined:l})}}var C2=[[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,343,198,215,286],[315,280,341,198,215,286],[315,279,340,198,216,286],[315,278,339,198,216,286],[315,278,339,198,216,286],[314,278,339,198,216,286],[314,277,338,198,216,287],[314,276,337,198,216,286],[314,276,337,198,216,287],[315,277,337,198,216,286],[316,277,338,198,216,286],[317,278,339,198,216,286],[317,279,340,198,216,286],[318,279,340,198,216,286],[318,279,340,198,216,286],[317,278,339,198,215,287],[317,278,339,198,215,287],[318,278,339,198,215,287],[318,278,339,198,215,286],[318,279,340,198,215,286],[318,279,340,198,216,286],[318,280,341,198,216,286],[318,280,342,198,216,286],[318,280,342,198,216,286],[317,280,342,198,216,287],[317,280,342,198,216,286],[317,279,342,198,216,286],[317,279,341,198,216,286],[316,279,341,198,216,287],[315,278,340,199,216,287],[312,279,340,199,216,287],[311,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,217,288],[310,280,340,200,217,288],[310,280,340,200,217,288],[310,280,341,200,217,288],[311,281,341,200,217,288],[311,281,342,200,216,287],[311,281,342,200,216,287],[311,281,342,200,216,287],[312,282,343,200,216,287],[312,282,343,200,216,287],[312,282,343,200,216,287],[312,282,343,199,216,287],[312,282,343,199,216,287],[312,282,343,200,216,287],[313,282,343,200,216,287],[313,282,344,200,216,287],[313,282,344,200,216,287],[313,282,344,199,216,287],[313,283,344,199,216,287],[313,283,344,199,216,287],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,345,200,216,286],[312,283,345,200,216,286],[312,283,345,200,216,286],[312,283,344,200,216,287],[312,283,344,200,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,200,216,287],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,287],[312,283,344,200,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,345,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,345,199,216,287],[312,283,344,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,282,344,199,216,287],[311,282,343,199,216,287],[311,281,343,199,216,287],[311,281,343,199,216,287],[311,281,343,199,216,287],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,283,344,200,216,286],[312,283,345,200,216,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,216,286],[314,283,345,200,216,286],[314,283,345,200,216,286],[314,283,344,200,217,286],[314,283,344,200,217,287],[314,283,344,200,217,287],[314,283,343,200,217,287],[314,283,343,200,217,287],[314,283,343,200,217,287],[314,283,343,200,217,287],[314,282,343,200,216,287],[314,282,343,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,200,216,287],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[314,281,342,199,216,287],[315,279,340,199,216,287],[316,278,339,199,217,287],[316,278,339,199,217,287],[316,278,340,199,217,287],[316,278,340,199,217,288],[316,278,340,199,217,288],[315,278,340,199,217,287],[315,278,340,199,217,287],[315,278,339,199,217,287],[315,277,339,199,217,287],[315,278,339,199,217,287],[315,277,339,199,217,287],[315,277,339,199,217,287],[315,277,339,199,217,287],[316,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,288],[317,278,339,199,217,287],[317,278,339,199,217,287],[316,277,339,199,216,287],[317,277,339,199,216,287],[317,278,339,199,216,287],[317,278,339,198,216,287],[317,278,340,199,216,287],[317,279,341,199,217,287],[317,279,342,199,217,287],[317,279,342,199,217,287],[316,279,342,199,217,288],[316,279,342,199,217,287],[316,279,342,199,217,287],[316,279,341,199,217,287],[316,278,341,199,217,287],[315,278,340,199,217,287],[315,278,339,199,217,287],[315,277,339,199,217,287],[316,277,339,199,217,287],[316,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,288],[316,277,339,199,217,287],[317,277,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,216,287],[317,278,340,199,217,287],[317,279,341,199,217,287],[317,279,342,199,217,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,279,342,198,216,287],[316,279,341,198,216,287],[316,279,341,198,216,287],[316,278,340,198,216,287],[316,278,339,198,216,287],[316,278,339,198,216,287],[317,278,339,198,216,287],[317,279,339,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[318,278,339,198,216,286],[318,279,340,198,216,286],[318,279,340,198,216,287],[318,279,341,198,216,287],[318,280,342,198,216,287],[317,280,342,198,216,287],[317,280,343,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,279,342,198,216,287],[316,279,341,198,216,287],[316,279,341,198,216,287],[316,278,340,198,216,287],[316,278,339,198,216,287],[316,278,339,198,216,287],[317,278,339,198,216,287],[317,279,339,198,216,287],[318,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[318,278,339,198,216,286],[318,279,340,198,216,286],[318,279,340,198,216,287],[318,280,341,198,216,287],[318,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,279,342,198,216,287],[317,279,342,198,216,287],[316,279,341,198,216,287],[316,279,341,198,216,287],[316,278,340,198,216,287],[316,278,339,198,216,287],[316,278,339,198,216,287],[317,278,339,198,216,287],[317,279,339,198,216,287],[317,279,339,198,216,287],[317,279,339,198,216,287],[317,278,339,198,216,287],[316,278,339,198,216,287],[313,279,339,198,216,287],[312,280,339,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,340,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,340,199,216,287],[311,280,340,199,216,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[311,281,342,199,216,287],[311,281,342,199,216,287],[311,282,342,199,216,287],[311,282,342,199,216,287],[311,282,342,199,216,287],[311,282,342,199,216,287],[312,282,342,199,216,287],[312,282,342,199,216,287],[312,282,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,215,287],[312,281,341,199,215,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,215,287],[312,281,342,198,215,287],[312,281,342,198,215,287],[312,282,342,199,216,287],[311,282,343,199,216,287],[311,282,343,199,216,287],[311,282,343,199,216,287],[311,282,344,199,216,287],[310,282,344,199,216,287],[310,282,344,199,216,287],[309,282,345,199,216,287],[308,282,345,199,216,287],[308,282,345,199,216,287],[308,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,215,287],[307,281,345,199,215,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[305,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,215,286],[307,282,345,200,214,286],[307,281,345,201,213,285],[307,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[306,281,343,201,213,285],[306,280,343,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[307,281,343,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,201,213,285],[307,281,345,201,213,285],[307,281,345,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,280,344,201,214,286],[308,278,342,201,214,286],[310,277,341,201,214,286],[310,276,339,201,214,286],[310,275,339,201,214,286],[309,275,339,201,214,286],[309,275,338,201,214,286],[309,275,338,201,214,286],[309,275,338,201,214,286],[310,275,338,201,214,286],[311,276,338,201,214,286],[311,276,339,201,214,286],[311,277,340,201,214,286],[311,277,340,201,214,286],[311,276,339,201,214,286],[311,276,339,201,214,286],[311,276,339,201,214,286],[312,276,339,201,214,286],[312,276,339,201,214,286],[312,276,340,201,214,286],[313,277,340,201,214,286],[313,277,341,201,214,286],[312,277,341,201,214,286],[312,277,342,201,214,286],[311,277,342,201,214,286],[311,277,342,201,214,286],[311,277,342,201,214,286],[311,277,341,201,214,286],[311,277,341,201,214,286],[310,276,340,201,214,286],[310,276,340,201,214,286],[309,276,340,201,214,286],[307,277,340,202,214,286],[306,278,340,202,214,286],[306,278,341,202,214,286],[306,278,341,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,341,202,215,286],[306,279,341,201,216,287],[306,279,342,200,217,287],[306,279,342,200,217,288],[306,279,342,200,217,288],[306,279,342,200,217,288],[306,279,342,200,217,287],[306,279,342,200,217,287],[306,279,342,200,216,287],[306,279,342,200,217,287],[306,279,342,200,217,287],[306,279,342,200,217,288],[306,280,342,200,217,288],[306,280,343,200,217,287],[307,280,343,200,217,287],[307,280,343,200,216,287],[307,280,343,199,216,287],[307,280,343,199,216,287],[307,280,343,199,216,287],[307,280,343,199,216,287],[307,280,343,200,217,287],[307,281,344,200,217,287],[308,281,344,199,217,287],[308,281,344,199,217,287],[308,281,344,199,217,287],[308,281,344,199,217,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,200,216,287],[307,281,344,200,216,287],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,287],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[308,281,344,199,216,287],[308,281,345,199,216,287],[308,281,345,198,215,287],[308,281,345,198,215,287],[308,281,345,198,215,287],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,287],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,281,344,198,215,286],[307,281,344,198,215,286],[307,281,344,198,215,286],[307,281,345,198,215,286],[307,281,345,198,215,286],[307,281,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,281,344,198,215,286],[307,281,343,198,215,286],[307,281,343,198,215,286],[307,281,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,281,343,198,215,287],[308,281,344,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,345,198,215,286],[309,282,345,198,215,286],[309,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,345,198,215,286],[309,281,344,198,215,286],[310,279,342,198,216,286],[311,277,341,198,216,287],[311,276,340,198,216,287],[311,276,339,198,216,286],[311,276,339,198,216,287],[310,276,339,198,216,287],[310,276,338,198,216,287],[310,276,338,198,216,287],[311,276,339,198,216,287],[312,277,339,198,216,287],[312,277,340,198,216,287],[312,278,340,198,216,287],[312,277,340,198,216,286],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,215,287],[313,277,340,198,215,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[314,278,341,198,216,286],[314,278,341,198,216,287],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,277,341,198,216,287],[312,277,341,198,216,286],[311,277,341,198,216,286],[311,277,341,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[312,277,340,198,216,287],[312,277,341,198,216,287],[313,278,341,198,216,287],[313,278,341,198,216,287],[312,278,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,215,287],[312,277,340,198,215,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[314,278,341,198,216,286],[314,278,342,198,216,287],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,277,341,198,216,287],[312,277,341,198,216,286],[311,277,340,198,216,286],[311,277,340,198,216,287],[311,276,340,198,216,287],[311,276,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[313,278,341,198,216,287],[312,278,340,198,216,287],[312,277,340,198,216,286],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,215,287],[313,277,340,198,216,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[314,278,341,198,216,286],[313,278,341,198,216,287],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[310,280,343,198,216,287],[309,281,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,198,216,287],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[310,278,342,198,216,286],[311,277,340,198,216,287],[311,276,340,198,216,286],[311,276,339,198,216,286],[310,276,339,198,216,286],[310,276,339,198,216,287],[309,275,338,198,216,287],[310,275,338,198,216,287],[310,276,338,198,216,287],[311,276,339,198,216,286],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[311,277,340,198,216,287],[311,276,340,198,215,287],[312,277,340,198,216,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[313,277,341,198,216,286],[313,278,341,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[311,277,341,198,216,287],[311,277,341,198,216,286],[311,277,341,198,216,286],[311,277,341,198,216,287],[310,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[312,278,341,198,216,286],[312,278,341,198,216,287],[312,278,341,198,216,287],[312,277,340,198,216,286],[312,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,215,287],[312,277,340,198,215,286],[313,277,340,198,215,286],[313,277,340,198,215,286],[313,278,341,198,216,286],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[311,277,342,198,216,287],[311,277,341,198,216,286],[311,277,341,198,216,286],[311,277,341,198,216,286],[310,277,340,198,216,287],[310,276,340,198,216,287],[310,276,340,198,216,287],[311,277,340,198,216,287],[312,277,340,198,216,286],[312,277,341,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[311,276,340,198,215,287],[312,277,340,198,215,287],[312,277,340,198,215,286],[313,277,340,198,215,286],[313,277,341,198,216,286],[313,278,341,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[311,277,341,198,216,287],[311,277,341,198,216,286],[311,277,341,198,216,286],[310,277,341,198,216,287],[310,276,340,198,216,287],[310,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,286],[312,277,341,198,216,287],[312,277,341,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[311,276,340,198,215,287],[312,277,340,198,216,286],[312,277,340,198,215,286],[313,277,340,198,215,286],[313,277,341,198,216,286],[313,278,341,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[308,279,342,198,216,287],[307,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[307,280,343,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[308,281,344,199,216,286],[308,281,344,199,215,286],[308,281,344,199,215,286],[309,281,344,199,215,286],[309,281,344,199,215,286],[309,281,344,199,215,286],[309,282,344,199,215,286],[309,282,344,199,215,286],[310,282,344,199,215,286],[310,282,344,199,215,286],[310,282,344,198,215,286],[310,282,344,198,215,286],[310,282,344,198,215,286],[311,282,344,198,215,286],[311,282,344,198,215,286],[311,282,344,198,215,286],[311,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286]];var{sin:hi,cos:cs,PI:fc,max:Ch,min:j8,abs:Z8,sqrt:P2}=Math,I2=2*fc,Ph=(s,e,t)=>s.map((n,i)=>n+(e[i]-n)*t),Ih=(s,e)=>s.map((t,n)=>t+e[n]),Lh=[1,4,7,10,13,16,19,22,25];function To(s,e,t,n){let r=e===0?[.27,.05,.22,.71,t,.72,.3,.095,.27]:e===1?[.45,.64,.52,.24,n,.38,.72,.64,.45]:[.34,.42,.7,.6,.34,.18,.36,.53,.34],o=((s-1)%24+24)%24/3,a=Math.floor(o),c=o-a,l=h=>r[(h+8)%8],u=h=>(l(h+1)-l(h))*(l(h)-l(h-1))>0?(l(h+1)-l(h-1))*.5:0;return l(a)+(l(a+1)-l(a))*c*c*(3-2*c)+c*(1-c)*((1-c)*u(a)-c*u(a+1))}function L2(s=13,e=.89,t=.21,n=0){let i=[],r=[],o=[],a={},c=[],l="";function u(G,j,oe,ee){r.push([G,j,oe]),o.push(ee),c.push(l)}let h=16218674,f=16750913,d=16773073,_=11814436,g=4663354,p=2365747,m=8861736;function x(G,j,oe=10){let ee=i.length;for(let F=0;F<G.length;F++){let[Q,Z,ae,ge,be]=G[F],Ve=G[Ch(0,F-1)],Se=G[j8(G.length-1,F+1)],D=Se[0]-Ve[0],ue=Se[1]-Ve[1],pe=Math.hypot(D,ue)||1;for(let ie=0;ie<oe;ie++){let J=ie*I2/oe,me=cs(J)*ge;if(i.push([Q-me*ue/pe,Z+me*D/pe,ae+be*hi(J)]),F>0){let le=ee+oe*(F-1)+ie,_e=ee+oe*(F-1)+(ie+1)%oe,Ne=typeof j=="number"?j:j(F-1,cs(J+fc/oe),hi(J+fc/oe));u(le,_e,_e+oe,Ne),u(le,_e+oe,le+oe,Ne)}}}for(let[F,Q]of[[ee,0],[ee+oe*(G.length-1),G.length-2]])for(let Z=1;Z<oe-1;Z++)u(F,F+Z,F+Z+1,typeof j=="number"?j:j(Q,0,0))}function w(G,j,oe,ee,F,Q=10){x([-.99,-.75,-.38,0,.38,.75,.99].map(Z=>[G[0]+Z*j,G[1],G[2],P2(1-Z*Z)*oe,P2(1-Z*Z)*ee]),F,Q)}let y=G=>To(s,G,e,t),b=y(0),S=y(1),T=y(2),E=I2*(s-1)/24,v=42+b*40,M=(T-.43)*.67,R=(G,j,oe=0)=>[G*cs(M)-j*hi(M),v+G*hi(M)+j*cs(M),oe],P=(G,j,oe,ee)=>[...R(G,j),oe,ee],L=R(-24,0),k=R(23,1);a.root=R(0,0),a.hip=L,a.chest=k,l="Spine",x([P(-45,2,2,3),P(-40,1,11,11),P(-29,.2,16,15),P(-14,-.4,15,13),P(5,1,14,12),P(23,2,19,16),P(34,5,16,13),P(40,8,7,5)],(G,j)=>j<-.65?d:j>.54?f:h,12),l="Brush";let H=[];for(let G=0;G<=12;G++){let j=G/12,oe=To(s-j*4.4,1,e,t),ee=[L[0]-10-92*j,L[1]+4+(oe-.39)*j*55+14*hi(j*fc)+8*j*hi(fc*2*j-E+.5)+13*j*j,6*j*cs(E-2*j)],F=[6,9,12,15,17,18,18.3,17,15,12,9,5,.3][G];H.push([...ee,F,.81*F]),(G===5||G===11)&&(a[G===5?"brush":"tip"]=ee)}x(H,(G,j,oe)=>G>=(Z8(oe)>.8?8:9)?d:j<-.46?f:j>.6?14308649:h,12);for(let G of[-1,1]){let j=G<0;for(let oe of[!1,!0]){l=(oe?"Fore":"Hind")+(j?".R":".L");let F=E+(oe?-.34:.41)+(j?.43:-.43),Q=R(oe?24:-25,0,G*9),Z=-cs(F),ae=Ch(0,(b-.24)/.76),be=(oe?1:-1)*Z*(oe?26:23)+(oe?6:-4)+(oe?n*ae:0),Ve=4+Ch(0,v+(oe?22:-22)*hi(M)-48)+11*Ch(0,hi(F*(oe?1:-1)))*ae+ae*(oe?8:4),Se=[Q[0]+be,Ve,G*11],D=oe?-1:1,ue=Ih(Ph(Q,Se,.43),[D*(oe?8:14)*(1-.47*ae),3,0]),pe=Ih(Ph(ue,Se,.63),[oe?-3:-9,1,0]),ie=(J,me)=>[...J,me,me*.87];x([ie(Q,oe?8.7:11.5),ie(Ph(Q,ue,.55),oe?7.4:10),ie(ue,oe?6:7),ie(Ph(ue,pe,.54),5),ie(pe,4),ie(Se,3.8)],(J,me)=>J>=3?g:J===2?m:j?_:h,9),w(Ih(Se,[2.8,.4,0]),7,4.35,4.6,g,8),j||(a[oe?"wrist":"hock"]=ue,a[oe?"fore":"hind"]=Se)}}l="Ruff",x([P(22,0,15,14),P(32,9,18,17),P(39,20,16,14),P(43,26,10,9)],(G,j)=>j<.3?d:f,12),l="Head";let N=.12+.115*hi(E-.55),V=.015+M*.33+.051*cs(E),O=R(46,23);function Y(G,j,oe=0){let ee=G*cs(V)-j*hi(V);return Ih(O,[ee*cs(N)-oe*hi(N),G*hi(V)+j*cs(V),ee*hi(N)+oe*cs(N)])}a.head=R(35,14);function K(G,j,oe,ee){return[...Y(G,j),oe,ee]}x([K(-21,2,4,3),K(-17,2,13,13),K(-8,2,19,19),K(2,2,20,21),K(11,1,16,18),K(17,-1,11,11),K(19,-3,6,6)],(G,j)=>j<-.45?d:j>.64?f:h,14);for(let G of[-1,1]){l="Ear"+(G<0?".R":".L");let j=2.3*hi(E+.7*G),oe=Y(-16,9,12*G),ee=Y(5,13,12*G),F=Y(-3,12,20*G),Q=Y(-9+j,37,18*G);x([[...oe,3,3],[...Y(-6,13,11*G),10,8],[...Y(-6+j*.45,24,15*G),7.3,5],[...Y(-8+j*.86,33,17*G),3,2],[...Q,.55,.55]],(ae,ge)=>ae>=2?g:h,9);let Z=i.length;i.push(Y(5,15,9*G),Y(3,16,20*G),Y(-5+j*.85,32,17*G),Y(2,21,15*G)),u(Z,Z+1,Z+3,16759701),u(Z+1,Z+2,Z+3,13456965),u(Z+2,Z,Z+3,16750978),l="Cheeks",x([[...Y(-20,-2,21*G),.4,.4],[...Y(-8,-7,15*G),6,5],[...Y(3,-9,14*G),6.2,6],[...Y(14,-7,9*G),4,4]],d,9),l="Eyes",w(Y(12.5,4,15.3*G),4.1,5.4,4.2,p,10),w(Y(14.5,5.5,18.3*G),1.45,1.6,1.45,16776437,7),x([[...Y(7,11,15*G),.55,.55],[...Y(11,10.5,14*G),1.15,1.4],[...Y(14,9,12*G),.4,.45]],m,6)}return l="Muzzle",x([K(7,-7,9,14),K(15,-7,8,12),K(24,-6,5.2,8),K(28,-5,3.6,5.7)],(G,j)=>j>.64?h:d,12),w(Y(28.3,-3),4.3,3.9,5.8,p),w(Y(30.6,-1.4,2.1),1.35,.86,1.6,11908816,7),{vertices:i,faces:r,names:c,colors:o,controls:a,height:b,arc:S}}var D2=s=>Math.max(0,Math.min(1,s)),K8=s=>s*s*(3-2*s),Er=(s,e,t)=>K8(D2((s-e)/(t-e))),Ao=(s,e,t,n,i)=>Er(s,e,t)-Er(s,n,i),k2=[["root",0],["lift",0],["select",0],["height",1],["key",1],["scrub",1],["key",1],["jump",1],["orbit",0],["tail",0],["key",1],["tangent",1],["root",0],["reach",0],["scrub",0],["jump",0]],J8=[[151,180,13],[420,536,7],[861,892,13],[1117,1191,13],[1288,1386,13]];function U2(s,e){s=(s%1440+1440)%1440;let{clicks:t,keys:n,samples:i}=e,r=i[Math.round(s)];function o(y){let[b,S]=t[y];if(s<=b)return 0;if(s>=S)return 1;let T=i[b],E=i[S],v=E[0]-T[0],M=E[1]-T[1];return D2(((r[0]-T[0])*v+(r[1]-T[1])*M)/(v*v+M*M))}let a=t.findLastIndex(([y])=>y<=s),c=Ao(s,181,189,390,400)+Ao(s,797,807,827,838)+Ao(s,902,913,974,984),l=Ao(s,184,199,393,411)+Ao(s,800,819,831,851)+Ao(s,906,926,977,997),u=n.reduce((y,b)=>y+([302,757,1037].includes(b)?Ao(s,b-13,b-4,b+1,b+10):0),0),h=J8.find(([y,b])=>s>=y&&s<b),f=13;s>=180&&(f=18-Math.round(5*Er(s,190,207))),s>=302&&(f=Math.round(13-6*o(5))),s>=536&&(f=3),s>=562&&(f=3+Math.round(10*o(8))),s>=892&&(f=20),s>=902&&(f=20-Math.round(7*Er(s,902,931))),s>=1191&&(f=15-Math.round(2*o(14))),s>=1386&&(f=15-Math.round(2*Er(s,1395,1426))),h&&(f=(h[2]-1+Math.floor(s-h[0]))%24+1);let d=Er(s,1398,1440),_=.76+(.095*o(1)+.105*o(3)-.075*o(11))*(1-d),g=.235+.12*(o(9)-d),p=8*(o(13)-d),m=.38+.25*(o(8)-d)+.036*Math.sin(Math.PI*2*s/1440),x=n.findLast(y=>s>=y&&s<y+10);return{f:s,frame:f,index:a,rise:_,tail:g,reach:p,orbit:m,play:!!h,focus:c,turn:l,glance:u,mouse:r,shortcut:x===void 0?"":x===302?"I":x===757?"R":x===1037?"G":"Space",pressed:r[3]>.3,bone:s>=734&&s<1006?"Tail":s>=1006&&s<1257?"Foot.L":"Root",axis:s>=733&&s<902?1:0}}var{cos:N2,sin:F2,PI:$8,floor:O2,ceil:B2,min:Na,max:Fa,round:YA}=Math,z2=2*$8,er="#1b1c2a",Dh="#252638",Oa="#333448",kh="#4b4d63",pn="#eaeaf6",rn="#b7bed6",us="#6fc5ff",zi="#ffb555",Rr="#ffd979",Ba="#ff7188",Si="#55edd2",Q8="#b795ff",dc=[Si,Ba,us],Es=720,V2=496;function H2(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function eM(s){let e=560*s,t=320*s,n=H2(e,t),i=n.getContext("2d"),r=i.createImageData(e,t),o=r.data,a=new Float32Array(e*t),c="",l;return function(h){let f=[h.frame,h.rise,h.tail,h.reach,Math.round(h.orbit*100)].join();if(f===c)return[n,l];c=f;let d=L2(h.frame,h.rise,h.tail,h.reach),_=h.orbit,g=N2(_),p=F2(_),m=-.135,x=N2(m),w=F2(m),y=1.9;function b([T,E,v]){let M=g*T-p*v,R=p*T+g*v;return[313+M*y,286-(E*x+R*w)*y,(R*x-E*w)*y]}l=Object.fromEntries(Object.entries(d.controls).map(([T,E])=>[T,b(E)])),a.fill(-1e8),o.fill(0);let S=d.vertices.map(T=>b(T).map(E=>E*s));for(let T=0;T<d.faces.length;T++){let E=d.faces[T],v=S[E[0]],M=S[E[1]],R=S[E[2]],P=d.colors[T],L=M[0]-v[0],k=M[1]-v[1],H=M[2]-v[2],N=R[0]-v[0],V=R[1]-v[1],O=R[2]-v[2],Y=L*V-k*N;if(Math.abs(Y)<.01)continue;let K=Fa(0,B2(Na(v[0],M[0],R[0]))),G=Na(e-1,O2(Fa(v[0],M[0],R[0]))),j=Fa(0,B2(Na(v[1],M[1],R[1]))),oe=Na(t-1,O2(Fa(v[1],M[1],R[1]))),ee=(k*O-H*V)/Y,F=(H*N-L*O)/Y,Q=1/Math.sqrt(1+ee*ee+F*F);ee*=Q,F*=Q;let Z=Na(1,Fa(0,.35-.79*F+.34*Q+.35*ee)),ae=Fa(0,(-F-ee)*.58)*(1-Q),ge=(v[2]+M[2]+R[2])/3<-20*s&&d.names[T].endsWith(".R")?.72:1,be=(P>>16)*(.77+.3*Z)*ge+34*ae,Ve=(P>>8&255)*(.61+.45*Z)*ge+29*ae,Se=(P&255)*(.8+.24*Z)+9*(1-Z)+24*ae;for(let D=j;D<=oe;D++){let ue=e*D+K,pe=D-v[1];for(let ie=K;ie<=G;ie++,ue++){let J=ie-v[0],me=(J*V-pe*N)/Y,le=(pe*L-J*k)/Y;if(me<-1e-5||le<-1e-5||me+le>1.00001)continue;let _e=v[2]+me*H+le*O;if(_e<=a[ue])continue;a[ue]=_e;let Ne=ue*4;o[Ne]=be,o[Ne+1]=Ve,o[Ne+2]=Se,o[Ne+3]=255}}}for(let T=1;T<t-1;T++)for(let E=1,v=e*T+1;E<e-1;E++,v++){if(a[v]<-1e7)continue;Na(a[v-1],a[v+1],a[v-e],a[v+e])<-1e7&&(o[v*4]*=.83,o[v*4+1]*=.79,o[v*4+2]*=.84)}return i.putImageData(r,0,0),[n,l]}}function G2(s=1){let e=H2(2*Es*s,V2*s),t=e.getContext("2d",{alpha:!1}),n=eM(s);t.scale(s,s);let i=(p,m,x,w,y,b=0)=>{if(t.fillStyle=y,!b){t.fillRect(p,m,x,w);return}t.beginPath(),t.roundRect(p,m,x,w,b),t.fill()},r=(p,m,x,w)=>{t.fillStyle=w,t.beginPath(),t.arc(p,m,x,0,z2),t.fill()},o=(p,m,x,w,y,b=2,S=!1,T=0)=>{t.beginPath(),t.ellipse(p,m,x,w,T,0,z2),S?(t.fillStyle=y,t.fill()):(t.strokeStyle=y,t.lineWidth=b,t.stroke())};function a(p,m,x=1.5,w=!1){t.beginPath(),t.moveTo(p[0],p[1]);for(let y=2;y<p.length;y+=2)t.lineTo(p[y],p[y+1]);t.lineJoin="round",t.lineCap="round",w?(t.closePath(),t.fillStyle=m,t.fill()):(t.strokeStyle=m,t.lineWidth=x,t.stroke())}let c=(p,m,x,w)=>a([p,m-x,p+x,m,p,m+x,p-x,m],w,1,!0),l=(p,m,x,w=pn,y=14,b=!1)=>{t.font=(b?"bold ":"")+y+"px Arial, sans-serif",t.fillStyle=w,t.fillText(x,p,m)};function u(p,m){i(0,0,Es,V2,er),r(18,14,9,"#ff9348"),r(19,14,5,er),r(19,14,3,us),a([5,12,16,6,11,3],zi,3),l(35,19,"Blender",pn,15,!0),l(106,19,"Fox  /  Leap.blend",rn),l(310,19,"Layout",rn,13),i(372,3,93,26,Oa,5),l(383,20,"Animation",pn,14,!0),i(379,26,78,2,zi),l(478,19,"Rendering",rn,13),l(567,19,"Compositing",rn,13);for(let x=0;x<3;x++)r(674+15*x,14,4,[Si,Rr,Ba][x]);if(i(0,29,Es,27,Oa),i(9,34,17,17,kh,3),a([12,48,16,41,20,45,24,37],m?Si:zi,2),l(34,48,p,pn,14,!0),l(165,48,"View     Select     "+(m?"Marker     Channel     Key":"Pose"),rn),m)l(565,48,"F-Curve     Keyframes",rn,13);else for(let x=0;x<4;x++){let w=460+x*23;r(w,42,8,x===2?us:kh),o(w,42,5,5,x===2?er:pn,1.3)}}function h(p,m,x,w=!1){let y=m,b=706-y,S=E=>y+(E-1)*b/24;i(0,x,Es,469-x,Dh),i(0,x,Es,24,Oa),l(12,x+17,w?"Timeline":"Dope Sheet",pn,14,!0),w||l(182,x+17,"Summary",rn,13);for(let E of Lh)if(i(S(E),x+25,1,443-x,kh),l(S(E)-3,x+40,String(E),rn,12),w)c(S(E),x+52,4,E===13?zi:pn);else for(let v=0;v<2;v++)c(S(E),x+54+v*20,E===13?5.8:4.2,E===13?zi:v===0?pn:Q8);w||(l(15,x+58,"Armature",zi,13),l(24,x+78,p.bone,Si,13));let T=S(p.frame);i(T-1.3,x+23,2.6,466-x,us),i(T-12,x+23,24,21,"#397abd",4),l(T-(p.frame<10?4:8),x+38,p.frame,"#fff",14,!0),i(0,470,Es,26,Oa),l(13,488,"24 fps",pn,14,!0),l(83,488,"Start   1     End   24",rn,14),p.play?(i(342,476,5,14,Si),i(351,476,5,14,Si)):a([343,476,343,490,356,483],pn,1,!0);for(let E of[-1,1]){let v=350+E*27;a([v-E*6,477,v-E*6,489,v+E*3,483],rn,1,!0),i(v+E*5,477,2,12,rn)}l(474,488,p.play?"Playback":"Frame  "+String(p.frame).padStart(2,"0"),p.play?Si:us,14,!0),l(613,488,"Fox  \xB7  Leap",rn,14)}function f(p){u("Pose Mode",!1);let m=t.createLinearGradient(0,56,0,380);m.addColorStop(0,"#38394e"),m.addColorStop(.7,"#525572"),m.addColorStop(1,"#474961"),i(0,56,558,322,m),t.save(),t.beginPath(),t.rect(0,56,558,322),t.clip();for(let S=-21;S<22;S++){let T=314+S*34,E=340+S*10;a([T-420,256,T+420,424],S===0?"#b95f72":"#676983",S===0?1.8:1),a([50,E+58,570,E-56],S===0?"#6da597":"#676983",S===0?1.8:1)}let[x,w]=n(p);if(o(298,341,132-To(p.frame,0,p.rise,p.tail)*44,10,"#19152e63",1,!0,-.036),t.drawImage(x,0,56,560,320),!p.play){let S=(T,E)=>{let v=w[T],M=w[E];a([v[0],56+v[1],M[0],56+M[1]],"#e4fff5ae",1.55)};S("tip","brush"),S("brush","hip"),S("hip","root"),S("root","chest"),S("chest","head"),S("chest","wrist"),S("wrist","fore"),S("hip","hock"),S("hock","hind");for(let[T,[E,v]]of Object.entries(w)){let M=T==="root"||T==="tip"||T==="fore",R=T==={Root:"root",Tail:"tip","Foot.L":"fore"}[p.bone],P=R?Rr:Si;o(E,v+56,M?15:6,M?9:6,"#162b41ba",4),o(E,v+56,M?15:6,M?9:6,P,2.25),R&&(a([E,v+60,E,v+19],us,3),a([E-5,v+22,E+5,v+22,E,v+12],us,1,!0),a([E,v+56,E+36,v+56],Ba,3),a([E+31,v+51,E+31,v+61,E+41,v+56],Ba,1,!0))}o(308,341,86,17,Si,2)}t.restore(),l(46,78,"User Perspective","#f5effd",13,!0),l(46,96,"("+p.frame+")  Fox Rig   /   "+p.bone,p.play?rn:Rr,13);for(let S=0;S<6;S++){let T=66+S*32;i(5,T,30,30,S===1?"#4874b5":Dh,4),S===0?a([13,T+6,25,T+18,18,T+18,15,T+24,13,T+6],pn):S===1||S===4?(a([20,T+6,20,T+24],us,2),a([11,T+15,28,T+15],Ba,2),c(20,T+15,4,pn)):(o(20,T+15,8,8,S===2?Si:pn,1.7),r(20,T+15,2,pn))}a([518,94,518,72],us,2),a([495,104,518,94,538,101],Si,2);for(let[S,T,E,v]of[[518,72,us,"Z"],[495,104,Si,"Y"],[538,101,Ba,"X"]])r(S,T,8,E),l(S-4,T+4,v,er,11,!0);i(560,29,160,349,Dh),i(560,29,160,27,Oa),l(572,48,"Outliner",pn,14,!0),["Collection","Fox Rig","Body","Tail","Controls","Camera"].forEach((S,T)=>{let E=T<2?566:578,v=74+T*22;T===1&&i(561,v-16,158,22,"#425f90"),c(E+6,v-4,5,T<2?zi:Si),l(E+18,v,S,T===1?Rr:pn,13),o(704,v-5,6,3,rn,1),r(704,v-5,1.7,rn)}),i(561,203,159,27,Oa),l(571,222,"Transform",pn,14,!0),l(571,251,p.bone,zi,14,!0);let b=[p.reach*.018,.01,To(p.frame,0,p.rise,p.tail)];for(let S=0;S<3;S++){let T=261+26*S;i(569,T,140,23,kh,4),l(579,T+16,"XYZ"[S],dc[[1,0,2][S]],14,!0),l(616,T+16,b[S].toFixed(3)+" m",pn,13)}return l(574,362,"Local    /    XYZ",rn,13),h(p,118,378),w}function d(p){u("Graph Editor",!0),i(0,56,152,353,Dh),i(152,56,568,353,"#303245");let m=b=>169+(b-1)*22,x=b=>382-284*b;for(let b=0;b<=24;b++)i(m(b+1),56,1,350,b%3===0?"#555770":"#393b51");for(let b=0;b<17;b++)i(152,78+b*19,568,1,b%4===0?"#54566d":"#3e4056");i(152,382,568,1,"#a55d71");for(let b of Lh)l(m(b)-5,73,b,rn,12);["Fox Rig","Action","Root  /  Z","Tail  /  X","Chest  /  Y"].forEach((b,S)=>{let T=83+29*S,E=S-2===p.axis;E&&i(0,T-20,152,28,"#405276"),S<2?c(S===0?11:21,T-5,5,zi):r(23,T-5,5,dc[S-2]),l(S===0?22:34,T,b,S<2?Rr:E?"#fff":rn,14,E),o(136,T-5,5,3,rn,1.2)}),l(14,290,"Selected key",rn,13),l(14,318,"Frame   13",pn,15,!0),l(14,344,(p.axis?p.tail:p.rise).toFixed(3),dc[p.axis],18,!0),l(14,379,"B\xE9zier",rn,14);for(let b of[2,1,0]){let S=dc[b],T=M=>To(M,b,p.rise,p.tail),E=b===p.axis,v=[];for(let M=0;M<=240;M++){let R=M/10+1;v.push(m(R),x(T(R)))}a(v,er,E?6:4),a(v,S,E?3.9:2.9);for(let M of Lh){let R=m(M),P=x(T(M));if(E&&M===13&&!p.play){a([R-42,P,R+42,P],zi,2);for(let L of[-42,42])r(R+L,P,5,er),r(R+L,P,3.8,zi)}c(R,P,E?7:5,er),c(R,P,E?5.4:3.6,M===13&&E?Rr:S)}}let y=m(p.frame);i(y-1.6,56,3.2,351,us),i(y-13,56,26,22,"#367bc0",4),l(y-(p.frame<10?4:8),72,p.frame,"#fff",15,!0);for(let b=0;b<3;b++){let S=x(To(p.frame,b,p.rise,p.tail));r(y,S,6,er),r(y,S,4.2,dc[b])}h(p,169,407,!0)}function _(p,m,x){let w=N=>{let[V,O]=k2[N],[Y,K]=x[V==="tail"?"tip":V==="reach"?"fore":"root"],G=Y,j=K+56;return O&&(G=Es+433,j=382-284*(p.axis?p.tail:p.rise)),V==="scrub"&&(G=O?Es+169+22*(p.frame-1):118+24.5*(p.frame-1),j=O?437:410),V==="jump"&&(G=O?Es+301:412,j=O?438:410),V==="orbit"&&(G=320+180*(p.orbit-.38),j=228),[G,j]},y=p.index,b=(y+1)%16,S=w(y<0?15:y),T=w(b),E=y<0?m.clicks[15][1]-1440:m.clicks[y][1],v=b===0?y===15?1440+m.clicks[0][0]:m.clicks[0][0]:m.clicks[b][0],M=m.samples[v%1440],R=m.samples[(E+1440)%1440],P=Er(p.f,E,v),L=p.mouse,k=N=>p.f<=E?0:(L[N]-(R[N]+(M[N]-R[N])*P))*1.2;return S.map((N,V)=>N+(T[V]-N)*P+k(V))}function g(p,m){let x=U2(p,m),w=f(x);t.save(),t.translate(Es,0),d(x),t.restore();let[y,b]=_(x,m,w);x.shortcut&&(i(46,325,86,35,"#17192ae8",7),l(58,349,x.shortcut,Rr,19,!0)),x.pressed&&o(y,b,15,15,zi,3);let S=[y,b,y+2,b+24,y+8,b+18,y+14,b+28,y+19,b+25,y+13,b+15,y+22,b+14,y,b];return a(S,er,4),a(S,x.pressed?Rr:"#fff",1,!0),x}return{canvas:e,paint:g}}var za,Uh,W2=s=>s*s*(3-2*s),Vd=new Float32Array(4);function X2(s){za=JSON.parse(new TextDecoder().decode(s)),Uh=za.samples.length-1}function tM(s){let e=Math.min(Uh,Math.max(0,s*Uh)),t=Math.min(Uh-1,Math.floor(e)),n=za.samples[t],i=za.samples[t+1],r=e-t,[o,a,c,l,u,h]=n.map((f,d)=>f+(i[d]-f)*r);return{x:o,z:a,yaw:c,click:l,key:u,left:h,speed:Math.min(1,Math.hypot(i[0]-n[0],i[1]-n[1])*1.15)}}function Eo(s,e,t,n){let i=n===0?Math.floor(t*120)/120:n===1?W2(t):n===2?t*.9+.1*W2(t):t,r=tM(i);s.userData.seconds=i*60,s.userData.pointer=r,s.userData.stroke=r.speed,s.userData.left=1-r.left,s.userData.flex(i)}var nM=["Props","Floor","Desk","Wool","Wall","Wood","Cloth","Skin","Hair","Outside"],iM=`
 uniform float part;
 varying vec2 displayUV;
 void main(){
  vec3 p=position*270.;
  float a=part==68.?0.198967535:0.174532925;
  displayUV=vec2(p.x/191.+.5,((p.y-86.)*cos(a)-p.z*sin(a)+64.)/132.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,sM=`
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
 }`,rM=`
 uniform float part;
 ${M2}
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
 }`,Nh=`uniform float restHand;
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
 }`,oM=`
 uniform float baking,pluckAge;
 uniform vec4 climate;
 ${hc}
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
 ${Nh}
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
 }`;function q2(s,e,t){let n=0;function i(P){let L=new Mr(new Uint8Array(s,n,P*P*2),P,P,$l);return n+=P*P*2,L.minFilter=L.magFilter=Mn,L.needsUpdate=!0,{value:L}}let r={value:new ct(1,1,1,0)},o={value:0},a={climate:{value:new ct(0,0,0,0)},switches:r,mode:o,floorAO:i(768),deskAO:i(512),rugAO:i(448)},c=new Mr(new Uint8Array(s,n,1024*1024*4),1024,1024,qn);c.magFilter=c.minFilter=Mn,c.needsUpdate=!0,a.illum={value:c},Object.assign(a,{pointer:{value:new ct},picked:{value:-1},pluckAge:{value:-1},drawingSeconds:{value:0},seconds:{value:0},baking:{value:0},paths:{value:Vd},advance:{value:new Float32Array(Vd.length)},restHand:{value:1},nibSpace:{value:new Le},lift:{value:0},stroke:{value:0}});let l={value:new U},u={value:new U},h=new Map;a.monitors={value:null};function f(P,L=!1,k=!1,H=!0){a.seconds.value=P.userData.ambient??P.userData.seconds??0,a.drawingSeconds.value=P.userData.seconds||0;let N=Math.round(a.drawingSeconds.value*24)%1440,V=k?.25:L?.5:1;(L||k)&&(N-=N%2);let O=C2[(N+1440)%1440];if(l.value.fromArray(O).multiplyScalar(.001),u.value.fromArray(O,3).multiplyScalar(.001),H){if(!h.has(V)){let G=G2(V),j=new Ol(G.canvas);h.set(V,{desk:G,texture:j,frame:-1})}let K=h.get(V);K.frame!==N&&(K.desk.paint(N,za),K.texture.needsUpdate=!0,K.frame=N),a.monitors.value=K.texture}a.picked.value=P.userData.picked??-1,a.pluckAge.value=P.userData.pluckAge??-1;let Y=P.userData.pointer;a.pointer.value.set(Y.x-525,Y.z-520,Y.click,Y.key),a.stroke.value=Y.click,a.restHand.value=P.userData.left,a.nibSpace.value.makeRotationY(Y.yaw*Math.PI/180).setPosition(Y.x/270,252/270,Y.z/270).invert(),a.lift.value=Y.key}function d(P){return P.userData.hit="16",P.material=new Pt({side:Nt,uniforms:{...a,hovered:{value:0},tablet:{value:1}},vertexShader:`attribute vec3 color;varying vec3 rgb,P,N;
    void main(){rgb=1.055*pow(max(color,vec3(.00001)),vec3(1./2.4))-.055;P=position*270.;N=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float tablet,baking,hovered;uniform vec4 switches,climate;uniform mat4 nibSpace;
    varying vec3 rgb,P,N;
    float sat(float a){return clamp(a,0.,1.);}
    float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
    ${hc}
    ${Nh}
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
    }`}),P}let _=[],g=[],p=Uint8Array.from({length:256},(P,L)=>Math.round(255*(1.055*Math.pow(Math.max(L/255,.001),1/2.4)-.055)));function m(){for(let{arr:P}of _)P.needsUpdate=!0}function x(P,L){let k=P.material,H=k.emissive.clone().multiplyScalar(k.emissiveIntensity),N=L==="A"?1:L==="G"?2:0,V=nM.indexOf(P.userData.surface),O=Number(P.name.split("_")[1]);P.userData.living=b2.includes(O),P.userData.living&&(P.frustumCulled=!1);let Y=P.geometry.attributes.color.array;for(let ee=0;ee<Y.length;ee+=4)Y[ee]=p[Y[ee]],Y[ee+1]=p[Y[ee+1]],Y[ee+2]=p[Y[ee+2]];P.material=new Pt({vertexShader:rM,fragmentShader:oM,defines:V===9?{LANDSCAPE:1}:{},vertexColors:!0,side:Nt,uniforms:{...a,part:{value:O},tablet:{value:0},emission:{value:H},channel:{value:N},kind:{value:V},hovered:{value:0}}}),(O===63||O===68)&&(P.material.vertexShader=iM,P.material.fragmentShader=sM);let K=P.geometry,[G,j]=P.userData.coarse||[],oe=j?new ht(new Uint16Array(e,G*2,j),1):null;if(_.push({o:P,geo:K,kind:V,hi:K.index,coarse:oe,arr:P.material,cache:[]}),L==="G"&&k.name==="Glow"){let ee=K.attributes.position,F=new Map;for(let Q=0;Q<ee.count;Q++){let Z=new U().fromBufferAttribute(ee,Q).applyMatrix4(P.matrixWorld).multiplyScalar(270),ae=Math.round((Z.x-110)/32);F.has(ae)||F.set(ae,new Rn),F.get(ae).expandByPoint(Z)}y(P,[...F.values()].map(Q=>Q.getCenter(new U)),.383,N)}L==="A"&&k.name==="Lamp"&&y(P,[new U(185,426,765)],1.06,N)}let w=new ri(1,1);function y(P,L,k,H){let N=new Pt({blending:Zl,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 vUV;
    void main(){vUV=2.*uv-1.;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*${k};p.z+=.044;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 vUV;
    void main(){float a=pow(max(1.-length(vUV),0.),3.1);gl_FragColor=vec4(1.,.421,.11,a*.52);}`}),V=new uo(w,N,L.length);L.forEach((O,Y)=>V.setMatrixAt(Y,new Le().setPosition(P.worldToLocal(O.divideScalar(270))))),V.frustumCulled=!1,g.push({spr:V,channel:H}),P.add(V)}let b=new Uint8Array(t),S=-1,T=!1,E=0;function v(P){if(P===S)return;if(!E&&(_.sort((k,H)=>+k.o.name.split("_")[1]-H.o.name.split("_")[1]),E=Math.ceil(_.reduce((k,H)=>k+H.hi.count/3,0)/8),E*6!==b.length))throw Error("visibility size");S=P;let L=(P===7?5:P)*E*8;for(let k of _){let H=P===6&&k.coarse||k.hi,N=H;if(P>=0&&P<5||P===7){if(!k.cache[P]){let Y=H.array,K=new Uint16Array(Y.length),G=0;for(let j=0,oe=L;j<Y.length;j+=3,oe++)b[oe>>3]&1<<(oe&7)&&(K[G++]=Y[j],K[G++]=Y[j+1],K[G++]=Y[j+2]);k.cache[P]=G===Y.length?H:new ht(K.slice(0,G),1)}L+=H.count/3,N=k.cache[P]}let V=Number(k.o.name.split("_")[1]),O=V===93||V<=4||V===9||V===36||V===38||V===43||V===48||V===49||V>=61&&V<=69;k.geo.setIndex(k.o.userData.living||O?k.hi:N)}}function M(P,L,k,H){r.value.set(+P,+L,+k,+H);for(let{spr:N,channel:V}of g)N.visible=V===1?L:k}function R(P,L=!1){o.value=P;for(let{o:k,geo:H,arr:N}of _)if(H.clearGroups(),k.material=N,L){for(let[V,O]of k.userData.ranges)H.addGroup(V,O,0);k.material=[N]}T=L}return{workstation:d,lcdA:l,lcdB:u,climate:a.climate,switches:r,set:x,update:M,trace:f,clock:a.seconds,choose:v,debug:R,resetPrograms:m,info:()=>({lift:a.lift.value,active:S,coarseOn:S===6,split:T,switches:r.value.toArray(),glows:g.reduce((P,L)=>P+(L.spr.visible?L.spr.count:0),0)})}}function Y2(s,e,t,n){let i=s.getContext(),r=new tt,o=n.filter(L=>L.material?.uniforms?.tablet?.value===1),a=o[0].material.uniforms,c=new Le,l=new Le,u=new _t(new ri(2,2),new Pt({uniforms:{evening:{value:null},blend:{value:0},zoom:{value:1},climate:a.climate,seconds:a.seconds,switches:a.switches,rgb:{value:null},z:{value:null},screenInv:{value:c},displayInv:{value:l},nibSpace:a.nibSpace,lift:a.lift,stroke:a.stroke,paths:a.paths,advance:a.advance,restHand:a.restHand,repaint:{value:!1}},depthFunc:Ta,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D rgb,z,evening; uniform float zoom,blend;
  uniform mat4 screenInv,displayInv,nibSpace;
  uniform float lift,stroke;
  uniform bool repaint;
  float sat(float a){return clamp(a,0.,1.);}
  float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
  uniform vec4 switches,climate;
  ${hc}
  ${Nh}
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
  }`}));u.frustumCulled=!1,u.renderOrder=-9999,u.layers.set(2),e.add(u);let h,f,d="",_="",g=[],p=!1,m=!1,x=0,w=n.map(L=>{if(L.userData.living)return[L,"life"];let k=[];for(let H=L;H;H=H.parent)k.push(H.userData.name||H.name);return[L,L.userData.performer?"actor":k.includes("HeadTurn")?"face":(k.includes("Pen display")||k.includes("DrawingHand")||k.includes("Sleeve.R"))&&!k.includes("RestingHand")?"pen":""]}),y=null,b,S=!1,T=0,E=0;function v(){y&&(y.dispose(),y=null,b.children[0].material.uniforms.frame.value=null)}function M(L,k,H){if(!L||S||k*H>5e5||!k||!H){v(),s.render(e,t),{triangles:T,calls:E}=s.info.render;return}if(!b){b=new co;let N=new _t(new ri(2,2),new Pt({uniforms:{frame:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D frame;
      void main(){
       vec2 size=vec2(textureSize(frame,0));
       vec2 uv=gl_FragCoord.xy/size;
       vec2 p=vec2(.45,.45)/size;
       vec4 c=texture2D(frame,uv);
       vec4 s=.25*(texture2D(frame,uv+p)+texture2D(frame,uv-p)+
        texture2D(frame,uv+vec2(p.x,-p.y))+texture2D(frame,uv+vec2(-p.x,p.y)));
       float contrast=max(abs(c.a-s.a),dot(abs(c.rgb-s.rgb),vec3(.25,.55,.2)));
       gl_FragColor=mix(c,s,.57*smoothstep(.04,.18,contrast));
      }`}));N.frustumCulled=!1,b.add(N)}if(y&&(y.width!==k||y.height!==H)&&v(),y)s.setRenderTarget(y);else{if(y=new En(k,H),s.setRenderTarget(y),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE){S=!0,s.setRenderTarget(null),M(!1,k,H);return}b.children[0].material.uniforms.frame.value=y.texture}try{s.render(e,t),{triangles:T,calls:E}=s.info.render}finally{s.setRenderTarget(null)}b.children[0].layers.mask=t.layers.mask,s.render(b,t),T+=2,E++}function R(){v(),_="",d="",p=!1,t.layers.set(0);for(let L of g)L.layers.set(0);g=[],f&&(f.dispose(),f=null,u.material.uniforms.evening.value=null),h&&(h.dispose(),h=null,u.material.uniforms.rgb.value=u.material.uniforms.z.value=null)}function P(L,k,H,N=t,V=1,O=null,Y=!1){p=!1,s.getDrawingBufferSize(r);let K=r.x,G=r.y;if(!L||m||K*G>26e5||!K||!G){h&&R(),M(Y,K,G);return}u.material.uniforms.zoom.value=V;let j=a.switches.value.x,oe=[L,Y,O!==null,K,G,...N.matrixWorld.elements,...N.projectionMatrix.elements,...k].join("/");if(_!==oe){h&&R(),_=oe,d=L;let ee=L==="pen"||L==="stroke";u.material.uniforms.repaint.value=ee;for(let[F,Q]of w)!o.includes(F)&&Q&&(Q==="life"||Q==="actor"&&L!=="fx"||L===Q||L==="stroke"&&Q==="pen"||L==="pen"&&Q==="face")&&g.push(F);for(let F of H)F&&g.push(F);for(let F of g)F.layers.set(2);h=new En(K,G,{samples:Y?0:Math.min(4,i.getParameter(i.MAX_SAMPLES)),depthTexture:new qs(K,G,Fi)});try{if(s.setRenderTarget(h),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("MSAA");if(a.baking.value=1,c.multiplyMatrices(N.matrixWorld,N.projectionMatrixInverse),ee){l.copy(o[0].matrixWorld).invert();for(let F of o)F.material.uniforms.tablet.value=-1}O!==null&&(a.switches.value.x=1),s.render(e,N),u.material.uniforms.rgb.value=h.texture,u.material.uniforms.z.value=h.depthTexture}catch{m=!0}finally{a.switches.value.x=j,a.baking.value=0,s.setRenderTarget(null);for(let F of o)F.material.uniforms.tablet.value=1}if(m){R(),M(!1,K,G);return}}else(!O||f)&&(p=!0,x++);if(O>0&&!f){f=new En(K,G,{samples:h.samples});try{if(s.setRenderTarget(f),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("dusk");a.baking.value=1,a.switches.value.x=0;for(let ee of o)ee.material.uniforms.tablet.value=-1;s.render(e,N),u.material.uniforms.evening.value=f.texture}catch{m=!0}finally{a.baking.value=0,a.switches.value.x=j,s.setRenderTarget(null);for(let ee of o)ee.material.uniforms.tablet.value=1}if(m){R(),M(!1,K,G);return}}u.material.uniforms.blend.value=O||0,t.layers.set(2);try{M(Y,K,G)}finally{t.layers.set(0)}}return{render:P,reset:R,info:()=>({hit:p,reuse:x,triangles:T,calls:E,quick:!!y,failed:m,dual:!!f,cache:!!h,live:g.length,mode:d})}}function j2(){let s=[],e=[],t,n,i=null,r=[],o,a,c,l=[],u=[],h=[],f=()=>performance.now(),d=b=>Math.round(b*100)/100,_=b=>d(b-o);function g(b){if(!i||r.length>=48e3||b.target.closest?.("#meterStop")||b.type==="pointermove"&&!b.buttons)return;let S=f(),T=b.timeStamp,E={type:b.type,trusted:b.isTrusted,input:T<=S&&T>=0?_(T):null,handler:_(S)};r.push(E),l.push(E)}for(let b of["click","pointerdown","pointermove","pointerup","wheel","keydown"])window.addEventListener(b,g,!0);document.addEventListener("visibilitychange",b=>{i&&u.push({t:_(f()),trusted:b?.isTrusted,hidden:document.hidden})});function p(b){let S=f();if(a??(a=d(S)),!i)return;let T=JSON.stringify([b.pose,b.face,b.hand,b.pluck,b.light,b.fairy,b.night,b.hover,b.buffer,b.rain,b.steam]),E=n===void 0?null:T!==n||b.rain||b.steam;n=T;let v={...b,changed:E,commands:_(b.commands),begin:_(b.begin),t:_(S),signal:null,display:null};for(let M of l)M.frame=b.id,M.commandsMs=d(v.commands-M.handler),M.submitMs=d(v.t-M.handler);return l=[],i.push(v),i.length>=24e3&&y(),M=>{v.signal=_(M)}}let m=document.createElement("button");m.id="meterStop",m.hidden=!0,document.body.append(m),m.onclick=y;function x(b){s=[],e=[],n=void 0,r=[],i=[],l=[],u=[],h=[],o=f(),m.hidden=!1,window.PerformanceObserver?.supportedEntryTypes?.includes("event")&&(t=new PerformanceObserver(S=>{for(let T of S.getEntries())i&&T.startTime>=o&&e.length<12e3&&e.push({name:T.name,input:_(T.startTime),handler:_(T.processingStart),end:_(T.processingEnd),duration:T.duration,interaction:T.interactionId})}),t.observe({type:"event",durationThreshold:16})),m.textContent=b?"\u25CF \u0421\u0442\u043E\u043F \xB7 \u0421\u043A\u0430\u0447\u0430\u0442\u044C JSON":"\u25CF Stop \xB7 Save JSON"}function w(b){return b=b.filter(Number.isFinite).map(d).sort((S,T)=>S-T),{n:b.length,medianMs:b.length?d((b[b.length-1>>1]+b[b.length>>1])/2):null,p95Ms:b[Math.ceil(.95*b.length)-1]??null,maxMs:b.at(-1)??null}}function y(){if(!i)return;m.hidden=!0;let b=i.slice(1).flatMap((v,M)=>v.motion&&i[M].motion&&!u.some(R=>R.t>=i[M].t&&R.t<=v.t)?[v.t-i[M].t]:[]);for(let v of h){let M=i.find(R=>R.begin>=v.goal&&R.full);M&&M.flight===v.flight&&(v.frame=M.id,v.fullSubmit=d(M.t-v.goal),v.fullSignal=M.signal==null?null:d(M.signal-v.goal))}t?.disconnect();let S=new Map(i.map(v=>[v.id,v]));for(let v of r){let M=S.get(v.frame);M?.changed&&M.signal!=null&&!u.some(R=>R.t>=v.handler&&R.t<=M.signal)&&(v.changedSignal=d(M.signal-v.handler))}for(let v of h){let M=i.findIndex(R=>R.flight===v.flight&&R.begin>=v.goal);if(!(M<0))for(let R of["lodFull","dprFull"]){let P=i.slice(M).find(L=>L[R]);P?.flight===v.flight&&P.signal!=null&&(v[R]=d(P.signal-v.goal))}}let T={version:"Amber-036",life:s,paint:e,combined:i.reduce((v,M)=>v+M.combined,0),changedSignal:w(r.map(v=>v.changedSignal)),inputToCommands:w(r.map(v=>v.commandsMs)),stateAgeAtFence:w(i.filter(v=>v.signal!==null).map(v=>v.signal-v.begin)),viewport:[innerWidth,innerHeight],dpr:devicePixelRatio,readyMs:c,firstSubmitMs:a,durationMs:_(f()),motion:w(b),inputToNextSubmit:w(r.map(v=>v.submitMs)),dispatch:w(r.filter(v=>v.input!==null).map(v=>v.handler-v.input)),prepare:w(i.map(v=>v.prep)),selectIndices:w(i.map(v=>v.prepareLOD)),resize:w(i.map(v=>v.prepareSize)),commandsToSubmit:w(i.map(v=>v.t-v.commands)),submission:w(i.map(v=>v.t-v.begin)),gpuObserved:w(i.filter(v=>v.signal!=null).map(v=>v.signal-v.t)),fullRecovery:w(h.map(v=>v.fullSignal)),estimatedMissed60Hz:b.reduce((v,M)=>v+Math.max(0,Math.round(M*.06)-1),0),note:"ms. DOM timestamp, capture, CPU start/end, first fence observation. changed = render state, not pixel proof. paint = Event Timing, not canvas display. Physical input and display unknown. Null = unavailable or pending at stop.",frames:i,events:r,hidden:u,rest:h};i=null,l=[];let E=document.createElement("a");E.download="Madinas-Room-v0.47-"+Date.now()+".json",E.href=URL.createObjectURL(new Blob([JSON.stringify(T,null,2)],{type:"application/json"})),E.click(),setTimeout(()=>URL.revokeObjectURL(E.href),3e4)}return{lifecycle:b=>{i&&s.push({type:b,t:_(f())})},submit:p,begin:x,loaded:()=>c=d(f()),active:()=>!!i,settle:b=>{i&&h.push({flight:b,goal:_(f())})}}}function Z2(s){let e=s.skeleton.bones.length,t=new Float32Array(16*e),n=new Le;function i(){let r=s.skeleton.boneMatrices;for(let o=0;o<t.length;o+=16)n.fromArray(r,o).premultiply(s.bindMatrixInverse).multiply(s.bindMatrix).toArray(t,o)}return s.onBeforeRender=i,{value:t}}function K2(s){let e=s.geometry.attributes.skinWeight;if(!e)return!1;for(let t=0;t<e.count;t++)if(e.getX(t)!==1||e.getY(t)!==0||e.getZ(t)!==0||e.getW(t)!==0)return!1;return!0}var aM=`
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
}`,lM=`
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
 if(detail==1.){
 float top=smoothstep(719.,758.,original.y);
 float neck=top*smoothstep(.66,.86,c.r)*smoothstep(.298,.51,c.g);
 float neckline=smoothstep(751.,779.,original.y)*(1.-smoothstep(32.,40.,abs(original.x)));
 float shadow=.88+.12*smoothstep(-.13,.9,dot(n,normalize(vec3(-.91,.52,-.32))));
 rgb=mix(rgb,rgb*mix(vec3(.62,.50,.44),vec3(.87,.65,.60),day)*shadow,neck*neckline);
 float tissue=smoothstep(.70,.85,c.r)*(1.-top);
 rgb*=mix(vec3(1.),mix(vec3(.863,.776,.71),vec3(.96,.87,.82),day),tissue);
 rgb*=mix(vec3(1.),mix(vec3(.85,.73,.76),vec3(.967,.92,.95),day),top*.82+.18*(1.-top));
 }
 gl_FragColor=vec4(clamp(rgb,0.,1.),1.);
}`;function pc(s,e){let t=s.array,n=new Uint32Array(e+1),i=new t.constructor(t.length);for(let r=0;r<t.length;r+=3)n[1+Math.min(t[r],t[r+1],t[r+2])]+=3;for(let r=1;r<=e;r++)n[r]+=n[r-1];for(let r=0;r<t.length;r+=3){let o=t[r],a=t[r+1],c=t[r+2],l=Math.min(o,a,c),u=n[l];i[u]=o,i[u+1]=a,i[u+2]=c,n[l]+=3}return new ht(i,1)}function cM(s){let e=s.morphAttributes.position;if(!s.morphTargetsRelative||!e?.length||e.length>8||s.morphAttributes.normal)return!1;let t=s.attributes.position.count,n=Array.from({length:3},()=>new Float32Array(4*t));for(let i=0;i<t;i++){let r=0;for(let o=0;o<e.length;o++){let a=e[o],c=a.getX(i),l=a.getY(i),u=a.getZ(i);if(c===0&&l===0&&u===0)continue;if(r===3)return!1;let h=n[r++],f=i*4;h[f]=c,h[f+1]=l,h[f+2]=u,h[f+3]=o}}return n.forEach((i,r)=>s.setAttribute("change"+r,new ht(i,4))),!0}function J2(s,e,t,n,i=0,r){let o=s.scene;o.position.set(632/270,0,623/270),e.add(o);let a=new Yl(o),c=s.animations[0],l=a.clipAction(c);if(!c||c.duration<59.99)throw Error("Missing animation take");l.play(),a.update(0);let u=new U,h=new U,f=Array.from({length:5},()=>new U),d=[];o.traverse(ue=>{if(!ue.isSkinnedMesh)return;let pe=ue.material.map;pe&&(pe.anisotropy=4),ue.frustumCulled=!1,ue.userData.hit="I",ue.userData.performer=!0;let ie=new U(.22,.2,.34),J=ue.name==="Eyes",me=ue.name==="Lids",le=ue.name==="Mouse",_e=J||me||le;ue.material=new Pt({defines:_e?{OCULAR:1}:{},side:_e?Nt:Gn,vertexShader:aM,fragmentShader:lM,uniforms:{lcdA:t.lcdA,lcdB:t.lcdB,penBase:{value:u},penAxis:{value:h},pads:{value:f},skin:{value:pe},detail:{value:le?3:J?2:me?1.25:+!!pe},switches:t.switches,climate:t.climate,hovered:{value:0},tool:{value:ie}}}),cM(ue.geometry)&&(ue.material.defines.LOCAL_SHAPES=1);let Ne=ue.skeleton,Ze=Ne.bones.length;Ze*4+64<=i&&(Ne.boneTexture||Ne.computeBoneTexture(),ue.material.defines.PALETTE_SIZE=Ze,K2(ue)&&(ue.material.defines.ONE_BONE=1),ue.material.uniforms.palette=Z2(ue)),d.push(ue)});let _=d.find(ue=>ue.morphTargetInfluences?.length===6),g=r?a2(r,e,o,t):null,p=_.geometry.index,[m,x,w,y,b]=Km(n,p.array).map(ue=>new ht(ue,1)),S=_.geometry.attributes.position,T=S.count;if(g){let pe=ie=>Math.min(1,Math.max(0,ie));for(let ie=0;ie<T;ie++){let J=470.3833*S.getX(ie),me=470.3833*S.getY(ie),le=470.3833*S.getZ(ie),_e=pe((me-769)/23),Ne=_e*_e*(3-2*_e),Ze=pe((Math.abs(J)-31)/10)*pe((le-13)/11);(Ne||Ze)&&S.setXYZ(ie,J*(1-Ne*.36*(1-Ze))/470.3833,(me-Ze*pe((me-748)/36)*24)/470.3833,(le*(1-Ne*.43*(1-Ze))-Ze*pe((me-747)/30)*9.5)/470.3833)}}let E=pc(p,T),v=pc(m,T),M=pc(w,T),R=pc(y,T),P=pc(b,T),L=!0;function k(ue,pe=!1){_.geometry.setIndex(ue===3?M:ue===4?R:ue===5?P:ue===2?x:L?ue?v:E:ue?m:p)}let H=ue=>{L=ue},N=o.getObjectByName("Head"),V=N.quaternion.clone(),O=new gt,Y=new U,K=o.getObjectByName("MouseRoot"),G=["Thumb","Index","Middle","Ring","Little"].map(ue=>o.getObjectByName(ue+"03R")),j=uc.map(ue=>o.getObjectByName(ue)),oe=d.find(ue=>ue.morphTargetInfluences?.length===6).morphTargetInfluences,ee=new Float32Array(4),F=new U,Q=new gt,Z=new gt,ae=j.map(ue=>({p:ue.position.clone(),q:ue.quaternion.clone()})),ge=Object.fromEntries(uc.map(ue=>[ue,{p:new U,q:new gt}])),be=!1,Ve=[],Se=[];function D(ue,pe=0,ie){g?.undo(),be&&(j.forEach((J,me)=>{J.position.copy(ae[me].p),J.quaternion.copy(ae[me].q)}),Ve.forEach((J,me)=>oe[me]=J),Se.forEach((J,me)=>ee[me]=J),be=!1),N.quaternion.copy(V),a.setTime(ue*c.duration),V.copy(N.quaternion),pe&&N.quaternion.multiply(O.setFromEuler(new Wn(0,pe*.42,-pe*.23))),o.updateMatrixWorld(!0),ie&&ie.age>ie.wait&&(be=!0,Ve=oe.slice(),Se=ee.slice(),j.forEach((J,me)=>{ae[me].p.copy(J.position),ae[me].q.copy(J.quaternion);let le=ge[uc[me]];le.p.setFromMatrixPosition(J.matrixWorld).multiplyScalar(270),le.q.setFromRotationMatrix(J.matrixWorld).normalize()}),v2(ge,oe,ee,ie),j.forEach((J,me)=>{let le=ge[uc[me]];J.position.copy(J.parent.worldToLocal(F.copy(le.p).divideScalar(270))),J.quaternion.copy(J.parent.getWorldQuaternion(Z).invert().multiply(le.q)),J.updateWorldMatrix(!1,!1)}),o.updateMatrixWorld(!0)),g?.pose(ue,ie,pe),u.setFromMatrixPosition(K.matrixWorld).multiplyScalar(270),h.set(1,0,0).transformDirection(K.matrixWorld);for(let J=0;J<5;J++){let me=G[J];f[J].set(0,(J<3?3.63:2.72)/270,0).applyMatrix4(me.matrixWorld).multiplyScalar(270)}}return D(0),{portrait:g,sort:H,local:!!_.material.defines.LOCAL_SHAPES,uniformRig:!!_.material.uniforms.palette,overview:k,update:D,parts:d,hero:o,tip:K,clip:c,check:()=>({portrait:g?.check(),face:oe.slice(),lid:ee.slice(),bones:j.map(ue=>ue.getWorldPosition(F).multiplyScalar(270).toArray().concat(ue.getWorldQuaternion(Q).toArray()))}),spot:()=>K.getWorldPosition(Y).multiplyScalar(270).toArray()}}function $2(s,e,t){let n=0,i=0;e.userData.flex=r=>{n=r,s.update(r,i,e.userData.reaction)},t.userData.greet=()=>{let r=t.rotation.y-t.userData.r0.y;Math.abs(r-i)>1e-5&&(i=r,s.update(n,i,e.userData.reaction))}}function Q2(s){let e=new DataView(s),t=e.getUint32(0,!0),n=4+12*t,i=new Uint8Array(s,n),r=i.slice();for(let o=0;o<t;o++){let a=4+o*12,c=e.getUint32(a,!0),l=e.getUint32(a+4,!0),u=e.getUint32(a+8,!0),h=u&255;if(!h||c+l>r.length||l%h)throw Error("Asset format");if(u===1026){for(let d=0,_=0;d<l/2;d++){let g=i[c+d]|i[c+d+l/2]<<8;_=_+(g>>>1^-(g&1))&65535,r[c+2*d]=_,r[c+2*d+1]=_>>8}continue}let f=c;for(let d=0;d<h;d++){let _=0;for(let g=c+d;g<c+l;g+=h){let p=i[f++];_=u&512?_^p:u&256?_+p&255:p,r[g]=_}}}return r.buffer}function Hd(s,e){if(e===dd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ia||e===sc){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ia)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var gc=class extends ws{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ks.extractUrlBase(e);o=Ks.resolveURL(l,this.path)}else o=Ks.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new wa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===sg){try{o[ot.KHR_BINARY_GLTF]=new up(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new _p(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:o[h]=new Yd;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[h]=new hp(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[h]=new fp;break;case ot.KHR_MESH_QUANTIZATION:o[h]=new dp;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function uM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qd=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new He(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],An);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xl(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Wl(u),l.distance=h;break;case"spot":l=new Gl(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),tr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Yd=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return wi}extendParams(e,t,n){let i=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],An),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,sn))}return Promise.all(i)}},jd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(a,a)}return Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Jd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],An)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,sn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],An),Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},np=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],An),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,sn)),Promise.all(r)}},ip=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},sp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},rp=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},op=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ap=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},lp=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},cp=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Vi.TRIANGLES&&l.mode!==Vi.TRIANGLE_STRIP&&l.mode!==Vi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let _ of h){let g=new Le,p=new U,m=new gt,x=new U(1,1,1),w=new uo(_.geometry,_.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),w.setMatrixAt(y,g.compose(p,m,x));for(let y in c)if(y==="_COLOR_0"){let b=c[y];w.instanceColor=new wr(b.array,b.itemSize,b.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&_.geometry.setAttribute(y,c[y]);Yt.prototype.copy.call(w,_),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},sg="glTF",mc=12,eg={JSON:1313821514,BIN:5130562},up=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,mc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-mc,r=new DataView(e,mc),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===eg.JSON){let l=new Uint8Array(e,mc+o,a);this.content=n.decode(l)}else if(c===eg.BIN){let l=mc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=mp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=mp[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Va[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let _ in d.attributes){let g=d.attributes[_],p=c[_];p!==void 0&&(g.normalized=p)}h(d)},a,l,An,f)})})}},fp=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},dp=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Fh=class extends Ys{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,_=e*l,g=_-l,p=-2*d+3*f,m=d-f,x=1-p,w=m-f+h;for(let y=0;y!==a;y++){let b=o[g+y+a],S=o[g+y+c]*u,T=o[_+y+a],E=o[_+y]*u;r[y]=x*b+w*S+p*T+m*E}return r}},hM=new gt,pp=class extends Fh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return hM.fromArray(r).normalize().toArray(r),r}},Vi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Va={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tg={9728:Tn,9729:Mn,9984:zu,9985:Aa,9986:vo,9987:rs},ng={33071:gs,33648:fa,10497:xr},Gd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fM={CUBICSPLINE:void 0,LINEAR:oo,STEP:ro},Wd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new fo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),s.DefaultMaterial}function Ro(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function tr(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function mM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gM(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xd(t.attributes):e=s.indices+":"+Xd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xd(s.targets[n]);return e}function Xd(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function gp(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _M(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vM=new Le,_p=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new uM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new mo(this.options.manager):this.textureLoader=new ql(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ro(r,a,i),tr(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ks.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Gd[i.type],a=Va[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ht(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Gd[i.type],l=Va[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,g,p;if(d&&d!==h){let m=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,w=t.cache.get(x);w||(g=new l(a,m*d,i.count*d/u),w=new va(g,d/u),t.cache.add(x,w)),p=new ya(w,c,f%d/u,_)}else a===null?g=new l(i.count*c):g=new l(a,f,i.count*c),p=new ht(g,c,_);if(i.sparse!==void 0){let m=Gd.SCALAR,x=Va[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,b=new x(o[1],w,i.sparse.count*m),S=new l(o[2],y,i.sparse.count*c);a!==null&&(p=new ht(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let T=0,E=b.length;T<E;T++){let v=b[T];if(p.setX(v,S[T*c]),c>=2&&p.setY(v,S[T*c+1]),c>=3&&p.setZ(v,S[T*c+2]),c>=4&&p.setW(v,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=_}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=tg[f.magFilter]||Mn,u.minFilter=tg[f.minFilter]||rs,u.wrapS=ng[f.wrapS]||xr,u.wrapT=ng[f.wrapT]||xr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Tn&&u.minFilter!==Mn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let p=new hn(g);p.needsUpdate=!0,f(p)}),t.load(Ks.resolveURL(h,r.path),_,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),tr(h,o),h.userData.mimeType=o.mimeType||_M(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ma,si.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ba,si.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return fo}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let h=i[ot.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],An),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,sn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Nt);let u=r.alphaMode||Wd.OPAQUE;if(u===Wd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Wd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==wi&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==wi&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==wi){let h=r.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],An)}return r.emissiveTexture!==void 0&&o!==wi&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,sn)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),tr(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ro(i,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ig(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=gM(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=ig(new Cn,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?dM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,_=u.length;d<_;d++){let g=u[d],p=o[d],m,x=l[d];if(p.mode===Vi.TRIANGLES||p.mode===Vi.TRIANGLE_STRIP||p.mode===Vi.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Dl(g,x):new _t(g,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Vi.TRIANGLE_STRIP?m.geometry=Hd(m.geometry,sc):p.mode===Vi.TRIANGLE_FAN&&(m.geometry=Hd(m.geometry,Ia));else if(p.mode===Vi.LINES)m=new Ul(g,x);else if(p.mode===Vi.LINE_STRIP)m=new ho(g,x);else if(p.mode===Vi.LINE_LOOP)m=new Nl(g,x);else if(p.mode===Vi.POINTS)m=new Fl(g,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&mM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),tr(m,r),p.extensions&&Ro(i,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,_=h.length;d<_;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ro(i,h[0],r),h[0];let f=new is;r.extensions&&Ro(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,_=h.length;d<_;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(li.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ss(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),tr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Le;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new kl(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],_=i.samplers[d.sampler],g=d.target,p=g.node,m=i.parameters!==void 0?i.parameters[_.input]:_.input,x=i.parameters!==void 0?i.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(_),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],_=h[2],g=h[3],p=h[4],m=[];for(let x=0,w=f.length;x<w;x++){let y=f[x],b=d[x],S=_[x],T=g[x],E=p[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let v=n._createAnimationTracks(y,b,S,T,E);if(v)for(let M=0;M<v.length;M++)m.push(v[M])}return new po(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,vM)});for(let d=0,_=h.length;d<_;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new xa:l.length>1?u=new is:l.length===1?u=l[0]:u=new Yt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),tr(u,r),r.extensions&&Ro(n,u,r),r.matrix!==void 0){let h=new Le;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new is;n.name&&(r.name=i.createUniqueName(n.name)),tr(r,n),n.extensions&&Ro(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof si||f instanceof hn)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Cr[r.path]===Cr.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Cr[r.path]){case Cr.weights:l=xs;break;case Cr.rotation:l=bs;break;case Cr.translation:case Cr.scale:l=Ms;break;default:switch(n.itemSize){case 1:l=xs;break;case 2:case 3:default:l=Ms;break}break}let u=i.interpolation!==void 0?fM[i.interpolation]:oo,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let _=new l(c[f]+"."+Cr[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gp(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof bs?pp:Fh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yM(s,e,t){let n=e.attributes,i=new Rn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let u=gp(Va[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){let g=gp(Va[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ii;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ig(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=mp[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return lt.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),tr(s,e),yM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?pM(s,e.targets,t):s})}function nr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function fg(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ga={duration:.5,overwrite:!1,delay:0},Np,In,Bt,Gi=1e8,Lt=1/Gi,Tp=Math.PI*2,xM=Tp/4,bM=0,dg=Math.sqrt,MM=Math.cos,wM=Math.sin,mn=function(e){return typeof e=="string"},$t=function(e){return typeof e=="function"},sr=function(e){return typeof e=="number"},Yh=function(e){return typeof e>"u"},Ps=function(e){return typeof e=="object"},pi=function(e){return e!==!1},Fp=function(){return typeof window<"u"},Oh=function(e){return $t(e)||mn(e)},pg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Fn=Array.isArray,Ap=/(?:-?\.?\d|\.)+/gi,Op=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Lo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,vp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Bp=/[+-]=-?[.\d]+/,mg=/[^,'"\[\]\s]+/gi,SM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,jt,Rs,Ep,zp,Ai={},Hh={},gg,_g=function(e){return(Hh=Wa(e,Ai))&&On},jh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Mc=function(e,t){return!t&&console.warn(e)},vg=function(e,t){return e&&(Ai[e]=t)&&Hh&&(Hh[e]=t)||Ai},wc=function(){return 0},TM={suppressEvents:!0,isStart:!0,kill:!1},Bh={suppressEvents:!0,kill:!1},AM={suppressEvents:!0},Vp={},Ir=[],Rp={},yg,fi={},yp={},rg=30,zh=[],Hp="",Gp=function(e){var t=e[0],n,i;if(Ps(t)||$t(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=zh.length;i--&&!zh[i].targetTest(t););n=zh[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Yp(e[i],n)))||e.splice(i,1);return e},Lr=function(e){return e._gsap||Gp(Wi(e))[0]._gsap},Wp=function(e,t,n){return(n=e[t])&&$t(n)?e[t]():Yh(n)&&e.getAttribute&&e.getAttribute(t)||n},Yn=function(e,t){return(e=e.split(",")).forEach(t)||e},Qt=function(e){return Math.round(e*1e5)/1e5||0},cn=function(e){return Math.round(e*1e7)/1e7||0},Do=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},EM=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Gh=function(){var e=Ir.length,t=Ir.slice(0),n,i;for(Rp={},Ir.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Xp=function(e){return!!(e._initted||e._startAt||e.add)},xg=function(e,t,n,i){Ir.length&&!In&&Gh(),e.render(t,n,i||!!(In&&t<0&&Xp(e))),Ir.length&&!In&&Gh()},bg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(mg).length<2?t:mn(e)?e.trim():e},Mg=function(e){return e},Ei=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},RM=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Wa=function(e,t){for(var n in t)e[n]=t[n];return e},og=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Ps(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Wh=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},yc=function(e){var t=e.parent||jt,n=e.keyframes?RM(Fn(e.keyframes)):Ei;if(pi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},CM=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},wg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Zh=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Dr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Co=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},PM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Cp=function(e,t,n,i){return e._startAt&&(In?e._startAt.revert(Bh):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},IM=function s(e){return!e||e._ts&&s(e.parent)},ag=function(e){return e._repeat?Xa(e._tTime,e=e.duration()+e._rDelay)*e:0},Xa=function(e,t){var n=Math.floor(e=cn(e/t));return e&&n===e?n-1:n},Xh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Kh=function(e){return e._end=cn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Lt)||0))},Jh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=cn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Kh(e),n._dirty||Co(n,e)),e},Sg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Xh(e.rawTime(),t),(!t._dur||Ac(0,t.totalDuration(),n)-t._tTime>Lt)&&t.render(n,!0)),Co(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Lt}},Cs=function(e,t,n,i){return t.parent&&Dr(t),t._start=cn((sr(n)?n:n||e!==jt?Hi(e,n,t):e._time)+t._delay),t._end=cn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),wg(e,t,"_first","_last",e._sort?"_start":0),Pp(t)||(e._recent=t),i||Sg(e,t),e._ts<0&&Jh(e,e._tTime),e},Tg=function(e,t){return(Ai.ScrollTrigger||jh("scrollTrigger",t))&&Ai.ScrollTrigger.create(t,e)},Ag=function(e,t,n,i,r){if(Kp(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!In&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&yg!==di.frame)return Ir.push(e),e._lazy=[r,i],1},LM=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Pp=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},DM=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&LM(e)&&!(!e._initted&&Pp(e))||(e._ts<0||e._dp._ts<0)&&!Pp(e))?0:1,a=e._rDelay,c=0,l,u,h;if(a&&e._repeat&&(c=Ac(0,e._tDur,t),u=Xa(c,a),e._yoyo&&u&1&&(o=1-o),u!==Xa(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||In||i||e._zTime===Lt||!t&&e._zTime){if(!e._initted&&Ag(e,t,i,n,c))return;for(h=e._zTime,e._zTime=t||(n?Lt:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=c,l=e._pt;l;)l.r(o,l.d),l=l._next;t<0&&Cp(e,t,n,!0),e._onUpdate&&!n&&Ti(e,"onUpdate"),c&&e._repeat&&!n&&e.parent&&Ti(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Dr(e,1),!n&&!In&&(Ti(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},kM=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},qa=function(e,t,n,i){var r=e._repeat,o=cn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:cn(o*(r+1)+e._rDelay*r):o,a>0&&!i&&Jh(e,e._tTime=e._tDur*a),e.parent&&Kh(e),n||Co(e.parent,e),e},lg=function(e){return e instanceof Pn?Co(e):qa(e,e._dur)},UM={_start:0,endTime:wc,totalDuration:wc},Hi=function s(e,t,n){var i=e.labels,r=e._recent||UM,o=e.duration()>=Gi?r.endTime(!1):e._dur,a,c,l;return mn(t)&&(isNaN(t)||t in i)?(c=t.charAt(0),l=t.substr(-1)==="%",a=t.indexOf("="),c==="<"||c===">"?(a>=0&&(t=t.replace(/=/,"")),(c==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(c=parseFloat(t.charAt(a-1)+t.substr(a+1)),l&&n&&(c=c/100*(Fn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+c:o+c)):t==null?o:+t},xc=function(e,t,n){var i=sr(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,c;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,c=n;c&&!("immediateRender"in a);)a=c.vars.defaults||{},c=pi(c.vars.inherit)&&c.parent;o.immediateRender=pi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new on(t[0],o,t[r+1])},kr=function(e,t){return e||e===0?t(e):t},Ac=function(e,t,n){return n<e?e:n>t?t:n},Ln=function(e,t){return!mn(e)||!(t=SM.exec(e))?"":t[1]},NM=function(e,t,n){return kr(n,function(i){return Ac(e,t,i)})},Ip=[].slice,Eg=function(e,t){return e&&Ps(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ps(e[0]))&&!e.nodeType&&e!==Rs},FM=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return mn(i)&&!t||Eg(i,1)?(r=n).push.apply(r,Wi(i)):n.push(i)})||n},Wi=function(e,t,n){return Bt&&!t&&Bt.selector?Bt.selector(e):mn(e)&&!n&&(Ep||!Ya())?Ip.call((t||zp).querySelectorAll(e),0):Fn(e)?FM(e,n):Eg(e)?Ip.call(e,0):e?[e]:[]},Lp=function(e){return e=Wi(e)[0]||Mc("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Wi(t,n.querySelectorAll?n:n===e?Mc("Invalid scope")||zp.createElement("div"):e)}},Rg=function(e){return e.sort(function(){return .5-Math.random()})},Cg=function(e){if($t(e))return e;var t=Ps(e)?e:{each:e},n=Po(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,c=isNaN(i)||a,l=t.axis,u=i,h=i;return mn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&c&&(u=i[0],h=i[1]),function(f,d,_){var g=(_||t).length,p=o[g],m,x,w,y,b,S,T,E,v;if(!p){if(v=t.grid==="auto"?0:(t.grid||[1,Gi])[1],!v){for(T=-Gi;T<(T=_[v++].getBoundingClientRect().left)&&v<g;);v<g&&v--}for(p=o[g]=[],m=c?Math.min(v,g)*u-.5:i%v,x=v===Gi?0:c?g*h/v-.5:i/v|0,T=0,E=Gi,S=0;S<g;S++)w=S%v-m,y=x-(S/v|0),p[S]=b=l?Math.abs(l==="y"?y:w):dg(w*w+y*y),b>T&&(T=b),b<E&&(E=b);i==="random"&&Rg(p),p.max=T-E,p.min=E,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(v>g?g-1:l?l==="y"?g/v:v:Math.max(v,g/v))||0)*(i==="edges"?-1:1),p.b=g<0?r-g:r,p.u=Ln(t.amount||t.each)||0,n=n&&g<0?Og(n):n}return g=(p[f]-p.min)/p.max||0,cn(p.b+(n?n(g):g)*p.v)+p.u}},Dp=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=cn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(sr(n)?0:Ln(n))}},Pg=function(e,t){var n=Fn(e),i,r;return!n&&Ps(e)&&(i=n=e.radius||Gi,e.values?(e=Wi(e.values),(r=!sr(e[0]))&&(i*=i)):e=Dp(e.increment)),kr(t,n?$t(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),c=parseFloat(r?o.y:0),l=Gi,u=0,h=e.length,f,d;h--;)r?(f=e[h].x-a,d=e[h].y-c,f=f*f+d*d):f=Math.abs(e[h]-a),f<l&&(l=f,u=h);return u=!i||l<=i?e[u]:o,r||u===o||sr(o)?u:u+Ln(o)}:Dp(e))},Ig=function(e,t,n,i){return kr(Fn(e)?!t:n===!0?!!(n=0):!i,function(){return Fn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},OM=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},BM=function(e,t){return function(n){return e(parseFloat(n))+(t||Ln(n))}},zM=function(e,t,n){return Dg(e,t,0,1,n)},Lg=function(e,t,n){return kr(n,function(i){return e[~~t(i)]})},VM=function s(e,t,n){var i=t-e;return Fn(e)?Lg(e,s(0,e.length),t):kr(n,function(r){return(i+(r-e)%i)%i+e})},HM=function s(e,t,n){var i=t-e,r=i*2;return Fn(e)?Lg(e,s(0,e.length-1),t):kr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},ja=function(e){for(var t=0,n="",i,r,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",r=e.substr(i+7,o-i-7).match(a?mg:Ap),n+=e.substr(t,i-t)+Ig(a?r:+r[0],a?0:+r[1],+r[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},Dg=function(e,t,n,i,r){var o=t-e,a=i-n;return kr(r,function(c){return n+((c-e)/o*a||0)})},GM=function s(e,t,n,i){var r=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!r){var o=mn(e),a={},c,l,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Fn(e)&&!Fn(t)){for(u=[],h=e.length,f=h-2,l=1;l<h;l++)u.push(s(e[l-1],e[l]));h--,r=function(_){_*=h;var g=Math.min(f,~~_);return u[g](_-g)},n=t}else i||(e=Wa(Fn(e)?[]:{},e));if(!u){for(c in t)jp.call(a,e,c,"get",t[c]);r=function(_){return Qp(_,a)||(o?e.p:e)}}}return kr(n,r)},cg=function(e,t,n){var i=e.labels,r=Gi,o,a,c;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(c=o,r=a);return c},Ti=function(e,t,n){var i=e.vars,r=i[t],o=Bt,a=e._ctx,c,l,u;if(r)return c=i[t+"Params"],l=i.callbackScope||e,n&&Ir.length&&Gh(),a&&(Bt=a),u=c?r.apply(l,c):r.call(l),Bt=o,u},_c=function(e){return Dr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!In),e.progress()<1&&Ti(e,"onInterrupt"),e},Ha,kg=[],Ug=function(e){if(e)if(e=!e.name&&e.default||e,Fp()||e.headless){var t=e.name,n=$t(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:wc,render:Qp,add:jp,kill:rw,modifier:sw,rawVars:0},o={targetTest:0,get:0,getSetter:$h,aliases:{},register:0};if(Ya(),e!==i){if(fi[t])return;Ei(i,Ei(Wh(e,r),o)),Wa(i.prototype,Wa(r,Wh(e,o))),fi[i.prop=t]=i,e.targetTest&&(zh.push(i),Vp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}vg(t,i),e.register&&e.register(On,i,jn)}else kg.push(e)},It=255,vc={aqua:[0,It,It],lime:[0,It,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,It],navy:[0,0,128],white:[It,It,It],olive:[128,128,0],yellow:[It,It,0],orange:[It,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[It,0,0],pink:[It,192,203],cyan:[0,It,It],transparent:[It,It,It,0]},xp=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*It+.5|0},Ng=function(e,t,n){var i=e?sr(e)?[e>>16,e>>8&It,e&It]:0:vc.black,r,o,a,c,l,u,h,f,d,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),vc[e])i=vc[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&It,i&It,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&It,e&It]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(Ap),!t)c=+i[0]%360/360,l=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(l+1):u+l-u*l,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=xp(c+1/3,r,o),i[1]=xp(c,r,o),i[2]=xp(c-1/3,r,o);else if(~e.indexOf("="))return i=e.match(Op),n&&i.length<4&&(i[3]=1),i}else i=e.match(Ap)||vc.transparent;i=i.map(Number)}return t&&!_&&(r=i[0]/It,o=i[1]/It,a=i[2]/It,h=Math.max(r,o,a),f=Math.min(r,o,a),u=(h+f)/2,h===f?c=l=0:(d=h-f,l=u>.5?d/(2-h-f):d/(h+f),c=h===r?(o-a)/d+(o<a?6:0):h===o?(a-r)/d+2:(r-o)/d+4,c*=60),i[0]=~~(c+.5),i[1]=~~(l*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Fg=function(e){var t=[],n=[],i=-1;return e.split(ir).forEach(function(r){var o=r.match(Lo)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},ug=function(e,t,n){var i="",r=(e+i).match(ir),o=t?"hsla(":"rgba(",a=0,c,l,u,h;if(!r)return e;if(r=r.map(function(f){return(f=Ng(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Fg(e),c=n.c,c.join(i)!==u.c.join(i)))for(l=e.replace(ir,"1").split(Lo),h=l.length-1;a<h;a++)i+=l[a]+(~c.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!l)for(l=e.split(ir),h=l.length-1;a<h;a++)i+=l[a]+r[a];return i+l[h]},ir=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in vc)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),WM=/hsl[a]?\(/,qp=function(e){var t=e.join(" "),n;if(ir.lastIndex=0,ir.test(t))return n=WM.test(t),e[1]=ug(e[1],n),e[0]=ug(e[0],n,Fg(e[1])),!0},Sc,di=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],c,l,u,h,f,d,_=function g(p){var m=s()-i,x=p===!0,w,y,b,S;if((m>e||m<0)&&(n+=m-t),i+=m,b=i-n,w=b-o,(w>0||x)&&(S=++h.frame,f=b-h.time*1e3,h.time=b=b/1e3,o+=w+(w>=r?4:r-w),y=1),x||(c=l(g)),y)for(d=0;d<a.length;d++)a[d](b,f,S,p)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){gg&&(!Ep&&Fp()&&(Rs=Ep=window,zp=Rs.document||{},Ai.gsap=On,(Rs.gsapVersions||(Rs.gsapVersions=[])).push(On.version),_g(Hh||Rs.GreenSockGlobals||!Rs.gsap&&Rs||{}),kg.forEach(Ug)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,c&&h.sleep(),l=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},Sc=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Sc=0,l=wc},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){r=1e3/(p||240),o=h.time*1e3+r},add:function(p,m,x){var w=m?function(y,b,S,T){p(y,b,S,T),h.remove(w)}:p;return h.remove(p),a[x?"unshift":"push"](w),Ya(),w},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h})(),Ya=function(){return!Sc&&di.wake()},ut={},XM=/^[\d.\-M][\d.\-,\s]/,qM=/["']/g,YM=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,c,l;r<o;r++)c=n[r],a=r!==o-1?c.lastIndexOf(","):c.length,l=c.substr(0,a),t[i]=isNaN(l)?l.replace(qM,"").trim():+l,i=c.substr(a+1).trim();return t},jM=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},ZM=function(e){var t=(e+"").split("("),n=ut[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[YM(t[1])]:jM(e).split(",").map(bg)):ut._CE&&XM.test(e)?ut._CE("",e):n},Og=function(e){return function(t){return 1-e(1-t)}},Bg=function s(e,t){for(var n=e._first,i;n;)n instanceof Pn?s(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?s(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},Po=function(e,t){return e&&($t(e)?e:ut[e]||ZM(e))||t},ko=function(e,t,n,i){n===void 0&&(n=function(c){return 1-t(1-c)}),i===void 0&&(i=function(c){return c<.5?t(c*2)/2:1-t((1-c)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return Yn(e,function(a){ut[a]=Ai[a]=r,ut[o=a.toLowerCase()]=n;for(var c in r)ut[o+(c==="easeIn"?".in":c==="easeOut"?".out":".inOut")]=ut[a+"."+c]=r[c]}),r},zg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},bp=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/Tp*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*wM((u-o)*r)+1},c=e==="out"?a:e==="in"?function(l){return 1-a(1-l)}:zg(a);return r=Tp/r,c.config=function(l,u){return s(e,l,u)},c},Mp=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:zg(n);return i.config=function(r){return s(e,r)},i};Yn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;ko(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ut.Linear.easeNone=ut.none=ut.Linear.easeIn;ko("Elastic",bp("in"),bp("out"),bp());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};ko("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);ko("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});ko("Circ",function(s){return-(dg(1-s*s)-1)});ko("Sine",function(s){return s===1?1:-MM(s*xM)+1});ko("Back",Mp("in"),Mp("out"),Mp());ut.SteppedEase=ut.steps=Ai.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-Lt;return function(a){return((i*Ac(0,o,a)|0)+r)*n}}};Ga.ease=ut["quad.out"];Yn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Hp+=s+","+s+"Params,"});var Yp=function(e,t){this.id=bM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Wp,this.set=t?t.getSetter:$h},Tc=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,qa(this,+t.duration,1,1),this.data=t.data,Bt&&(this._ctx=Bt,Bt.data.push(this)),Sc||di.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,qa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ya(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Jh(this,n),!r._dp||r.parent||Sg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Cs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Lt||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),xg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+ag(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+ag(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Xa(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Lt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Xh(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Lt?0:this._rts,this.totalTime(Ac(-Math.abs(this._delay),this.totalDuration(),r),i!==!1),Kh(this),PM(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ya(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Lt&&(this._tTime-=Lt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Cs(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(pi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Xh(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=AM);var i=In;return In=n,Xp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),In=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,lg(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,lg(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Hi(this,n),pi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,pi(i)),this._dur||(this._zTime=-Lt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Lt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Lt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Lt)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(r){var o=$t(n)?n:Mg,a=function(){var l=i.then;i.then=null,$t(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=l),r(o),i.then=l};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){_c(this)},s})();Ei(Tc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Lt,_prom:0,_ps:!1,_rts:1});var Pn=(function(s){fg(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=pi(n.sortChildren),jt&&Cs(n.parent||jt,nr(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Tg(nr(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return xc(0,arguments,this),this},t.from=function(i,r,o){return xc(1,arguments,this),this},t.fromTo=function(i,r,o,a){return xc(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,yc(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new on(i,r,Hi(this,o),1),this},t.call=function(i,r,o){return Cs(this,on.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,c,l,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=u,o.parent=this,new on(i,o,Hi(this,c)),this},t.staggerFrom=function(i,r,o,a,c,l,u){return o.runBackwards=1,yc(o).immediateRender=pi(o.immediateRender),this.staggerTo(i,r,o,a,c,l,u)},t.staggerFromTo=function(i,r,o,a,c,l,u,h){return a.startAt=o,yc(a).immediateRender=pi(a.immediateRender),this.staggerTo(i,r,a,c,l,u,h)},t.render=function(i,r,o){var a=this._time,c=this._dirty?this.totalDuration():this._tDur,l=this._dur,u=i<=0?0:cn(i),h=this._zTime<0!=i<0&&(this._initted||!l),f,d,_,g,p,m,x,w,y,b,S,T;if(this!==jt&&u>c&&i>=0&&(u=c),u!==this._tTime||o||h){if(a!==this._time&&l&&(u+=this._time-a,i+=this._time-a),f=u,y=this._start,w=this._ts,m=!w,h&&(l||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,p=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(f=cn(u%p),u===c?(g=this._repeat,f=l):(b=cn(u/p),g=~~b,g&&g===b&&(f=l,g--),f>l&&(f=l)),b=Xa(this._tTime,p),!a&&this._tTime&&b!==g&&this._tTime-b*p-this._dur<=0&&(b=g),S&&g&1&&(f=l-f,T=1),g!==b&&!this._lock){var E=S&&b&1,v=E===(S&&g&1);if(g<b&&(E=!E),a=E?0:u%l?l:u,this._lock=1,this.render(a||(T?0:cn(g*p)),r,!l)._lock=0,this._tTime=u,!r&&this.parent&&Ti(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,c=this._tDur,v&&(this._lock=2,a=E?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Bg(this,T)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=kM(this,cn(a),cn(f)),x&&(u-=f-(f=x._start))),this._tTime=u,this._time=f,this._act=!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&!r&&!b&&(Ti(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(_=d._next,(d._act||f>=d._start)&&d._ts&&x!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,o),f!==this._time||!this._ts&&!m){x=0,_&&(u+=this._zTime=-Lt);break}}d=_}else{d=this._last;for(var M=i<0?i:f;d;){if(_=d._prev,(d._act||M<=d._end)&&d._ts&&x!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(M-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(M-d._start)*d._ts,r,o||In&&Xp(d)),f!==this._time||!this._ts&&!m){x=0,_&&(u+=this._zTime=M?-Lt:Lt);break}}d=_}}if(x&&!r&&(this.pause(),x.render(f>=a?0:-Lt)._zTime=f>=a?1:-1,this._ts))return this._start=y,Kh(this),this.render(i,r,o);this._onUpdate&&!r&&Ti(this,"onUpdate",!0),(u===c&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(u===c&&this._ts>0||!u&&this._ts<0)&&Dr(this,1),!r&&!(i<0&&!a)&&(u||a||!c)&&(Ti(this,u===c&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<c&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(sr(r)||(r=Hi(this,r,i)),!(i instanceof Tc)){if(Fn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(mn(i))return this.addLabel(i,r);if($t(i))i=on.delayedCall(0,i);else return this}return this!==i?Cs(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Gi);for(var c=[],l=this._first;l;)l._start>=a&&(l instanceof on?r&&c.push(l):(o&&c.push(l),i&&c.push.apply(c,l.getChildren(!0,r,o)))),l=l._next;return c},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return mn(i)?this.removeLabel(i):$t(i)?this.killTweensOf(i):(i.parent===this&&Zh(this,i),i===this._recent&&(this._recent=this._last),Co(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=cn(di.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Hi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=on.delayedCall(0,r||wc,o);return a.data="isPause",this._hasPause=1,Cs(this,a,Hi(this,i))},t.removePause=function(i){var r=this._first;for(i=Hi(this,i);r;)r._start===i&&r.data==="isPause"&&Dr(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),c=a.length;c--;)Pr!==a[c]&&a[c].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Wi(i),c=this._first,l=sr(r),u;c;)c instanceof on?EM(c._targets,a)&&(l?(!Pr||c._initted&&c._ts)&&c.globalTime(0)<=r&&c.globalTime(c.totalDuration())>r:!r||c.isActive())&&o.push(c):(u=c.getTweensOf(a,r)).length&&o.push.apply(o,u),c=c._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=Hi(o,i),c=r,l=c.startAt,u=c.onStart,h=c.onStartParams,f=c.immediateRender,d,_=on.to(o,Ei({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||Lt,onStart:function(){if(o.pause(),!d){var p=r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());_._dur!==p&&qa(_,p,0,1).render(_._time,!0,!0),d=1}u&&u.apply(_,h||[])}},r));return f?_.render(0):_},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,Ei({startAt:{time:Hi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),cg(this,Hi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),cg(this,Hi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Lt)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);for(var a=this._first,c=this.labels,l;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(l in c)c[l]>=o&&(c[l]+=i);return Co(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Co(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,c=Gi,l,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>c&&o._sort&&a._ts&&!o._lock?(o._lock=1,Cs(o,a,u-a._delay,1)._lock=0):c=u,u<0&&a._ts&&(r-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),c=0),a._end>r&&a._ts&&(r=a._end),a=l;qa(o,o===jt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(jt._ts&&(xg(jt,Xh(i,jt)),yg=di.frame),di.frame>=rg){rg+=mi.autoSleep||120;var r=jt._first;if((!r||!r._ts)&&mi.autoSleep&&di._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||di.sleep()}}},e})(Tc);Ei(Pn.prototype,{_lock:0,_hasPause:0,_forcing:0});var KM=function(e,t,n,i,r,o,a){var c=new jn(this._pt,e,t,0,1,$p,null,r),l=0,u=0,h,f,d,_,g,p,m,x;for(c.b=n,c.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=ja(i)),o&&(x=[n,i],o(x,e,t),n=x[0],i=x[1]),f=n.match(vp)||[];h=vp.exec(i);)_=h[0],g=i.substring(l,h.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),_!==f[u++]&&(p=parseFloat(f[u-1])||0,c._pt={_next:c._pt,p:g||u===1?g:",",s:p,c:_.charAt(1)==="="?Do(p,_)-p:parseFloat(_)-p,m:d&&d<4?Math.round:0},l=vp.lastIndex);return c.c=l<i.length?i.substring(l,i.length):"",c.fp=a,(Bp.test(i)||m)&&(c.e=0),this._pt=c,c},jp=function(e,t,n,i,r,o,a,c,l,u){$t(i)&&(i=i(r||0,e,o));var h=e[t],f=n!=="get"?n:$t(h)?l?e[t.indexOf("set")||!$t(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():h,d=$t(h)?l?tw:Gg:Jp,_;if(mn(i)&&(~i.indexOf("random(")&&(i=ja(i)),i.charAt(1)==="="&&(_=Do(f,i)+(Ln(f)||0),(_||_===0)&&(i=_))),!u||f!==i||kp)return!isNaN(f*i)&&i!==""?(_=new jn(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?iw:Wg,0,d),l&&(_.fp=l),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&jh(t,i),KM.call(this,e,t,f,i,d,c||mi.stringFilter,l))},JM=function(e,t,n,i,r){if($t(e)&&(e=bc(e,r,t,n,i)),!Ps(e)||e.style&&e.nodeType||Fn(e)||pg(e))return mn(e)?bc(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=bc(e[a],r,t,n,i);return o},Zp=function(e,t,n,i,r,o){var a,c,l,u;if(fi[e]&&(a=new fi[e]).init(r,a.rawVars?t[e]:JM(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=c=new jn(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==Ha))for(l=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)l[a._props[u]]=c;return a},Pr,kp,Kp=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,_=e._dur,g=e._startAt,p=e._targets,m=e.parent,x=m&&m.data==="nested"?m.vars.targets:p,w=e._overwrite==="auto"&&!Np,y=e.timeline,b,S,T,E,v,M,R,P,L,k,H,N,V;if(y&&(!f||!r)&&(r="none"),e._ease=Po(r,Ga.ease),e._yEase=h?Og(Po(h===!0?r:h,Ga.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!y&&!!i.runBackwards,!y||f&&!i.stagger){if(P=p[0]?Lr(p[0]).harness:0,N=P&&i[P.prop],b=Wh(i,Vp),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!d?g.render(-1,!0):g.revert(u&&_?Bh:TM),g._lazy=0),o){if(Dr(e._startAt=on.set(p,Ei({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&pi(c),startAt:null,delay:0,onUpdate:l&&function(){return Ti(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(In||!a&&!d)&&e._startAt.revert(Bh),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),T=Ei({overwrite:!1,data:"isFromStart",lazy:a&&!g&&pi(c),immediateRender:a,stagger:0,parent:m},b),N&&(T[P.prop]=N),Dr(e._startAt=on.set(p,T)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(In?e._startAt.revert(Bh):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Lt,Lt);else if(!t)return}for(e._pt=e._ptCache=0,c=_&&pi(c)||c&&!_,S=0;S<p.length;S++){if(v=p[S],R=v._gsap||Gp(p)[S]._gsap,e._ptLookup[S]=k={},Rp[R.id]&&Ir.length&&Gh(),H=x===p?S:x.indexOf(v),P&&(L=new P).init(v,N||b,e,H,x)!==!1&&(e._pt=E=new jn(e._pt,v,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(O){k[O]=E}),L.priority&&(M=1)),!P||N)for(T in b)fi[T]&&(L=Zp(T,b,e,H,v,x))?L.priority&&(M=1):k[T]=E=jp.call(e,v,T,"get",b[T],H,x,0,i.stringFilter);e._op&&e._op[S]&&e.kill(v,e._op[S]),w&&e._pt&&(Pr=e,jt.killTweensOf(v,k,e.globalTime(t)),V=!e.parent,Pr=0),e._pt&&c&&(Rp[R.id]=1)}M&&em(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!V,f&&t<=0&&y.render(Gi,!0,!0)},$M=function(e,t,n,i,r,o,a,c){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!l)for(l=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return kp=1,e.vars[t]="+=0",Kp(e,a),kp=0,c?Mc(t+" not eligible for reset"):1;l.push(u)}for(d=l.length;d--;)h=l[d],u=h._pt||h,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Qt(n)+Ln(h.e)),h.b&&(h.b=u.s+Ln(h.b))},QM=function(e,t){var n=e[0]?Lr(e[0]).harness:0,i=n&&n.aliases,r,o,a,c;if(!i)return t;r=Wa({},t);for(o in i)if(o in r)for(c=i[o].split(","),a=c.length;a--;)r[c[a]]=r[o];return r},ew=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Fn(t))a=n[e]||(n[e]=[]),t.forEach(function(c,l){return a.push({t:l/(t.length-1)*100,v:c,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},bc=function(e,t,n,i,r){return $t(e)?e.call(t,n,i,r):mn(e)&&~e.indexOf("random(")?ja(e):e},Vg=Hp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Hg={};Yn(Vg+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Hg[s]=1});var on=(function(s){fg(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:yc(i))||this;var c=a.vars,l=c.duration,u=c.delay,h=c.immediateRender,f=c.stagger,d=c.overwrite,_=c.keyframes,g=c.defaults,p=c.scrollTrigger,m=c.yoyoEase,x=i.parent||jt,w=(Fn(n)||pg(n)?sr(n[0]):"length"in i)?[n]:Wi(n),y,b,S,T,E,v,M,R;if(a._targets=w.length?Gp(w):Mc("GSAP target "+n+" not found. https://gsap.com",!mi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,_||f||Oh(l)||Oh(u)){if(i=a.vars,y=a.timeline=new Pn({data:"nested",defaults:g||{},targets:x&&x.data==="nested"?x.vars.targets:w}),y.kill(),y.parent=y._dp=nr(a),y._start=0,f||Oh(l)||Oh(u)){if(T=w.length,M=f&&Cg(f),Ps(f))for(E in f)~Vg.indexOf(E)&&(R||(R={}),R[E]=f[E]);for(b=0;b<T;b++)S=Wh(i,Hg),S.stagger=0,m&&(S.yoyoEase=m),R&&Wa(S,R),v=w[b],S.duration=+bc(l,nr(a),b,v,w),S.delay=(+bc(u,nr(a),b,v,w)||0)-a._delay,!f&&T===1&&S.delay&&(a._delay=u=S.delay,a._start+=u,S.delay=0),y.to(v,S,M?M(b,v,w):0),y._ease=ut.none;y.duration()?l=u=0:a.timeline=0}else if(_){yc(Ei(y.vars.defaults,{ease:"none"})),y._ease=Po(_.ease||i.ease||"none");var P=0,L,k,H;if(Fn(_))_.forEach(function(N){return y.to(w,N,">")}),y.duration();else{S={};for(E in _)E==="ease"||E==="easeEach"||ew(E,_[E],S,_.easeEach);for(E in S)for(L=S[E].sort(function(N,V){return N.t-V.t}),P=0,b=0;b<L.length;b++)k=L[b],H={ease:k.e,duration:(k.t-(b?L[b-1].t:0))/100*l},H[E]=k.v,y.to(w,H,P),P+=H.duration;y.duration()<l&&y.to({},{duration:l-y.duration()})}}l||a.duration(l=y.duration())}else a.timeline=0;return d===!0&&!Np&&(Pr=nr(a),jt.killTweensOf(w),Pr=0),Cs(x,nr(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!l&&!_&&a._start===cn(x._time)&&pi(h)&&IM(nr(a))&&x.data!=="nested")&&(a._tTime=-Lt,a.render(Math.max(0,-u)||0)),p&&Tg(nr(a),p),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,c=this._tDur,l=this._dur,u=i<0,h=i>c-Lt&&!u?c:i<Lt?0:i,f,d,_,g,p,m,x,w,y;if(!l)DM(this,i,r,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,w=this.timeline,this._repeat){if(g=l+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,o);if(f=cn(h%g),h===c?(_=this._repeat,f=l):(p=cn(h/g),_=~~p,_&&_===p?(f=l,_--):f>l&&(f=l)),m=this._yoyo&&_&1,m&&(y=this._yEase,f=l-f),p=Xa(this._tTime,g),f===a&&!o&&this._initted&&_===p)return this._tTime=h,this;_!==p&&(w&&this._yEase&&Bg(w,m),this.vars.repeatRefresh&&!m&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(cn(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(Ag(this,u?i:f,o,r,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==p))return this;if(l!==this._dur)return this.render(i,r,o)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=x=(y||this._ease)(f/l),this._from&&(this.ratio=x=1-x),!a&&h&&!r&&!p&&(Ti(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(x,d.d),d=d._next;w&&w.render(i<0?i:w._dur*w._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Cp(this,i,r,o),Ti(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!r&&this.parent&&Ti(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Cp(this,i,!0,!0),(i||!l)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Dr(this,1),!r&&!(u&&!a)&&(h||a||m)&&(Ti(this,h===c?"onComplete":"onReverseComplete",!0),this._prom&&!(h<c&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,c){Sc||di.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Kp(this,l),u=this._ease(l/this._dur),$M(this,i,r,o,a,u,l,c)?this.resetTo(i,r,o,a,1):(Jh(this,0),this.parent||wg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?_c(this):this.scrollTrigger&&this.scrollTrigger.kill(!!In),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Pr&&Pr.vars.overwrite!==!0)._first||_c(this),this.parent&&o!==this.timeline.totalDuration()&&qa(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,c=i?Wi(i):a,l=this._ptLookup,u=this._pt,h,f,d,_,g,p,m;if((!r||r==="all")&&CM(a,c))return r==="all"&&(this._pt=0),_c(this);for(h=this._op=this._op||[],r!=="all"&&(mn(r)&&(g={},Yn(r,function(x){return g[x]=1}),r=g),r=QM(a,r)),m=a.length;m--;)if(~c.indexOf(a[m])){f=l[m],r==="all"?(h[m]=r,_=f,d={}):(d=h[m]=h[m]||{},_=r);for(g in _)p=f&&f[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&Zh(this,p,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&u&&_c(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return xc(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return xc(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return jt.killTweensOf(i,r,o)},e})(Tc);Ei(on.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Yn("staggerTo,staggerFrom,staggerFromTo",function(s){on[s]=function(){var e=new Pn,t=Ip.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Jp=function(e,t,n){return e[t]=n},Gg=function(e,t,n){return e[t](n)},tw=function(e,t,n,i){return e[t](i.fp,n)},nw=function(e,t,n){return e.setAttribute(t,n)},$h=function(e,t){return $t(e[t])?Gg:Yh(e[t])&&e.setAttribute?nw:Jp},Wg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},iw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},$p=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Qp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},sw=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},rw=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Zh(this,t,"_pt"):t.dep||(n=1),t=i;return!n},ow=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},em=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},jn=(function(){function s(t,n,i,r,o,a,c,l,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Wg,this.d=c||this,this.set=l||Jp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=ow,this.m=n,this.mt=r,this.tween=i},s})();Yn(Hp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(s){return Vp[s]=1});Ai.TweenMax=Ai.TweenLite=on;Ai.TimelineLite=Ai.TimelineMax=Pn;jt=new Pn({sortChildren:!1,defaults:Ga,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});mi.stringFilter=qp;var Io=[],Vh={},aw=[],hg=0,lw=0,wp=function(e){return(Vh[e]||aw).map(function(t){return t()})},Up=function(){var e=Date.now(),t=[];e-hg>2&&(wp("matchMediaInit"),Io.forEach(function(n){var i=n.queries,r=n.conditions,o,a,c,l;for(a in i)o=Rs.matchMedia(i[a]).matches,o&&(c=1),o!==r[a]&&(r[a]=o,l=1);l&&(n.revert(),c&&t.push(n))}),wp("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),hg=e,wp("matchMedia"))},Xg=(function(){function s(t,n){this.selector=n&&Lp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=lw++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){$t(n)&&(r=i,i=n,n=$t);var o=this,a=function(){var l=Bt,u=o.selector,h;return l&&l!==o&&l.data.push(o),r&&(o.selector=Lp(r)),Bt=o,h=i.apply(o,arguments),$t(h)&&o._r.push(h),Bt=l,o.selector=u,o.isReverted=!1,h};return o.last=a,n===$t?a(o,function(c){return o.add(null,c)}):n?o[n]=a:a},e.ignore=function(n){var i=Bt;Bt=null,n(this),Bt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof on&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),c=r.data.length,l;c--;)l=r.data[c],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),c=r.data.length;c--;)l=r.data[c],l instanceof Pn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof on)&&l.revert&&l.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Io.length;o--;)Io[o].id===this.id&&Io.splice(o,1)},e.revert=function(n){this.kill(n||{})},s})(),cw=(function(){function s(t){this.contexts=[],this.scope=t,Bt&&Bt.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Ps(n)||(n={matches:n});var o=new Xg(0,r||this.scope),a=o.conditions={},c,l,u;Bt&&!o.selector&&(o.selector=Bt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(l in n)l==="all"?u=1:(c=Rs.matchMedia(n[l]),c&&(Io.indexOf(o)<0&&Io.push(o),(a[l]=c.matches)&&(u=1),c.addListener?c.addListener(Up):c.addEventListener("change",Up)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),qh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Ug(i)})},timeline:function(e){return new Pn(e)},getTweensOf:function(e,t){return jt.getTweensOf(e,t)},getProperty:function(e,t,n,i){mn(e)&&(e=Wi(e)[0]);var r=Lr(e||{}).get,o=n?Mg:bg;return n==="native"&&(n=""),e&&(t?o((fi[t]&&fi[t].get||r)(e,t,n,i)):function(a,c,l){return o((fi[a]&&fi[a].get||r)(e,a,c,l))})},quickSetter:function(e,t,n){if(e=Wi(e),e.length>1){var i=e.map(function(u){return On.quickSetter(u,t,n)}),r=i.length;return function(u){for(var h=r;h--;)i[h](u)}}e=e[0]||{};var o=fi[t],a=Lr(e),c=a.harness&&(a.harness.aliases||{})[t]||t,l=o?function(u){var h=new o;Ha._pt=0,h.init(e,n?u+n:u,Ha,0,[e]),h.render(1,h),Ha._pt&&Qp(1,Ha)}:a.set(e,c);return o?l:function(u){return l(e,c,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=On.to(e,Ei((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(c,l,u){return r.resetTo(t,c,l,u)};return o.tween=r,o},isTweening:function(e){return jt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Po(e.ease,Ga.ease)),og(Ga,e||{})},config:function(e){return og(mi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!fi[a]&&!Ai[a]&&Mc(t+" effect requires "+a+" plugin.")}),yp[t]=function(a,c,l){return n(Wi(a),Ei(c||{},r),l)},o&&(Pn.prototype[t]=function(a,c,l){return this.add(yp[t](a,Ps(c)?c:(l=c)&&{},this),l)})},registerEase:function(e,t){ut[e]=Po(t)},parseEase:function(e,t){return arguments.length?Po(e,t):ut},getById:function(e){return jt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Pn(e),i,r;for(n.smoothChildTiming=pi(e.smoothChildTiming),jt.remove(n),n._dp=0,n._time=n._tTime=jt._time,i=jt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof on&&i.vars.onComplete===i._targets[0]))&&Cs(n,i,i._start-i._delay),i=r;return Cs(jt,n,0),n},context:function(e,t){return e?new Xg(e,t):Bt},matchMedia:function(e){return new cw(e)},matchMediaRefresh:function(){return Io.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Up()},addEventListener:function(e,t){var n=Vh[e]||(Vh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Vh[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:VM,wrapYoyo:HM,distribute:Cg,random:Ig,snap:Pg,normalize:zM,getUnit:Ln,clamp:NM,splitColor:Ng,toArray:Wi,selector:Lp,mapRange:Dg,pipe:OM,unitize:BM,interpolate:GM,shuffle:Rg},install:_g,effects:yp,ticker:di,updateRoot:Pn.updateRoot,plugins:fi,globalTimeline:jt,core:{PropTween:jn,globals:vg,Tween:on,Timeline:Pn,Animation:Tc,getCache:Lr,_removeLinkedListItem:Zh,reverting:function(){return In},context:function(e){return e&&Bt&&(Bt.data.push(e),e._ctx=Bt),Bt},suppressOverwrites:function(e){return Np=e}}};Yn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return qh[s]=on[s]});di.add(Pn.updateRoot);Ha=qh.to({},{duration:0});var uw=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},hw=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=uw(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},Sp=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var c,l;if(mn(r)&&(c={},Yn(r,function(u){return c[u]=1}),r=c),t){c={};for(l in r)c[l]=t(r[l]);r=c}hw(a,r)}}}},On=qh.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,c;this.tween=n;for(o in t)c=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(c||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=c,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)In?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Sp("roundProps",Dp),Sp("modifiers"),Sp("snap",Pg))||qh;on.version=Pn.version=On.version="3.13.0";gg=1;Fp()&&Ya();var fw=ut.Power0,dw=ut.Power1,pw=ut.Power2,mw=ut.Power3,gw=ut.Power4,_w=ut.Linear,vw=ut.Quad,yw=ut.Cubic,xw=ut.Quart,bw=ut.Quint,Mw=ut.Strong,ww=ut.Elastic,Sw=ut.Back,Tw=ut.SteppedEase,Aw=ut.Bounce,Ew=ut.Sine,Rw=ut.Expo,Cw=ut.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var qg,Ur,Ka,om,Oo,Pw,Yg,am,Iw=function(){return typeof window<"u"},or={},Fo=180/Math.PI,Ja=Math.PI/180,Za=Math.atan2,jg=1e8,lm=/([A-Z])/g,Lw=/(left|right|width|margin|padding|x)/i,Dw=/[\s,\(]\S/,Is={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},nm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},kw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Uw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Nw=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},n3=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},i3=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Fw=function(e,t,n){return e.style[t]=n},Ow=function(e,t,n){return e.style.setProperty(t,n)},Bw=function(e,t,n){return e._gsap[t]=n},zw=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Vw=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Hw=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},Zt="transform",gi=Zt+"Origin",Gw=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in or&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Is[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=rr(i,a)}):this.tfm[e]=o.x?o[e]:rr(i,e),e===gi&&(this.tfm.zOrigin=o.zOrigin);else return Is.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(Zt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(gi,t,"")),e=Zt}(r||t)&&this.props.push(e,t,r[e])},s3=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Ww=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(lm,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=am(),(!r||!r.isStart)&&!n[Zt]&&(s3(n),i.zOrigin&&n[gi]&&(n[gi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},r3=function(e,t){var n={target:e,props:[],revert:Ww,save:Gw};return e._gsap||On.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},o3,im=function(e,t){var n=Ur.createElementNS?Ur.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ur.createElement(e);return n&&n.style?n:Ur.createElement(e)},Xi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(lm,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,$a(t)||t,1)||""},Zg="O,Moz,ms,Ms,Webkit".split(","),$a=function(e,t,n){var i=t||Oo,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Zg[o]+e in r););return o<0?null:(o===3?"ms":o>=0?Zg[o]:"")+e},sm=function(){Iw()&&window.document&&(qg=window,Ur=qg.document,Ka=Ur.documentElement,Oo=im("div")||{style:{}},Pw=im("div"),Zt=$a(Zt),gi=Zt+"Origin",Oo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",o3=!!$a("perspective"),am=On.core.reverting,om=1)},Kg=function(e){var t=e.ownerSVGElement,n=im("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Ka.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Ka.removeChild(n),r},Jg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},a3=function(e){var t,n;try{t=e.getBBox()}catch{t=Kg(e),n=1}return t&&(t.width||t.height)||n||(t=Kg(e)),t&&!t.width&&!t.x&&!t.y?{x:+Jg(e,["x","cx","x1"])||0,y:+Jg(e,["y","cy","y1"])||0,width:0,height:0}:t},l3=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&a3(e))},Bo=function(e,t){if(t){var n=e.style,i;t in or&&t!==gi&&(t=Zt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(lm,"-$1").toLowerCase())):n.removeAttribute(t)}},Nr=function(e,t,n,i,r,o){var a=new jn(e._pt,t,n,0,1,o?i3:n3);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},$g={deg:1,rad:1,turn:1},Xw={grid:1,flex:1},Fr=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Oo.style,c=Lw.test(t),l=e.tagName.toLowerCase()==="svg",u=(l?"client":"offset")+(c?"Width":"Height"),h=100,f=i==="px",d=i==="%",_,g,p,m;if(i===o||!r||$g[i]||$g[o])return r;if(o!=="px"&&!f&&(r=s(e,t,n,"px")),m=e.getCTM&&l3(e),(d||o==="%")&&(or[t]||~t.indexOf("adius")))return _=m?e.getBBox()[c?"width":"height"]:e[u],Qt(d?r/_*h:r/100*_);if(a[c?"width":"height"]=h+(f?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!l?e:e.parentNode,m&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Ur||!g.appendChild)&&(g=Ur.body),p=g._gsap,p&&d&&p.width&&c&&p.time===di.time&&!p.uncache)return Qt(r/p.width*h);if(d&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=h+i,_=e[u],x?e.style[t]=x:Bo(e,t)}else(d||o==="%")&&!Xw[Xi(g,"display")]&&(a.position=Xi(e,"position")),g===e&&(a.position="static"),g.appendChild(Oo),_=Oo[u],g.removeChild(Oo),a.position="absolute";return c&&d&&(p=Lr(g),p.time=di.time,p.width=g[u]),Qt(f?_*r/h:_&&r?h/_*r:0)},rr=function(e,t,n,i){var r;return om||sm(),t in Is&&t!=="transform"&&(t=Is[t],~t.indexOf(",")&&(t=t.split(",")[0])),or[t]&&t!=="transform"?(r=Cc(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:ef(Xi(e,gi))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Qh[t]&&Qh[t](e,t,n)||Xi(e,t)||Wp(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Fr(e,t,r,n)+n:r},qw=function(e,t,n,i){if(!n||n==="none"){var r=$a(t,e,1),o=r&&Xi(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=Xi(e,"borderTopColor"))}var a=new jn(this._pt,e.style,t,0,1,$p),c=0,l=0,u,h,f,d,_,g,p,m,x,w,y,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Xi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=Xi(e,t)||i,g?e.style[t]=g:Bo(e,t)),u=[n,i],qp(u),n=u[0],i=u[1],f=n.match(Lo)||[],b=i.match(Lo)||[],b.length){for(;h=Lo.exec(i);)p=h[0],x=i.substring(c,h.index),_?_=(_+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(_=1),p!==(g=f[l++]||"")&&(d=parseFloat(g)||0,y=g.substr((d+"").length),p.charAt(1)==="="&&(p=Do(d,p)+y),m=parseFloat(p),w=p.substr((m+"").length),c=Lo.lastIndex-w.length,w||(w=w||mi.units[t]||y,c===i.length&&(i+=w,a.e+=w)),y!==w&&(d=Fr(e,t,g,w)||0),a._pt={_next:a._pt,p:x||l===1?x:",",s:d,c:m-d,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=c<i.length?i.substring(c,i.length):""}else a.r=t==="display"&&i==="none"?i3:n3;return Bp.test(i)&&(a.e=0),this._pt=a,a},Qg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Yw=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Qg[n]||n,t[1]=Qg[i]||i,t.join(" ")},jw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,c,l;if(r==="all"||r===!0)i.cssText="",c=1;else for(r=r.split(","),l=r.length;--l>-1;)a=r[l],or[a]&&(c=1,a=a==="transformOrigin"?gi:Zt),Bo(n,a);c&&(Bo(n,Zt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Cc(n,1),o.uncache=1,s3(i)))}},Qh={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new jn(e._pt,t,n,0,0,jw);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},Rc=[1,0,0,1,0,0],c3={},u3=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},e3=function(e){var t=Xi(e,Zt);return u3(t)?Rc:t.substr(7).match(Op).map(Qt)},cm=function(e,t){var n=e._gsap||Lr(e),i=e.style,r=e3(e),o,a,c,l;return n.svg&&e.getAttribute("transform")?(c=e.transform.baseVal.consolidate().matrix,r=[c.a,c.b,c.c,c.d,c.e,c.f],r.join(",")==="1,0,0,1,0,0"?Rc:r):(r===Rc&&!e.offsetParent&&e!==Ka&&!n.svg&&(c=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,a=e.nextElementSibling,Ka.appendChild(e)),r=e3(e),c?i.display=c:Bo(e,"display"),l&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ka.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},rm=function(e,t,n,i,r,o){var a=e._gsap,c=r||cm(e,!0),l=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=c[0],_=c[1],g=c[2],p=c[3],m=c[4],x=c[5],w=t.split(" "),y=parseFloat(w[0])||0,b=parseFloat(w[1])||0,S,T,E,v;n?c!==Rc&&(T=d*p-_*g)&&(E=y*(p/T)+b*(-g/T)+(g*x-p*m)/T,v=y*(-_/T)+b*(d/T)-(d*x-_*m)/T,y=E,b=v):(S=a3(e),y=S.x+(~w[0].indexOf("%")?y/100*S.width:y),b=S.y+(~(w[1]||w[0]).indexOf("%")?b/100*S.height:b)),i||i!==!1&&a.smooth?(m=y-l,x=b-u,a.xOffset=h+(m*d+x*g)-m,a.yOffset=f+(m*_+x*p)-x):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=b,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[gi]="0px 0px",o&&(Nr(o,a,"xOrigin",l,y),Nr(o,a,"yOrigin",u,b),Nr(o,a,"xOffset",h,a.xOffset),Nr(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+b)},Cc=function(e,t){var n=e._gsap||new Yp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",c=getComputedStyle(e),l=Xi(e,gi)||"0",u,h,f,d,_,g,p,m,x,w,y,b,S,T,E,v,M,R,P,L,k,H,N,V,O,Y,K,G,j,oe,ee,F;return u=h=f=g=p=m=x=w=y=0,d=_=1,n.svg=!!(e.getCTM&&l3(e)),c.translate&&((c.translate!=="none"||c.scale!=="none"||c.rotate!=="none")&&(i[Zt]=(c.translate!=="none"?"translate3d("+(c.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(c.rotate!=="none"?"rotate("+c.rotate+") ":"")+(c.scale!=="none"?"scale("+c.scale.split(" ").join(",")+") ":"")+(c[Zt]!=="none"?c[Zt]:"")),i.scale=i.rotate=i.translate="none"),T=cm(e,n.svg),n.svg&&(n.uncache?(O=e.getBBox(),l=n.xOrigin-O.x+"px "+(n.yOrigin-O.y)+"px",V=""):V=!t&&e.getAttribute("data-svg-origin"),rm(e,V||l,!!V||n.originIsAbsolute,n.smooth!==!1,T)),b=n.xOrigin||0,S=n.yOrigin||0,T!==Rc&&(R=T[0],P=T[1],L=T[2],k=T[3],u=H=T[4],h=N=T[5],T.length===6?(d=Math.sqrt(R*R+P*P),_=Math.sqrt(k*k+L*L),g=R||P?Za(P,R)*Fo:0,x=L||k?Za(L,k)*Fo+g:0,x&&(_*=Math.abs(Math.cos(x*Ja))),n.svg&&(u-=b-(b*R+S*L),h-=S-(b*P+S*k))):(F=T[6],oe=T[7],K=T[8],G=T[9],j=T[10],ee=T[11],u=T[12],h=T[13],f=T[14],E=Za(F,j),p=E*Fo,E&&(v=Math.cos(-E),M=Math.sin(-E),V=H*v+K*M,O=N*v+G*M,Y=F*v+j*M,K=H*-M+K*v,G=N*-M+G*v,j=F*-M+j*v,ee=oe*-M+ee*v,H=V,N=O,F=Y),E=Za(-L,j),m=E*Fo,E&&(v=Math.cos(-E),M=Math.sin(-E),V=R*v-K*M,O=P*v-G*M,Y=L*v-j*M,ee=k*M+ee*v,R=V,P=O,L=Y),E=Za(P,R),g=E*Fo,E&&(v=Math.cos(E),M=Math.sin(E),V=R*v+P*M,O=H*v+N*M,P=P*v-R*M,N=N*v-H*M,R=V,H=O),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,m=180-m),d=Qt(Math.sqrt(R*R+P*P+L*L)),_=Qt(Math.sqrt(N*N+F*F)),E=Za(H,N),x=Math.abs(E)>2e-4?E*Fo:0,y=ee?1/(ee<0?-ee:ee):0),n.svg&&(V=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!u3(Xi(e,Zt)),V&&e.setAttribute("transform",V))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(d*=-1,x+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,x+=x<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Qt(d),n.scaleY=Qt(_),n.rotation=Qt(g)+a,n.rotationX=Qt(p)+a,n.rotationY=Qt(m)+a,n.skewX=x+a,n.skewY=w+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(l.split(" ")[2])||!t&&n.zOrigin||0)&&(i[gi]=ef(l)),n.xOffset=n.yOffset=0,n.force3D=mi.force3D,n.renderTransform=n.svg?Kw:o3?h3:Zw,n.uncache=0,n},ef=function(e){return(e=e.split(" "))[0]+" "+e[1]},tm=function(e,t,n){var i=Ln(t);return Qt(parseFloat(t)+parseFloat(Fr(e,"x",n+"px",i)))+i},Zw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,h3(e,t)},Uo="0deg",Ec="0px",No=") ",h3=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,c=n.z,l=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,_=n.scaleX,g=n.scaleY,p=n.transformPerspective,m=n.force3D,x=n.target,w=n.zOrigin,y="",b=m==="auto"&&e&&e!==1||m===!0;if(w&&(h!==Uo||u!==Uo)){var S=parseFloat(u)*Ja,T=Math.sin(S),E=Math.cos(S),v;S=parseFloat(h)*Ja,v=Math.cos(S),o=tm(x,o,T*v*-w),a=tm(x,a,-Math.sin(S)*-w),c=tm(x,c,E*v*-w+w)}p!==Ec&&(y+="perspective("+p+No),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(b||o!==Ec||a!==Ec||c!==Ec)&&(y+=c!==Ec||b?"translate3d("+o+", "+a+", "+c+") ":"translate("+o+", "+a+No),l!==Uo&&(y+="rotate("+l+No),u!==Uo&&(y+="rotateY("+u+No),h!==Uo&&(y+="rotateX("+h+No),(f!==Uo||d!==Uo)&&(y+="skew("+f+", "+d+No),(_!==1||g!==1)&&(y+="scale("+_+", "+g+No),x.style[Zt]=y||"translate(0, 0)"},Kw=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,c=n.rotation,l=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,_=n.xOrigin,g=n.yOrigin,p=n.xOffset,m=n.yOffset,x=n.forceCSS,w=parseFloat(o),y=parseFloat(a),b,S,T,E,v;c=parseFloat(c),l=parseFloat(l),u=parseFloat(u),u&&(u=parseFloat(u),l+=u,c+=u),c||l?(c*=Ja,l*=Ja,b=Math.cos(c)*h,S=Math.sin(c)*h,T=Math.sin(c-l)*-f,E=Math.cos(c-l)*f,l&&(u*=Ja,v=Math.tan(l-u),v=Math.sqrt(1+v*v),T*=v,E*=v,u&&(v=Math.tan(u),v=Math.sqrt(1+v*v),b*=v,S*=v)),b=Qt(b),S=Qt(S),T=Qt(T),E=Qt(E)):(b=h,E=f,S=T=0),(w&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(w=Fr(d,"x",o,"px"),y=Fr(d,"y",a,"px")),(_||g||p||m)&&(w=Qt(w+_-(_*b+g*T)+p),y=Qt(y+g-(_*S+g*E)+m)),(i||r)&&(v=d.getBBox(),w=Qt(w+i/100*v.width),y=Qt(y+r/100*v.height)),v="matrix("+b+","+S+","+T+","+E+","+w+","+y+")",d.setAttribute("transform",v),x&&(d.style[Zt]=v)},Jw=function(e,t,n,i,r){var o=360,a=mn(r),c=parseFloat(r)*(a&&~r.indexOf("rad")?Fo:1),l=c-i,u=i+l+"deg",h,f;return a&&(h=r.split("_")[1],h==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),h==="cw"&&l<0?l=(l+o*jg)%o-~~(l/o)*o:h==="ccw"&&l>0&&(l=(l-o*jg)%o-~~(l/o)*o)),e._pt=f=new jn(e._pt,t,n,i,l,kw),f.e=u,f.u="deg",e._props.push(n),f},t3=function(e,t){for(var n in t)e[n]=t[n];return e},$w=function(e,t,n){var i=t3({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,c,l,u,h,f,d,_;i.svg?(l=n.getAttribute("transform"),n.setAttribute("transform",""),o[Zt]=t,a=Cc(n,1),Bo(n,Zt),n.setAttribute("transform",l)):(l=getComputedStyle(n)[Zt],o[Zt]=t,a=Cc(n,1),o[Zt]=l);for(c in or)l=i[c],u=a[c],l!==u&&r.indexOf(c)<0&&(d=Ln(l),_=Ln(u),h=d!==_?Fr(n,c,l,_):parseFloat(l),f=parseFloat(u),e._pt=new jn(e._pt,a,c,h,f-h,nm),e._pt.u=_||0,e._props.push(c));t3(a,i)};Yn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});Qh[e>1?"border"+s:s]=function(a,c,l,u,h){var f,d;if(arguments.length<4)return f=o.map(function(_){return rr(a,_,l)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(_,g){return d[_]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(c,d,h)}});var um={name:"css",register:sm,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,c=n.vars.startAt,l,u,h,f,d,_,g,p,m,x,w,y,b,S,T,E;om||sm(),this.styles=this.styles||r3(e),E=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(fi[g]&&Zp(g,t,n,i,e,r)))){if(d=typeof u,_=Qh[g],d==="function"&&(u=u.call(n,i,e,r),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=ja(u)),_)_(this,e,g,u,n)&&(T=1);else if(g.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",ir.lastIndex=0,ir.test(l)||(p=Ln(l),m=Ln(u)),m?p!==m&&(l=Fr(e,g,l,m)+m):p&&(u+=p),this.add(a,"setProperty",l,u,i,r,0,0,g),o.push(g),E.push(g,0,a[g]);else if(d!=="undefined"){if(c&&g in c?(l=typeof c[g]=="function"?c[g].call(n,i,e,r):c[g],mn(l)&&~l.indexOf("random(")&&(l=ja(l)),Ln(l+"")||l==="auto"||(l+=mi.units[g]||Ln(rr(e,g))||""),(l+"").charAt(1)==="="&&(l=rr(e,g))):l=rr(e,g),f=parseFloat(l),x=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),h=parseFloat(u),g in Is&&(g==="autoAlpha"&&(f===1&&rr(e,"visibility")==="hidden"&&h&&(f=0),E.push("visibility",0,a.visibility),Nr(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Is[g],~g.indexOf(",")&&(g=g.split(",")[0]))),w=g in or,w){if(this.styles.save(g),d==="string"&&u.substring(0,6)==="var(--"&&(u=Xi(e,u.substring(4,u.indexOf(")"))),h=parseFloat(u)),y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Cc(e,t.parseTransform),S=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new jn(this._pt,a,Zt,0,1,b.renderTransform,b,0,-1),y.dep=1),g==="scale")this._pt=new jn(this._pt,b,"scaleY",b.scaleY,(x?Do(b.scaleY,x+h):h)-b.scaleY||0,nm),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){E.push(gi,0,a[gi]),u=Yw(u),b.svg?rm(e,u,0,S,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==b.zOrigin&&Nr(this,b,"zOrigin",b.zOrigin,m),Nr(this,a,g,ef(l),ef(u)));continue}else if(g==="svgOrigin"){rm(e,u,1,S,0,this);continue}else if(g in c3){Jw(this,b,g,f,x?Do(f,x+u):u);continue}else if(g==="smoothOrigin"){Nr(this,b,"smooth",b.smooth,u);continue}else if(g==="force3D"){b[g]=u;continue}else if(g==="transform"){$w(this,u,e);continue}}else g in a||(g=$a(g)||g);if(w||(h||h===0)&&(f||f===0)&&!Dw.test(u)&&g in a)p=(l+"").substr((f+"").length),h||(h=0),m=Ln(u)||(g in mi.units?mi.units[g]:p),p!==m&&(f=Fr(e,g,l,m)),this._pt=new jn(this._pt,w?b:a,g,f,(x?Do(f,x+h):h)-f,!w&&(m==="px"||g==="zIndex")&&t.autoRound!==!1?Nw:nm),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=l,this._pt.r=Uw);else if(g in a)qw.call(this,e,g,l,x?x+u:u);else if(g in e)this.add(e,g,l||e[g],x?x+u:u,i,r);else if(g!=="parseTransform"){jh(g,u);continue}w||(g in a?E.push(g,0,a[g]):typeof e[g]=="function"?E.push(g,2,e[g]()):E.push(g,1,l||e[g])),o.push(g)}}T&&em(this)},render:function(e,t){if(t.tween._time||!am())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:rr,aliases:Is,getSetter:function(e,t,n){var i=Is[t];return i&&i.indexOf(",")<0&&(t=i),t in or&&t!==gi&&(e._gsap.x||rr(e,"x"))?n&&Yg===n?t==="scale"?zw:Bw:(Yg=n||{})&&(t==="scale"?Vw:Hw):e.style&&!Yh(e.style[t])?Fw:~t.indexOf("-")?Ow:$h(e,t)},core:{_removeProperty:Bo,_getMatrix:cm}};On.utils.checkPrefix=$a;On.core.getStyleSaver=r3;(function(s,e,t,n){var i=Yn(s+","+e+","+t,function(r){or[r]=1});Yn(e,function(r){mi.units[r]="deg",c3[r]=1}),Is[i[13]]=s+","+e,Yn(n,function(r){var o=r.split(":");Is[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Yn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){mi.units[s]="px"});On.registerPlugin(um);var hs=On.registerPlugin(um)||On,SE=hs.core.Tween;var hm={"10":[1281.1807,441.6121],"11":[423.2194,931.2166],"12":[498,905.6342],"13":[1028.9223,464.939],"14":[202,571.9144],"15":[404,548.1105],"16":[573,683.1],"01":[312.884,398.597],"02":[454.965,318.347],"03":[160,459.7567],"04":[1414.8543,461.1362],"05":[1230.7363,559.3787],"06":[1270.6878,680.1384],"07":[1300.9459,581.3514],"08":[1395.3518,597.3648],"09":[1387.8239,706.8597],A:[168,364.6112],B:[1115.8964,216.0772],C:[1395.9108,281.4312],D:[1074.1771,352.627],E:[274.823,698.451],F:[300,564.924],G:[395.3547,117.7985],H:[319,984.89],I:[605,389.2234]};var zo=[{id:"01",key:"screen_reel",type:"portfolio",node:"HIT_screen_reel",anchor:[313,410],marker:[313,292],elbows:[],polygon:[[282,368],[319,313],[344,452],[307,508]],ru:{object:"\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0428\u043E\u0443\u0440\u0438\u043B",body:"\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0443 \u043C\u043E\u0438\u0445 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432. \u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0430 \u044F \u0443\u043A\u0430\u0436\u0443 \u043F\u0440\u043E\u0435\u043A\u0442 \u0438 \u0441\u0432\u043E\u044E \u0440\u043E\u043B\u044C.",note:"\u0412\u0438\u0434\u0435\u043E \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E."},en:{object:"Main monitor",title:"Showreel",body:"This is where you\u2019ll be able to watch my reel. Each shot will have a production credit and a note about my role.",note:"Video pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u044D\u043A\u0440\u0430\u043D \u0441\u043B\u0435\u0432\u0430",action:"\u041F\u043B\u0435\u0435\u0440 \u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u043B\u0438\u0447\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432 \u0441 \u0440\u043E\u043B\u044F\u043C\u0438 \u0438 \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u0430\u043C\u0438. \u041F\u043E \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u0438 \u2014 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0440\u0430\u0437\u0431\u043E\u0440\u0430\u043C.",related:["02"]},{id:"02",key:"screen_shots",type:"portfolio",node:"HIT_screen_shots",anchor:[455,365],marker:[455,247],elbows:[],polygon:[[364,309],[530,277],[546,421],[380,453]],ru:{object:"\u0412\u0442\u043E\u0440\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0420\u0430\u0437\u0431\u043E\u0440\u044B \u0448\u043E\u0442\u043E\u0432",body:"\u041A\u0430\u043A \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0438\u0433\u0440\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430 \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u0437\u044B \u0434\u043E \u0444\u0438\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F? \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0440\u0430\u0431\u043E\u0442\u044B \u043D\u0430\u0434 \u043E\u0434\u043D\u0438\u043C \u0448\u043E\u0442\u043E\u043C.",note:"\u041F\u0440\u0438\u043C\u0435\u0440 \u0448\u043E\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D."},en:{object:"Second monitor",title:"Shot breakdowns",body:"How does a performance change from the first pose to the finished movement? This space will show different passes of the same shot.",note:"No sample shot selected yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u044D\u043A\u0440\u0430\u043D \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D\u043D\u044B\u0445 \u0432\u0435\u0440\u0441\u0438\u0439 \u043E\u0434\u043D\u043E\u0433\u043E \u0448\u043E\u0442\u0430 \u0441 \u043E\u0431\u0449\u0438\u043C \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u043E\u043C \u0438 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0435\u043C \u0437\u0430\u0434\u0430\u0447\u0438.",related:["01","16"]},{id:"03",key:"neuron",type:"portfolio",node:"HIT_neuron",anchor:[158,425],marker:[71,407],elbows:[],polygon:[[94,394],[131,369],[183,365],[213,396],[219,462],[197,485],[198,515],[129,521],[122,475],[95,458]],ru:{object:"\u0424\u0438\u0433\u0443\u0440\u043A\u0430 \u043D\u0435\u0439\u0440\u043E\u043D\u0430",title:"\xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB",body:"\u0412 \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u0430\u0445\xBB \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0412 \u0440\u0430\u0437\u0431\u043E\u0440\u0435 \u0445\u043E\u0447\u0443 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430\u0442\u044C \u043E \u0440\u0430\u0431\u043E\u0442\u0435 \u0441 \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439.",note:"\u041F\u0440\u0438\u043C\u0435\u0440\u044B \u0438 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Neuron figurine",title:"\u041D\u0435\u0439\u0440\u043E\u043D\u044B \xB7 Lead Animator",body:"I was the lead animator on \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB. I\u2019ll separate my own shots from examples of how I worked with the team.",note:"Examples and production material are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043B\u0430\u043C\u043F\u043E\u0439",action:"\u0414\u0432\u0435 \u0447\u0430\u0441\u0442\u0438 \u043A\u0435\u0439\u0441\u0430. \u041B\u0438\u0447\u043D\u044B\u0435 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",related:["02","12"]},{id:"04",key:"snow_globe",type:"portfolio",node:"HIT_snow_globe",anchor:[1434,416],marker:[1473,332],elbows:[],polygon:[[1380,405],[1395,376],[1423,362],[1455,367],[1481,391],[1483,430],[1466,453],[1479,495],[1387,486],[1393,451]],ru:{object:"\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0448\u0430\u0440",title:"\xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Snow globe",title:"\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438",body:"I worked on the production of \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0421\u043D\u0435\u0433 \u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u0432\u043D\u0443\u0442\u0440\u0438 \u0448\u0430\u0440\u0430, \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u043C\u0438 \u043A \u043F\u043E\u043A\u0430\u0437\u0443 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"05",key:"comic",type:"portfolio",node:"HIT_comic",anchor:[1232,532],marker:[1143,546],elbows:[],polygon:[[1206,487],[1269,492],[1265,583],[1202,577]],ru:{object:"\u041A\u043E\u043C\u0438\u043A\u0441",title:"\xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Comic book",title:"\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443",body:"I worked on \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043B\u0435\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043A\u0430\u043C\u0435\u0440\u044B. \u0412\u043D\u0443\u0442\u0440\u0438 \u2014 \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432.",related:[]},{id:"06",key:"yellow_road",type:"portfolio",node:"HIT_yellow_road",anchor:[1260,669],marker:[1205,771],elbows:[],polygon:[[1196,706],[1206,653],[1244,632],[1274,602],[1301,623],[1315,663],[1315,719]],ru:{object:"\u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",title:"\xAB\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u044D\u0442\u0438\u043C \u0444\u0438\u043B\u044C\u043C\u043E\u043C. \u041C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u043D\u0430 \u043F\u043E\u043B\u043A\u0435 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u043D\u0430\u0439\u0442\u0438 \u0435\u0433\u043E \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Yellow brick road",title:"\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",body:"I worked on this film. The little road on the bottom shelf marks its place in my studio.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u041E\u0442\u0431\u043B\u0435\u0441\u043A \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u0438\u0437\u0433\u0438\u0431\u0443 \u0434\u043E\u0440\u043E\u0436\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0444\u0438\u043B\u044C\u043C\u0430 \u0441 \u0443\u043A\u0430\u0437\u0430\u043D\u0438\u0435\u043C \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430.",related:[]},{id:"07",key:"storybook",type:"portfolio",node:"HIT_storybook",anchor:[1301,545],marker:[1312,614],elbows:[],polygon:[[1270,496],[1335,504],[1334,594],[1265,584]],ru:{object:"\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430",title:"\xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Illustrated book",title:"\u041C\u0430\u043B\u0443\u0448\u0430",body:"I worked on \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0446\u0435\u043D\u0442\u0440 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u0440\u044F\u0434\u0430",action:"\u0417\u0435\u043B\u0451\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430 \u043F\u0440\u0438\u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041B\u0438\u0441\u0442\u0430\u043D\u0438\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0432 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435.",related:[]},{id:"08",key:"saturn",type:"portfolio",node:"HIT_saturn",anchor:[1387,545],marker:[1461,571],elbows:[],polygon:[[1339,548],[1361,521],[1396,518],[1430,531],[1423,562],[1403,576],[1410,605],[1363,605],[1370,574],[1339,562]],ru:{object:"\u041C\u043E\u0434\u0435\u043B\u044C \u043F\u043B\u0430\u043D\u0435\u0442\u044B",title:"\xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Planet model",title:"\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",body:"I worked on \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043F\u0440\u0430\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u041A\u043E\u043B\u044C\u0446\u043E \u0441\u043B\u0435\u0433\u043A\u0430 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u043C\u0438 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"09",key:"chest",type:"portfolio",node:"HIT_chest",anchor:[1364,681],marker:[1403,789],elbows:[],polygon:[[1319,649],[1335,631],[1372,627],[1423,639],[1436,653],[1436,729],[1403,738],[1318,719]],ru:{object:"\u0421\u0442\u0430\u0440\u0438\u043D\u043D\u044B\u0439 \u0441\u0443\u043D\u0434\u0443\u043A",title:"\xAB\u0411\u043E\u043B\u0430\u0442\xBB",body:"\u042F \u0440\u0430\u0437\u0432\u0438\u0432\u0430\u044E \u043F\u0440\u043E\u0435\u043A\u0442 \u0434\u0435\u0442\u0441\u043A\u043E\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u0441\u0435\u0440\u0438\u0430\u043B\u0430 \u043D\u0430 \u043E\u0441\u0435\u0442\u0438\u043D\u0441\u043A\u043E\u043C \u044F\u0437\u044B\u043A\u0435. \u0412 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0411\u043E\u043B\u0430\u0442 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u0443 \u0431\u0430\u0431\u0443\u0448\u043A\u0438 \u0438 \u0434\u0435\u0434\u0443\u0448\u043A\u0438 \u0441\u0443\u043D\u0434\u0443\u043A \u0441 \u043A\u043E\u0434\u043E\u0432\u044B\u043C \u0437\u0430\u043C\u043A\u043E\u043C.",note:"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Antique chest",title:"\u0411\u043E\u043B\u0430\u0442 \xB7 Bolat",body:"I\u2019m developing a children\u2019s animated series in Ossetian. Bolat finds a chest with a combination lock at his grandparents\u2019 house.",note:"Project artwork is pending."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0429\u0435\u043B\u0447\u043E\u043A \u0437\u0430\u043C\u043A\u0430 \u0438 \u043F\u043E\u0434\u044A\u0451\u043C \u043A\u0440\u044B\u0448\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C.",related:["11"]},{id:"10",key:"tram",type:"portfolio",node:"HIT_tram",anchor:[1313,425],marker:[1200,356],elbows:[],polygon:[[1251,390],[1273,377],[1312,378],[1362,349],[1368,359],[1334,381],[1378,397],[1384,464],[1352,478],[1248,457]],ru:{object:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0442\u0440\u0430\u043C\u0432\u0430\u0439",title:"\xAB\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430\xBB",body:"\u041C\u043E\u0439 \u043F\u0440\u043E\u0435\u043A\u0442 \u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0435. \u0412 \u043D\u0451\u043C \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430 \u0438 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0435 \u0437\u0434\u0430\u043D\u0438\u044F \u0432 3D.",note:"\u0412 \u044D\u0442\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u043D\u0435\u0442 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0432 \u0438\u0433\u0440\u0443."},en:{object:"Red tram",title:"\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430",body:"My project about Vladikavkaz lets visitors walk down Prospekt Mira and explore the buildings in 3D.",note:"This preview does not open the game."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u0412\u0430\u0433\u043E\u043D \u0442\u0438\u0445\u043E \u0437\u0432\u0435\u043D\u0438\u0442. \u0412 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u2014 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0443. \u0417\u0430\u043F\u0443\u0441\u043A \u0438\u0433\u0440\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435\u043C.",related:[]},{id:"11",key:"slate",type:"portfolio",node:"HIT_slate",anchor:[413,822],marker:[422,931],elbows:[],polygon:[[361,800],[440,773],[449,786],[428,797],[447,794],[463,849],[390,864]],ru:{object:"\u041A\u0438\u043D\u043E\u0445\u043B\u043E\u043F\u0443\u0448\u043A\u0430",title:"\u0421\u0442\u0443\u0434\u0438\u044F Alanima",body:"\u042F \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430 \u0441\u0442\u0443\u0434\u0438\u0438 Alanima. \u0417\u0434\u0435\u0441\u044C \u044F \u0440\u0430\u0441\u0441\u043A\u0430\u0436\u0443 \u043E \u0441\u0442\u0443\u0434\u0438\u0438 \u0438 \u043D\u0430\u0448\u0438\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u0445.",note:"\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F \u0441\u0442\u0443\u0434\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Clapperboard",title:"Alanima studio",body:"I co-founded Alanima. This space is for the studio and our projects.",note:"Studio presentation pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443",action:"\u0425\u043B\u043E\u043F\u043E\u043A \u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u0442\u0443\u0434\u0438\u0438, \u0440\u043E\u043B\u0438 \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u044B \u0438 \u0441\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u043C \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u043C.",related:["09","15"]},{id:"12",key:"microphone",type:"portfolio",node:"HIT_microphone",anchor:[488,768],marker:[578,759],elbows:[],polygon:[[457,739],[492,729],[512,742],[515,786],[498,809],[497,828],[519,838],[518,863],[462,864],[464,838],[476,828],[477,808],[455,794]],ru:{object:"\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D",title:"\u041B\u0435\u043A\u0446\u0438\u0438 \u0438 \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F",body:"\u042F \u0432\u044B\u0441\u0442\u0443\u043F\u0430\u044E \u043D\u0430 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u044F\u0445 \u0438 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043C\u0435\u0440\u043E\u043F\u0440\u0438\u044F\u0442\u0438\u044F\u0445. \u0421\u0440\u0435\u0434\u0438 \u043C\u043E\u0438\u0445 \u0442\u0435\u043C \u2014 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0435\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u0430 \u0438 \u043E\u0446\u0435\u043D\u043A\u0430 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438.",note:"\u0417\u0430\u043F\u0438\u0441\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Microphone",title:"Talks and teaching",body:"I speak at conferences and educational events about the work of a lead animator and how to assess animation quality.",note:"Recordings and slides are pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041A\u043E\u0440\u043E\u0442\u043A\u043E \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440. \u0421\u043F\u0438\u0441\u043E\u043A \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0439 \u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C\u0438 \u0437\u0430\u043F\u0438\u0441\u044F\u043C\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u0430\u043C\u0438.",related:["03"]},{id:"13",key:"journal",type:"portfolio",node:"HIT_journal",anchor:[1045,486],marker:[935,559],elbows:[],polygon:[[995,488],[1037,462],[1099,470],[1102,495],[1064,518],[1027,514],[1016,527],[1005,521],[1009,510],[992,502]],ru:{object:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A",title:"\u041E\u0431\u043E \u043C\u043D\u0435",body:"\u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440 \u0438 \u0432\u0435\u0434\u0443\u0449\u0438\u0439 \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0412 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438 \u043E\u043A\u043E\u043B\u043E \u043F\u044F\u0442\u0438 \u043B\u0435\u0442. \u0412 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u043C \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E \u0432 Blender, \u0442\u0430\u043A\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E Maya, Substance Painter \u0438 Marmoset.",note:"\u041F\u043E\u043B\u043D\u0443\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u043E\u0435\u0433\u043E \u043F\u0443\u0442\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u044E \u043F\u043E\u0437\u0436\u0435."},en:{object:"Journal",title:"About me",body:"I\u2019m Madina Gergieva, a 3D animator and lead animator with about five years of experience. I work mainly in Blender and also use Maya, Substance Painter and Marmoset.",note:"A fuller career timeline will follow."},assets:[],position:"\u0421\u043A\u0430\u043C\u044C\u044F \xB7 \u0443 \u043F\u043B\u0435\u0434\u0430",action:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0440\u0430\u0442\u043A\u0430\u044F \u0431\u0438\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u0441 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430\u043C\u0438 \u043A \u043E\u043F\u044B\u0442\u0443, \u0440\u0435\u0437\u044E\u043C\u0435 \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C.",related:["03","14","15"]},{id:"14",key:"folder",type:"portfolio",node:"HIT_folder",anchor:[197,546],marker:[137,621],elbows:[],polygon:[[125,531],[219,512],[268,549],[270,565],[185,583],[127,551]],ru:{object:"\u0421\u0438\u043D\u044F\u044F \u043F\u0430\u043F\u043A\u0430",title:"\u0420\u0435\u0437\u044E\u043C\u0435",body:"\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0443\u0442 \u0434\u0432\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043C\u043E\u0435\u0433\u043E \u0440\u0435\u0437\u044E\u043C\u0435 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0438\u0439 \u0438 \u0440\u0435\u043A\u0440\u0443\u0442\u0435\u0440\u043E\u0432.",note:"\u0424\u0430\u0439\u043B\u044B PDF \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Blue document folder",title:"R\xE9sum\xE9",body:"My r\xE9sum\xE9 will be available here in Russian and English.",note:"No PDFs are attached yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0443 \u043B\u0435\u0432\u043E\u0433\u043E \u043A\u0440\u0430\u044F",action:"\u0412\u044B\u0431\u043E\u0440 \u044F\u0437\u044B\u043A\u0430 \u0438 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 PDF. \u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0438 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0433\u043E \u0444\u0430\u0439\u043B\u0430.",related:["13","15"]},{id:"15",key:"phone",type:"portfolio",node:"HIT_phone",anchor:[402,544],marker:[366,632],elbows:[],polygon:[[361,545],[415,532],[443,538],[444,546],[386,564],[363,554]],ru:{object:"\u0421\u043C\u0430\u0440\u0442\u0444\u043E\u043D",title:"\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B",body:"\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043C\u043E\u0438 \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438.",note:"\u0410\u0434\u0440\u0435\u0441\u0430 \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Phone",title:"Contact",body:"This is where you\u2019ll find my work contact details and professional profiles.",note:"Contact details and links are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u0435\u0440\u0435\u0434 \u043F\u0443\u043B\u044C\u0442\u043E\u043C",action:"\u042D\u043A\u0440\u0430\u043D \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F. \u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u0432 \u0441\u0432\u044F\u0437\u0438 \u0441 \u044F\u0432\u043D\u043E\u0439 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0430\u0434\u0440\u0435\u0441\u0430.",related:["14"]},{id:"16",key:"controller",type:"portfolio",node:"HIT_controller",anchor:[396,502],marker:[484,596],elbows:[[446,523]],polygon:[[341,484],[426,467],[463,510],[456,522],[370,538],[341,523],[336,501]],ru:{object:"\u041C\u044B\u0448\u044C \u0438 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430",title:"\u041A\u0430\u043A \u044F \u0430\u043D\u0438\u043C\u0438\u0440\u0443\u044E",body:"\u0412 Maya \u0438 Blender \u044F \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u044F\u044E \u043F\u043E\u0437\u044B \u043C\u044B\u0448\u044C\u044E, \u043F\u0440\u0430\u0432\u043B\u044E \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043A\u0430\u0434\u0440\u044B \u0438 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438, \u043A\u0430\u043A \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0440\u0438\u0442\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0430 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u044D\u0442\u0430\u043F\u0430\u0445.",note:"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439 \u044D\u0442\u0430\u043F\u044B \u043D\u0430 \u043F\u0430\u0443\u0437\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435."},en:{object:"Mouse and keyboard",title:"How I animate",body:"In Maya and Blender I pose the character and edit keys with my mouse, then start playback from the keyboard. Compare four stages of animation.",note:"Switch stages on pause to compare the motion."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438",action:"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0447\u0435\u0442\u044B\u0440\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0431\u0435\u0437 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u043C\u0435\u0440\u044B. \u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0444\u0430\u0437\u0443 \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044D\u0442\u0430\u043F\u0430.",related:["02"]},{id:"A",key:"desk_lamp",type:"atmosphere",node:"HIT_desk_lamp",anchor:[177,313],marker:[89,273],elbows:[],polygon:[[77,345],[91,291],[121,261],[171,252],[193,280],[219,294],[243,323],[212,342],[130,366],[123,332],[147,286],[106,313],[93,365],[92,501],[124,512],[122,537],[55,540],[54,508],[74,500]],ru:{object:"\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430",title:"\u0421\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435",body:"\u0421\u0440\u0430\u0432\u043D\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0432\u043E\u0437\u043B\u0435 \u0444\u0438\u0433\u0443\u0440\u043A\u0438 \u043D\u0435\u0439\u0440\u043E\u043D\u0430 \u0438 \u0441\u0438\u043D\u0435\u0439 \u043F\u0430\u043F\u043A\u0438.",note:""},en:{object:"Desk lamp",title:"Desk light",body:"Compare the light around the neuron and the blue folder.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043B\u0435\u0432\u044B\u0439 \u043A\u0440\u0430\u0439",action:"\u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E \u043E\u0442 \u0441\u043E\u043B\u043D\u0446\u0430. \u041C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0441\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435, \u043D\u0435 \u044D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u0432\u0441\u0435\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"B",key:"window",type:"atmosphere",node:"HIT_window",anchor:[1112,281],marker:[1158,175],elbows:[],polygon:[[997,113],[1188,140],[1206,220],[1256,340],[1246,431],[1189,425],[1171,380],[1133,377],[1020,372],[1014,413],[917,405],[919,259]],ru:{object:"\u041E\u043A\u043D\u043E",title:"\u041F\u043E\u0433\u043E\u0434\u0430 \u0437\u0430 \u043E\u043A\u043D\u043E\u043C",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0433\u043E\u0434\u0443 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u0421\u0442\u043E\u043B\u043E\u0432\u0443\u044E \u0433\u043E\u0440\u0443 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u0435\u043A\u043B\u043E.",note:""},en:{object:"Window",title:"Weather",body:"Change the weather over Table Mountain.",note:""},assets:[],position:"\u041E\u043A\u043D\u043E \xB7 \u0441\u0442\u0435\u043A\u043B\u043E \u043D\u0430\u0434 \u0440\u0430\u0434\u0438\u043E",action:"\u042F\u0441\u043D\u043E, \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433 \u0437\u0430 \u0441\u0442\u0435\u043A\u043B\u043E\u043C. \u0420\u0430\u043C\u0430, \u0448\u0442\u043E\u0440\u044B \u0438 \u0440\u0430\u0434\u0438\u043E \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u0434 \u043E\u0441\u0430\u0434\u043A\u0430\u043C\u0438.",related:[]},{id:"C",key:"wall_clock",type:"atmosphere",node:"HIT_wall_clock",anchor:[1407,253],marker:[1344,183],elbows:[],polygon:[[1348,228],[1376,197],[1402,170],[1427,175],[1428,201],[1458,222],[1466,269],[1444,308],[1393,319],[1351,287]],ru:{object:"\u041D\u0430\u0441\u0442\u0435\u043D\u043D\u044B\u0435 \u0447\u0430\u0441\u044B",title:"\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439. \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043B\u0430\u043C\u043F\u044B \u0438 \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",note:""},en:{object:"Wall clock",title:"Time of day",body:"Choose the light in the room. The lamp and string lights have separate controls.",note:""},assets:[],position:"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0448\u0430\u0440\u043E\u043C",action:"\u0414\u0435\u043D\u044C, \u0437\u0430\u043A\u0430\u0442, \u043D\u043E\u0447\u044C. \u041C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043D\u0435\u0431\u043E \u0438 \u043A\u043B\u044E\u0447\u0435\u0432\u043E\u0439 \u0441\u0432\u0435\u0442, \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F.",related:[]},{id:"D",key:"radio",type:"atmosphere",node:"HIT_radio",anchor:[1070,409],marker:[974,368],elbows:[],polygon:[[1021,384],[1051,376],[1125,384],[1136,400],[1136,452],[1018,438]],ru:{object:"\u0420\u0430\u0434\u0438\u043E\u043F\u0440\u0438\u0451\u043C\u043D\u0438\u043A",title:"\u0420\u0430\u0434\u0438\u043E \xB7 Amber",body:"\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0437\u0432\u0443\u0447\u0438\u0442 \u043F\u0440\u0438\u0433\u043B\u0443\u0448\u0451\u043D\u043D\u044B\u0439 lo-fi \xABAmber\xBB. \u041C\u043E\u0436\u043D\u043E \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443 \u0438 \u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u0443\u043B\u0438\u0446\u0443.",note:"\u0422\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u044F\u0442\u043E\u0440\u0430 \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0437\u0432\u0443\u043A\u0430."},en:{object:"Radio",title:"Radio \xB7 Amber",body:"Amber is the quiet lo-fi track playing in my studio. Turn off the music to hear just the room and the street outside.",note:"Adjust the three levels using the sliders beside the sound button."},assets:[],position:"\u041F\u043E\u0434\u043E\u043A\u043E\u043D\u043D\u0438\u043A \xB7 \u043B\u0435\u0432\u0435\u0435 \u0431\u0430\u0448\u043D\u0438",action:"\u041C\u0443\u0437\u044B\u043A\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u044F\u0432\u043D\u043E\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435. \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438. \u041D\u0435 \u0437\u0432\u0443\u0447\u0438\u0442 \u0432 \u0441\u043A\u0440\u044B\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.",related:[]},{id:"E",key:"guitar",type:"atmosphere",node:"HIT_guitar",anchor:[275,613],marker:[180,571],elbows:[],polygon:[[187,725],[245,633],[274,535],[330,542],[338,625],[299,725]],ru:{object:"\u0413\u0438\u0442\u0430\u0440\u0430",title:"\u041C\u043E\u044F \u0433\u0438\u0442\u0430\u0440\u0430",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0442\u0440\u0443\u043D\u0443 \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0432\u0441\u0435\u043C \u0448\u0435\u0441\u0442\u0438.",note:""},en:{object:"Guitar",title:"My guitar",body:"Pick one string or strum all six.",note:""},assets:[],position:"\u0413\u0438\u0442\u0430\u0440\u0430 \u0432 \u043A\u0440\u0435\u0441\u043B\u0435",action:"\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0441\u0442\u0440\u0443\u043D\u044B",related:[]},{id:"F",key:"cup",type:"atmosphere",node:"HIT_cup",anchor:[308,531],marker:[308,613],elbows:[],polygon:[[271,512],[292,500],[334,504],[334,540],[349,547],[345,563],[286,567],[271,546]],ru:{object:"\u0427\u0430\u0448\u043A\u0430",title:"\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439",body:"\u041F\u043E\u043A\u0430 \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E, \u0447\u0430\u0439 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442.",note:""},en:{object:"Teacup",title:"Tea break",body:"My tea cools as I animate.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0441\u043B\u0435\u0432\u0430 \u043E\u0442 \u043F\u0443\u043B\u044C\u0442\u0430",action:"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u044D\u0442\u0430\u043F \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438. \u041F\u0430\u0443\u0437\u0430 \u043C\u0435\u0436\u0434\u0443 \u043F\u0440\u0430\u0432\u043A\u0430\u043C\u0438, \u0432\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0447\u0430\u0448\u043A\u0443 \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E \u043D\u0430 \u044D\u043A\u0440\u0430\u043D.",related:[]},{id:"G",key:"fairy_lights",type:"atmosphere",node:"HIT_fairy_lights",anchor:[385,121],marker:[324,62],elbows:[],polygon:[[55,217],[115,184],[137,148],[201,152],[274,122],[358,109],[444,95],[524,62],[587,71],[659,35],[669,63],[610,103],[560,116],[517,107],[448,137],[381,144],[313,160],[264,168],[193,196],[146,187],[126,226],[68,248]],ru:{object:"\u0413\u0438\u0440\u043B\u044F\u043D\u0434\u0430",title:"\u041E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C",body:"\u0412\u043A\u043B\u044E\u0447\u0438 \u0438\u043B\u0438 \u043F\u0440\u0438\u0433\u043B\u0443\u0448\u0438 \u043E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0434\u043E\u0441\u043A\u043E\u0439 \u0441 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438.",note:""},en:{object:"String lights",title:"Fairy lights",body:"Light up or dim the bulbs above the sketches.",note:""},assets:[],position:"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438",action:"\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B. \u0411\u0435\u0437 \u043C\u0435\u0440\u0446\u0430\u043D\u0438\u044F \u0438 \u0441\u0442\u0440\u043E\u0431\u043E\u0441\u043A\u043E\u043F\u0430.",related:[]},{id:"H",key:"sketchbook",type:"atmosphere",node:"HIT_sketchbook",anchor:[328,850],marker:[277,936],elbows:[],polygon:[[266,835],[297,814],[339,808],[360,812],[391,868],[447,857],[468,877],[409,881],[383,879],[309,890]],ru:{object:"\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A",title:"\u0420\u0438\u0441\u0443\u043D\u043A\u0438",body:"\u041B\u0438\u0441\u0442\u0430\u0439 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u041D\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u0435 \u0432\u0438\u0434\u0435\u043D \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A, \u0430 \u043D\u0430\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0444\u0430\u0437\u044B \u043F\u0440\u044B\u0436\u043A\u0430.",note:"\u042D\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430. \u041F\u043E\u0434\u0431\u043E\u0440\u043A\u0430 \u043C\u043E\u0438\u0445 \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Sketchbook",title:"Sketches",body:"Browse details of the room concept. The sketchbook sits on the low table. A sequence of poses is pinned above the screens.",note:"These are concept details. My own drawings have not been added yet."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043B\u0435\u0432\u0430",action:"\u041B\u0438\u0441\u0442\u0430\u0442\u044C \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0449\u0438\u043A\u0435 \u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u043E\u043C \u043A \u0442\u043E\u043C\u0443 \u0436\u0435 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0443 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"I",key:"madina",type:"atmosphere",node:"HIT_madina",anchor:[599,380],marker:[720,313],elbows:[],polygon:[[521,344],[530,309],[566,291],[594,264],[641,258],[681,310],[680,363],[637,399],[684,445],[661,524],[652,570],[607,591],[538,588],[482,667],[512,683],[505,712],[415,728],[408,707],[436,678],[486,553],[532,536],[481,504],[490,480],[523,484],[499,461],[533,430],[542,447],[573,452],[577,411],[539,395]],ru:{object:"\u041C\u0430\u0434\u0438\u043D\u0430",title:"\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F",body:"\u0412 3D \u044F \u043E\u0442\u043E\u0440\u0432\u0443\u0441\u044C \u043E\u0442 \u0440\u0430\u0431\u043E\u0442\u044B, \u043E\u0431\u0435\u0440\u043D\u0443\u0441\u044C \u043A \u0442\u0435\u0431\u0435 \u0438 \u0443\u043B\u044B\u0431\u043D\u0443\u0441\u044C. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0432\u0435 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u043F\u043E\u0437\u044B.",note:"\u041A\u0430\u0434\u0440\u044B \u0438\u0437 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u043E\u0432 v0.2. \u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043F\u043B\u0430\u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043F\u0440\u0435\u0436\u043D\u0435\u0439."},en:{object:"Madina",title:"Say hello",body:"In 3D I\u2019ll pause, turn to you and smile. Here you can compare the two approved poses.",note:"Still frames from v0.2. The main room stays unchanged."},assets:[],position:"\u041A\u0440\u0435\u0441\u043B\u043E \u0443 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u043E\u0432",action:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0437\u0433\u043B\u044F\u0434, \u0437\u0430\u0442\u0435\u043C \u043F\u043B\u0435\u0447\u0438 \u0438 \u043A\u043E\u0440\u043F\u0443\u0441. \u0423\u043B\u044B\u0431\u043A\u0430 \u0438 \u043C\u044F\u0433\u043A\u0438\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0442. \u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0441 \u0447\u0430\u0435\u043F\u0438\u0442\u0438\u0435\u043C.",related:[]}];var _m,Pm=!0,vm=0,en=ci[2].v.slice(),Bn=2,hf=en,Jn=0,sl=0,Wt=-1;function tf(s){Bn=s,ti=s===3||s===4||s===6,Ci=s===5,Jn=0,Wt=-1,en=ci[s].v.slice(),cl()}var Xe=new So,de=null,ji=!1,Vr=!1,ym=!1,$n="",fm=0,Kt=null,rl=()=>de?de.play:Kt?Kt.play:Te==="16"||Qe===5?St:ji,Zn=()=>!Vr&&(de?de.play:rl()||Te!=="16"&&Xe.active),Vt,v3=!1,f3=!1,ar=j2(),yt,B=s=>document.getElementById(s),Ii=B("viewport"),dt=B("scene"),nn=B("card"),_i=B("directory"),Xo=s=>zo.find(e=>e.id===s),Ft=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>',Rt=0,Sn="ru",Te="",ei="",Qe=0,nl="",Ot=!1,Je=!1,Im=!1,Us=!0,Ns=!0,ti=!1,Ci=!1,ds=!0,xt=0,St=!1,Dn=3,$=(s,e)=>Sn==="ru"?s:e,jo=matchMedia("(prefers-reduced-motion:reduce)").matches,tS=["Blocking","Spline","Polish","Final"],un=li.clamp,xm=[],y3={},ps={},Hr=[],Pc={},x3=[],Lm={},Dm={},je=new tt,nS=new tt,iS=new U,Ho=new jl,_n=new co,ft=new Ss(-1,1,1,-1,.1,80),nt,vi,kt,tn,pt,ol,qo,Ls=new Ss(-1,1,1,-1,.1,80),sS=matchMedia("(pointer:coarse)"),Or=()=>Math.min(innerWidth,innerHeight)<555||sS.matches&&Math.min(innerWidth,innerHeight)<880;function rS(){let s=Math.min(je.x/fe.w,je.y/fe.h)*540;return Ls.left=-(Ls.right=je.x/s),Ls.bottom=-(Ls.top=je.y/s),Ls.near=ft.near,Ls.position.copy(ft.position),Ls.quaternion.copy(ft.quaternion),Ls.updateProjectionMatrix(),Ls.updateMatrixWorld(),Ls}var Ri=!1,Vo=!1,b3=!1,wt="auto",dm=!1,nf=["auto","eco","detail"];try{let s=localStorage.getItem("madina.render");nf.includes(s)&&(wt=s)}catch{}function oS(s){if(nf.includes(s)){wt=s;try{localStorage.setItem("madina.render",wt)}catch{}Vt?.reset(),yn()}}Ho.layers.enable(2);var el=li.degToRad,d3=new Sr,M3=new Le,aS=new Rn;function lS(s=ft){s.updateMatrixWorld(),d3.setFromProjectionMatrix(M3.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),vi.updateMatrixWorld();for(let e of Hr){let t=e.material?.uniforms?.part?.value,n=e.userData.living?(t===20?114:t===32?42:t===38||t===43?32:t===94?2:1)/270:1e-4;e.visible=e.children.length>0||!Pm&&e.userData.living||d3.intersectsBox(aS.copy(e.geometry.boundingBox).expandByScalar(n).applyMatrix4(e.matrixWorld))}}function Qa(){for(let s of Hr)s.visible=!0}var w3=[[768,512,1650,1480,0,30],[420,410,820,564,-4,21],[1320,542,575,586,-21,14],[1045,330,786,600,-4,16],[314,779,661,414,7,23]],fe={x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1},km=()=>new U(768,62/.96,0).divideScalar(270);function S3(s,e,t=0){return km().add(new U(s-768,(512-e)*.96+t*.28,(e-512)*.28+t*.96).divideScalar(270))}function T3(s){if(Je){let[t,n]=hm[s.id]||s.anchor;return[je.x/2+(t-fe.x)*vn,je.y/2+(n-fe.y)*vn]}let e=ps[s.id].getWorldPosition(iS).project(ft);return[(1+e.x)*je.x/2,(1-e.y)*je.y/2]}var vn=1;function fs(s=!0){if(!(!Ot||!je.x||!je.y)){if(vn=Math.min(je.x/fe.w,je.y/fe.h)*fe.zoom,Je)B("flat").style.cssText="width:"+1650*vn+"px;height:"+1480*vn+"px;left:"+(je.x/2-(fe.x+57)*vn)+"px;top:"+(je.y/2-(fe.y+228)*vn)+"px";else{let e=je.x/vn/540,t=je.y/vn/540;Object.assign(ft,{left:-e,right:e,top:t,bottom:-t}),ft.near=.1+13.1*li.smoothstep(-fe.yaw,55,74),ft.rotation.set(-el(fe.a),el(fe.yaw),0,"YXZ"),ft.position.copy(S3(fe.x,fe.y,fe.z)).add(new U(0,0,14).applyQuaternion(ft.quaternion)),ft.updateProjectionMatrix(),ft.updateMatrixWorld(),s&&yn()}de||ul()}}var Go=!1,bm=0,Mm=0,wm=0,ll,lr=0,Gr=null,Kn=Math.min(1.7,devicePixelRatio),pm,Sm,Tm=0,A3=location.hash==="#qa"&&new URLSearchParams(location.search).get("clip")==="0"?!1:null;function sf(){pm?.removeEventListener("change",sf),pm=matchMedia("(resolution: "+devicePixelRatio+"dppx)"),pm.addEventListener("change",sf),Kn=Math.min(1.7,devicePixelRatio),Wo=!1,Ot&&(Vt?.reset(),Zi())}sf();window.addEventListener("resize",()=>{Kn!==Math.min(1.7,devicePixelRatio)&&sf()});var Wo=!1,qi=!1,Ic,gn=!1;function il(){clearTimeout(Ic),qi=!1,ar.settle(lr),yn()}function rf(){!nt||Je||!pt||(qi||(Wo=ll.info().high),qi=!0,clearTimeout(Ic),Ic=setTimeout(()=>{Uc()||il()},150))}function yn(){!Je&&Ot&&!Zo.open&&ll.request()}function of(s={}){if(Zo.open)return{reused:!1};if(s.id&&wn&&cS(s.begin),de?(lf(),s.id&&!Vr&&Z3(s.begin)):s.id&&!Vr&&C3(s.begin),!de&&s.id&&Zn()){let R=Gt?Math.max(0,(s.begin-Gt)*.001):0;if(Gt=s.begin,Kt){let P=Math.min(Kt.end,Xe.frame+R*24);Xe.step((P-Xe.frame)/24,!0),xt=Xe.frame/1440,P>=Kt.end&&(Kt.play=!1,Gt=0,X3())}else if(Te==="16")xt+=R/60,xt>=1&&(xt=1,St=!1,Gt=0,hr());else{let P=R;for(;Xe.active&&P>.1;)Xe.step(.1,rl()),P-=.1;Xe.step(P,rl()),xt=Xe.frame/1440;let L=Xe.response;$n&&Te===$n&&(!L||L.id===Te&&L.age>L.wait+1.49)&&($n="",Ki(Nc(Te)))}Qn(!1)}else Zn()||(Gt=0);if(!gn){let R=de?wt==="detail":Qe===5&&Rt&&Rt!==4||Te==="I"||Te==="16"||fe.zoom>1.3,P=!R&&Zn()&&!Te&&fe.zoom<=1.3,L=Math.max(1,je.x*je.y);s.slow&&(dm=!0),(s.high||s.recovered)&&(dm=!1),Ri=wt==="eco"||wt==="auto"&&dm;let k=Or(),H=wt==="eco"?k?245e3:277e3:Ri&&k?278e3:Ri?415e3:k?457e3:246e4,N=Ri&&wt!=="detail"&&!de,V=Zn()&&!Te&&fe.zoom<=1.3&&(Qe===0||Qe===5&&Rt===4),O=Zn()&&(Qe===5&&[1,2,3].includes(Rt)||Te==="I"||Te==="16"),Y=wt==="eco"?21e4:k?238e3:26e4,K=P&&wt!=="detail"?Math.min(Kn,Math.sqrt(H/L)):Kn;if(N&&V&&(K=Math.min(Kn,Math.sqrt(Y/L))),N&&O&&(K=Math.min(Kn,Math.sqrt((k?351e3:34e4)/L))),k&&V&&!de&&wt==="auto"&&Qe===0&&fe.zoom<=1.05&&(K=Math.min(K,Ri?1.05:1.27)),k&&!de&&wt!=="detail"&&Zn()&&(V&&(K=Math.min(K,Math.sqrt((N?146e3:219e3)/L))),O)){let ee=Te==="I"||Qe===5&&!Te&&Rt===1,F=Te==="16"||Qe===5&&!Te&&Rt===2,Z=s.severe&&N&&!wn&&(ee||F)?ee?133e3:126e3:N?208e3:382e3;K=Math.min(K,Math.sqrt(Z/L))}wn&&!Br&&(Br=Wo?1/0:k?Ri||s.costly?68e3:155e3:Ri||s.costly?112e3:1/0);let j=wn&&wt!=="detail"&&Number.isFinite(Br)?Math.min(Kn,Math.sqrt(Br/L)):!qi||R||Wo||wt==="detail"?K:Math.min(K,Math.max(.85,Math.min(1,864/je.x))),oe=nt.getSize(nS);(j!==nt.getPixelRatio()||oe.x!==je.x||oe.y!==je.y)&&nt.setDrawingBufferSize(je.x,je.y,j)}nt.setRenderTarget(null);let e=performance.now();if(wm=e-(s.begin??e),!gn){let R=w3.findIndex(V=>Math.abs(V[4]-fe.yaw)<1e-5&&Math.abs(V[5]-fe.a)<1e-5),P=Zn()||hs.isTweening(tn.rotation)||Te==="I"||Te==="16"||Te==="E",L=wt!=="detail"&&qi&&!Wo&&Te!=="I"&&Te!=="16"&&fe.zoom<=1.3&&!hs.isTweening(tn.rotation),k=fe.yaw>=-43&&fe.yaw<=16&&fe.a>=10&&fe.a<=32,H=Gr!==null&&R>=0&&!P,N=wn&&Or()&&wt!=="detail"&&!de&&Br<=155e3;pt.choose(N?6:H||R>=0&&!P?R:L&&k?6:-1)}Mm=performance.now()-e;let t=dt.width*dt.height,n=de?.play&&[3,4].includes(de.index)&&t<=7e5,i=de?.play&&wt!=="detail"&&!gn&&t<=26e5&&(n||de.weight===0||de.weight===1)&&fe.zoom>=1&&fe.zoom<=1.1,r=i&&n,o=i?rS():ft;gn&&pt.info().active!==6?Qa():lS(o),Vo=!gn&&!Te&&(Qe===0||Qe===5&&Rt===4||!!wn)&&Zn()&&vn*nt.getPixelRatio()<=.65&&(Ri||Or()&&wt==="auto"),!gn&&!de&&wt!=="detail"&&Ri&&Zn()&&(Te==="I"||Te==="16"||Qe===5&&[1,2,3].includes(Rt))&&(Vo=!0);let a=wn&&!de&&!gn&&wt!=="detail"&&!Wo&&(Ri||s.costly)&&vn*nt.getPixelRatio()<=.48;a&&(Vo=!0);let c=Vo&&!de&&wt!=="detail"&&!Te&&vn*nt.getPixelRatio()<=.46&&(Ri||Or())&&(Qe===0&&fe.zoom<=1.05||!!wn||Qe===5&&Rt===4),l=!!wn&&!de&&!gn&&wt!=="detail"&&Br<=155e3,u=!gn&&!de&&wt!=="detail"&&Ri&&Or()&&Zn(),h=Te==="I"||Qe===5&&!Te&&Rt===1?4:Te==="16"||Qe===5&&!Te&&Rt===2?5:0,f=s.severe&&Or()&&!de&&wt!=="detail"&&!gn,d=f&&(l||u&&!Jn&&(Xe.active||Qe===0||Qe===5||h)),_=l?vn*nt.getPixelRatio()>.72?2:3:u&&c?3:u&&h?h:f&&u&&Qe===5&&Rt===3||c||a?2:Vo;yt.overview(_,f);let g=Qe===5&&Rt===2&&!de&&!wn&&!Te&&fe.zoom>=1&&Math.abs(fe.a-25)<.001&&Math.abs(fe.yaw+35)<.001&&Math.abs(fe.x-532)<.001&&Math.abs(S3(fe.x,fe.y,fe.z).y*270-265)<.001,p=fe.w/fe.zoom>=790||l&&fe.w/fe.zoom>255||g&&u&&ft.top*270<172,m=g&&ft.top*270<83;!p&&!m&&!l&&lf(),yt.portrait.detail(!p,l||f&&u,m),Vo=!!_,tn.userData.greet(),pt.trace(kt,!gn&&!Te&&(fe.w/fe.zoom>900||f&&Zn()&&vn*nt.getPixelRatio()<=1.36),!gn&&wt!=="detail"&&(l||a||c||!xm.some(R=>R.visible)),gn||xm.some(R=>R.visible));let x=de?de.motion&&!i:Uc()||Li.size>0,w=hs.isTweening(tn.rotation),y=w&&s.costly&&!Vt.info().cache&&!Ci&&!St&&!gn&&f3;w&&(f3=!1);let b=de?.play||Zn()||Xe.active||Qe===5&&!Te&&!!Rt||Te==="16"&&xt>0&&xt<1,S=de&&!de.play||Jn||gn||v3||x||y?"":w?"face":b?"stroke":Ci?"fx":"",T=!i&&(A3??(!gn&&s.costly&&(!S||S!==Vt.info().mode)&&(fe.w<1260||fe.zoom>1.15||Te==="I"||Te==="16")));Tm=T?Sm.apply(M3,dt.width,dt.height):0,vm=Pm&&!gn?_m.apply(ft,dt.width,dt.height):0;let E=performance.now();bm=E-(s.begin??E);try{Vt.render(S,[r?"dusk":Bn,nl,r?!1:ti,Ci,ds,Us,Ns,pt.info().active,Te,S==="fx"?xt:0],[ol,qo],o,i?fe.zoom:1,r?de.weight:null,d)}finally{_m.restore(),T&&Sm.restore()}let v=Vt.info().hit,M;if(s.id&&(ar.active()||!of.done)&&(M=ar.submit({...s,commands:E,prep:bm,prepareLOD:Mm,prepareSize:wm,flight:lr,culled:Tm,dpr:Kn,deviceDpr:devicePixelRatio,lodFull:![5,6].includes(pt.info().active),dprFull:nt.getPixelRatio()===Kn,full:!qi&&![5,6].includes(pt.info().active)&&nt.getPixelRatio()===Kn,light:Us,night:ti,fairy:Ns,hover:nl,face:tn.rotation.y,hand:kt.position.toArray(),pluck:Xe.pluck,motion:!!(x||Zn()||Ci||w),view:Qe,opened:Te,phase:xt,stage:Dn,rain:Ci,steam:ds,skipped:vm,dual:Vt.info().dual,buffer:[dt.width,dt.height],slot:pt.info().active,tri:Vt.info().triangles,reused:v,layer:Vt.info().mode,pose:[fe.x,fe.y,fe.w,fe.yaw,fe.a,fe.zoom,fe.z,fe.h]}),of.done=!0),s.id&&B("flat").classList.contains("opening")){let R=M,P=()=>{Gt=0,B("flat").hidden=!0,B("flat").classList.remove("opening"),B("loading").hidden=!0};M=L=>{R?.(L),P()},ll.info().failed&&requestAnimationFrame(P)}return{done:M,reused:v}}function Zi(){je.set(Ii.clientWidth,Ii.clientHeight),de&&Object.assign(fe,j3(zd(de.time,jo))),fs()}new ResizeObserver(()=>{(je.x!==Ii.clientWidth||je.y!==Ii.clientHeight)&&Zi()}).observe(Ii);function E3(s){let e=Ii.getBoundingClientRect(),t=Math.min(s.width/fe.w,s.height/fe.h)*fe.zoom;if(!Je&&!jo&&t>0&&e.width&&e.height){let n=new U((e.left+e.width/2-s.left-s.width/2)/t,(s.top+s.height/2-e.top-e.height/2)/t,0).applyQuaternion(ft.quaternion);fe.x+=n.x,fe.y+=-.96*n.y+.28*n.z,fe.z+=.28*n.y+.96*n.z,fe.zoom=t/Math.min(e.width/fe.w,e.height/fe.h)}je.set(Ii.clientWidth,Ii.clientHeight)}var wn=null,Br=0;function Uc(){return!!wn||hs.isTweening(fe)}function ff(){Br=0,wn=null,hs.killTweensOf(fe)}function cS(s){if(!wn||!je.x||!je.y)return;wn.step(s,je.x,je.y,fe)>=1?(wn=null,Br=0,Gr=null,clearTimeout(Ic),qi=!1,ar.settle(lr)):ll.request(),fs(!1)}function af(s){return s*s*(3-2*s)}function Ki(s,e=!1){!Je&&Ot&&((s.w||fe.w)/(s.zoom||1)<790&&!(Qe===5&&Rt===2&&!Te)||Qe===5&&Rt===1)&&lf(),ff(),Go=!1,lr++,Fs("");let t=Object.keys(s).length===1;Gr=t?s.zoom??null:null;let n={...fe,...s};if(jo){Object.assign(fe,s),Gr=null,fs(),il();return}let i=f=>Math.min(je.x/f.w,je.y/f.h),r=i(fe)*fe.zoom,o=i(n)*n.zoom,a=Math.hypot(n.x-fe.x,n.y-fe.y,n.z-fe.z),c=a/(fe.w+n.w),l=Math.abs(n.yaw-fe.yaw)+Math.abs(n.a-fe.a),u=e?.24:un(.39+.23*Math.abs(Math.log(o/r))+.46*c+.003*l,.41,1.08),h=un((c-.19)*.9,0,.68);if(!Je&&!t&&je.x&&je.y){if(a+l+Math.abs(Math.log(o/r))<1e-5){Object.assign(fe,s),fs(),il();return}rf(),wn=l2(fe,s,u,h,performance.now()),yn();return}Go=!0,rf(),hs.to(fe,{...s,duration:u,ease:e?"power2.out":af,onUpdate:function(){let f=e?1-(1-this.progress())**3:af(this.progress());fe.zoom=r*Math.pow(o/r,f)*Math.exp(-h*16*f*f*(1-f)*(1-f))/i(fe),Go=this.time()<.012,fs()},onComplete:()=>{Object.assign(fe,s),fe.zoom=n.zoom,Go=!1,Gr=null,fs(),il()}})}var R3={5:[275,265,1044,27,17,465,337],6:[1046,397,335,13,-34,790,495],7:[278,327,779,11,-18,298,186],8:[375,323,607,15,12,373,233],9:[728,532,308,15,-25,462,289],10:[267,212,1096,27,16,562,388]};function Pi(s){if(s===5&&Rt===4)return Pi(0);if(s===5&&Rt){let[c,l,u,h,f,d,_]=R3[Rt]||(Rt===1?[615,394,623,6,-75,172,187]:Rt===3?[576,356,606,14,-24,350,291]:[532,265,527,25,-35,153,119]),g=l-62/.96;return{x:c,y:512-g*.96+u*.28,z:g*.28+u*.96,w:d,h:_,a:h,yaw:f,zoom:1}}if(s===5)return{x:537,y:512-(297-62/.96)*.96+614*.28,z:(297-62/.96)*.28+614*.96,w:495,h:413,yaw:0,a:30,zoom:1};if(!s&&Je)return{x:768,y:512,z:0,w:1650,h:1480,yaw:0,a:30,zoom:1};if(!s)return{x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1};let[e,t,n,i,r,o]=w3[s],a=[0,604,724,506,1142][s];if(!Je){let c=vi.getObjectByName(["Overview","Desk","Shelf","WindowView","LoungeView"][s]),l=c.getWorldPosition(new U).add(new U(0,0,-14).applyQuaternion(c.getWorldQuaternion(new gt))).sub(km()).multiplyScalar(270);e=768+l.x,t=512-l.y*.96+l.z*.28,a=l.y*.28+l.z*.96}return{x:e,y:t,z:a,w:n,h:i,yaw:r,a:o,zoom:1}}function Lc(s){Ot&&(ur(),dl(!1),Qe=s,St=!1,Gt=0,!Je&&yt&&(xt=Xe.frame/1440,Dn=3,Qn(!1)),qr(),Zi(),Ki(Pi(s)),xn())}function Dc(s,e=!1){Ot&&(ur(),$n="",ff(),Ki({zoom:un((Gr??fe.zoom)*s,.72,4.7)},e))}function uS(s){for(;s;){if(s.userData.zone)return s.userData.zone;s=s.parent}return""}var hS=["#ffce98,#8dd0d9","#a2e8ef,#1e95c6","#ffc467,#d95667","#ff9c79,#625897","#667bd0,#212859","#92b6c8,#395362","#edf8ff,#899cce"],p3=s=>'<span class="sample" style="background:linear-gradient(28deg,'+hS[s]+')"></span>',Ds=0,df=2;function Um(){let s=B("look").getBoundingClientRect(),e=B("skies");e.style.right=Math.max(9,Math.min(innerWidth-e.offsetWidth-10,innerWidth-s.right))+"px",e.style.top=Math.max(8,Math.min(innerHeight-e.offsetHeight-9,s.bottom+7))+"px"}function cr(s=!1){B("skies").hidden=!0,B("look").setAttribute("aria-expanded","false"),s&&B("look").focus()}function pf(){let s=B("sky");s.hidden=Je,s.innerHTML=Ft(ti?"sun":"moon"),s.title=ti?$("\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u043A\u0430\u0442","Sunset"):$("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0441\u0432\u0435\u0442","Evening light"),s.setAttribute("aria-label",s.title),B("look").innerHTML=p3(Bn)+ci[Bn][Sn]+"<i></i>";let e=$("\u0421\u0432\u0435\u0442 \u0438 \u043F\u043E\u0433\u043E\u0434\u0430","Light and weather");B("look").title=e,B("look").setAttribute("aria-label",e+" \xB7 "+ci[Bn][Sn]),B("skies").setAttribute("aria-label",e),B("skies").innerHTML='<div class="cardtop"><b>'+e+'</b><button id="hideSkies" aria-label="'+$("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+Ft("cross")+'</button></div><div class="slist">'+ci.map((t,n)=>'<button data-preset="'+n+'" aria-pressed="'+(n===Bn)+'">'+p3(n)+t[Sn]+"</button>").join("")+'</div><button id="cycle" aria-pressed="'+(Wt>=0)+'">'+(Wt>=0?"\u2161 "+$("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437","Stop tour"):Ft("play")+$("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0441\u0435","Play all")+"<small>70 "+$("\u0441","s")+"</small>")+"</button>",B("skies").hidden||Um()}function Nm(){Tt.switchAir(en),pt.climate.value.fromArray(en),pt.update(en[4],Us,Ns,en[7]),ol&&(ol.visible=en[3]+en[7]>1e-4);let s=en[0],e=en[1],t=en[2],n=en[3],i=en[7],r=Math.max(0,1-en[4]-.06*s-t-.86*n-.72*i),o=Math.max(0,1-s-e-t-n-r-i),a=(h,f,d,_,g,p,m)=>Math.round(o*h+r*f+s*d+e*_+t*g+i*p+n*m),c=(h,f,d)=>"rgb("+h+" "+f+" "+d+")",l=c(a(153,83,194,95,34,101,132),a(83,65,136,137,45,129,140),a(106,108,133,147,86,143,181)),u=c(a(86,32,104,37,8,24,44),a(37,28,66,63,12,39,48),a(62,58,87,81,35,57,84));document.body.style.background="radial-gradient(ellipse at 50% 46%,"+l+","+u+")"}function cl(){pf(),document.body.classList.toggle("twilight",ti),Nm(),nt.toneMappingExposure=ti?.65:.76}function Wr(s,e=1.85,t=!1){!Ot||Je||!ci[s]||(t||(Wt=-1),s<5&&(df=s),Bn=s,ti=s===3||s===4||s===6,Ci=s===5,Jn=jo&&!t?0:e,sl=0,hf=en.slice(),Ds=0,Jn||(en=ci[s].v.slice()),cl(),(Te==="B"||Te==="C")&&hr(),yn(),xn())}function C3(s){if(!Jn&&Wt<0)return;let e=Ds?Math.max(0,(s-Ds)/1e3):0;for(Ds=s;e>1e-8&&(Jn||Wt>=0);){let t=e;Wt>=0&&(t=Math.min(t,(Math.floor((Wt+3)/10)+1)*10-3-Wt,70-Wt)),e-=t,fS(t,s)}}function fS(s,e){if(Jn){sl+=s;let t=Math.min(1,sl/Jn),n=t*t*t*(10+t*(-15+6*t));en=hf.map((i,r)=>i+(ci[Bn].v[r]-i)*n),t>=1&&(Jn=0,en=ci[Bn].v.slice()),Nm()}if(Wt>=0){let t=Math.floor((Wt+3)/10);Wt+=s;let n=Math.floor((Wt+3)/10);Wt>=70?(Wt=-1,pf()):n>t&&(Wr(n%7,3,!0),Ds=e)}}B("sky").onclick=()=>Wr(ti?2:3);B("look").onclick=()=>{if(!B("skies").hidden){cr();return}B("skies").hidden=!1,B("look").setAttribute("aria-expanded","true"),Um(),B("skies").querySelector("[data-preset][aria-pressed=true]")?.focus()};B("skies").onclick=s=>{let e=s.target.closest("button");e&&(cr(!0),e.dataset.preset&&Wr(+e.dataset.preset),e.id==="cycle"&&(Wt>=0?(Wt=-1,pf()):(Wt=0,Wr(0,1.35,!0))))};window.addEventListener("resize",()=>{B("skies").hidden||Um()});document.addEventListener("pointerdown",s=>{!B("skies").hidden&&!s.target.closest("#look,#skies")&&cr()});var P3=new Le,I3=new ys;function Fm(s,e,t=!1){if(!Ot)return"";if(Je){let o=32,a="";for(let c of zo){let[l,u]=T3(c),h=Math.hypot(l-s,u-e);h<o&&(o=h,a=c.id)}return a}Ho.setFromCamera({x:s/je.x*2-1,y:1-e/je.y*2},ft);let n=[zr];for(let o of Hr){if(o.parent.userData.name==="Pen display")continue;let a=P3.copy(o.matrixWorld).invert();I3.copy(Ho.ray).applyMatrix4(a).intersectsBox(o.geometry.boundingBox)&&n.push(o)}let i=Ho.intersectObjects(n,!1)[0],r=Ho.intersectObject(ps.I.children[0],!1)[0];if(i?.object===zr)return"16";if(r&&(!i||r.distance<i.distance+.02))return"I";if(i&&i.object.userData.hit)return i.object.userData.hit;if(t)return"";for(let o of Ho.intersectObjects(x3,!1))if((!i||o.distance<i.distance+.02)&&o.object.userData.id!=="G")return o.object.userData.id;return""}var Ht=-1,al=!0,L3=["I","16","E","B"],D3="madina.visit.24";try{al=localStorage.getItem(D3)!=="seen"}catch{}var Om=s=>({I:$("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0441 \u041C\u0430\u0434\u0438\u043D\u043E\u0439","Say hello to Madina"),E:$("\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0433\u0438\u0442\u0430\u0440\u0443","Play the guitar"),B:$("\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443","Change the weather"),A:$("\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430","Desk lamp"),D:$("\u0420\u0430\u0434\u0438\u043E \xB7 Amber","Radio \xB7 Amber"),F:$("\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439","Take a tea break"),16:$("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438","See the animation stages")})[s]||Xo(s)[Sn].title;function k3(s,e){s.onfocus=s.onmouseenter=()=>Fs(e,s.offsetLeft,s.offsetTop-13),s.onblur=s.onmouseleave=()=>Fs("")}function U3(){let s=al&&Ot&&!Je;document.body.classList.toggle("invited",s),B("invite").hidden=B("hintPins").hidden=!s,s&&(B("helloTitle").innerHTML=$("\u041F\u0440\u0438\u0432\u0435\u0442, <span>\u044F \u041C\u0430\u0434\u0438\u043D\u0430</span>","Hi, <span>I\u2019m Madina</span>"),B("helloBody").textContent=$("\u042F 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0425\u043E\u0447\u0435\u0448\u044C \u0443\u0432\u0438\u0434\u0435\u0442\u044C, \u043A\u0430\u043A \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E?","I bring characters to life in 3D. Want to see what\u2019s on my desk?"),B("begin").innerHTML=$("\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","Take a tour")+Ft("ahead"),B("skip").textContent=$("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip"),B("hintPins").replaceChildren(...["I","E","B"].map(e=>{let t=document.createElement("button");return t.dataset.pin=e,t.innerHTML=Ft("sun"),t.setAttribute("aria-label",Om(e)),k3(t,e),t.onclick=()=>Ji(e),t})),ul())}function dS(){if(B("hintPins").hidden)return;let s=Math.min(1,vn*2.35);for(let e of B("hintPins").children){let t=e.dataset.pin,n=Dm[t];if(!n)continue;let[i,r]=t==="I"?[31,-58]:t==="E"?[-40,-25]:[14,-16];e.style.left=un(n[0]+i*s,23,je.x-23)+"px",e.style.top=un(n[1]+r*s,23,je.y-23)+"px"}}function ur(){if(!(!al||!Ot||Je)){al=!1,Fs(""),U3();try{localStorage.setItem(D3,"seen")}catch{}Zi()}}B("skip").onclick=()=>{ur(),B("meet").focus({preventScroll:!0})};B("begin").onclick=()=>N3();function N3(){!Ot||Je||(Te&&dl(!1),cr(),ei="",Qe=0,St=!1,Dn=3,Ji("I",0),Vm=Pi(0),tl=B("menu"))}function pS(){let s=$(["\u0417\u0430 \u043C\u043E\u0438\u043C \u0441\u0442\u043E\u043B\u043E\u043C","\u041A\u043B\u044E\u0447\u0435\u0432\u0430\u044F \u043F\u043E\u0437\u0430","\u041C\u043E\u044F \u0433\u0438\u0442\u0430\u0440\u0430","\u0417\u0430 \u043E\u043A\u043D\u043E\u043C"],["At my desk","A key pose","My guitar","Outside the window"]),e=$(["\u042F \u041C\u0430\u0434\u0438\u043D\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041C\u043D\u0435 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043B\u043E\u0432\u0438\u0442\u044C \u043C\u043E\u043C\u0435\u043D\u0442, \u043A\u043E\u0433\u0434\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0435\u0449\u0451 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0441\u043A\u0430\u0437\u0430\u043B, \u0430 \u043F\u043E \u0432\u0437\u0433\u043B\u044F\u0434\u0443 \u0443\u0436\u0435 \u0432\u0441\u0451 \u043F\u043E\u043D\u044F\u0442\u043D\u043E.","\u042F \u0430\u043D\u0438\u043C\u0438\u0440\u0443\u044E \u0432 Maya \u0438 Blender. \u041C\u044B\u0448\u044C\u044E \u043C\u0435\u043D\u044F\u044E \u043F\u043E\u0437\u0443 \u043B\u0438\u0441\u044B \u0438 \u0434\u0432\u0438\u0433\u0430\u044E \u043A\u043B\u044E\u0447\u0438 \u043D\u0430 \u0448\u043A\u0430\u043B\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u0438. \u041B\u0435\u0432\u043E\u0439 \u0440\u0443\u043A\u043E\u0439 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B.","\u0412 \u043A\u0440\u0435\u0441\u043B\u0435 \u0441\u0442\u043E\u0438\u0442 \u043C\u043E\u044F \u0433\u0438\u0442\u0430\u0440\u0430. \u0412\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0441\u0442\u0440\u0443\u043D\u0430\u043C.","\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433, \u0430 \u0435\u0441\u043B\u0438 \u0445\u043E\u0447\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E, \u0432\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u0432\u0432\u0435\u0440\u0445\u0443."],["I\u2019m Madina, a 3D animator. I love the moment when a character hasn\u2019t said a word yet, but one look tells you everything.","I animate in Maya and Blender. I use the mouse to pose the fox and move keys on the timeline. My left hand starts playback from the keyboard.","My guitar is in the armchair. Turn on the studio sound and strum the strings.","Stay a little longer. Try rain or snow and turn on the sound at the top to hear the room."]),t=$(["\u041A \u043C\u044B\u0448\u0438","\u041A \u0433\u0438\u0442\u0430\u0440\u0435","\u041A \u043E\u043A\u043D\u0443","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443"],["See the mouse","To the guitar","To the window","Back to the room"]),n=$("\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","End tour"),i=L3.map((o,a)=>'<i class="'+(a<=Ht?"lit":"")+'"></i>').join(""),r=Ht===0?zt("action",$("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0435\u0449\u0451 \u0440\u0430\u0437","Say hello again")):Ht===1?zt("play",St?$("\u041F\u0430\u0443\u0437\u0430","Pause"):$("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+zt("replay",$("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay")):Ht===2?Tt.status().on?zt("action",$("\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0433\u0438\u0442\u0430\u0440\u0443","Play the guitar")):zt("listen",$("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound")):[df,5,6].map((o,a)=>zt("sky"+o,a?ci[o][Sn]:$("\u042F\u0441\u043D\u043E","Clear"),Bn===o)).join("");nn.dataset.id=Te,nn.dataset.walk=String(Ht),nn.setAttribute("aria-labelledby","stopTitle"),nn.innerHTML='<div class="cardtop"><span class="eyebrow">'+$("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430","Studio tour")+" &nbsp; 0"+(Ht+1)+' / 04</span><button class="close" data-do="close" aria-label="'+n+'">'+Ft("cross")+'</button></div><div class="pathLine" aria-hidden="true">'+i+'</div><h2 id="stopTitle">'+s[Ht]+"</h2><p>"+e[Ht]+'</p><div class="links">'+r+'</div><div class="walkNav">'+(Ht?zt("prevStop",Ft("ahead")+$("\u041D\u0430\u0437\u0430\u0434","Back")):zt("close",$("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip")))+'<button class="gold" data-do="'+(Ht===3?"close":"nextStop")+'">'+t[Ht]+Ft("ahead")+"</button></div>",nn.scrollTop=0}function ul(){if(!Ot)return;let s="",e=[];for(let t of zo){let n=Lm[t.id];if(!n)continue;let[i,r]=T3(t);Dm[t.id]=[i,r];let o=ei===t.type&&i>0&&i<je.x&&r>0&&r<je.y&&!Te;if(n.hidden===o&&(n.hidden=!o),!o)continue;let a=je.x<800?42:38,c=1/0,l;for(let f=0;f<100;f++){let d=f*2.39996,_=8*Math.sqrt(f),g=un(i+Math.cos(d)*_,22,je.x-22),p=un(r+Math.sin(d)*_,22,je.y-22),m=Math.hypot(i-g,r-p)+e.reduce((x,[w,y])=>x+Math.max(0,a-Math.hypot(w-g,y-p))*35,0);if(m<c&&(l=[g,p],c=m),c===0)break}let[u,h]=l;e.push(l),n.style.left=u+"px",n.style.top=h+"px",Math.hypot(u-i,h-r)>15&&(s+='<path d="M'+i+" "+r+" L"+u+" "+h+'" stroke="#ffe0a2" stroke-width="2"/><circle cx="'+i+'" cy="'+r+'" r="3" fill="#ffe0a2"/>')}(s||B("threads").firstChild)&&(B("threads").innerHTML=s),dS()}function Fs(s,e,t){if(s!==nl){if(!Je&&Ot){for(let i of[nl,s])if(i)for(let r of Pc[i])r.material.uniforms.hovered.value=+(i===s);yn()}nl=s}dt.style.cursor=s?"pointer":"grab";let n=B("tip");n.hidden=!s||!Number.isFinite(e),n.hidden||(n.textContent=Om(s),n.style.left=un(e+15,2,je.x-n.offsetWidth-5)+"px",n.style.top=un(t-n.offsetHeight-10,2,je.y-n.offsetHeight-3)+"px")}var zr;function mS(s,e,t){zr=pt.workstation(s.scene.getObjectByName("Station")),zr.position.set(0,0,0),_n.add(zr),vi.updateMatrixWorld(!0);for(let r of zo){let o=ps[r.id]=vi.getObjectByName(r.node),a=y3[r.id]=vi.getObjectByName("VIS_"+r.key);if(!o||o.userData.id!==r.id||a.userData.zone!==r.id)throw Error(r.node);let c=new _t(new br(1,1,1),new wi({side:Nt}));c.visible=!1,c.userData.id=r.id,o.add(c),x3.push(c),Pc[r.id]=[]}vi.traverse(r=>{if(!r.isMesh||!r.visible||r.isInstancedMesh)return;Hr.push(r);let o=r.parent.userData.name==="Pen display"?null:uS(r);if(r.userData.hit=o,o&&Pc[o].push(r),r.parent.userData.name==="Pen display"&&(r.parent.visible=!1),+r.name.split("_")[1]==36){let c=r.geometry,l=c.attributes.position,u=new U,h=c.index.array,f=Array.from({length:l.count},(d,_)=>u.fromBufferAttribute(l,_).applyMatrix4(r.matrixWorld).x*270>410);for(let d=0;d<h.length;d+=3)f[h[d]]&&(h[d+2]=h[d+1]=h[d])}pt.set(r,o),r.geometry.computeBoundingBox(),[63,68].includes(r.material?.uniforms?.part?.value)&&xm.push(r);let a=r.geometry.index;r.raycast=function(c,l){let u=this.geometry.index;this.geometry.index=a;try{_t.prototype.raycast.call(this,c,l)}finally{this.geometry.index=u}}}),[kt,tn]=["DrawingHand","HeadTurn"].map(r=>vi.getObjectByName(r));for(let r of[kt,tn])r.userData.p0=r.position.clone(),r.userData.r0=r.rotation.clone();for(let r of Hr)r.updateMatrix(),r.matrixAutoUpdate=!1;ol=d2(pt,_n),qo=T2(pt,_n),yt=J2(s,_n,pt,e,nt.capabilities.maxVertexUniforms,t),_m=c2(yt.parts),$2(yt,kt,tn),Pc[16].push(zr),Pc.I.push(...yt.parts,...yt.portrait.meshes),Eo(kt,tn,0,3);let n=ps[16];n.position.copy(n.parent.worldToLocal(new U(516,262,552).divideScalar(270))),ps.I.position.set(598/270,354/270,622/270),_n.add(vi),Sm=E2(Hr.filter(r=>!r.userData.living)),Vt=Y2(nt,_n,ft,[...Hr,zr,...yt.parts,...yt.portrait.meshes]),_n.updateMatrixWorld(!0),cl()}var gS={"10":[1281,433],"11":[423,798],"12":[498,765],"13":[1029,510],"14":[202,543],"15":[404,532],"16":[389,492],"G":[395,140],"D":[1074,415],"C":[1396,257],"B":[1116,266],"F":[300,532],"A":[168,330],"03":[160,449],"01":[313,410],"02":[455,365],"09":[1388,705],"05":[1231,560],"08":[1395,579],"04":[1415,432],"07":[1301,572],"06":[1271,694],"H":[319,842],"E":[275,613],"I":[605,385]},mm,m3=!1,g3=0;function lf(){if(m3||mm||!yt||performance.now()<g3)return;let s=B("precision47"),e=s.textContent;mm=(async()=>{let t;if(e.startsWith("assets/")){let r=await fetch(e);if(!r.ok)throw Error("Portrait network "+r.status);t=r.body}else{let r=Uint8Array.fromBase64?Uint8Array.fromBase64(e):O3(e);t=new Blob([r]).stream()}let n=await new Response(t.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=await Fd(n);yt.portrait.install(i),m3=!0,s.textContent="",yn()})().catch(t=>{g3=performance.now()+15e3,console.warn("Using compact portrait:",t.message)}).finally(()=>{mm=null})}async function _S(){let s=B("data"),e=s.textContent.split("|"),t=s.dataset.weights.split(",").map(Number),n=!1,i=t.reduce((l,u)=>l+u),r=t.map(()=>0),o=(l,u)=>{r[l]=Math.min(u,t[l]),!n&&(n=!0,requestAnimationFrame(()=>{n=!1;let h=r.reduce((f,d)=>f+d)/i;!Ot&&h<1&&B("loading").style.setProperty("--loaded",.035+.83*h)}))},a=async(l,u)=>{let h;if(l.startsWith("assets/")){let d=await(window.amberFetch?.get(l)??fetch(l));if(!d||!d.ok||!d.body)throw Error("Missing asset");let _=0;h=d.body.pipeThrough(new TransformStream({transform(g,p){_+=g.length,o(u,_),p.enqueue(g)}}))}else{let d=Uint8Array.fromBase64?Uint8Array.fromBase64(l):O3(l);h=new Blob([d]).stream()}let f=await new Response(h.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return o(u,t[u]),u===0||u===4?Q2(f):f};s.textContent="";let c=e.map(a);return delete window.amberFetch,Promise.all(c)}function F3(s){for(let e of document.querySelectorAll("footer,#brand,#reel,#menu,#shortcuts,#sky"))e.inert=s;document.body.classList.add("booted")}function _3(s=!1){delete window.amberFetch,B("flat").dataset.src&&B("flat").src.includes("phone-cover.webp")&&(B("flat").src=B("flat").dataset.src),b3=s,Je=!0,B("scene").style.opacity=0,document.querySelector("header").after(B("warning")),B("flat").classList.remove("opening"),B("flat").hidden=!1,ei="portfolio",z3()}function O3(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t[n]=e.charCodeAt(n);return t}async function B3(){for(let s of zo){let e=Lm[s.id]=document.createElement("button");e.hidden=!0,e.textContent=s.id,e.className=s.type==="atmosphere"?"air":"",e.onclick=()=>Ji(s.id),k3(e,s.id),B("markers").append(e)}zm(),F3(!0);try{let s=dt.getContext("webgl2",{alpha:!0,antialias:!0});if(!s||!window.DecompressionStream||!window.TransformStream){_3();return}nt=new Ah({canvas:dt,context:s,antialias:!0,alpha:!0}),ll=R2(s,of,location.hash==="#qa"&&new URLSearchParams(location.search).get("adaptive")==="1",()=>lr,()=>Go,Or),dt.addEventListener("webglcontextlost",h=>{h.preventDefault(),ar.lifecycle("lost"),St=!1,fl(),Te==="16"&&hr()}),dt.addEventListener("webglcontextrestored",()=>{ar.lifecycle("restored"),pt?.resetPrograms(),Vt?.reset(),Wo=!1,nt.toneMapping=Kl,pt&&cl(),Zi(),yn()}),hs.ticker.lagSmoothing(0),nt.setPixelRatio(Kn),nt.toneMapping=Kl;let[e,t,n,i,r,o,a,c]=await _S();X2(o),B("loading").style.setProperty("--loaded",".89"),pt=q2(t,n,i);let[l,u]=await Promise.all([new gc().parseAsync(e,""),new gc().parseAsync(r,"")]);if((Or()||navigator.deviceMemory<=4)&&window.createImageBitmap){let h=new Set;u.scene.traverse(f=>{f.material?.map?.image?.width>1280&&h.add(f.material.map)});for(let f of h){let d=f.image;try{f.image=await createImageBitmap(d,{resizeWidth:1024,resizeHeight:1024,resizeQuality:"high",colorSpaceConversion:"none"}),f.needsUpdate=!0}catch{}}}vi=l.scene,mS(u,a,await Fd(c)),B("loading").style.setProperty("--loaded",".96"),z3()}catch(s){console.warn("3D unavailable",s.message,s.stack?.slice(0,380)),Ot||_3(!0)}}function z3(){Je&&Object.assign(fe,Pi(0)),ar.loaded(),Ot=!0,Je&&(B("loading").hidden=!0),B("data").remove(),Zi(),zm(),F3(!1),document.body.dataset.ready=Je?"2d":"3d",ji=!Je&&!jo,fl(),ji&&xn()}function qr(){fl(),document.body.classList.toggle("overview",!Te&&!Qe);for(let s of B("views").children)s.setAttribute("aria-pressed",String(+s.dataset.view===Qe&&!Te));for(let s of["portfolio","atmosphere"])B(s).setAttribute("aria-pressed",String(ei===s));Tt.focus(Te==="B"||!Te&&Qe===3)}function V3(){let s=Math.min(1440,1+Math.round(xt*1440)),e=String(s).padStart(4,"0")+" / 1440";if(B("timecode").textContent===e&&B("scrub").value===String(s))return;B("scrub").value=String(s),B("timecode").textContent=e;let t=(s-1)/24;B("scrub").setAttribute("aria-valuetext",t.toFixed(2)+" "+$("\u0441","s")),B("cue").value=String([1,194,416,605,731,913,1161,1289].filter(n=>n<=s).pop()||1)}function hl(s){!yt||Qe!==5||Te||ei||(St=!1,Gt=0,Dn=3,Xe.seek((s-1+1440)%1440),xt=Xe.frame/1440,Qn(),fl())}B("cue").onchange=s=>hl(+s.target.value);B("scrub").oninput=s=>hl(+s.target.value);B("prevF").onclick=()=>hl(+B("scrub").value-1);B("nextF").onclick=()=>hl(+B("scrub").value+1);function Bm(s){(s===1||s===3)&&lf(),!(Rt===s&&!Uc()&&fe.zoom===1)&&(Rt=s,Ki(Pi(5)),qr())}B("details").onchange=s=>{!s.target.value||Te||Qe!==5||Bm(+s.target.value)};B("angles").onclick=s=>{let e=s.target.closest("button");!e||Te||Qe!==5||Bm(+e.dataset.lens)};function fl(){let s=B("take");s.hidden=Je||!Ot||!!Te||!!ei;let e=s.hidden||Qe!==5;if(B("look").hidden=Je||!Ot||!!Te||Qe===5||!!ei,B("look").hidden&&cr(),B("greetings").hidden=s.hidden||Qe===5,B("idle").innerHTML=Ft(ji?"hold":"play"),B("idle").title=ji?$("\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Pause studio"):$("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume studio"),B("idle").setAttribute("aria-label",B("idle").title),B("watch").innerHTML=Ft("movie")+$("\u041A\u0438\u043D\u043E \xB7 1 \u043C\u0438\u043D","Film \xB7 1 min"),B("watch").title=uf(),B("meet").textContent=$("\u041C\u0430\u0434\u0438\u043D\u0430","Madina"),B("guitar").textContent=$("\u0413\u0438\u0442\u0430\u0440\u0430","Guitar"),B("angles").hidden=B("line").hidden=e,!e){for(let t of B("angles").querySelectorAll("button"))t.setAttribute("aria-pressed",String(+t.dataset.lens===Rt));B("details").value=Rt>=5?String(Rt):"",V3()}s.innerHTML=Ft(St?"hold":"play")+$(St?"\u041F\u0430\u0443\u0437\u0430":Qe===5?"\u041F\u0443\u0441\u043A":"\u0420\u0430\u043A\u0443\u0440\u0441\u044B",St?"Pause":Qe===5?"Play":"Cameras"),s.setAttribute("aria-pressed",String(St))}B("take").onclick=()=>{yt&&(ur(),Qe!==5&&(Qe=5,Rt=4,Dn=3,xt=Xe.frame/1440,Ki(Pi(5))),St=!St,Gt=0,Qn(),qr(),xn())};B("idle").onclick=()=>{ji=!ji,Gt=0,fl(),xn(),yn()};B("meet").onclick=()=>Ji("I");B("guitar").onclick=()=>Ji("E");function zm(){let s=$("\u042D\u043F\u0438\u0437\u043E\u0434","Beat");B("cue").setAttribute("aria-label",s);let e=$(["\u041F\u043E\u0437\u0430","\u041A\u043B\u044E\u0447\u0438","\u041E\u0446\u0435\u043D\u043A\u0430","\u041F\u0440\u044F\u0434\u044C","\u0414\u0435\u0442\u0430\u043B\u0438","\u0424\u0430\u0437\u0430","\u041F\u0440\u0430\u0432\u043A\u0430","\u041F\u0440\u043E\u0431\u0435\u0433"],["Posing","Keyframes","Review","Hair","Detail","Pose","Edit","Run"]);B("cue").innerHTML=[1,194,416,605,731,913,1161,1289].map((i,r)=>'<option value="'+i+'">'+e[r]+"</option>").join("");let t=$(["\u0414\u0435\u0442\u0430\u043B\u0438","\u0413\u0438\u0442\u0430\u0440\u0430","\u041E\u043A\u043D\u043E","\u0427\u0430\u0448\u043A\u0430","\u041B\u0438\u0441\u0430","\u041B\u0438\u0441\u0442\u044C\u044F","\u041A\u0440\u0435\u0441\u043B\u043E"],["Details","Guitar","Window","Tea","Fox","Leaves","Armchair"]);B("details").setAttribute("aria-label",t[0]),B("details").replaceChildren(...t.map((i,r)=>{let o=new Option(i,r?String(r+4):"");return r||(o.disabled=!0),o}));let n=$(["\u0421\u0442\u043E\u043B","\u0412\u0437\u0433\u043B\u044F\u0434","\u0420\u0443\u043A\u0430","\u041F\u043E\u0440\u0442\u0440\u0435\u0442","\u041A\u043E\u043C\u043D\u0430\u0442\u0430"],["Desk","Gaze","Hand","Portrait","Room"]);for(let i of B("angles").querySelectorAll("button"))i.textContent=n[+i.dataset.lens];for(let[i,r]of[["angles",$("\u041A\u0440\u0443\u043F\u043D\u044B\u0435 \u043F\u043B\u0430\u043D\u044B","Camera views")],["prevF",$("\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Previous frame")],["nextF",$("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Next frame")],["scrub",$("\u041A\u0430\u0434\u0440","Frame")]])B(i).setAttribute("aria-label",r),B(i).title=r;pf(),document.documentElement.lang=Sn,B("intro").innerHTML='<div class="eyebrow">Madina\u2019s Room</div><h1>'+$("\u041C\u043E\u044F \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F","My workshop")+"</h1><span>"+$("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u0440\u0443\u043F\u043D\u044B\u0439 \u043F\u043B\u0430\u043D.","Tap an object or choose a close-up.")+"</span>",B("shortcuts").innerHTML=["13","14","15"].map(i=>'<button data-short="'+i+'">'+Xo(i)[Sn].title+"</button>").join(""),B("shortcuts").onclick=i=>{let r=i.target.closest("button");r&&Ji(r.dataset.short)},(!Ot||!B("loading").hidden)&&(B("loading").textContent=$("\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u044E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E\u2026","Opening the studio\u2026")),B("name").textContent=$("\u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430","Madina Gergieva"),B("reel").innerHTML=Ft("play")+$("\u0428\u043E\u0443\u0440\u0438\u043B","Showreel"),B("lang").textContent=$("EN","RU"),B("menu").innerHTML=Ft("hamb")+"<span>"+$("\u041C\u0435\u043D\u044E","Menu")+"</span>",B("portfolio").innerHTML=Ft("pin")+$("\u041F\u043E\u0440\u0442\u0444\u043E\u043B\u0438\u043E","Portfolio")+"<em>16</em>",B("atmosphere").innerHTML=Ft("sun")+$("\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430","Atmosphere")+"<em>9</em>",B("views").innerHTML=$(["\u041A\u043E\u043C\u043D\u0430\u0442\u0430","\u0421\u0442\u043E\u043B","\u041F\u043E\u043B\u043A\u0430","\u041E\u043A\u043D\u043E","\u041E\u0442\u0434\u044B\u0445"],["Room","Desk","Shelf","Window","Lounge"]).map((i,r)=>'<button data-view="'+r+'">'+i+"</button>").join("");for(let[i,r]of Object.entries({fit:$("\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434","Reset view"),plus:$("\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C","Zoom in"),minus:$("\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C","Zoom out"),menu:$("\u041C\u0435\u043D\u044E","Menu"),sound:$("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"),scene:$("3D-\u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u041C\u0430\u0434\u0438\u043D\u044B","Madina\u2019s 3D workshop")}))B(i).setAttribute("aria-label",r),i!=="scene"&&(B(i).title=r);for(let i of zo)Lm[i.id].setAttribute("aria-label",i[Sn].object+" \xB7 "+Om(i.id));Je&&(B("warning").hidden=!1,B("warning").textContent=b3?$("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0427\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443 3D, \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.","3D unavailable. Use markers, menu and sound, or reload to retry."):$("\u041E\u0442\u043A\u0440\u044B\u0442\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0412\u044B\u0431\u0438\u0440\u0430\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043F\u043E \u043C\u0435\u0442\u043A\u0430\u043C \u0438\u043B\u0438 \u0447\u0435\u0440\u0435\u0437 \u043C\u0435\u043D\u044E.","2D \xB7 WebGL 2 and gzip support required. Use labels or menu.")),bS(),Te&&hr(),qr(),U3(),Ot&&Zi()}function vS(){let s=[["01","02","03","04","05","06","07","08","16"],["13","14","15","11","12","09","10"],[..."ABCDEFGHI"]];if(_i.innerHTML='<div class="cardtop"><span class="eyebrow">Madina\u2019s Room &nbsp; / &nbsp; Amber \xB7 0.47</span><button class="close" aria-label="'+$("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+Ft("cross")+"</button></div><h1>"+$("\u041C\u0435\u043D\u044E","Menu")+'</h1><div class="columns">'+s.map((t,n)=>"<section><h3>"+$(["\u0420\u0430\u0431\u043E\u0442\u044B \u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","\u041E\u0431\u043E \u043C\u043D\u0435 \u0438 \u0441\u0432\u044F\u0437\u044C","\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B"],["Work & projects","About & contact","Room atmosphere"])[n]+"</h3>"+t.map(i=>'<button data-id="'+i+'"><i>'+i+"</i>"+Xo(i)[Sn].title+"</button>").join("")+"</section>").join("")+"</div>",!Je){let t=document.createElement("div");t.id="qualityBar",t.innerHTML="<b>"+$("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'</b><div role="group" aria-label="'+$("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'">'+nf.map((i,r)=>'<button data-quality="'+i+'" aria-pressed="'+(i===wt)+'">'+$(["\u0410\u0432\u0442\u043E","\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u043E","\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u043E"],["Auto","Eco","Detail"])[r]+"</button>").join("")+'</div><p aria-live="polite"></p>';let n=()=>{t.querySelector("p").textContent=$(["\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u043F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0434 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.","\u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0438\u0436\u0435. \u041D\u0430 \u043F\u0430\u0443\u0437\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u043B\u043D\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F.","\u041F\u043E\u043B\u043D\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0438 \u0447\u0451\u0442\u043A\u043E\u0441\u0442\u044C. \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u0442\u0430\u0442\u044C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435."],["The room adapts to your device.","Lower load in motion. Pause for full detail.","Full geometry and sharpness. Motion may be less smooth."])[nf.indexOf(wt)]};t.onclick=i=>{let r=i.target.closest("[data-quality]");if(r){i.stopPropagation(),r.dataset.quality!==wt&&oS(r.dataset.quality);for(let o of t.querySelectorAll("button"))o.setAttribute("aria-pressed",String(o===r));n()}},n(),_i.querySelector(".columns").before(t)}if(!Je){let t=document.createElement("button");t.id="walkAgain",t.className="gold",t.innerHTML=$("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Tour the studio")+Ft("ahead"),t.onclick=i=>{i.stopPropagation(),_i.close(),N3()};let n=document.createElement("button");n.id="playFilm",n.innerHTML=Ft("movie")+uf(),n.onclick=i=>{i.stopPropagation(),_i.close(),K3(B("menu"))},_i.querySelector(".columns").before(t,n)}let e=document.createElement("div");e.id="filmChoices";for(let t of["walkAgain","playFilm"])B(t)&&e.append(B(t));if(e.append(Zo.button(_i)),_i.querySelector(".columns").before(e),!Je&&!ar.active()){let t=document.createElement("button");t.id="meterStart",t.textContent=$("\u0418\u0437\u043C\u0435\u0440\u0438\u0442\u044C \u043F\u043B\u0430\u0432\u043D\u043E\u0441\u0442\u044C \xB7 JSON","Record frame times \xB7 JSON"),t.onclick=()=>{_i.close(),ar.begin(Sn==="ru"),yn()},_i.append(t)}_i.showModal(),_i.scrollTop=0}_i.onclick=s=>{let e=s.target.closest("button");e&&(_i.close(),e.dataset.id&&Ji(e.dataset.id))};function Nc(s){let e=Xo(s),t=Je?null:ps[s].getWorldPosition(new U).sub(km()).multiplyScalar(270),[n,i]=gS[s]||e.anchor,r=t?t.y*.28+t.z*.96:0;if(Je){let[a,c]=hm[s];return{...Pi(0),x:a,y:c,w:610,h:490}}if(s==="I"||s==="E"||Ht>=0&&["16","B"].includes(s)){let[a,c,l,u,h,f,d]=s==="I"?[550,353,610,14,-21,480,300]:s==="16"?[523,266,541,25,-35,228,156]:s==="B"?[1057,398,326,14,-29,736,460]:R3[5],_=c-62/.96;return{x:a,y:512-_*.96+l*.28,z:_*.28+l*.96,w:f,h:d,a:u,yaw:h,zoom:1}}if(!Je&&s==="16")return{...Pi(1),w:442,h:337,x:523,y:466,z:624,yaw:-18,a:24.5};if(s==="16"||s==="I"||s==="F")return{...Pi(1),w:625,h:451,x:488,y:443,yaw:-2,a:19};if(s==="G")return{...Pi(1),x:380,y:206,h:428,w:773,a:16,yaw:0};if(s==="B")return Pi(3);if(s==="01"||s==="02")return{x:n,y:i,z:r,w:345,h:263,a:14,yaw:s==="01"?52:1.5,zoom:1};let o=["04","05","06","07","08","09","10"].includes(s)?2:["E","H","11","12"].includes(s)?4:["C","D","13"].includes(s)?3:1;return{x:n,y:i,z:r,w:o===2?365:o===4?455:o===3?470:s==="01"?480:360,h:o===2?306:337,yaw:[0,-4,-27,-7,4][o],a:["13","14","15","H"].includes(s)?32:o===2?11:20,zoom:1}}var Vm,tl;function Am(s){if(Je)return;let e=ps[s].getWorldPosition(new U).multiplyScalar(270).toArray(),t=Zn();s==="E"&&Tt.guitar(),Xe.tap(s,e,-21,14),t||(Gt=0),xn()}function Ji(s,e=-1){if(!Ot||!Xo(s))return;Kt=null;let t=Ii.getBoundingClientRect(),n=al&&!Je;if(Te&&Te!==s&&Xe.leave(),$n="",Ht=e,ur(),!Te){let{_gsap:r,...o}=fe;Vm=o,tl=n?B("meet"):document.activeElement,ym=Qe===5&&St}if(Te==="16"&&(St=!1,xt=fm),Fs(""),Te=s,Je||(s==="16"?(fm=Xe.frame/1440,xt=Ht>=0?0:fm,St=Ht>=0&&ji&&!jo,Gt=0,Ht>=0&&(Dn=3,Xe.seek(Xe.frame))):(Dn=3,St=ym,(["A","D","F","I","E"].includes(s)||Number(s)>0)&&Am(s),Number(s)>0&&($n=s)),Qn(!1)),nn.hidden=!1,hr(),qr(),E3(t),nn.focus({preventScroll:!0}),$n){let r=ps[s].getWorldPosition(new U).multiplyScalar(270),o=(r.x+590)/2,a=(r.y+355)/2-62/.96,c=(r.z+619)/2,l=Math.max(566,Math.abs(r.x-590)+351),u=Math.max(406,Math.abs(r.y-355)+Math.abs(r.z-619)*.35+263);Ki({x:o,y:512-a*.96+c*.28,z:a*.28+c*.96,w:l,h:u,a:19,yaw:r.x>905?12:0,zoom:1})}else Ki(Nc(s));ul(),xn()}function dl(s=!0){if(!Te)return;let e=Ii.getBoundingClientRect();Kt=null,Ht=-1,Xe.leave(),$n="",Te="",St=ym,Gt=0,Dn=3,nn.hidden=!0,Fs(""),Je||(xt=Xe.frame/1440,Qn()),qr(),E3(e),s&&Ki(Vm),ul(),s&&(tl?.isConnected&&tl.offsetWidth&&tl.tagName==="BUTTON"?tl:B("menu")).focus({preventScroll:!0}),xn()}var yS=()=>$(["\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u0437\u044B \u0441 \u0432\u044B\u0434\u0435\u0440\u0436\u043A\u0430\u043C\u0438.","\u041F\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0442\u0435\u043C\u0438 \u0436\u0435 \u043F\u043E\u0437\u0430\u043C\u0438.","\u0422\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u0438\u0441\u0442\u0438 \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u043E\u043F\u0435\u0440\u0435\u0436\u0435\u043D\u0438\u0435 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","\u0423\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0430\u043B\u0435\u0446 \u043D\u0430\u0436\u0438\u043C\u0430\u0435\u0442 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438. \u041F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u044E \u043A\u043B\u044E\u0447 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043B\u0438\u0441\u044B."],["Held key poses.","A continuous path between the same poses.","A softer stop with a slight gaze lead.","My index finger presses the mouse button. I move a key and check the fox in motion."])[Dn];function zt(s,e,t=!1){return'<button data-do="'+s+'" class="'+(t?"on":"")+'">'+e+"</button>"}function hr(){if(Ht>=0)return pS();delete nn.dataset.walk,nn.removeAttribute("aria-labelledby");let s=Te,e=Xo(s),t=e[Sn],n="",i=t.body,r=t.note;if(!Je&&(s==="01"||s==="02")){let o=s==="01";i=o?$("\u0412 Blender \u044F \u0441\u0442\u0430\u0432\u043B\u044E \u043B\u0438\u0441\u0443 \u0432 \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u0437\u044B. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043C\u0435\u043D\u044F\u044E \u0432\u044B\u0441\u043E\u0442\u0443 \u043F\u0440\u044B\u0436\u043A\u0430, \u0437\u0430\u0442\u0435\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E, \u043A\u0430\u043A \u043E\u043D\u0430 \u043E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0438 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u044F\u0435\u0442\u0441\u044F.","In Blender I pose the fox, adjust the height of her leap and check how she pushes off and lands."):$("\u041D\u0430 \u0437\u0435\u043B\u0451\u043D\u043E\u0439 \u043A\u0440\u0438\u0432\u043E\u0439 \u044F \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E \u043A\u043B\u044E\u0447 \u0432 \u043A\u0430\u0434\u0440\u0435 13. \u0417\u0430\u0442\u0435\u043C \u043F\u0440\u043E\u043A\u0440\u0443\u0447\u0438\u0432\u0430\u044E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043D\u0430\u0437\u0430\u0434 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E, \u043A\u0430\u043A \u043B\u0438\u0441\u0430 \u043E\u0442\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u0437\u0435\u043C\u043B\u0438.","I raise the green curve at frame 13, then scrub back to check the fox\u2019s takeoff."),r=$("\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u0441\u0446\u0435\u043D\u0430 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Studio animation study"),n='<div class="links">'+(o?zt("cue-lift",$("\u041F\u043E\u0437\u0430","Pose"))+zt("cue-play",$("\u041F\u0440\u044B\u0436\u043E\u043A","Leap")):zt("cue-curve",$("\u0412\u044B\u0441\u043E\u0442\u0430","Height"))+zt("cue-scrub",$("\u041F\u0435\u0440\u0435\u043C\u043E\u0442\u043A\u0430","Scrub")))+zt("cue-toggle",W3())+"</div>"}else s==="16"?(r=$("\u0421\u0440\u0430\u0432\u043D\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0432 \u043E\u0434\u043D\u043E\u0439 \u0438 \u0442\u043E\u0439 \u0436\u0435 \u043F\u043E\u0437\u0435, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044F \u044D\u0442\u0430\u043F\u044B \u043D\u0430 \u043F\u0430\u0443\u0437\u0435.","Pause and switch stages to compare poses at the same instant."),n='<div class="links">'+tS.map((o,a)=>zt(a,o,Dn===a)).join("")+'</div><progress id="progress" value="'+xt+'" max="1"></progress><p id="desc">'+yS()+'</p><div class="links">'+zt("play",St?$("\u041F\u0430\u0443\u0437\u0430","Pause"):$("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+zt("replay",$("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"))+"</div>"):s==="H"?(i=$("\u0412 \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A\u0435 \u0438 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435 \u0437\u0430 \u0441\u0442\u043E\u043B\u043E\u043C \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u044B \u043F\u043E\u0437\u044B \u043B\u0438\u0441\u044B. \u0421\u0440\u0430\u0432\u043D\u0438 \u0438\u0445 \u0441 \u0441\u0438\u043B\u0443\u044D\u0442\u043E\u043C \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435.","Find the fox poses in the sketchbook and on the board behind the desk. Compare them with the silhouette on screen."),r=$("\u0413\u0440\u0430\u0444\u0438\u043A\u0430 \u0434\u043B\u044F \u043C\u0430\u043A\u0435\u0442\u0430. \u041C\u043E\u0438 \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B.","Prototype artwork. My own sketches are pending."),n='<div class="links">'+zt("page",$("\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A","Sketchbook"))+zt("board",$("\u0414\u043E\u0441\u043A\u0430","Board"))+"</div>"):e.type==="atmosphere"&&(s==="I"&&(i=$("\u041F\u0440\u0438\u0432\u0435\u0442! \u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041B\u044E\u0431\u043B\u044E \u043F\u0440\u0438\u0434\u0443\u043C\u044B\u0432\u0430\u0442\u044C, \u043A\u0430\u043A \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0432\u044B\u0434\u0430\u0451\u0442 \u0441\u0432\u043E\u0438 \u043C\u044B\u0441\u043B\u0438 \u043E\u0434\u043D\u0438\u043C \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","Hi, I\u2019m Madina Gergieva, a 3D animator. I love finding ways for characters to give away their thoughts with a glance."),r=$("\u0412 \u043C\u0435\u043D\u044E \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.","Open the menu for a tour of the studio.")),s==="F"&&(i=$("\u041F\u043E\u043A\u0430 \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E, \u0447\u0430\u0439 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442.","My tea slowly cools as I animate."),r=""),n='<div class="links">'+zt("action",{A:Us?$("\u041F\u043E\u0433\u0430\u0441\u0438\u0442\u044C \u043B\u0430\u043C\u043F\u0443","Lamp off"):$("\u0417\u0430\u0436\u0435\u0447\u044C \u043B\u0430\u043C\u043F\u0443","Lamp on"),B:Ci?$("\u042F\u0441\u043D\u043E","Clear"):$("\u0414\u043E\u0436\u0434\u044C","Rain"),C:ti?$("\u0417\u0430\u043A\u0430\u0442","Sunset"):$("\u0412\u0435\u0447\u0435\u0440","Evening"),D:Im?$("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"):$("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Play music"),E:$("\u0421\u044B\u0433\u0440\u0430\u0442\u044C \u0430\u043A\u043A\u043E\u0440\u0434","Strum"),F:ds?$("\u0423\u0431\u0440\u0430\u0442\u044C \u043F\u0430\u0440","Hide steam"):$("\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u0440","Show steam"),G:Ns?$("\u041F\u0440\u0438\u0433\u043B\u0443\u0448\u0438\u0442\u044C","Dim lights"):$("\u0417\u0430\u0436\u0435\u0447\u044C","Turn on"),I:$("\u0415\u0449\u0451 \u0440\u0430\u0437","Say hello again")}[s])+"</div>");s==="E"&&!Je&&(i=$("\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0441\u0442\u0440\u0443\u043D\u0443 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u043D\u043E\u0442\u0443. \u041C\u043E\u0436\u043D\u043E \u0441\u044B\u0433\u0440\u0430\u0442\u044C \u0438 \u0432\u0441\u0435 \u0448\u0435\u0441\u0442\u044C \u0441\u0442\u0440\u0443\u043D \u0441\u0440\u0430\u0437\u0443.","Tap a string or pick a note. You can also strum all six strings at once."),n='<div class="fingerboard">'+["E\u2082","A\u2082","D\u2083","G\u2083","B\u2083","E\u2084"].map((o,a)=>zt("pick"+a,o)).join("")+'</div><div class="links">'+zt("action",$("\u0421\u044B\u0433\u0440\u0430\u0442\u044C \u0430\u043A\u043A\u043E\u0440\u0434","Strum"))+"</div>",r=Tt.status().on?$("\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u0441\u0442\u0440\u043E\u0439 \u043E\u0442 \u0448\u0435\u0441\u0442\u043E\u0439 \u0441\u0442\u0440\u0443\u043D\u044B \u043A \u043F\u0435\u0440\u0432\u043E\u0439.","Standard tuning, from the sixth string to the first."):$("\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D.","Sound is off."),Tt.status().on||(n+='<div class="links">'+zt("listen",$("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound"))+"</div>")),(s==="B"||s==="C")&&(i=s==="C"?$("\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A. \u0421\u0432\u0435\u0442 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u043F\u043B\u0430\u0432\u043D\u043E.","Select a time of day to change the studio lighting."):$("\u0412 \u0434\u043E\u0436\u0434\u044C \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u043A\u0430\u043F\u043B\u0438. \u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0441\u043D\u0435\u0433\u043E\u043F\u0430\u0434\u0430 \u0431\u0435\u043B\u0435\u044E\u0442 \u043A\u0440\u044B\u0448\u0438.","Raindrops gather on the glass. Snow settles on the rooftops."),r="",n='<div class="links">'+(s==="C"?[0,1,2,3,4]:[df,5,6]).map((a,c)=>zt("sky"+a,s==="B"&&!c?$("\u042F\u0441\u043D\u043E","Clear"):ci[a][Sn],Bn===a)).join("")+"</div>"),Je&&n&&s!=="D"&&(n="",r=$("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043D\u0443\u0436\u0435\u043D WebGL 2.","This interaction requires WebGL 2.")),nn.dataset.id=s,nn.innerHTML='<div class="cardtop"><span class="eyebrow">'+s+" &nbsp; / &nbsp; "+t.object+'</span><button class="close" data-do="close" aria-label="'+$("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+Ft("cross")+"</button></div><h2>"+t.title+"</h2><p>"+i+"</p>"+n+(r?'<p class="note">'+r+"</p>":"")+'<div class="links">'+e.related.map(o=>zt("link"+o,Xo(o)[Sn].title)).join("")+'</div><button id="back" class="gold" data-do="close">'+$("\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443","Back to room")+"</button>",nn.scrollTop=0}var Tt=f2(H3,()=>de?.time),Yo=(s,e)=>{s.title=e,s.setAttribute("aria-label",e)};function xS(){return Tt.toggleRadio()}function bS(){B("mixTitle").textContent=$("\u0417\u0432\u0443\u043A \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Studio sound"),Yo(B("mixButton"),$("\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","Mix levels")),Yo(B("mixClose"),$("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")),B("mixReset").textContent=$("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","Reset"),B("faders").innerHTML=$(["\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435","\u041C\u0443\u0437\u044B\u043A\u0430"],["Outdoors","Room","Music"]).map((s,e)=>'<label for="vol'+e+'">'+s+'<output id="g'+e+'"></output></label><input id="vol'+e+'" type="range" min="0" max="100" step="1" data-level="'+e+'">').join(""),H3()}function H3(){de&&Y3();let s=Tt.status();Im=s.on&&s.radio&&s.levels[2]>0;let e=s.busy?$("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026","Loading\u2026"):s.on?$("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):$("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound"),t=B("sound");t.innerHTML=Ft(s.on?"volume":"quiet")+"<span>"+$("\u0417\u0432\u0443\u043A","Sound")+"</span>",Yo(t,e),t.setAttribute("aria-pressed",String(s.on)),B("mixPower").textContent=e,B("mixMessage").hidden=!s.failed,B("mixMessage").textContent=s.failed?$("\u0417\u0432\u0443\u043A \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F. \u041D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.","Audio could not load. Tap again."):"",s.levels.forEach((n,i)=>{let r=Math.round(n*100);B("vol"+i).value=r,B("g"+i).textContent=i===2&&!s.radio?$("\u0412\u044B\u043A\u043B.","Off"):r+"%",B("vol"+i).setAttribute("aria-valuetext",r+"%")}),(Te==="D"||Te==="E")&&hr()}function Fc(s){B("mixer").hidden=!s,B("mixButton").setAttribute("aria-expanded",String(s)),s&&(cr(),B("mixClose").focus())}B("sound").onclick=B("mixPower").onclick=()=>Tt.enable(!Tt.status().on);B("mixButton").onclick=()=>Fc(B("mixer").hidden);B("mixClose").onclick=()=>{Fc(!1),B("mixButton").focus()};B("mixReset").onclick=Tt.reset;B("faders").oninput=s=>Tt.volume(+s.target.dataset.level,+s.target.value/100);document.addEventListener("pointerdown",s=>{!B("mixer").hidden&&!s.target.closest("#mixer,#listen")&&Fc(!1)});document.addEventListener("visibilitychange",()=>{if(Gt=0,Ds=0,wn?.resume(performance.now()),!Zo.open){if(de){de.mark=0,document.hidden||(Zi(),Yr(),xn());return}document.hidden?(Li.clear(),Xr=!1,St=!1,fl(),Te==="16"&&hr()):(Zi(),yn(),xn())}});function G3(){let s=Te;if(["D","A","F"].includes(s)&&Am(s),s==="D")return xS();if(!Je){if(s==="A"&&(Us=!Us),s==="G"&&(Ns=!Ns),s==="C")return Wr(ti?2:3);if(s==="F"&&(ds=!ds,qo.material.uniforms.teacup.value=Number(ds)),s==="B")return Wr(Ci?df:5);if(s==="E"){cf(-1);return}if(s==="I"){Am(s);return}cl(),yn(),hr()}}function Qn(s=!0){if(Je)return;let e=Te==="16";kt.userData.reaction=e?null:Xe.response,kt.userData.ambient=e?xt*60:Xe.air/24,kt.userData.picked=Xe.picked,kt.userData.pluckAge=e?-1:Xe.pluck,Eo(kt,tn,xt,Dn),Tt.pose(kt.userData.seconds*24,kt.userData.stroke,!!(rl()&&!Xe.response)),B("progress")&&(B("progress").value=xt),Qe===5&&!Te&&V3(),s&&yn()}var gm=!1,Gt=0;function xn(){if(rl()||Tt.pose(-1,0,!1),gm||Je||document.hidden)return;gm=!0;function s(e){if(document.hidden||Vr||Zo.open||!(Jn||Wt>=0||Zn())){gm=!1;return}yn(),requestAnimationFrame(s)}requestAnimationFrame(s)}var MS={lift:[73,120],play:[411,535],curve:[193,253],scrub:[297,351]};function W3(){return Kt?Kt.play?$("\u041F\u0430\u0443\u0437\u0430","Pause"):Xe.frame>=Kt.end?$("\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","Replay"):$("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume"):$("\u0421\u0442\u043E\u043F-\u043A\u0430\u0434\u0440","Freeze")}function X3(){let s=nn.querySelector('[data-do="cue-toggle"]');s&&(s.textContent=W3());for(let e of nn.querySelectorAll('button[data-do^="cue-"]'))e.dataset.do!=="cue-toggle"&&e.classList.toggle("on",e.dataset.do==="cue-"+Kt?.key)}function wS(s){if(!["01","02"].includes(Te)||Je)return;$n&&($n="",Ki(Nc(Te)));let e=Xe.air;if(s==="toggle"&&Kt&&Xe.frame>=Kt.end&&(s=Kt.key),s==="toggle")Kt?Kt.play=!Kt.play:Kt={key:"all",start:0,end:1439,play:!1},Xe.seek(Xe.frame);else{let[t,n]=MS[s]||[0,1439];Kt={key:s,start:t,end:n,play:!0},Xe.seek(t)}Xe.air=e,xt=Xe.frame/1440,Gt=0,X3(),Qn(),xn()}function cf(s){if(!(Je||Te!=="E")){Xe.picked=s,Xe.pluck=0,Gt=0,Tt.guitar(s);for(let e of nn.querySelectorAll(".fingerboard button"))e.classList.toggle("on",e.dataset.do==="pick"+s);Qn(),xn()}}nn.onclick=s=>{let e=s.target.closest("button");if(!e)return;let t=e.dataset.do;if(t==="close")return dl();if(t==="listen"){Tt.enable(!0).then(()=>{Te==="E"&&(cf(-1),nn.querySelector("[data-do=action]")?.focus({preventScroll:!0}))});return}if(t.startsWith("pick"))return cf(Number(t.slice(4)));if(Ht>=0&&["prevStop","nextStop"].includes(t)){let i=Ht+(t==="nextStop"?1:-1);return Ji(L3[i],i)}if(t.startsWith("link"))return Ji(t.slice(4));if(t==="action"||t.startsWith("sky")){t==="action"?G3():Wr(+t.slice(3)),nn.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0});return}if(t.startsWith("cue-"))return wS(t.slice(4));if(t==="page")return Ki(Nc("H"));if(t==="board")return Ki({...Pi(1),x:385,y:215,yaw:3,a:16,w:554,h:325});t==="play"||t==="replay"?((t==="replay"||xt>=1)&&(xt=0),St=t==="replay"||!St,Gt=0,Qn(),xn()):/^[0-3]$/.test(t)&&(Dn=+t,Qn());let n=nn.scrollTop;hr(),nn.scrollTop=n,nn.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0})};B("brand").onclick=B("fit").onclick=()=>Lc(0);B("reel").onclick=()=>Ji("01");B("menu").onclick=vS;B("lang").onclick=()=>{Sn=$("en","ru"),zm()};for(let s of["portfolio","atmosphere"])B(s).onclick=()=>{ur(),dl(),ei=ei===s?"":s,ul(),qr()};B("views").onclick=s=>{let e=s.target.closest("button");e&&Lc(+e.dataset.view)};B("plus").onclick=()=>Dc(1.35);B("minus").onclick=()=>Dc(.74);dt.onwheel=s=>{s.preventDefault(),Dc(s.deltaY>0?.83:1.19,!0)};var Li=new Map,Xr=!1,Em=0;function Hm(s){let e=Ii.getBoundingClientRect();return[s.clientX-e.left,s.clientY-e.top]}function q3(){let[[s,e],[t,n]]=[...Li.values()];return Math.hypot(s-t,e-n)}dt.onpointerdown=s=>{Ot&&(Li.set(s.pointerId,Hm(s)),dt.setPointerCapture(s.pointerId),Xr=Li.size>1,Xr&&(Em=q3()),ff(),Go=!1,Gr=null,lr++,qi&&rf())};dt.onpointermove=s=>{let[e,t]=Hm(s),n=Li.get(s.pointerId);if(!n){s.pointerType==="mouse"&&!Uc()&&Fs(Fm(e,t),e,t);return}let i=e-n[0],r=t-n[1];if(!(!Xr&&Math.hypot(i,r)<5)){if(Xr=!0,$n="",rf(),Fs(""),Li.set(s.pointerId,[e,t]),Li.size>1){let o=q3();fe.zoom=un(fe.zoom*o/Math.max(1,Em),.72,4.7),Em=o}else s.shiftKey&&!Je?(fe.yaw=un(fe.yaw+i*.1,-32,23),fe.a=un(fe.a+r*.1,9,38)):(fe.x=un(fe.x-i/vn,0,1536),fe.y=un(fe.y-r/vn,0,1024));fs()}};dt.onpointerleave=()=>Fs("");dt.onpointercancel=dt.onlostpointercapture=s=>{Li.delete(s.pointerId)&&(Xr=!0,Li.size||(ur(),qi&&il()))};dt.onpointerup=s=>{if(Li.has(s.pointerId)&&(Li.delete(s.pointerId),Xr&&!Li.size&&(ur(),qi&&il()),!Xr)){let e=Fm(...Hm(s));if(Te==="E"&&e==="E"&&!Je){let t=P3.copy(y3.E.matrixWorld).invert(),n=I3.copy(Ho.ray).applyMatrix4(t).intersectPlane(new Ni(new U(0,0,1),-18/270),new U);if(n){let i=n.x*270,r=n.y*270,o=3.05-1.03*un((r-44.5)/189.5,0,1);return cf(r>40&&r<237&&Math.abs(i)<o*3.1?un(Math.round(i/o+2.5),0,5):-1)}}e&&Ji(e)}};window.onkeydown=s=>{if(!(!Ot||_i.open||Zo.open)){if(de){TS(s);return}if(!B("mixer").hidden){s.key==="Escape"&&B("mixClose").click();return}if(!B("skies").hidden){s.key==="Escape"&&cr(!0);return}if(!(s.target===B("details")||s.target===B("cue")||s.target===B("scrub")&&s.key.startsWith("Arrow"))){if(Qe===5&&!Te&&!ei&&["ArrowLeft","ArrowRight"].includes(s.key)){s.preventDefault(),hl(+B("scrub").value+(s.key==="ArrowRight"?1:-1));return}if(s.key==="Escape"&&(Te?dl():(ei="",Lc(0),ul())),s.key==="0"&&Lc(0),(s.key==="+"||s.key==="=")&&Dc(1.3),s.key==="-"&&Dc(.77),s.key.startsWith("Arrow")&&!Te){ur(),s.preventDefault();let e=(s.key==="ArrowRight")-(s.key==="ArrowLeft"),t=(s.key==="ArrowDown")-(s.key==="ArrowUp");Ki({x:un(fe.x+e*55/vn,0,1536),y:un(fe.y+t*55/vn,0,1024)})}}}};var Yi=B("cinema"),ks=B("movieSeek"),uf=()=>$("\u041C\u0438\u043D\u0443\u0442\u0430 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","A minute in the studio"),Rm,Cm;function Y3(){if(!de)return;let s=Tt.status(),e=B("movieVolume"),t=s.busy?$("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0437\u0432\u0443\u043A\u0430","Loading sound"):s.on?$("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):$("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Turn on sound");Yo(e,t),e.setAttribute("aria-pressed",String(s.on)),e.innerHTML=Ft(s.on?"volume":"quiet"),B("movieAlert").hidden=!s.failed,B("movieAlert").textContent=$("\u0417\u0432\u0443\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0435\u0433\u043E \u0441\u043D\u043E\u0432\u0430.","Sound unavailable. Tap to retry.")}function Yr(){de&&(clearTimeout(Cm),Yi.classList.remove("quiet"),de.play&&!de.drag&&(Cm=setTimeout(()=>{!de?.play||de.drag||Yi.querySelector("button:focus-visible,input:focus-visible")||Yi.classList.add("quiet")},2800)))}var SS=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");function mf(){let s=B("moviePlay"),e=de.time>=ui,t=e?$("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"):de.play?$("\u041F\u0430\u0443\u0437\u0430","Pause"):$("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume");Yo(s,t),s.innerHTML=Ft(e?"again":de.play?"hold":"play"),B("movieEnd").hidden=!e,B("movieAgain").innerHTML=Ft("again")+$("\u0415\u0449\u0451 \u0440\u0430\u0437","Replay"),B("movieBack").textContent=$("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio"),Yr()}function j3(s){let e={...s.camera},t=af(un((1.16-je.x/Math.max(1,je.y))/.53,0,1));if(t){let[n,i,r,o]=h2[s.key],a=r-62/.96,c={x:i,y:512-a*.96+o*.28,z:a*.28+o*.96,w:n};for(let l in c)e[l]+=t*(c[l]-e[l])}return e}function kc(s,e=!0,t=!1){let n=de.time;s=un(s,0,ui),de.time=s;let i=zd(s,jo),r=i.weight,o=de.index!==i.index;o&&(lr++,de.index=i.index,B("movieChapter").textContent=i[Sn],Tt.focus(i.key==="hills")),r!==de.weight&&(de.weight=r,en=ci[2].v.map((c,l)=>c+(ci[3].v[l]-c)*r),Bn=r<.5?2:3,ti=Bn===3,nt.toneMappingExposure=.76-.11*r,Nm()),s>=ui&&de.play&&(de.play=!1,de.mark=0,Tt.movie(s,!0),mf()),Xe=Rm(s),xt=Xe.frame/1440,Object.assign(fe,j3(i)),de.motion=de.play&&(i.pan||r>0&&r<1),Qn(!1),fs(e),de.drag||(ks.value=String(s));let a=SS(s);(a!==de.display||o)&&(de.display=a,B("movieClock").textContent=a+" / 1:00",ks.setAttribute("aria-valuetext",i[Sn]+" \xB7 "+a)),ks.style.setProperty("--pos",s/ui*100+"%")}function Z3(s){if(!de.play)return;let e=de.mark?Math.max(0,s-de.mark)/1e3:0;de.mark=s,e&&kc(de.time+e,!1)}function K3(s){if(de||!Ot||Je)return;cr(),Fc(!1),Fs("");let{_gsap:e,...t}=fe;ff(),Go=!1,Gr=null,clearTimeout(Ic),qi=!1,Rm||(Rm=x2()),de={saved:{camera0:t,excerpt:Kt,live:Xe,phase:xt,playing:St,stage:Dn,opened:Te,view:Qe,mode:ei,walk:Ht,autoRun:ji,pendingFocus:$n,preset:Bn,night:ti,rain:Ci,fromSky:hf,palette:en,change:Jn,blendTime:sl,tour:Wt,light:Us,fairy:Ns,steam:ds},origin:s,time:0,mark:0,play:!0,index:-1,weight:-1,drag:!1},Kt=null,Qe=0,ei=Te=$n="",Ht=-1,Dn=3,ji=St=!1,Ci=!1,Us=Ns=ds=!0,qo.material.uniforms.teacup.value=1,Jn=sl=Ds=Gt=0,Wt=-1,document.body.classList.add("showFilm"),document.querySelector("main").inert=!0,Yi.hidden=!1,Yi.setAttribute("aria-label",uf()),B("movieTitle").textContent=uf(),B("movieClose").innerHTML=Ft("cross")+"<span>"+$("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return")+"</span>",Yo(B("movieClose"),$("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio")),Yo(ks,$("\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0432 \u0444\u0438\u043B\u044C\u043C\u0435","Movie position")),Yi.focus({preventScroll:!0}),je.set(Ii.clientWidth,Ii.clientHeight),Tt.movie(0,!1),Y3(),kc(0,!0,!0),mf(),xn()}function J3(){if(!de)return;let{saved:s,origin:e}=de;clearTimeout(Cm),Yi.hidden=!0,de=null,lr++,document.body.classList.remove("showFilm"),document.querySelector("main").inert=!1,{excerpt:Kt,live:Xe,phase:xt,playing:St,stage:Dn,opened:Te,view:Qe,mode:ei,walk:Ht,autoRun:ji,pendingFocus:$n,preset:Bn,night:ti,rain:Ci,fromSky:hf,palette:en,change:Jn,blendTime:sl,tour:Wt,light:Us,fairy:Ns,steam:ds}=s,Object.assign(fe,s.camera0),qo.material.uniforms.teacup.value=+ds,Gt=Ds=0,Tt.movie(null,!1),cl(),qr(),Qn(!1),Zi(),xn(),(e?.offsetWidth?e:B("menu")).focus({preventScroll:!0})}function Oc(s){de&&(s&&de.time>=ui&&kc(0,!1,!0),de.play=s&&de.time<ui,de.mark=0,Tt.movie(de.time,!de.play),mf(),kc(de.time,!0,!0),xn())}function Gm(s){if(!de)return;let e=de.time>=ui;de.mark=0,kc(s,!0,!0),de.drag||Tt.movie(de.time,!de.play),e!==de.time>=ui&&mf(),Yr(),xn()}B("watch").onclick=()=>K3(B("watch"));B("moviePlay").onclick=()=>Oc(!de.play);B("movieAgain").onclick=()=>Oc(!0);B("movieClose").onclick=B("movieBack").onclick=J3;B("movieVolume").onclick=()=>{Tt.enable(!Tt.status().on),Yr()};ks.onpointerdown=s=>{!de||de.drag||(de.resume=de.play,de.drag=!0,ks.setPointerCapture(s.pointerId),Oc(!1))};ks.oninput=()=>Gm(+ks.value);ks.onlostpointercapture=ks.onpointercancel=()=>{!de||!de.drag||(de.drag=!1,Oc(de.resume&&de.time<ui))};Yi.onpointermove=s=>{s.pointerType==="mouse"&&Yr()};Yi.onfocusin=Yr;Yi.onclick=s=>{!de||s.target.closest("button,input")||(Yi.classList.contains("quiet")||!de.play?Yr():Yi.classList.add("quiet"))};function TS(s){if(Yr(),s.key==="Escape"){s.preventDefault(),J3();return}if(s.key===" "&&s.target.tagName!=="BUTTON"){s.preventDefault(),Oc(!de.play);return}if(["ArrowRight","ArrowLeft","Home","End"].includes(s.key)){s.preventDefault(),Gm(s.key==="Home"?0:s.key==="End"?ui:de.time+(s.key==="ArrowRight"?5:-5));return}s.key.toLowerCase()==="m"&&!s.metaKey&&!s.ctrlKey&&B("movieVolume").click()}location.hash==="#qa"&&(window.roomQA={lens:Bm,stopAt:hl,order:s=>yt.sort(s),culling:s=>{Pm=s},cinema:()=>de?{time:de.time,play:de.play,index:de.index,weight:de.weight,mark:de.mark}:null,seekMovie:Gm,stepMovie:Z3,sound:()=>Tt.sample(),weather:s=>{tf(s),yn()},weatherTick:C3,chooseSky:Wr,freeze:()=>(Vr=!0,Gt=0,Xe.state),unfreeze:()=>{Vr=!1,Gt=0,xn()},advance:(s,e=!0)=>(Vr=!0,Xe.step(s,e),xt=Xe.frame/1440,Qn(),Xe.state),simulate:(s,e,t,n=!0)=>(Vr=!0,Xe.seek(e),s&&Xe.tap(s,ps[s].getWorldPosition(new U).multiplyScalar(270).toArray(),n?-21:0,n?14:30),Xe.step(t,!0),xt=Xe.frame/1440,Qn(!1),{...Xe.state,...yt.check(),tip:yt.spot()}),actor:()=>({...yt.check(),tip:yt.spot()}),plate:(s=0,e=30,t=0,n=900,i=600,r=524,o=531,a=280,c=600,l=!1,u=!1,h=!1,f=!1,d=!1)=>{h||Vt.reset(),yt.overview(d),yt.portrait.detail(r<790),Qa(),pt.choose(-1),tf(typeof l=="number"?l:l?3:2),nt.getPixelRatio()!==1&&nt.setPixelRatio(1),(dt.width!==n||dt.height!==i)&&nt.setSize(n,i,!1);let _=r/540;return Object.assign(ft,{left:-_,right:_,top:_*i/n,bottom:-_*i/n}),ft.near=.1+13.1*li.smoothstep(-t,55,74),ft.rotation.set(-el(e),el(t),0,"YXZ"),ft.position.set(o/270,a/270,c/270).add(new U(0,0,14).applyQuaternion(ft.quaternion)),ft.updateProjectionMatrix(),ft.updateMatrixWorld(),A2(nt,_n,ft,yt,[...Hr,zr],n,i,!1)},seated:(s=!1,e=0)=>{let t=new ln(62,1.6,.295,14);t.position.set(602.89,389.62,637.19).divideScalar(270),t.lookAt(new U(386,337,489).divideScalar(270)),t.updateProjectionMatrix(),t.updateMatrixWorld(),Vt.reset(),yt.overview(!1),yt.portrait.detail(!0),Qa(),pt.choose(-1),tf(s?3:2),nt.setPixelRatio(1),nt.setSize(1344,840,!1),Eo(kt,tn,e/1440,3),pt.trace(kt);let n=_n.background;_n.background=new He(s?2103343:4400952),nt.render(_n,t);let i=dt.toDataURL("image/webp",.97);return _n.background=n,i},overviewShot:s=>window.roomQA.take(...s,!1,!1,!1,!0),take:(s=0,e=30,t=0,n=900,i=600,r=524,o=531,a=280,c=600,l=!1,u=!1,h=!1,f=!1,d=!1)=>{h||Vt.reset(),yt.overview(d),yt.portrait.detail(r<790),Qa(),pt.choose(-1),tf(typeof l=="number"?l:l?3:2),nt.getPixelRatio()!==1&&nt.setPixelRatio(1),(dt.width!==n||dt.height!==i)&&nt.setSize(n,i,!1);let _=r/540;Object.assign(ft,{left:-_,right:_,top:_*i/n,bottom:-_*i/n}),ft.near=.1+13.1*li.smoothstep(-t,55,74),ft.rotation.set(-el(e),el(t),0,"YXZ"),ft.position.set(o/270,a/270,c/270).add(new U(0,0,14).applyQuaternion(ft.quaternion)),ft.updateProjectionMatrix(),ft.updateMatrixWorld(),Eo(kt,tn,s,3),pt.trace(kt),_n.background=f?null:new He(l?2103343:4400952),Vt.render(h?"pen":"",[l],[ol,qo]);let g=dt.toDataURL(f?"image/webp":u?"image/jpeg":"image/png",.965);return _n.background=null,[g,yt.spot(),nt.info.render.triangles,Vt.info().hit]},turn:s=>{tn.rotation.copy(tn.userData.r0),tn.rotation.y+=.676*s,tn.rotation.z-=.13*s},filter:s=>{A3=s,Vt.reset()},checkLayer:s=>(pt.trace(kt),Vt.render(s,[s,pt.info().active],[ol,qo]),dt.toDataURL()),cacheMode:s=>{v3=!s,Vt.reset(),yn()},frame:Pi,refresh:fs,focus:Nc,seek:s=>{Object.assign(fe,s),fs()},route:(s,e,t)=>{let n=af(t);for(let i in s)typeof s[i]=="number"&&(fe[i]=s[i]+(e[i]-s[i])*n);fs()},film:(s,e,t,n=960,i=-1,r=0)=>{Vt.reset(),Qa(),pt.choose(-1),nt.getPixelRatio()!==1&&nt.setPixelRatio(1),dt.width!==n&&nt.setSize(n,n*2/3,!1);let o=vi.getObjectByName(s),a=vi.getObjectByName(e),c=o.clone(),l=u=>u.getWorldPosition(new U).add(new U(0,0,-14).applyQuaternion(u.getWorldQuaternion(new gt)));c.position.copy(l(o)).lerp(l(a),t),c.quaternion.copy(o.getWorldQuaternion(new gt)).slerp(a.getWorldQuaternion(new gt),t),c.position.add(new U(0,0,14).applyQuaternion(c.quaternion));for(let u of["left","right","top","bottom"])c[u]=li.lerp(o[u],a[u],t);return c.updateProjectionMatrix(),Eo(kt,tn,r,Math.max(0,i)),i===-2&&(Eo(kt,tn,0,3),tn.rotation.y+=.676*r,tn.rotation.z-=.13*r),pt.trace(kt),_n.background=new He(984349),nt.render(_n,c),dt.toDataURL("image/jpeg",.965)},debug:(s=0,e=!1,t=!1,n=Kn,i=null)=>{if(gn=!0,e&&t)throw Error("ranges");pt.debug(s,e),pt.choose(i??(t?6:-1)),nt.getPixelRatio()!==n&&nt.setPixelRatio(n),yn()},auto:()=>{gn=!1,pt.debug(0),nt.setPixelRatio(Kn),yn()},repaint:yn,select:Lc,open:Ji,close:dl,action:G3,renderCamera:(s,e=1536)=>{let t=vi.getObjectByName(s);if(vi.updateMatrixWorld(!0),!t?.isOrthographicCamera)throw Error(s);Vt.reset(),Qa(),pt.trace(kt),pt.choose(-1),nt.setPixelRatio(1),nt.setSize(e,e*2/3,!1),_n.background=new He(984349),nt.render(_n,t);let n=dt.toDataURL();return _n.background=null,nt.setPixelRatio(Kn),Zi(),n},record:()=>(of(),dt.toDataURL()),pick:Fm,anchors:Dm,state:fe,sample:(s,e)=>{Dn=s,xt=e,St=!1,Qn(),vi.updateMatrixWorld(!0);let t=yt.tip.getWorldPosition(new U);return[...kt.parent.worldToLocal(t).multiplyScalar(270).toArray(),...tn.rotation.toArray().slice(0,3)]},inspect:()=>({localShapes:yt?.local,skipped:vm,uniformRig:yt?.uniformRig,walk:Ht,welcome:al,quality:wt,smallActor:Vo,lightMode:Ri,palette:en,preset:Bn,change:Jn,tour:Wt,live:Xe.state,autoRun:ji,running:rl(),pendingFocus:$n,prep:bm,prepareLOD:Mm,prepareSize:wm,culled:Tm,dpr:Kn,queue:ll?.info(),flight:lr,reducedQuality:qi,cuff:kt?.userData.cuff,stroke:kt?.userData.stroke,cache:Vt?.info(),tween:Uc(),lighting:pt?.info(),buffer:[dt.width,dt.height],ready:Ot,flat:Je,lang:Sn,opened:Te,mode:ei,view:Qe,lens:Rt,phase:xt,playing:St,stage:Dn,light:Us,fairy:Ns,night:ti,steam:ds,rain:Ci,music:Im,hover:nl,calls:Vt?.info().calls,tri:Vt?.info().triangles,hand:kt?.position.toArray(),face:tn?.rotation.toArray(),hits:Object.keys(ps),names:Object.values(ps).map(s=>s.name)})});var Zo=u2({t:$,icon:Ft,audible:()=>Tt.status().on,enter(s){if(!s){Gt=Ds=0,Fc(!1),cr(),Tt.external(!0);for(let e of hs.getTweensOf(fe))e.pause()}},leave(s){if(s){try{history.replaceState(null,"",location.pathname+location.search)}catch{}B3();return}Gt=Ds=0,Tt.external(!1),wn?.resume(performance.now());for(let e of hs.getTweensOf(fe))e.resume();Zi(),xn(),B("menu").focus({preventScroll:!0})}});location.hash==="#portrait"?Zo.route():B3();})();
